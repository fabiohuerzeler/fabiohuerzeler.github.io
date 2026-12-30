import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Copy, ExternalLink, Loader2, Swords, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { DuelGamePicker, getDefaultDuelSelection } from './DuelGamePicker';
import { DuelInvitePanel } from './DuelInvitePanel';
import {
  MAX_DUEL_PLAYERS,
  createDuelSession,
  type DuelGameSelection,
} from '../services/duelService';

interface DuelCreateModalProps {
  open: boolean;
  initialSelection?: DuelGameSelection | null;
  onClose: () => void;
}

export function DuelCreateModal({
  open,
  initialSelection,
  onClose,
}: DuelCreateModalProps) {
  const { profile, setAuthModalOpen, pushToast } = usePlatform();
  const navigate = useNavigate();
  const location = useLocation();

  const [selection, setSelection] = useState<DuelGameSelection>(
    () => initialSelection ?? getDefaultDuelSelection(),
  );
  const [creating, setCreating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [created, setCreated] = useState<{ roomId: string; url: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    setSelection(initialSelection ?? getDefaultDuelSelection());
    setCreated(null);
    setErrorMsg(null);
    setCopied(false);
    setCreating(false);
  }, [open, initialSelection]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const isSignedIn = Boolean(profile.uid && !profile.isGuest);

  const handleCreate = async () => {
    if (!profile.uid || profile.isGuest) {
      setAuthModalOpen(true);
      return;
    }
    setCreating(true);
    setErrorMsg(null);
    try {
      const res = await createDuelSession({
        moduleId: selection.moduleId,
        tabId: selection.tabId,
        subIndex: selection.subIndex,
        subMode: selection.subMode,
        gameTitle: selection.gameTitle,
        hostUid: profile.uid,
        hostName: profile.displayName,
      });
      setCreated({ roomId: res.roomId, url: res.url });
      try {
        await navigator.clipboard.writeText(res.url);
        setCopied(true);
        pushToast({
          title: 'Duell-Link kopiert',
          detail: 'Teile den Session-Link mit einer oder mehreren Personen.',
          tone: 'success',
        });
      } catch {
        // Clipboard permission optional
      }
    } catch (err) {
      console.error('Failed to create duel session:', err);
      setErrorMsg('Duell-Session konnte nicht erstellt werden. Bitte versuche es erneut.');
    } finally {
      setCreating(false);
    }
  };

  const handleCopy = async () => {
    if (!created) return;
    try {
      await navigator.clipboard.writeText(created.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback select
    }
  };

  const handleOpenHere = () => {
    if (!created) return;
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
    onClose();
    navigate(`/duell/${created.roomId}`, { state: returnTo ? { returnTo } : undefined });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="duel-create-title"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
    >
      <div className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF4FB] text-[#005A9C]">
              <Swords className="h-5 w-5" />
            </span>
            <div>
              <h2 id="duel-create-title" className="text-base font-bold text-slate-900">
                Duell-Session starten
              </h2>
              <p className="text-xs font-medium text-slate-500">
                Ein Link für 2–{MAX_DUEL_PLAYERS} Personen · Spiel jederzeit in der Session wechselbar
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schliessen"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!created ? (
          <>
            <div className="mt-4">
              <DuelGamePicker value={selection} onChange={setSelection} />
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs leading-relaxed text-slate-600">
              <ul className="space-y-1">
                <li>• Ein Link = eine Session für 2 bis {MAX_DUEL_PLAYERS} Personen.</li>
                <li>• Spielwechsel jederzeit im Link (Punkte starten pro Spiel bei 0).</li>
                <li>• Auflösung erst, wenn alle geantwortet haben – inkl. Session-Übersicht &amp; Gesamt-History.</li>
                <li>• Alle erspielten XP gehen auf dein persönliches Konto.</li>
              </ul>
            </div>

            {!isSignedIn ? (
              <div className="mt-4 space-y-2.5">
                <p className="text-xs font-medium text-slate-600">
                  Für Live-Duelle, History und XP-Gutschrift brauchst du ein kostenloses Konto.
                </p>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#004377] cursor-pointer"
                >
                  Anmelden &amp; Duell starten
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {errorMsg ? (
                  <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {errorMsg}
                  </p>
                ) : null}
                <button
                  type="button"
                  disabled={creating}
                  onClick={() => void handleCreate()}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377] disabled:opacity-60 cursor-pointer"
                >
                  {creating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Session-Link wird erstellt…</span>
                    </>
                  ) : (
                    <>
                      <Swords className="h-4 w-4" />
                      <span>Duell-Link erstellen</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-4 space-y-3.5">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-900">
              <span className="font-semibold">Startspiel:</span> {selection.gameTitle}
            </div>

            <div>
              <label
                htmlFor="duel-share-url"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Teilbarer Session-Link (für 2–{MAX_DUEL_PLAYERS} Personen)
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="duel-share-url"
                  type="text"
                  readOnly
                  value={created.url}
                  onFocus={(e) => e.currentTarget.select()}
                  className="min-w-0 flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-800 outline-none focus:border-[#005A9C]"
                />
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Kopiert</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Kopieren</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <DuelInvitePanel
              roomId={created.roomId}
              gameTitle={selection.gameTitle}
              moduleId={selection.moduleId}
              participantUids={profile.uid ? [profile.uid] : []}
            />

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={handleOpenHere}
                className="flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#004377] cursor-pointer"
              >
                <Swords className="h-4 w-4" />
                <span>Session öffnen</span>
              </button>
              <a
                href={created.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Neues Fenster</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
