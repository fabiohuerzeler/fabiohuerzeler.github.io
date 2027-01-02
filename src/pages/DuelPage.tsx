import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  Flag,
  History,
  Loader2,
  Repeat,
  Swords,
  Trophy,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { AuthModal } from '../components/AuthModal';
import { BadgeUnlockModal } from '../components/BadgeUnlockModal';
import { DuelGamePicker, buildDuelGameTitle } from '../components/DuelGamePicker';
import { DuelInvitePanel } from '../components/DuelInvitePanel';
import { LevelUpModal } from '../components/LevelUpModal';
import { ToastStack } from '../components/ToastStack';
import { usePlatform } from '../context/PlatformContext';
import { useSourceViewer } from '../context/SourceViewerContext';
import { MODULE_MAP } from '../data/modules';
import {
  MAX_DUEL_PLAYERS,
  advanceDuelRound,
  buildDuelUrl,
  computeSessionTotalsByUid,
  fetchDuelHistoryForUser,
  finishDuelSession,
  getActiveGameScoreForPlayer,
  isPlayerReadyForNext,
  joinDuelSession,
  markPlayerReadyForNext,
  parseDuelSyncLog,
  submitDuelAnswer,
  subscribeDuelPlayers,
  subscribeDuelRoom,
  subscribeDuelSubmissions,
  switchDuelGame,
  triggerDuelSyncAction,
  updateDuelSubmissionVerdict,
  type DuelAnswerKind,
  type DuelGameSelection,
  type DuelPlayer,
  type DuelRoom,
  type DuelSubmission,
  type DuelSyncEvent,
  type DuelVerdict,
} from '../services/duelService';
import type { ModuleId } from '../types/platform';

interface PendingXpItem {
  moduleId: ModuleId;
  xp: number;
  reason: string;
  correctDelta: number;
  casesDelta: number;
}

