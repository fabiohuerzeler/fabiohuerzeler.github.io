import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Loader2, RefreshCw, Search, Send, UserCheck, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import {
  fetchInvitableUsers,
  sendDuelInvite,
  type InvitableUser,
} from '../services/duelService';
import type { ModuleId } from '../types/platform';

interface DuelInvitePanelProps {
  roomId: string;
  gameTitle: string;
  moduleId: ModuleId;
  participantUids?: string[];
}

function renderHighlightedName(name: string, query: string) {
  const q = query.trim();
  if (!q) return name;
  const idx = name.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return name;
  const before = name.slice(0, idx);
  const match = name.slice(idx, idx + q.length);
  const after = name.slice(idx + q.length);
  return (
    <>
      {before}
      <mark className="rounded bg-[#EBF4FB] px-0.5 font-bold text-[#005A9C]">{match}</mark>
      {after}
    </>
  );
}

export function DuelInvitePanel({
  roomId,
  gameTitle,
  moduleId,
  participantUids = [],
}: DuelInvitePanelProps) {
  const { profile, pushToast } = usePlatform();
  const [users, setUsers] = useState<InvitableUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [queryText, setQueryText] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sendingMap, setSendingMap] = useState<Record<string, boolean>>({});
  const [sentUsers, setSentUsers] = useState<InvitableUser[]>([]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const loadUsers = async () => {
    if (!profile.uid || profile.isGuest) {
      setUsers([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const list = await fetchInvitableUsers(profile.uid);
      setUsers(list);
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile.uid, profile.isGuest, roomId]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, []);

  const trimmedQuery = queryText.trim();
  const hasTypedQuery = trimmedQuery.length > 0;

  const sentUidSet = useMemo(() => new Set(sentUsers.map((u) => u.uid)), [sentUsers]);

  const filtered = useMemo(() => {
    if (!hasTypedQuery) return [];
    const q = trimmedQuery.toLowerCase();
    const matches = users.filter((u) => u.displayName.toLowerCase().includes(q));
    return matches.sort((a, b) => {
      const aStarts = a.displayName.toLowerCase().startsWith(q) ? 0 : 1;
      const bStarts = b.displayName.toLowerCase().startsWith(q) ? 0 : 1;
      if (aStarts !== bStarts) return aStarts - bStarts;
      if (a.isOnline !== b.isOnline) return a.isOnline ? -1 : 1;
      return a.displayName.localeCompare(b.displayName, 'de-CH');
    });
  }, [users, trimmedQuery, hasTypedQuery]);

  useEffect(() => {
    setActiveIndex(0);
  }, [trimmedQuery]);

  const onlineCount = useMemo(() => users.filter((u) => u.isOnline).length, [users]);

  const handleInvite = async (target: InvitableUser) => {
    if (
      !profile.uid ||
      profile.isGuest ||
      sendingMap[target.uid] ||
      sentUidSet.has(target.uid) ||
      participantUids.includes(target.uid)
    ) {
      return;
    }
    setSendingMap((prev) => ({ ...prev, [target.uid]: true }));
    try {
      await sendDuelInvite({
        roomId,
        fromUid: profile.uid,
        fromName: profile.displayName,
        toUid: target.uid,
        gameTitle,
        moduleId,
      });
      setSentUsers((prev) => (prev.some((u) => u.uid === target.uid) ? prev : [...prev, target]));
      setQueryText('');
      setDropdownOpen(false);
      inputRef.current?.focus();
      pushToast({
        title: `Einladung an ${target.displayName} gesendet`,
        detail: target.isOnline
          ? 'Die Einladung poppt jetzt direkt auf.'
          : 'Erscheint sofort, sobald die Person online ist.',
        tone: 'success',
      });
    } catch (err) {
      console.error('Failed to send duel invite:', err);
      pushToast({
        title: 'Einladung fehlgeschlagen',
        detail: 'Bitte versuche es erneut.',
        tone: 'info',
      });
    } finally {
      setSendingMap((prev) => ({ ...prev, [target.uid]: false }));
    }
  };

  const showDropdown = dropdownOpen && hasTypedQuery;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === 'Enter') {
      const candidate = filtered[activeIndex] ?? filtered[0];
      if (candidate) {
        e.preventDefault();
        void handleInvite(candidate);
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      setDropdownOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="rounded-xl border border-slate-200 bg-slate-50/75 p-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-slate-800">Personen direkt einladen</p>
          <p className="text-[11px] text-slate-500">
            {onlineCount > 0
              ? `${onlineCount} ${onlineCount === 1 ? 'Person' : 'Personen'} gerade online – Namen tippen für Vorschläge`
              : 'Buchstaben oder Zahl eintippen – Einladung poppt live auf'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadUsers()}
          title="Nutzerliste aktualisieren"
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] cursor-pointer"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {/* Autocomplete Search Input */}
      <div className="relative mt-2.5">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={showDropdown}
          aria-autocomplete="list"
          aria-controls="duel-invite-listbox"
          value={queryText}
          onFocus={() => {
            if (queryText.trim().length > 0) setDropdownOpen(true);
          }}
          onChange={(e) => {
            const nextVal = e.target.value;
            setQueryText(nextVal);
            setDropdownOpen(nextVal.trim().length > 0);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="Name eintippen (z. B. Buchstabe oder Zahl)…"
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-8 pl-8 text-xs text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#005A9C]"
        />
        {queryText ? (
          <button
            type="button"
            aria-label="Eingabe löschen"
            onClick={() => {
              setQueryText('');
              setDropdownOpen(false);
              inputRef.current?.focus();
            }}
            className="absolute top-1/2 right-2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : null}
      </div>

      {/* Live Autocomplete Dropdown (opens as soon as a letter or number is typed) */}
      {showDropdown ? (
        <div
          id="duel-invite-listbox"
          role="listbox"
          className="mt-1.5 overflow-hidden rounded-xl border border-[#BFDBFE] bg-white shadow-[0_10px_28px_rgba(0,90,156,0.12)]"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-3.5 text-xs text-slate-500">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#005A9C]" />
              <span>Suche Nutzer:innen…</span>
            </div>
          ) : filtered.length === 0 ? (
            <p className="px-3 py-3 text-center text-xs text-slate-500">
              Keine Namen passend zu «{trimmedQuery}» gefunden.
            </p>
          ) : (
            <>
              <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/80 px-3 py-1.5 text-[11px] font-medium text-slate-500">
                <span>
                  {filtered.length} {filtered.length === 1 ? 'Treffer' : 'Treffer'} für «
                  {trimmedQuery}»
                </span>
                <span className="hidden sm:inline">Anklicken zum Einladen</span>
              </div>
              <div className="max-h-[190px] divide-y divide-slate-100 overflow-y-auto">
                {filtered.map((u, idx) => {
                  const alreadyIn = participantUids.includes(u.uid);
                  const sent = sentUidSet.has(u.uid);
                  const sending = Boolean(sendingMap[u.uid]);
                  const isHighlighted = idx === activeIndex;
                  const canInvite = !alreadyIn && !sent && !sending;

                  return (
                    <div
                      key={u.uid}
                      role="option"
                      aria-selected={isHighlighted}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        if (canInvite) void handleInvite(u);
                      }}
                      className={`flex items-center justify-between gap-2 px-3 py-2 transition-colors ${
                        canInvite ? 'cursor-pointer' : 'cursor-default'
                      } ${isHighlighted ? 'bg-[#EBF4FB]/70' : 'bg-white hover:bg-slate-50'}`}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            u.isOnline ? 'bg-emerald-500' : 'bg-slate-300'
                          }`}
                          title={u.isOnline ? 'Gerade online' : 'Offline'}
                        />
                        <span className="truncate text-xs font-semibold text-slate-800">
                          {renderHighlightedName(u.displayName, trimmedQuery)}
                        </span>
                        {u.isOnline ? (
                          <span className="shrink-0 text-[10px] font-semibold text-emerald-700">
                            Online
                          </span>
                        ) : null}
                      </div>

                      {alreadyIn ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                          <UserCheck className="h-3 w-3" />
                          <span>Dabei</span>
                        </span>
                      ) : sent ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          <Check className="h-3 w-3" />
                          <span>Eingeladen</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          disabled={sending}
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleInvite(u);
                          }}
                          className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#BFDBFE] bg-[#EBF4FB] px-2.5 py-1 text-[11px] font-semibold text-[#005A9C] transition-colors hover:bg-[#005A9C] hover:text-white disabled:opacity-60 cursor-pointer"
                        >
                          {sending ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            <Send className="h-3 w-3" />
                          )}
                          <span>Einladen</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      ) : null}

      {/* Compact Confirmation Strip of Already-Invited Users */}
      {sentUsers.length > 0 ? (
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-slate-500">Eingeladen:</span>
          {sentUsers.map((u) => (
            <span
              key={u.uid}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700"
            >
              <Check className="h-3 w-3" />
              <span>{u.displayName}</span>
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
