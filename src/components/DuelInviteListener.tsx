import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Swords, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { MODULE_MAP } from '../data/modules';
import {
  fetchIncomingDuelInvites,
  respondToDuelInvite,
  subscribeIncomingDuelInvites,
  updateMyPresence,
  type DuelInvite,
} from '../services/duelService';

export function DuelInviteListener() {
  const { profile, authReady } = usePlatform();
  const navigate = useNavigate();
  const location = useLocation();
  const [invites, setInvites] = useState<DuelInvite[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [retryTick, setRetryTick] = useState(0);

  const retryCountRef = useRef(0);
  const lastManualSyncRef = useRef(0);

  const uid = profile.uid;
  const displayName = profile.displayName;
  const isSignedIn = Boolean(authReady && uid && !profile.isGuest);

  const syncInvitesNow = useCallback(async () => {
    if (!isSignedIn || !uid) return;
    const now = Date.now();
    if (now - lastManualSyncRef.current < 1500) return;
    lastManualSyncRef.current = now;
    try {
      const fresh = await fetchIncomingDuelInvites(uid);
      setInvites(fresh);
    } catch {
      // Best-effort refresh alongside primary onSnapshot stream
    }
  }, [isSignedIn, uid]);

  // Lightweight visibility-aware online presence heartbeat (1 write/min while active)
  useEffect(() => {
    if (!isSignedIn || !uid) return;

    const pingOnline = () => {
      if (document.visibilityState === 'visible') {
        void updateMyPresence(uid, displayName, true);
      }
    };

    const markOffline = () => {
      void updateMyPresence(uid, displayName, false);
    };

    pingOnline();
    const interval = window.setInterval(pingOnline, 60_000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        pingOnline();
        void syncInvitesNow();
      } else {
        markOffline();
      }
    };
    const onFocus = () => {
      pingOnline();
      void syncInvitesNow();
    };
    const onOnline = () => {
      pingOnline();
      setRetryTick((t) => t + 1);
      void syncInvitesNow();
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', onFocus);
    window.addEventListener('online', onOnline);
    window.addEventListener('pagehide', markOffline);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('pagehide', markOffline);
    };
  }, [isSignedIn, uid, displayName, syncInvitesNow]);

  // Primary real-time Firestore onSnapshot listener with automatic self-healing retry on error
  useEffect(() => {
    if (!isSignedIn || !uid) {
      setInvites([]);
      return;
    }

    let active = true;
    let retryTimer: number | null = null;

    const unsub = subscribeIncomingDuelInvites(
      uid,
      (next) => {
        if (!active) return;
        retryCountRef.current = 0;
        setInvites(next);
      },
      (error) => {
        if (!active) return;
        console.error('Duel invite listener interrupted, scheduling reconnect:', error);
        const attempt = Math.min(4, retryCountRef.current);
        retryCountRef.current += 1;
        const delayMs = 1500 * Math.pow(2, attempt);
        retryTimer = window.setTimeout(() => {
          if (active) setRetryTick((t) => t + 1);
        }, delayMs);
      },
    );

    // Same-browser instant ping channel (complements Firestore real-time stream)
    let channel: BroadcastChannel | null = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        channel = new BroadcastChannel('psychdle_duel_invites_v1');
        channel.onmessage = (ev) => {
          const msg = ev.data as { type?: string; toUid?: string } | null;
          if (msg?.type === 'INVITE_SENT' && msg.toUid === uid) {
            lastManualSyncRef.current = 0;
            void syncInvitesNow();
          }
        };
      }
    } catch {
      channel = null;
    }

    return () => {
      active = false;
      unsub();
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      try {
        channel?.close();
      } catch {
        // Ignore close error
      }
    };
  }, [isSignedIn, uid, retryTick, syncInvitesNow]);

  // Hide invites for the room the user is already inside
  const visibleInvites = invites.filter(
    (inv) => location.pathname !== `/duell/${inv.roomId}`,
  );

  if (visibleInvites.length === 0) return null;

  const handleAccept = async (inv: DuelInvite) => {
    if (busyId) return;
    setBusyId(inv.id);
    setInvites((prev) => prev.filter((item) => item.id !== inv.id));
    try {
      const currentRoute = `${location.pathname}${location.search}${location.hash}`;
      const returnTo =
        currentRoute && !currentRoute.startsWith('/duell/') ? currentRoute : undefined;
      if (returnTo) {
        try {
          sessionStorage.setItem('psychdle_pre_duel_route_v1', returnTo);
        } catch {
          // Ignore storage errors
        }
      }
      await respondToDuelInvite(inv.id, 'accepted');
      navigate(`/duell/${inv.roomId}`, { state: returnTo ? { returnTo } : undefined });
    } finally {
      setBusyId(null);
    }
  };

  const handleDecline = async (inv: DuelInvite) => {
    if (busyId) return;
    setBusyId(inv.id);
    setInvites((prev) => prev.filter((item) => item.id !== inv.id));
    try {
      await respondToDuelInvite(inv.id, 'declined');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-15 right-3 z-[90] flex w-[calc(100vw-1.5rem)] max-w-sm flex-col gap-2 sm:right-5"
    >
      {visibleInvites.slice(0, 2).map((inv) => {
        const mod = MODULE_MAP[inv.moduleId];
        const busy = busyId === inv.id;
        return (
          <div
            key={inv.id}
            role="alertdialog"
            aria-label={`Duell-Einladung von ${inv.fromName}`}
            className="pointer-events-auto rounded-2xl border border-[#BFDBFE] bg-white p-3.5 shadow-[0_14px_36px_rgba(0,90,156,0.2)]"
          >
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-start gap-2.5 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF4FB] text-[#005A9C]">
                  <Swords className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900">
                    Duell-Einladung von {inv.fromName}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-slate-600">
                    {mod ? `${mod.emoji} ` : ''}
                    {inv.gameTitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleDecline(inv)}
                aria-label="Ablehnen"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3 flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleDecline(inv)}
                className="min-h-[34px] rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Ablehnen
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleAccept(inv)}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#005A9C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#004377] disabled:opacity-60 cursor-pointer"
              >
                <Swords className="h-3.5 w-3.5" />
                <span>Beitreten</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