function formatScore(val: number): string {
  if (!Number.isFinite(val)) return '0';
  const rounded = Math.round(val * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function formatSessionDate(room: DuelRoom): string {
  const ts = room.updatedAt ?? room.createdAt;
  if (!ts || typeof ts.toDate !== 'function') return 'Heute';
  try {
    return ts.toDate().toLocaleDateString('de-CH', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Heute';
  }
}

export function DuelPage() {
  const { roomId = '' } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { profile, authReady, setAuthModalOpen, awardDirectXp, pushToast } = usePlatform();
  const { openSourceLookup, getModuleSourceCount } = useSourceViewer();

  const handleExitDuel = useCallback(() => {
    const stateReturn = (location.state as { returnTo?: string } | null)?.returnTo;
    if (
      typeof stateReturn === 'string' &&
      stateReturn.startsWith('/') &&
      !stateReturn.startsWith('/duell/')
    ) {
      navigate(stateReturn, { replace: true });
      return;
    }
    try {
      const saved = sessionStorage.getItem('psychdle_pre_duel_route_v1');
      if (saved && saved.startsWith('/') && !saved.startsWith('/duell/')) {
        navigate(saved, { replace: true });
        return;
      }
    } catch {
      // Ignore storage errors
    }
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/', { replace: true });
    }
  }, [location.state, navigate]);

  const [room, setRoom] = useState<DuelRoom | null>(null);
  const [players, setPlayers] = useState<DuelPlayer[]>([]);
  const [submissions, setSubmissions] = useState<DuelSubmission[]>([]);
  const [joinState, setJoinState] = useState<'loading' | 'joined' | 'full' | 'not_found' | 'error'>(
    'loading',
  );
  const [joinRetryTick, setJoinRetryTick] = useState(0);
  const [copied, setCopied] = useState(false);
  const [iframeBooted, setIframeBooted] = useState(false);
  const [submittingNext, setSubmittingNext] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [manualRevealKey, setManualRevealKey] = useState<string>('');

  // In-session game switcher & live invite modal state
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [switchSelection, setSwitchSelection] = useState<DuelGameSelection | null>(null);
  const [switchingGame, setSwitchingGame] = useState(false);
  const [inviteModalOpen, setInviteModalOpen] = useState(false);

  // Cross-session duel history state (loaded when session is finished)
  const [historyRooms, setHistoryRooms] = useState<DuelRoom[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const roomRef = useRef<DuelRoom | null>(null);
  roomRef.current = room;
  const playersRef = useRef<DuelPlayer[]>([]);
  playersRef.current = players;
  const currentGameSubmissionsRef = useRef<DuelSubmission[]>([]);

  const lastAppliedGameRef = useRef<number>(0);
  const lastAppliedRoundRef = useRef<number>(0);
  const lastAppliedSyncSeqRef = useRef<number>(0);
  const revealedKeysRef = useRef<Set<string>>(new Set());
  const revealedSigByKeyRef = useRef<Map<string, string>>(new Map());
  const submittedKeysRef = useRef<Set<string>>(new Set());
  const pendingXpByKeyRef = useRef<Map<string, PendingXpItem[]>>(new Map());
  const latestRoundXpByKeyRef = useRef<Map<string, number>>(new Map());

  const myUid = profile.uid || '';
  const shareUrl = useMemo(() => buildDuelUrl(roomId), [roomId]);
  const isSignedIn = Boolean(profile.uid && !profile.isGuest);

  // Join duel session once authenticated
  useEffect(() => {
    if (!authReady || !roomId) return;
    if (!profile.uid || profile.isGuest) return;

    let cancelled = false;
    setJoinState('loading');

    void joinDuelSession(roomId, {
      uid: profile.uid,
      displayName: profile.displayName,
    })
      .then((res) => {
        if (cancelled) return;
        if (res.status === 'not_found') {
          setJoinState('not_found');
          return;
        }
        if (res.status === 'full') {
          setRoom(res.room);
          setJoinState('full');
          return;
        }
        setRoom(res.room);
        setJoinState('joined');
        lastAppliedGameRef.current = res.room.gameIndex;
        lastAppliedRoundRef.current = res.room.currentRound;
        const initGameEvents = parseDuelSyncLog(res.room.syncLog, res.room.gameIndex);
        lastAppliedSyncSeqRef.current =
          initGameEvents.length > 0 ? initGameEvents[0].seq - 1 : res.room.syncSeq;
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Error joining duel session:', err);
        setJoinState('error');
      });

    return () => {
      cancelled = true;
    };
  }, [authReady, roomId, profile.uid, profile.isGuest, profile.displayName, joinRetryTick]);

  // Subscribe to real-time room, players & submissions once joined
  useEffect(() => {
    if (joinState !== 'joined' || !roomId) return;

    const unsubRoom = subscribeDuelRoom(
      roomId,
      (nextRoom) => setRoom(nextRoom),
      () => setJoinState('not_found'),
      (err) => console.error('Duel room listener error:', err),
    );

    const unsubPlayers = subscribeDuelPlayers(
      roomId,
      (nextPlayers) => setPlayers(nextPlayers),
      (err) => console.error('Duel players listener error:', err),
    );

    const unsubSubs = subscribeDuelSubmissions(
      roomId,
      (items) => setSubmissions(items),
      (err) => console.error('Duel submissions listener error:', err),
    );

    return () => {
      unsubRoom();
      unsubPlayers();
      unsubSubs();
    };
  }, [joinState, roomId]);

  const currentGameIndex = room?.gameIndex ?? 0;
  const currentRound = room?.currentRound ?? 0;
  const roundKey = `${currentGameIndex}:${currentRound}`;

  // Effective player list (merges live players subcollection with room.participantUids fallback)
  const activePlayers = useMemo<DuelPlayer[]>(() => {
    if (!room) return players;
    const byUid = new Map<string, DuelPlayer>();
    for (const p of players) {
      byUid.set(p.uid, p);
    }
    const ordered: DuelPlayer[] = [];
    for (const uid of room.participantUids) {
      const existing = byUid.get(uid);
      if (existing) {
        ordered.push(existing);
      } else {
        ordered.push({
          roomId: room.id,
          uid,
          displayName: room.playerNames[uid] || 'Studierende',
          gameIndex: room.gameIndex,
          currentGameScore: 0,
          currentGameAnswered: 0,
          readyGameIndex: -1,
          readyRound: -1,
          sessionTotalScore: 0,
        });
      }
    }
    for (const p of players) {
      if (!room.participantUids.includes(p.uid)) {
        ordered.push(p);
      }
    }
    return ordered;
  }, [room, players]);

  const myPlayer = useMemo(
    () => activePlayers.find((p) => p.uid === myUid) ?? null,
    [activePlayers, myUid],
  );

  const currentGameSubmissions = useMemo(
    () => submissions.filter((s) => s.gameIndex === currentGameIndex),
    [submissions, currentGameIndex],
  );
  currentGameSubmissionsRef.current = currentGameSubmissions;

  const currentRoundSubs = useMemo(
    () => currentGameSubmissions.filter((s) => s.roundIndex === currentRound),
    [currentGameSubmissions, currentRound],
  );

  const subByUid = useMemo(() => {
    const map = new Map<string, DuelSubmission>();
    for (const s of currentRoundSubs) {
      map.set(s.uid, s);
    }
    return map;
  }, [currentRoundSubs]);

  const mySub = myUid ? (subByUid.get(myUid) ?? null) : null;

  const allPlayersAnswered = useMemo(() => {
    if (activePlayers.length < 2) return false;
    return activePlayers.every((p) => subByUid.has(p.uid));
  }, [activePlayers, subByUid]);

  const isRevealed =
    allPlayersAnswered || (manualRevealKey === roundKey && Boolean(mySub) && currentRoundSubs.length >= 2);

  const readyPlayersCount = useMemo(
    () =>
      activePlayers.filter((p) => isPlayerReadyForNext(p, currentGameIndex, currentRound)).length,
    [activePlayers, currentGameIndex, currentRound],
  );

  const myReady = myPlayer
    ? isPlayerReadyForNext(myPlayer, currentGameIndex, currentRound)
    : false;

  const completedRoundsInCurrentGame = useMemo(() => {
    const minPlayers = Math.max(2, activePlayers.length);
    const byRound = new Map<number, Set<string>>();
    for (const s of currentGameSubmissions) {
      const set = byRound.get(s.roundIndex) ?? new Set<string>();
      set.add(s.uid);
      byRound.set(s.roundIndex, set);
    }
    let count = 0;
    byRound.forEach((set) => {
      if (set.size >= Math.min(2, minPlayers)) count++;
    });
    return count;
  }, [currentGameSubmissions, activePlayers.length]);

  const flushQueuedXpForKey = useCallback(
    (key: string) => {
      const queued = pendingXpByKeyRef.current.get(key);
      if (!queued || queued.length === 0) return;
      pendingXpByKeyRef.current.delete(key);
      for (const item of queued) {
        awardDirectXp(item.moduleId, item.xp, item.reason || 'Duell-Runde', {
          correctDelta: item.correctDelta,
          casesDelta: item.casesDelta,
        });
      }
    },
    [awardDirectXp],
  );

  const flushAllQueuedXp = useCallback(() => {
    const keys = Array.from(pendingXpByKeyRef.current.keys());
    for (const k of keys) {
      flushQueuedXpForKey(k);
    }
  }, [flushQueuedXpForKey]);

  // Reset per-game iframe tracking whenever room.gameIndex increments (in-session game switch!)
  useEffect(() => {
    if (!room) return;
    if (room.gameIndex !== lastAppliedGameRef.current) {
      flushAllQueuedXp();
      lastAppliedGameRef.current = room.gameIndex;
      lastAppliedRoundRef.current = room.currentRound;
      const gameEvents = parseDuelSyncLog(room.syncLog, room.gameIndex);
      lastAppliedSyncSeqRef.current =
        gameEvents.length > 0 ? gameEvents[0].seq - 1 : room.syncSeq;
      setManualRevealKey('');
      setSubmittingNext(false);
      setIframeBooted(false);
      setSwitcherOpen(false);
      pushToast({
        title: 'Spiel gewechselt',
        detail: `${room.gameTitle} – Punkte starten bei 0.`,
        tone: 'info',
      });
    }
  }, [
    room?.gameIndex,
    room?.currentRound,
    room?.syncSeq,
    room?.syncLog,
    room?.gameTitle,
    room,
    flushAllQueuedXp,
    pushToast,
  ]);

  // Safety boot timer whenever iframe mounts/reloads for a new game
  useEffect(() => {
    if (joinState !== 'joined' || room?.status === 'finished') return;
    const t = window.setTimeout(() => setIframeBooted(true), 800);
    return () => window.clearTimeout(t);
  }, [joinState, currentGameIndex, room?.status]);

  // Synchronized reveal in iframe (in-option / connection / Freitext overlays) & XP release
  useEffect(() => {
    if (!room || !isRevealed) return;

    const revealSubmissions = activePlayers
      .map((p) => {
        const sub = subByUid.get(p.uid);
        if (!sub) return null;
        return {
          uid: p.uid,
          displayName: p.displayName,
          isMe: p.uid === myUid,
          answerSummary: sub.answerSummary,
          answerKind: sub.answerKind,
          detailJson: sub.detailJson,
          optionIndex: sub.optionIndex,
          verdict: sub.verdict,
          points: sub.points,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const revealSig = revealSubmissions
      .map(
        (s) =>
          `${s.uid}|${s.verdict}|${s.points}|${s.optionIndex}|${s.answerKind}|${s.detailJson}|${s.answerSummary}`,
      )
      .join('||');
    if (revealedSigByKeyRef.current.get(roundKey) === revealSig) return;
    revealedSigByKeyRef.current.set(roundKey, revealSig);

    if (!revealedKeysRef.current.has(roundKey)) {
      revealedKeysRef.current.add(roundKey);
      flushQueuedXpForKey(roundKey);
    }

    try {
      iframeRef.current?.contentWindow?.postMessage(
        {
          type: 'PSYCHDLE_DUEL_REVEAL',
          moduleId: room.moduleId,
          gameIndex: currentGameIndex,
          roundIndex: currentRound,
          submissions: revealSubmissions,
        },
        window.location.origin,
      );
    } catch {
      // Ignore cross-frame timing errors
    }
  }, [
    room,
    isRevealed,
    roundKey,
    currentGameIndex,
    currentRound,
    currentRoundSubs,
    activePlayers,
    subByUid,
    myUid,
    flushQueuedXpForKey,
  ]);

  // Keep subtle non-blocking waiting pill synced for N players
  useEffect(() => {
    if (!room) return;
    const waitingPlayers = activePlayers.filter((p) => !subByUid.has(p.uid));
    let statusText = '';
    if (activePlayers.length < 2) {
      statusText = 'Warte auf Mitspieler:innen…';
    } else if (waitingPlayers.length === 0) {
      statusText = 'Alle haben geantwortet – Auflösung…';
    } else {
      const names = waitingPlayers
        .slice(0, 2)
        .map((p) => p.displayName)
        .join(', ');
      const extra = waitingPlayers.length > 2 ? ` +${waitingPlayers.length - 2}` : '';
      statusText = `Warte auf ${names}${extra} (${currentRoundSubs.length}/${activePlayers.length})`;
    }

    try {
      iframeRef.current?.contentWindow?.postMessage(
        {
          type: 'PSYCHDLE_DUEL_STATUS',
          moduleId: room.moduleId,
          roundIndex: currentRound,
          statusText,
          answeredCount: currentRoundSubs.length,
          totalPlayers: activePlayers.length,
          allAnswered: isRevealed,
        },
        window.location.origin,
      );
    } catch {
      // Ignore timing errors
    }
  }, [room, activePlayers, subByUid, currentRound, currentRoundSubs.length, isRevealed]);

  // Host tie-breaker: advance round automatically as soon as ALL joined players clicked «Nächste Frage»
  const autoAdvancingKeyRef = useRef<string>('');
  useEffect(() => {
    if (!room || room.status === 'finished') return;
    if (room.hostUid !== myUid) return;
    if (activePlayers.length < 2) return;
    if (readyPlayersCount >= activePlayers.length) {
      if (autoAdvancingKeyRef.current === roundKey) return;
      autoAdvancingKeyRef.current = roundKey;
      void advanceDuelRound(room.id, room.currentRound).catch(() => {
        autoAdvancingKeyRef.current = '';
      });
    }
  }, [room, myUid, activePlayers.length, readyPlayersCount, roundKey]);

  // Sync shuffle / skip / prev / dropdown-select / psort actions AND round advances cleanly (lossless replay)
  useEffect(() => {
    if (!room || !iframeBooted) return;
    if (room.gameIndex !== lastAppliedGameRef.current) return;

    // Priority 1: Synchronized navigation / filter / shuffle events (replays ALL missed seq entries in exact order)
    if (room.syncSeq > lastAppliedSyncSeqRef.current) {
      const logEvents = parseDuelSyncLog(room.syncLog, room.gameIndex).filter(
        (ev) => ev.seq > lastAppliedSyncSeqRef.current,
      );
      let missedEvents: DuelSyncEvent[] = logEvents;
      if (missedEvents.length === 0 && room.syncAction) {
        missedEvents = [
          {
            gameIndex: room.gameIndex,
            seq: room.syncSeq,
            action: room.syncAction,
            seed: room.syncSeed,
            target: room.syncTarget || '',
          },
        ];
      }

      lastAppliedSyncSeqRef.current = room.syncSeq;
      lastAppliedRoundRef.current = room.currentRound;

      if (missedEvents.length > 0) {
        const lastEv = missedEvents[missedEvents.length - 1];
        setSubmittingNext(false);
        setManualRevealKey('');
        flushAllQueuedXp();
        try {
          iframeRef.current?.contentWindow?.postMessage(
            {
              type: 'PSYCHDLE_DUEL_SYNC_ACTION',
              moduleId: room.moduleId,
              events: missedEvents.map((ev) => ({
                seq: ev.seq,
                action: ev.action,
                syncSeed: ev.seed,
                target: ev.target,
              })),
              action: lastEv.action,
              syncSeed: lastEv.seed,
              target: lastEv.target,
              roundIndex: room.currentRound,
            },
            window.location.origin,
          );
        } catch {
          // Ignore timing errors
        }
        if (room.syncActorName && room.syncActorName !== profile.displayName) {
          const actionLabel =
            lastEv.action === 'shuffle'
              ? 'hat die Reihenfolge gemischt.'
              : lastEv.action === 'skip'
                ? missedEvents.length > 1
                  ? `hat ${missedEvents.length} Fragen übersprungen.`
                  : 'hat die Frage übersprungen.'
                : lastEv.action === 'prev'
                  ? 'ist eine Frage zurückgegangen.'
                  : 'hat die Auswahl angepasst.';
          pushToast({
            title: `${room.syncActorName} ${actionLabel}`,
            tone: 'info',
          });
        }
        return;
      }
    }

    // Priority 2: Standard round advance after reveal
    if (room.currentRound > lastAppliedRoundRef.current) {
      lastAppliedRoundRef.current = room.currentRound;
      setSubmittingNext(false);
      setManualRevealKey('');
      try {
        iframeRef.current?.contentWindow?.postMessage(
          {
            type: 'PSYCHDLE_DUEL_ADVANCE',
            moduleId: room.moduleId,
            roundIndex: room.currentRound,
          },
          window.location.origin,
        );
      } catch {
        // Ignore timing errors
      }
    }
  }, [
    iframeBooted,
    room?.syncSeq,
    room?.syncAction,
    room?.syncSeed,
    room?.syncTarget,
    room?.syncLog,
    room?.syncActorName,
    room?.currentRound,
    room?.gameIndex,
    room?.moduleId,
    room,
    profile.displayName,
    flushAllQueuedXp,
    pushToast,
  ]);

  // Flush queued XP & load cross-session history when session finishes
  useEffect(() => {
    if (room?.status !== 'finished') return;
    flushAllQueuedXp();
    if (!myUid) return;

    let cancelled = false;
    setHistoryLoading(true);
    void fetchDuelHistoryForUser(myUid)
      .then((list) => {
        if (!cancelled) setHistoryRooms(list);
      })
      .catch(() => {
        if (!cancelled) setHistoryRooms([]);
      })
      .finally(() => {
        if (!cancelled) setHistoryLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [room?.status, myUid, flushAllQueuedXp]);

  const handleReadyNext = useCallback(async () => {
    const curRoom = roomRef.current;
    if (!curRoom || !myUid || submittingNext || !isRevealed) return;
    setSubmittingNext(true);
    try {
      await markPlayerReadyForNext({
        roomId: curRoom.id,
        uid: myUid,
        gameIndex: curRoom.gameIndex,
        roundIndex: curRoom.currentRound,
      });
      // If everyone else was already ready, advance immediately without waiting for host round-trip
      const othersReady = activePlayers
        .filter((p) => p.uid !== myUid)
        .every((p) => isPlayerReadyForNext(p, curRoom.gameIndex, curRoom.currentRound));
      if (othersReady && activePlayers.length >= 2) {
        await advanceDuelRound(curRoom.id, curRoom.currentRound);
      }
    } catch (err) {
      console.error('Failed to mark ready for next round:', err);
      setSubmittingNext(false);
    }
  }, [myUid, submittingNext, isRevealed, activePlayers]);

  const handleForceAdvance = useCallback(async () => {
    const curRoom = roomRef.current;
    if (!curRoom || curRoom.status === 'finished') return;
    try {
      await advanceDuelRound(curRoom.id, curRoom.currentRound);
    } catch (err) {
      console.error('Failed to advance duel round:', err);
    }
  }, []);

  // Listen to messages from the isolated duel game iframe
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;
      const curRoom = roomRef.current;
      if (!curRoom) return;

      if (data.type === 'PSYCHDLE_BOOT_READY' && data.moduleId === curRoom.moduleId) {
        setIframeBooted(true);
      }

      if (
        data.type === 'PSYCHDLE_AWARD_XP' &&
        data.moduleId === curRoom.moduleId &&
        typeof data.xp === 'number' &&
        data.xp > 0
      ) {
        const key = `${curRoom.gameIndex}:${curRoom.currentRound}`;
        latestRoundXpByKeyRef.current.set(
          key,
          (latestRoundXpByKeyRef.current.get(key) ?? 0) + Math.round(data.xp),
        );
        const item: PendingXpItem = {
          moduleId: curRoom.moduleId,
          xp: data.xp,
          reason: typeof data.reason === 'string' ? data.reason : 'Duell-Runde',
          correctDelta: typeof data.correctDelta === 'number' ? data.correctDelta : 0,
          casesDelta: typeof data.casesDelta === 'number' ? data.casesDelta : 0,
        };
        if (revealedKeysRef.current.has(key) || curRoom.status === 'finished') {
          awardDirectXp(item.moduleId, item.xp, item.reason, {
            correctDelta: item.correctDelta,
            casesDelta: item.casesDelta,
          });
        } else {
          const list = pendingXpByKeyRef.current.get(key) ?? [];
          list.push(item);
          pendingXpByKeyRef.current.set(key, list);
        }
      }

      if (
        data.type === 'PSYCHDLE_DUEL_ANSWER' &&
        data.moduleId === curRoom.moduleId &&
        profile.uid
      ) {
        const key = `${curRoom.gameIndex}:${curRoom.currentRound}`;
        if (submittedKeysRef.current.has(key)) return;
        submittedKeysRef.current.add(key);

        const verdict: DuelVerdict =
          data.verdict === 'correct' || data.verdict === 'partial' ? data.verdict : 'wrong';
        const points =
          typeof data.points === 'number' && Number.isFinite(data.points)
            ? Math.max(0, Math.min(10, data.points))
            : verdict === 'correct'
              ? 1
              : verdict === 'partial'
                ? 0.5
                : 0;
        const answerSummary =
          typeof data.answerSummary === 'string' && data.answerSummary.trim()
            ? data.answerSummary.trim()
            : 'Antwort eingereicht';
        const answerKind: DuelAnswerKind =
          data.answerKind === 'mc' ||
          data.answerKind === 'freetext' ||
          data.answerKind === 'connect'
            ? data.answerKind
            : 'other';
        const detailJson =
          typeof data.detailJson === 'string' ? data.detailJson.slice(0, 1600) : '';
        const optionIndex =
          typeof data.optionIndex === 'number' && Number.isInteger(data.optionIndex)
            ? Math.max(-1, Math.min(30, data.optionIndex))
            : -1;
        const xpEarned =
          typeof data.xpEarned === 'number' && data.xpEarned > 0
            ? Math.round(data.xpEarned)
            : (latestRoundXpByKeyRef.current.get(key) ?? 0);

        const prevPlayer =
          playersRef.current.find((p) => p.uid === profile.uid) ?? null;

        void submitDuelAnswer({
          roomId: curRoom.id,
          gameIndex: curRoom.gameIndex,
          roundIndex: curRoom.currentRound,
          uid: profile.uid,
          displayName: profile.displayName,
          answerSummary,
          answerKind,
          detailJson,
          optionIndex,
          verdict,
          points,
          xpEarned,
          prevPlayer,
        }).catch((err) => {
          console.error('Failed to submit duel answer:', err);
          submittedKeysRef.current.delete(key);
          pushToast({
            title: 'Übertragung fehlgeschlagen',
            detail: 'Bitte versuche es erneut.',
            tone: 'info',
          });
        });
      }

      if (
        data.type === 'PSYCHDLE_DUEL_OVERRIDE' &&
        data.moduleId === curRoom.moduleId &&
        curRoom.status !== 'finished' &&
        profile.uid
      ) {
        const prevSub =
          currentGameSubmissionsRef.current.find(
            (s) => s.roundIndex === curRoom.currentRound && s.uid === profile.uid,
          ) ?? null;
        if (prevSub) {
          const nextVerdict: DuelVerdict =
            data.verdict === 'correct' || data.verdict === 'partial' ? data.verdict : 'wrong';
          const nextPoints =
            typeof data.points === 'number' && Number.isFinite(data.points)
              ? Math.max(0, Math.min(10, data.points))
              : nextVerdict === 'correct'
                ? 1
                : nextVerdict === 'partial'
                  ? 0.5
                  : 0;
          const prevPlayer =
            playersRef.current.find((p) => p.uid === profile.uid) ?? null;
          void updateDuelSubmissionVerdict({
            roomId: curRoom.id,
            gameIndex: curRoom.gameIndex,
            roundIndex: curRoom.currentRound,
            uid: profile.uid,
            prevSubmission: prevSub,
            prevPlayer,
            verdict: nextVerdict,
            points: nextPoints,
          }).catch((err) => {
            console.error('Failed to update duel self-rating:', err);
          });
        }
      }

      if (
        data.type === 'PSYCHDLE_DUEL_ACTION' &&
        data.moduleId === curRoom.moduleId &&
        curRoom.status !== 'finished' &&
        (data.action === 'shuffle' ||
          data.action === 'skip' ||
          data.action === 'prev' ||
          data.action === 'select' ||
          data.action === 'psort')
      ) {
        void triggerDuelSyncAction({
          room: curRoom,
          action: data.action,
          target: typeof data.target === 'string' ? data.target : '',
          actorName: profile.displayName,
        }).catch((err) => {
          console.error('Failed to sync duel action:', err);
        });
      }

      if (
        data.type === 'PSYCHDLE_DUEL_CHANGE_SUBMODE' &&
        data.moduleId === curRoom.moduleId &&
        curRoom.status !== 'finished' &&
        typeof data.subMode === 'string' &&
        data.subMode.trim().length > 0
      ) {
        const nextSubMode = data.subMode.trim().slice(0, 60);
        if (nextSubMode !== (curRoom.subMode || '')) {
          void switchDuelGame({
            room: curRoom,
            nextGame: {
              moduleId: curRoom.moduleId,
              tabId: curRoom.tabId,
              subIndex: curRoom.subIndex,
              subMode: nextSubMode,
              gameTitle: buildDuelGameTitle(
                curRoom.moduleId,
                curRoom.tabId,
                curRoom.subIndex,
                nextSubMode,
              ),
            },
            players: playersRef.current,
            currentGameSubmissions: currentGameSubmissionsRef.current,
          }).catch((err) => {
            console.error('Failed to sync duel subMode change:', err);
          });
        }
      }

      if (data.type === 'PSYCHDLE_DUEL_REQUEST_NEXT' && data.moduleId === curRoom.moduleId) {
        void handleReadyNext();
      }

      if (data.type === 'PSYCHDLE_OPEN_SOURCE' && data.moduleId === curRoom.moduleId) {
        const terms = Array.isArray(data.terms)
          ? data.terms.filter((t: unknown): t is string => typeof t === 'string' && t.trim().length > 0)
          : [];
        const preferred =
          typeof data.preferModuleId === 'string' && data.preferModuleId === 'icddle'
            ? ('icddle' as ModuleId)
            : null;
        const targetSourceModule: ModuleId =
          preferred && getModuleSourceCount(curRoom.moduleId) === 0 && getModuleSourceCount(preferred) > 0
            ? preferred
            : curRoom.moduleId;
        const targetSkriptNum =
          typeof data.targetSkriptNum === 'number' && Number.isFinite(data.targetSkriptNum) && data.targetSkriptNum > 0
            ? Math.floor(data.targetSkriptNum)
            : null;
        const targetPage =
          typeof data.targetPage === 'number' && Number.isFinite(data.targetPage) && data.targetPage > 0
            ? Math.floor(data.targetPage)
            : null;
        const targetPageEnd =
          typeof data.targetPageEnd === 'number' && Number.isFinite(data.targetPageEnd) && data.targetPageEnd > 0
            ? Math.floor(data.targetPageEnd)
            : null;
        const targetFileHint =
          typeof data.targetFileHint === 'string' && data.targetFileHint.trim()
            ? data.targetFileHint.trim()
            : null;
        const targetPageCount =
          typeof data.targetPageCount === 'number' && Number.isFinite(data.targetPageCount) && data.targetPageCount > 0
            ? Math.floor(data.targetPageCount)
            : null;
        const pageTarget =
          targetSkriptNum || targetPage || targetFileHint
            ? {
                skriptNum: targetSkriptNum,
                pageStart: targetPage,
                pageEnd: targetPageEnd,
                fileHint: targetFileHint,
                expectedPageCount: targetPageCount,
              }
            : null;

        openSourceLookup({
          moduleId: targetSourceModule,
          query: typeof data.query === 'string' ? data.query : (terms[0] ?? ''),
          terms,
          title: typeof data.title === 'string' ? data.title : undefined,
          pageTarget,
        });
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [
    profile.uid,
    profile.displayName,
    awardDirectXp,
    pushToast,
    handleReadyNext,
    openSourceLookup,
    getModuleSourceCount,
  ]);

  const mod = room ? MODULE_MAP[room.moduleId] : null;

  const duelIframeSrc = useMemo(() => {
    if (!room || !mod) return '';
    const qs = new URLSearchParams();
    qs.set('tab', room.tabId);
    if (room.subIndex >= 0) qs.set('sub', String(room.subIndex));
    if (room.subMode) qs.set('duelSubMode', room.subMode);
    qs.set('duel', '1');
    qs.set('duelSeed', String(room.seed));
    qs.set('duelRoom', room.id);
    qs.set('duelGame', String(room.gameIndex));
    qs.set('v', '114');
    return `${mod.iframeSrc}?${qs.toString()}`;
  }, [
    room?.id,
    room?.gameIndex,
    room?.tabId,
    room?.subIndex,
    room?.subMode,
    room?.seed,
    mod?.iframeSrc,
  ]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleOpenSwitcher = () => {
    if (!room) return;
    setSwitchSelection({
      moduleId: room.moduleId,
      tabId: room.tabId,
      subIndex: room.subIndex,
      subMode: room.subMode,
      gameTitle: buildDuelGameTitle(room.moduleId, room.tabId, room.subIndex, room.subMode),
    });
    setSwitcherOpen(true);
  };

  const handleConfirmSwitchGame = async () => {
    if (!room || !switchSelection || switchingGame) return;
    setSwitchingGame(true);
    try {
      await switchDuelGame({
        room,
        nextGame: switchSelection,
        players: activePlayers,
        currentGameSubmissions,
      });
      setSwitcherOpen(false);
    } catch (err) {
      console.error('Failed to switch duel game:', err);
      pushToast({
        title: 'Spielwechsel fehlgeschlagen',
        detail: 'Bitte versuche es erneut.',
        tone: 'info',
      });
    } finally {
      setSwitchingGame(false);
    }
  };

  const handleFinishSession = async () => {
    if (!room || finishing) return;
    setFinishing(true);
    try {
      if (room.status !== 'finished') {
        await finishDuelSession({
          room,
          players: activePlayers,
          currentGameSubmissions,
        });
      }
    } catch (err) {
      console.error('Failed to finish duel session:', err);
    } finally {
      setFinishing(false);
    }
  };

  // Compute End-of-Session ranking and Head-to-Head Gesamt-History
  const sessionSummary = useMemo(() => {
    if (!room) return null;
    const totals = computeSessionTotalsByUid(room);
    const ranked = room.participantUids
      .map((uid) => ({
        uid,
        name:
          activePlayers.find((p) => p.uid === uid)?.displayName ||
          room.playerNames[uid] ||
          'Studierende',
        totalScore: totals[uid] ?? 0,
      }))
      .sort((a, b) => b.totalScore - a.totalScore);
    const topScore = ranked[0]?.totalScore ?? 0;
    return { ranked, topScore, totals };
  }, [room, activePlayers]);

  const coPlayerHistory = useMemo(() => {
    if (!room || !myUid) return { headToHead: [], sharedSessions: [] as DuelRoom[] };
    const coUids = room.participantUids.filter((u) => u !== myUid);

    // Ensure current finished session is included even if getDocs ran slightly before replication
    const allFinishedMap = new Map<string, DuelRoom>();
    for (const h of historyRooms) {
      allFinishedMap.set(h.id, h);
    }
    if (room.status === 'finished') {
      allFinishedMap.set(room.id, room);
    }
    const allFinished = Array.from(allFinishedMap.values()).sort((a, b) => {
      const ta = a.updatedAt?.toMillis?.() ?? a.createdAt?.toMillis?.() ?? 0;
      const tb = b.updatedAt?.toMillis?.() ?? b.createdAt?.toMillis?.() ?? 0;
      return tb - ta;
    });

    const sharedSessions =
      coUids.length > 0
        ? allFinished.filter((s) => coUids.some((cu) => s.participantUids.includes(cu)))
        : allFinished.filter((s) => s.id === room.id);

    const headToHead = coUids.map((coUid) => {
      const sessionsWithCo = allFinished.filter((s) => s.participantUids.includes(coUid));
      let wins = 0;
      let draws = 0;
      let losses = 0;
      let myTotalPoints = 0;
      let coTotalPoints = 0;
      let totalGames = 0;
      const coName =
        activePlayers.find((p) => p.uid === coUid)?.displayName ||
        room.playerNames[coUid] ||
        'Mitspieler:in';

      for (const s of sessionsWithCo) {
        totalGames += s.completedGames.length;
        const totals = computeSessionTotalsByUid(s);
        const myPts = totals[myUid] ?? 0;
        const coPts = totals[coUid] ?? 0;
        myTotalPoints = Math.round((myTotalPoints + myPts) * 100) / 100;
        coTotalPoints = Math.round((coTotalPoints + coPts) * 100) / 100;
        if (s.completedGames.length > 0) {
          if (myPts > coPts) wins += 1;
          else if (coPts > myPts) losses += 1;
          else draws += 1;
        }
      }

      return {
        coUid,
        coName,
        sessionsCount: sessionsWithCo.length,
        totalGames,
        wins,
        draws,
        losses,
        myTotalPoints,
        coTotalPoints,
      };
    });

    return { headToHead, sharedSessions };
  }, [room, myUid, historyRooms, activePlayers]);

  // Auth gate screen
  if (authReady && !isSignedIn) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[#F8FAFC] p-4 text-slate-900">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EBF4FB] text-[#005A9C]">
            <Swords className="h-6 w-6" />
          </div>
          <h1 className="mt-4 font-display text-xl font-bold text-slate-900">
            Duell-Einladung annehmen
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Melde dich kurz an, um dieser Live-Duell-Session beizutreten. Alle erspielten XP werden
            direkt deinem persönlichen Konto gutgeschrieben.
          </p>
          <div className="mt-5 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#005A9C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377] cursor-pointer"
            >
              Anmelden &amp; Duell beitreten
            </button>
            <button
              type="button"
              onClick={handleExitDuel}
              className="flex min-h-[40px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              Zurück
            </button>
          </div>
        </div>
        <AuthModal />
        <ToastStack />
      </div>
    );
  }

  if (!authReady || joinState === 'loading') {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#F8FAFC] p-4">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 shadow-xs">
          <Loader2 className="h-5 w-5 animate-spin text-[#005A9C]" />
          <span>Duell-Session wird geladen…</span>
        </div>
      </div>
    );
  }

  if (joinState === 'error') {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#F8FAFC] p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs">
          <h1 className="font-display text-lg font-bold text-slate-900">
            Beitritt kurz fehlgeschlagen
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Die Verbindung zur Duell-Session konnte gerade nicht hergestellt werden. Bitte versuche
            es noch einmal.
          </p>
          <div className="mt-5 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setJoinRetryTick((t) => t + 1)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004377] cursor-pointer"
            >
              <span>Erneut versuchen</span>
            </button>
            <button
              type="button"
              onClick={handleExitDuel}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Zurück</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (joinState === 'not_found' || !room || !mod) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#F8FAFC] p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs">
          <h1 className="font-display text-lg font-bold text-slate-900">
            Duell-Session nicht gefunden
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Dieser Duell-Link ist ungültig oder existiert nicht mehr.
          </p>
          <button
            type="button"
            onClick={handleExitDuel}
            className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004377] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Zurück</span>
          </button>
        </div>
      </div>
    );
  }

  if (joinState === 'full') {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#F8FAFC] p-4">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xs">
          <h1 className="font-display text-lg font-bold text-slate-900">
            {room.status === 'finished' ? 'Session bereits beendet' : 'Session bereits voll'}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {room.status === 'finished'
              ? 'Diese Duell-Session wurde bereits abgeschlossen.'
              : `In dieser Session sind bereits alle ${MAX_DUEL_PLAYERS} Plätze belegt.`}
          </p>
          <button
            type="button"
            onClick={handleExitDuel}
            className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#004377] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Zurück</span>
          </button>
        </div>
      </div>
    );
  }

  const canEarlyReveal =
    room.status !== 'finished' &&
    !isRevealed &&
    activePlayers.length >= 3 &&
    Boolean(mySub) &&
    currentRoundSubs.length >= 2;

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-[#F8FAFC] text-[#0F172A]">
      {/* Dedicated Top Duel Session Header Bar (Reiter) */}
      <header className="z-30 shrink-0 border-b border-slate-200 bg-white">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-5">
          {/* Left: Active Game Title + In-Session Game Switcher + Counters */}
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF4FB] text-[#005A9C]">
              <Swords className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm leading-none" aria-hidden="true">
                  {mod.emoji}
                </span>
                <h1
                  title={room.gameTitle}
                  className="max-w-[200px] truncate font-display text-sm font-bold text-slate-900 sm:max-w-[340px] lg:max-w-[480px] xl:max-w-[600px] sm:text-[15px]"
                >
                  {room.gameTitle}
                </h1>
                {room.status !== 'finished' ? (
                  <button
                    type="button"
                    onClick={handleOpenSwitcher}
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#BFDBFE] bg-[#EBF4FB] px-2 py-0.5 text-[11px] font-semibold text-[#005A9C] transition-colors hover:bg-[#005A9C] hover:text-white cursor-pointer"
                  >
                    <Repeat className="h-3 w-3" />
                    <span>Spiel wechseln</span>
                  </button>
                ) : null}
              </div>
              <p className="font-mono-num text-[11px] font-medium text-slate-500">
                Spiel {room.gameIndex + 1} · Runde {currentRound + 1} · Beantwortet:{' '}
                {completedRoundsInCurrentGame} · {activePlayers.length}{' '}
                {activePlayers.length === 1 ? 'Person' : 'Spielende'}
              </p>
            </div>
          </div>

          {/* Center: Live Multi-Player Scoreboard (2 to 12 Players, Per-Game Points Reset on Switch) */}
          <div className="order-3 flex w-full items-center gap-1.5 overflow-x-auto pb-0.5 sm:order-2 sm:w-auto sm:max-w-[54vw] sm:pb-0">
            {activePlayers.map((p) => {
              const isMe = p.uid === myUid;
              const answered = subByUid.has(p.uid);
              const score = getActiveGameScoreForPlayer(p, currentGameIndex);
              return (
                <div
                  key={p.uid}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-2.5 py-1 ${
                    isMe
                      ? 'border-[#BFDBFE] bg-[#EBF4FB]/70'
                      : 'border-slate-200 bg-slate-50/90'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <span className="max-w-[88px] truncate text-xs font-bold text-slate-900">
                        {p.displayName}
                      </span>
                      {isMe ? (
                        <span className="text-[10px] font-semibold text-[#005A9C]">(Du)</span>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-1 text-[10px]">
                      {answered ? (
                        <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3 w-3 shrink-0" />
                          <span>Antwort da</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 text-slate-500">
                          <Clock className="h-3 w-3 shrink-0" />
                          <span>Offen</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <span
                    className={`font-mono-num rounded-lg border bg-white px-2 py-0.5 text-sm font-extrabold ${
                      isMe
                        ? 'border-[#BFDBFE] text-[#005A9C]'
                        : 'border-slate-200 text-slate-800'
                    }`}
                  >
                    {formatScore(score)}
                  </span>
                </div>
              );
            })}

            {activePlayers.length < 2 && room.status !== 'finished' ? (
              <div className="flex shrink-0 items-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500">
                <Users className="h-3.5 w-3.5" />
                <span>Wartet auf Mitspieler:innen…</span>
              </div>
            ) : null}
          </div>

          {/* Right: Reveal / Next / Copy Link / Finish Session */}
          <div className="order-2 flex shrink-0 items-center gap-1.5 sm:order-3 sm:gap-2">
            {canEarlyReveal ? (
              <button
                type="button"
                onClick={() => setManualRevealKey(roundKey)}
                title="Antworten der bisherigen Spielenden jetzt auflösen"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800 transition-colors hover:bg-amber-100 cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Jetzt auflösen</span>
              </button>
            ) : null}

            {isRevealed && room.status !== 'finished' ? (
              <>
                <button
                  type="button"
                  disabled={myReady || submittingNext}
                  onClick={() => void handleReadyNext()}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    myReady
                      ? 'border border-emerald-200 bg-emerald-50 text-emerald-700 cursor-default'
                      : 'bg-[#005A9C] text-white hover:bg-[#004377]'
                  }`}
                >
                  {myReady ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span className="font-mono-num">
                        Bereit ({readyPlayersCount}/{activePlayers.length})
                      </span>
                    </>
                  ) : (
                    <>
                      <span>Nächste Frage</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>
                {myReady &&
                readyPlayersCount < activePlayers.length &&
                activePlayers.length >= 3 ? (
                  <button
                    type="button"
                    onClick={() => void handleForceAdvance()}
                    title="Direkt zur nächsten Frage wechseln"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-600 hover:border-[#005A9C] hover:text-[#005A9C] cursor-pointer"
                  >
                    <span>Alle weiter →</span>
                  </button>
                ) : null}
              </>
            ) : null}

            {room.status !== 'finished' ? (
              <button
                type="button"
                onClick={() => setInviteModalOpen(true)}
                title="Personen direkt live einladen"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#BFDBFE] bg-[#EBF4FB] px-2.5 py-1.5 text-xs font-semibold text-[#005A9C] transition-colors hover:bg-[#005A9C] hover:text-white cursor-pointer"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Einladen</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => void handleCopyLink()}
              title="Session-Link kopieren (beliebig viele Personen bis 12)"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="hidden sm:inline text-emerald-700">Kopiert</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Link</span>
                </>
              )}
            </button>

            {room.status !== 'finished' ? (
              <button
                type="button"
                disabled={finishing}
                onClick={() => void handleFinishSession()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 cursor-pointer"
              >
                <Flag className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Session beenden</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleExitDuel}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                <span>Beenden</span>
              </button>
            )}
          </div>
        </div>

        {/* Invite banner while alone in session */}
        {activePlayers.length < 2 && room.status !== 'finished' ? (
          <div className="border-t border-[#BFDBFE] bg-[#EBF4FB] px-3 py-2 sm:px-5">
            <div className="mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-[#004377]">
              <span className="font-medium">
                Warte auf Mitspieler:innen (2–{MAX_DUEL_PLAYERS} Personen) – lade jemanden direkt
                live ein oder teile den Session-Link:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setInviteModalOpen(true)}
                  className="inline-flex items-center gap-1 rounded-md bg-[#005A9C] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#004377] cursor-pointer"
                >
                  <UserPlus className="h-3 w-3" />
                  <span>Direkt einladen</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyLink()}
                  className="inline-flex items-center gap-1 rounded-md border border-[#BFDBFE] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#005A9C] hover:bg-slate-50 cursor-pointer"
                >
                  {copied ? 'Kopiert ✓' : 'Link kopieren'}
                </button>
              </div>
            </div>
          </div>
        ) : null}

      </header>

      {/* Finished Session View: Multi-Game Summary + Cross-Session Gesamt-History */}
      {room.status === 'finished' && sessionSummary ? (
        <main className="flex-1 overflow-y-auto bg-[#F8FAFC] px-3 py-4 sm:px-5 lg:px-6">
          <div className="grid w-full grid-cols-1 items-start gap-5 xl:grid-cols-12">
            {/* Section 1: Session Overview Across All Played Games */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 xl:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EBF4FB] text-[#005A9C]">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      Duell-Session abgeschlossen
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {room.completedGames.length}{' '}
                      {room.completedGames.length === 1 ? 'Spiel' : 'Spiele'} gespielt ·{' '}
                      {sessionSummary.ranked.length}{' '}
                      {sessionSummary.ranked.length === 1 ? 'Person' : 'Spielende'} · Alle
                      erspielten XP wurden deinem Konto gutgeschrieben.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleExitDuel}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#004377] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Beenden</span>
                </button>
              </div>

              {/* Overall Session Ranking Cards */}
              <div
                className={`mt-4 grid grid-cols-1 gap-3 ${
                  sessionSummary.ranked.length <= 1
                    ? ''
                    : sessionSummary.ranked.length === 2
                      ? 'sm:grid-cols-2'
                      : sessionSummary.ranked.length === 3
                        ? 'sm:grid-cols-3'
                        : 'sm:grid-cols-2 2xl:grid-cols-3'
                }`}
              >
                {sessionSummary.ranked.map((entry, idx) => {
                  const isWinner =
                    sessionSummary.topScore > 0 && entry.totalScore === sessionSummary.topScore;
                  const isMe = entry.uid === myUid;
                  return (
                    <div
                      key={entry.uid}
                      className={`rounded-xl border p-4 ${
                        isWinner
                          ? 'border-emerald-200 bg-emerald-50/70'
                          : isMe
                            ? 'border-[#BFDBFE] bg-[#EBF4FB]/40'
                            : 'border-slate-200 bg-slate-50/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-num text-xs font-bold text-slate-500">
                          #{idx + 1} {isWinner ? '· Sieg' : ''}
                        </span>
                        {isMe ? (
                          <span className="text-[11px] font-semibold text-[#005A9C]">Du</span>
                        ) : null}
                      </div>
                      <p className="mt-1 truncate text-sm font-bold text-slate-900">
                        {entry.name}
                      </p>
                      <p className="mt-1 font-mono-num text-2xl font-extrabold text-slate-900">
                        {formatScore(entry.totalScore)}{' '}
                        <span className="text-xs font-semibold text-slate-500">Pkt. gesamt</span>
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Per-Game Breakdown Table */}
              <div className="mt-5">
                <h3 className="text-sm font-bold text-slate-900">
                  Punkteübersicht aller Spiele dieser Session
                </h3>
                {room.completedGames.length === 0 ? (
                  <p className="mt-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                    In dieser Session wurden noch keine Antworten ausgewertet.
                  </p>
                ) : (
                  <div className="mt-2.5 overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3 py-2.5 font-semibold">Spiel</th>
                          <th className="px-3 py-2.5 font-semibold text-right">Runden</th>
                          {sessionSummary.ranked.map((p) => (
                            <th key={p.uid} className="px-3 py-2.5 font-semibold text-right">
                              {p.name}
                              {p.uid === myUid ? ' (Du)' : ''}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {room.completedGames.map((g, gIdx) => {
                          const gMod = MODULE_MAP[g.moduleId];
                          const maxPts = Math.max(
                            0,
                            ...sessionSummary.ranked.map((p) => g.scores[p.uid]?.score ?? 0),
                          );
                          return (
                            <tr key={`${g.gameIndex}-${gIdx}`} className="hover:bg-slate-50/70">
                              <td className="px-3 py-2.5 font-semibold text-slate-800">
                                <span className="mr-1.5" aria-hidden="true">
                                  {gMod?.emoji ?? '🎯'}
                                </span>
                                {g.gameTitle}
                              </td>
                              <td className="font-mono-num px-3 py-2.5 text-right text-slate-500">
                                {g.roundsPlayed}
                              </td>
                              {sessionSummary.ranked.map((p) => {
                                const pts = g.scores[p.uid]?.score ?? 0;
                                const isRowTop = maxPts > 0 && pts === maxPts;
                                return (
                                  <td
                                    key={p.uid}
                                    className={`font-mono-num px-3 py-2.5 text-right ${
                                      isRowTop
                                        ? 'font-bold text-emerald-700'
                                        : 'font-medium text-slate-700'
                                    }`}
                                  >
                                    {formatScore(pts)}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                        <tr className="border-t-2 border-slate-200 bg-slate-50/80 font-bold">
                          <td className="px-3 py-2.5 text-slate-900">Session-Gesamt</td>
                          <td className="font-mono-num px-3 py-2.5 text-right text-slate-600">
                            {room.completedGames.reduce((acc, g) => acc + g.roundsPlayed, 0)}
                          </td>
                          {sessionSummary.ranked.map((p) => (
                            <td
                              key={p.uid}
                              className="font-mono-num px-3 py-2.5 text-right text-[#005A9C]"
                            >
                              {formatScore(p.totalScore)}
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>

            {/* Section 2: Gesamt-History mit diesen Mitspieler:innen */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 xl:col-span-5">
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <History className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Gesamt-History mit diesen Mitspieler:innen
                  </h3>
                  <p className="text-xs text-slate-500">
                    Alle bisherigen abgeschlossenen Duell-Sessions im direkten Vergleich
                  </p>
                </div>
              </div>

              {historyLoading ? (
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Loader2 className="h-4 w-4 animate-spin text-[#005A9C]" />
                  <span>Duell-History wird geladen…</span>
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  {/* Head-to-Head Summary Cards per Co-Player */}
                  {coPlayerHistory.headToHead.length > 0 ? (
                    <div
                      className={`grid grid-cols-1 gap-3 ${
                        coPlayerHistory.headToHead.length === 1 ? '' : 'sm:grid-cols-2'
                      }`}
                    >
                      {coPlayerHistory.headToHead.map((h2h) => (
                        <div
                          key={h2h.coUid}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-sm font-bold text-slate-900">
                              Du vs. {h2h.coName}
                            </p>
                            <span className="font-mono-num text-[11px] font-semibold text-slate-500">
                              {h2h.sessionsCount}{' '}
                              {h2h.sessionsCount === 1 ? 'Session' : 'Sessions'} · {h2h.totalGames}{' '}
                              {h2h.totalGames === 1 ? 'Spiel' : 'Spiele'}
                            </span>
                          </div>
                          <div className="mt-2.5 flex items-baseline justify-between gap-3">
                            <div className="font-mono-num text-xs font-semibold text-slate-700">
                              <span className="text-emerald-700">{h2h.wins} S</span>
                              {' · '}
                              <span className="text-slate-500">{h2h.draws} U</span>
                              {' · '}
                              <span className="text-rose-700">{h2h.losses} N</span>
                            </div>
                            <div className="font-mono-num text-sm font-extrabold text-[#005A9C]">
                              {formatScore(h2h.myTotalPoints)} : {formatScore(h2h.coTotalPoints)}{' '}
                              <span className="text-[11px] font-medium text-slate-500">Pkt.</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">
                      Noch keine gemeinsamen Sessions mit anderen Personen aufgezeichnet.
                    </p>
                  )}

                  {/* Chronological Past Sessions List */}
                  {coPlayerHistory.sharedSessions.length > 0 ? (
                    <div className="space-y-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Session-Verlauf ({coPlayerHistory.sharedSessions.length})
                      </h4>
                      <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
                        {coPlayerHistory.sharedSessions.map((s) => {
                          const totals = computeSessionTotalsByUid(s);
                          const isCurrent = s.id === room.id;
                          return (
                            <div
                              key={s.id}
                              className="flex flex-col gap-2 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between"
                            >
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono-num text-xs font-semibold text-slate-700">
                                    {formatSessionDate(s)}
                                  </span>
                                  {isCurrent ? (
                                    <span className="rounded-md bg-[#EBF4FB] px-1.5 py-0.5 text-[10px] font-bold text-[#005A9C]">
                                      Aktuelle Session
                                    </span>
                                  ) : null}
                                  <span className="text-[11px] text-slate-500">
                                    {s.completedGames.length}{' '}
                                    {s.completedGames.length === 1 ? 'Spiel' : 'Spiele'}
                                  </span>
                                </div>
                                {s.completedGames.length > 0 ? (
                                  <p className="mt-0.5 truncate text-xs text-slate-500">
                                    {s.completedGames.map((g) => g.gameTitle).join(' · ')}
                                  </p>
                                ) : null}
                              </div>
                              <div className="flex shrink-0 flex-wrap items-center gap-2">
                                {s.participantUids.map((uid) => (
                                  <span
                                    key={`${s.id}-${uid}`}
                                    className={`font-mono-num inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-xs ${
                                      uid === myUid
                                        ? 'border-[#BFDBFE] bg-[#EBF4FB]/60 font-bold text-[#005A9C]'
                                        : 'border-slate-200 bg-slate-50 font-semibold text-slate-700'
                                    }`}
                                  >
                                    <span className="max-w-[90px] truncate font-sans">
                                      {uid === myUid
                                        ? 'Du'
                                        : s.playerNames[uid] || 'Mitspieler:in'}
                                    </span>
                                    <span>{formatScore(totals[uid] ?? 0)}</span>
                                  </span>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              )}
            </section>
          </div>
        </main>
      ) : (
        /* Isolated Single-Game Viewport (re-mounted cleanly when gameIndex switches) */
        <main className="relative min-h-0 flex-1 overflow-hidden bg-[#F8FAFC]">
          <iframe
            key={`${room.id}-${room.gameIndex}`}
            ref={iframeRef}
            src={duelIframeSrc}
            title={`Duell: ${room.gameTitle}`}
            style={{ width: '1px', minWidth: '100%', maxWidth: '100%' }}
            className={`h-full w-full border-0 bg-[#F8FAFC] transition-opacity duration-150 ${
              iframeBooted ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </main>
      )}

      {/* In-Session Game Switcher Modal */}
      {switcherOpen && switchSelection ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="duel-switch-title"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget && !switchingGame) setSwitcherOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF4FB] text-[#005A9C]">
                  <Repeat className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 id="duel-switch-title" className="text-base font-bold text-slate-900">
                    Spiel in dieser Session wechseln
                  </h2>
                  <p className="text-xs text-slate-500">
                    Bisherige Punkte werden gespeichert – im neuen Spiel starten alle wieder bei 0.
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={switchingGame}
                onClick={() => setSwitcherOpen(false)}
                aria-label="Schliessen"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <DuelGamePicker value={switchSelection} onChange={setSwitchSelection} />
            </div>

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-slate-100 pt-3.5">
              <button
                type="button"
                disabled={switchingGame}
                onClick={() => setSwitcherOpen(false)}
                className="min-h-[40px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Abbrechen
              </button>
              <button
                type="button"
                disabled={switchingGame}
                onClick={() => void handleConfirmSwitchGame()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#004377] disabled:opacity-60 cursor-pointer"
              >
                {switchingGame ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Wechselt…</span>
                  </>
                ) : (
                  <>
                    <Repeat className="h-3.5 w-3.5" />
                    <span>Für alle wechseln</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Live User Invite Modal */}
      {inviteModalOpen && room.status !== 'finished' ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="duel-invite-modal-title"
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) setInviteModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EBF4FB] text-[#005A9C]">
                  <UserPlus className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h2 id="duel-invite-modal-title" className="text-base font-bold text-slate-900">
                    Personen direkt einladen
                  </h2>
                  <p className="text-xs text-slate-500">
                    Online-Benutzer:innen erhalten sofort ein Einladungs-Popup.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInviteModalOpen(false)}
                aria-label="Schliessen"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <DuelInvitePanel
                roomId={room.id}
                gameTitle={room.gameTitle}
                moduleId={room.moduleId}
                participantUids={room.participantUids}
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#005A9C] hover:text-[#005A9C] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Link kopiert</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Link kopieren</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setInviteModalOpen(false)}
                className="min-h-[36px] rounded-lg bg-[#005A9C] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#004377] cursor-pointer"
              >
                Fertig
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <AuthModal />
      <LevelUpModal />
      <BadgeUnlockModal />
      <ToastStack />
    </div>
  );
}
