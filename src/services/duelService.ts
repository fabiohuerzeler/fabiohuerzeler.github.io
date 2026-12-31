import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type DocumentData,
  type QuerySnapshot,
  type Timestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import { OperationType, db, handleFirestoreError } from '../firebase';
import type { ModuleId } from '../types/platform';

export type DuelStatus = 'waiting' | 'active' | 'finished';
export type DuelVerdict = 'correct' | 'partial' | 'wrong';
export type DuelAnswerKind = 'mc' | 'freetext' | 'connect' | 'other';
export type DuelSyncAction = '' | 'shuffle' | 'skip' | 'prev' | 'select' | 'psort';

export interface DuelSyncEvent {
  gameIndex: number;
  seq: number;
  action: Exclude<DuelSyncAction, ''>;
  seed: number;
  target: string;
}

export interface CompletedDuelGamePlayerScore {
  name: string;
  score: number;
  answered: number;
}

export interface CompletedDuelGame {
  gameIndex: number;
  moduleId: ModuleId;
  tabId: string;
  subIndex: number;
  gameTitle: string;
  roundsPlayed: number;
  scores: Record<string, CompletedDuelGamePlayerScore>;
}

export interface DuelRoom {
  id: string;
  hostUid: string;
  status: DuelStatus;
  participantUids: string[];
  playerNames: Record<string, string>;
  gameIndex: number;
  moduleId: ModuleId;
  tabId: string;
  subIndex: number;
  subMode: string;
  gameTitle: string;
  seed: number;
  currentRound: number;
  syncSeq: number;
  syncAction: DuelSyncAction;
  syncSeed: number;
  syncTarget: string;
  syncLog: string[];
  syncActorName: string;
  completedGames: CompletedDuelGame[];
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface DuelPlayer {
  roomId: string;
  uid: string;
  displayName: string;
  gameIndex: number;
  currentGameScore: number;
  currentGameAnswered: number;
  readyGameIndex: number;
  readyRound: number;
  sessionTotalScore: number;
  joinedAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface DuelSubmission {
  id: string;
  roomId: string;
  gameIndex: number;
  roundIndex: number;
  uid: string;
  displayName: string;
  answerSummary: string;
  answerKind: DuelAnswerKind;
  detailJson: string;
  optionIndex: number;
  verdict: DuelVerdict;
  points: number;
  xpEarned: number;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface InvitableUser {
  uid: string;
  displayName: string;
  isOnline: boolean;
  lastSeenMs: number;
}

export interface DuelInvite {
  id: string;
  roomId: string;
  fromUid: string;
  fromName: string;
  toUid: string;
  gameTitle: string;
  moduleId: ModuleId;
  status: 'pending' | 'accepted' | 'declined';
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface DuelGameSelection {
  moduleId: ModuleId;
  tabId: string;
  subIndex: number;
  subMode?: string;
  gameTitle: string;
}

export interface CreateDuelSessionParams extends DuelGameSelection {
  hostUid: string;
  hostName: string;
}

export interface CreateDuelSessionResult {
  roomId: string;
  url: string;
  seed: number;
}

export type JoinDuelResult =
  | { status: 'joined'; room: DuelRoom }
  | { status: 'full'; room: DuelRoom }
  | { status: 'not_found' };

export const MAX_DUEL_PLAYERS = 12;
export const MAX_COMPLETED_GAMES = 30;
const ONLINE_WINDOW_MS = 2.5 * 60 * 1000;
const INVITE_TTL_MS = 30 * 60 * 1000;

const ROOM_ID_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';

export function sanitizeDuelDisplayName(candidate: string | null | undefined): string {
  const cleaned = (candidate || '')
    .replace(/[^a-zA-Z0-9äöüÄÖÜß._\- ]/g, '')
    .trim()
    .slice(0, 24);
  return cleaned.length >= 2 ? cleaned : 'Studierende';
}

export function generateDuelRoomId(length = 10): string {
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < length; i++) {
      arr[i] = Math.floor(Math.random() * 0xffffffff);
    }
  }
  let out = '';
  for (let i = 0; i < length; i++) {
    out += ROOM_ID_ALPHABET[arr[i] % ROOM_ID_ALPHABET.length];
  }
  return out;
}

export function generateDuelSeed(): number {
  const arr = new Uint32Array(1);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    return (arr[0] % 2147400000) + 10000;
  }
  return Math.floor(Math.random() * 2147400000) + 10000;
}

export function buildDuelUrl(roomId: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}/duell/${encodeURIComponent(roomId)}`;
}

function normalizeTabId(raw: string): string {
  const cleaned = String(raw || '')
    .replace(/[^a-zA-Z0-9_\-]/g, '')
    .slice(0, 60);
  return cleaned || 'tab1';
}

function normalizeSubMode(raw?: string | null): string {
  return String(raw || '')
    .replace(/[^a-zA-Z0-9_\-:]/g, '')
    .slice(0, 60);
}

function roundScore(val: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.round(Math.max(0, val) * 100) / 100;
}

function parseCompletedGames(raw: unknown): CompletedDuelGame[] {
  if (!Array.isArray(raw)) return [];
  const out: CompletedDuelGame[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const rawScores =
      obj.scores && typeof obj.scores === 'object'
        ? (obj.scores as Record<string, unknown>)
        : {};
    const scores: Record<string, CompletedDuelGamePlayerScore> = {};
    for (const [uid, entry] of Object.entries(rawScores)) {
      if (!entry || typeof entry !== 'object') continue;
      const e = entry as Record<string, unknown>;
      scores[uid] = {
        name: typeof e.name === 'string' && e.name.trim() ? e.name.trim() : 'Studierende',
        score: typeof e.score === 'number' ? roundScore(e.score) : 0,
        answered: typeof e.answered === 'number' ? Math.max(0, Math.trunc(e.answered)) : 0,
      };
    }
    out.push({
      gameIndex:
        typeof obj.gameIndex === 'number' ? Math.max(0, Math.trunc(obj.gameIndex)) : out.length,
      moduleId: (typeof obj.moduleId === 'string' ? obj.moduleId : 'amdpdle') as ModuleId,
      tabId: typeof obj.tabId === 'string' ? obj.tabId : 'tab1',
      subIndex: typeof obj.subIndex === 'number' ? Math.trunc(obj.subIndex) : -1,
      gameTitle: typeof obj.gameTitle === 'string' ? obj.gameTitle : 'Duell-Spiel',
      roundsPlayed:
        typeof obj.roundsPlayed === 'number' ? Math.max(0, Math.trunc(obj.roundsPlayed)) : 0,
      scores,
    });
  }
  return out;
}

function parseDuelRoom(id: string, data: Record<string, unknown>): DuelRoom {
  const participantUids = Array.isArray(data.participantUids)
    ? data.participantUids.filter((u): u is string => typeof u === 'string' && u.length > 0)
    : [];

  const rawNames =
    data.playerNames && typeof data.playerNames === 'object'
      ? (data.playerNames as Record<string, unknown>)
      : {};
  const playerNames: Record<string, string> = {};
  for (const [uid, name] of Object.entries(rawNames)) {
    if (typeof name === 'string' && name.trim()) {
      playerNames[uid] = name.trim();
    }
  }

  const syncAction: DuelSyncAction =
    data.syncAction === 'shuffle' ||
    data.syncAction === 'skip' ||
    data.syncAction === 'prev' ||
    data.syncAction === 'select' ||
    data.syncAction === 'psort'
      ? data.syncAction
      : '';

  const syncLog: string[] = Array.isArray(data.syncLog)
    ? data.syncLog.filter((item): item is string => typeof item === 'string').slice(-40)
    : [];

  return {
    id: typeof data.id === 'string' ? data.id : id,
    hostUid: typeof data.hostUid === 'string' ? data.hostUid : (participantUids[0] ?? ''),
    status: data.status === 'active' || data.status === 'finished' ? data.status : 'waiting',
    participantUids,
    playerNames,
    gameIndex: typeof data.gameIndex === 'number' ? Math.max(0, Math.trunc(data.gameIndex)) : 0,
    moduleId: (typeof data.moduleId === 'string' ? data.moduleId : 'amdpdle') as ModuleId,
    tabId: typeof data.tabId === 'string' ? data.tabId : 'tab1',
    subIndex: typeof data.subIndex === 'number' ? Math.trunc(data.subIndex) : -1,
    subMode: typeof data.subMode === 'string' ? normalizeSubMode(data.subMode) : '',
    gameTitle: typeof data.gameTitle === 'string' ? data.gameTitle : 'Duell',
    seed: typeof data.seed === 'number' ? Math.trunc(data.seed) : 12345,
    currentRound:
      typeof data.currentRound === 'number' ? Math.max(0, Math.trunc(data.currentRound)) : 0,
    syncSeq: typeof data.syncSeq === 'number' ? Math.max(0, Math.trunc(data.syncSeq)) : 0,
    syncAction,
    syncSeed: typeof data.syncSeed === 'number' ? Math.max(0, Math.trunc(data.syncSeed)) : 0,
    syncTarget: typeof data.syncTarget === 'string' ? data.syncTarget.slice(0, 140) : '',
    syncLog,
    syncActorName: typeof data.syncActorName === 'string' ? data.syncActorName : '',
    completedGames: parseCompletedGames(data.completedGames),
    createdAt: (data.createdAt as Timestamp | null | undefined) ?? null,
    updatedAt: (data.updatedAt as Timestamp | null | undefined) ?? null,
  };
}

export function parseDuelSyncLog(syncLog: string[], targetGameIndex: number): DuelSyncEvent[] {
  const events: DuelSyncEvent[] = [];
  for (const raw of syncLog) {
    if (typeof raw !== 'string') continue;
    const p1 = raw.indexOf('|');
    if (p1 < 0) continue;
    const p2 = raw.indexOf('|', p1 + 1);
    if (p2 < 0) continue;
    const p3 = raw.indexOf('|', p2 + 1);
    if (p3 < 0) continue;
    const p4 = raw.indexOf('|', p3 + 1);
    if (p4 < 0) continue;
    const gIdx = parseInt(raw.slice(0, p1), 10);
    const seq = parseInt(raw.slice(p1 + 1, p2), 10);
    const act = raw.slice(p2 + 1, p3);
    const seed = parseInt(raw.slice(p3 + 1, p4), 10) || 0;
    const target = raw.slice(p4 + 1);
    if (gIdx !== targetGameIndex || !Number.isInteger(seq) || seq <= 0) continue;
    if (
      act !== 'shuffle' &&
      act !== 'skip' &&
      act !== 'prev' &&
      act !== 'select' &&
      act !== 'psort'
    ) {
      continue;
    }
    events.push({ gameIndex: gIdx, seq, action: act, seed, target });
  }
  events.sort((a, b) => a.seq - b.seq);
  return events;
}

function parseDuelPlayer(uid: string, data: Record<string, unknown>): DuelPlayer {
  return {
    roomId: typeof data.roomId === 'string' ? data.roomId : '',
    uid: typeof data.uid === 'string' ? data.uid : uid,
    displayName: typeof data.displayName === 'string' ? data.displayName : 'Studierende',
    gameIndex: typeof data.gameIndex === 'number' ? Math.max(0, Math.trunc(data.gameIndex)) : 0,
    currentGameScore:
      typeof data.currentGameScore === 'number' ? roundScore(data.currentGameScore) : 0,
    currentGameAnswered:
      typeof data.currentGameAnswered === 'number'
        ? Math.max(0, Math.trunc(data.currentGameAnswered))
        : 0,
    readyGameIndex:
      typeof data.readyGameIndex === 'number' ? Math.trunc(data.readyGameIndex) : -1,
    readyRound: typeof data.readyRound === 'number' ? Math.trunc(data.readyRound) : -1,
    sessionTotalScore:
      typeof data.sessionTotalScore === 'number' ? roundScore(data.sessionTotalScore) : 0,
    joinedAt: (data.joinedAt as Timestamp | null | undefined) ?? null,
    updatedAt: (data.updatedAt as Timestamp | null | undefined) ?? null,
  };
}

function parseDuelSubmission(id: string, data: Record<string, unknown>): DuelSubmission {
  const answerKind: DuelAnswerKind =
    data.answerKind === 'mc' || data.answerKind === 'freetext' || data.answerKind === 'connect'
      ? data.answerKind
      : 'other';
  return {
    id,
    roomId: typeof data.roomId === 'string' ? data.roomId : '',
    gameIndex: typeof data.gameIndex === 'number' ? Math.max(0, Math.trunc(data.gameIndex)) : 0,
    roundIndex:
      typeof data.roundIndex === 'number' ? Math.max(0, Math.trunc(data.roundIndex)) : 0,
    uid: typeof data.uid === 'string' ? data.uid : '',
    displayName: typeof data.displayName === 'string' ? data.displayName : 'Studierende',
    answerSummary:
      typeof data.answerSummary === 'string' ? data.answerSummary : 'Antwort eingereicht',
    answerKind,
    detailJson: typeof data.detailJson === 'string' ? data.detailJson : '',
    optionIndex:
      typeof data.optionIndex === 'number' ? Math.max(-1, Math.min(30, Math.trunc(data.optionIndex))) : -1,
    verdict:
      data.verdict === 'correct' || data.verdict === 'partial' ? data.verdict : 'wrong',
    points: typeof data.points === 'number' ? roundScore(data.points) : 0,
    xpEarned: typeof data.xpEarned === 'number' ? Math.max(0, Math.trunc(data.xpEarned)) : 0,
    createdAt: (data.createdAt as Timestamp | null | undefined) ?? null,
    updatedAt: (data.updatedAt as Timestamp | null | undefined) ?? null,
  };
}

function parseDuelInvite(id: string, data: Record<string, unknown>): DuelInvite {
  return {
    id: typeof data.id === 'string' ? data.id : id,
    roomId: typeof data.roomId === 'string' ? data.roomId : '',
    fromUid: typeof data.fromUid === 'string' ? data.fromUid : '',
    fromName: typeof data.fromName === 'string' ? data.fromName : 'Studierende',
    toUid: typeof data.toUid === 'string' ? data.toUid : '',
    gameTitle: typeof data.gameTitle === 'string' ? data.gameTitle : 'Duell-Session',
    moduleId: (typeof data.moduleId === 'string' ? data.moduleId : 'amdpdle') as ModuleId,
    status:
      data.status === 'accepted' || data.status === 'declined' ? data.status : 'pending',
    createdAt: (data.createdAt as Timestamp | null | undefined) ?? null,
    updatedAt: (data.updatedAt as Timestamp | null | undefined) ?? null,
  };
}

export function getActiveGameScoreForPlayer(player: DuelPlayer, roomGameIndex: number): number {
  return player.gameIndex === roomGameIndex ? player.currentGameScore : 0;
}

export function getActiveGameAnsweredForPlayer(player: DuelPlayer, roomGameIndex: number): number {
  return player.gameIndex === roomGameIndex ? player.currentGameAnswered : 0;
}

export function isPlayerReadyForNext(
  player: DuelPlayer,
  roomGameIndex: number,
  roomRound: number,
): boolean {
  return player.readyGameIndex === roomGameIndex && player.readyRound >= roomRound;
}

export function buildGameArchiveEntry(
  room: DuelRoom,
  players: DuelPlayer[],
  currentGameSubmissions: DuelSubmission[],
): CompletedDuelGame | null {
  if (currentGameSubmissions.length === 0) return null;

  const scores: Record<string, CompletedDuelGamePlayerScore> = {};
  const roundSet = new Set<number>();

  for (const uid of room.participantUids) {
    const p = players.find((item) => item.uid === uid);
    scores[uid] = {
      name: p?.displayName || room.playerNames[uid] || 'Studierende',
      score: 0,
      answered: 0,
    };
  }

  for (const sub of currentGameSubmissions) {
    roundSet.add(sub.roundIndex);
    if (!scores[sub.uid]) {
      scores[sub.uid] = {
        name: sub.displayName || room.playerNames[sub.uid] || 'Studierende',
        score: 0,
        answered: 0,
      };
    }
    scores[sub.uid].score = roundScore(scores[sub.uid].score + sub.points);
    scores[sub.uid].answered += 1;
    if (sub.displayName) {
      scores[sub.uid].name = sub.displayName;
    }
  }

  return {
    gameIndex: room.gameIndex,
    moduleId: room.moduleId,
    tabId: room.tabId,
    subIndex: room.subIndex,
    gameTitle: room.gameTitle,
    roundsPlayed: roundSet.size,
    scores,
  };
}

function buildMergedPlayerNames(
  room: DuelRoom,
  players: DuelPlayer[],
): Record<string, string> {
  const merged: Record<string, string> = { ...room.playerNames };
  for (const p of players) {
    merged[p.uid] = sanitizeDuelDisplayName(p.displayName);
  }
  return merged;
}

export async function createDuelSession(
  params: CreateDuelSessionParams,
): Promise<CreateDuelSessionResult> {
  const roomId = generateDuelRoomId(10);
  const seed = generateDuelSeed();
  const safeTabId = normalizeTabId(params.tabId);
  const safeSubIndex = Number.isInteger(params.subIndex)
    ? Math.max(-1, Math.min(30, params.subIndex))
    : -1;
  const safeSubMode = normalizeSubMode(params.subMode);
  const safeTitle = (params.gameTitle || 'Duell').trim().slice(0, 120) || 'Duell';
  const safeHostName = sanitizeDuelDisplayName(params.hostName);

  const roomRef = doc(db, 'duels', roomId);
  const hostPlayerRef = doc(db, 'duels', roomId, 'players', params.hostUid);

  const batch = writeBatch(db);
  batch.set(roomRef, {
    id: roomId,
    hostUid: params.hostUid,
    status: 'waiting',
    participantUids: [params.hostUid],
    playerNames: {
      [params.hostUid]: safeHostName,
    },
    gameIndex: 0,
    moduleId: params.moduleId,
    tabId: safeTabId,
    subIndex: safeSubIndex,
    subMode: safeSubMode,
    gameTitle: safeTitle,
    seed,
    currentRound: 0,
    syncSeq: 0,
    syncAction: '',
    syncSeed: seed,
    syncTarget: '',
    syncLog: [],
    syncActorName: '',
    completedGames: [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(hostPlayerRef, {
    roomId,
    uid: params.hostUid,
    displayName: safeHostName,
    gameIndex: 0,
    currentGameScore: 0,
    currentGameAnswered: 0,
    readyGameIndex: -1,
    readyRound: -1,
    sessionTotalScore: 0,
    joinedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `duels/${roomId}`);
  }

  return {
    roomId,
    url: buildDuelUrl(roomId),
    seed,
  };
}

const inFlightJoins = new Map<string, Promise<JoinDuelResult>>();

export async function joinDuelSession(
  roomId: string,
  player: { uid: string; displayName: string },
): Promise<JoinDuelResult> {
  const inflightKey = `${roomId}:${player.uid}`;
  const existingPromise = inFlightJoins.get(inflightKey);
  if (existingPromise) {
    return existingPromise;
  }

  const run = (async (): Promise<JoinDuelResult> => {
    const roomRef = doc(db, 'duels', roomId);
    const playerRef = doc(db, 'duels', roomId, 'players', player.uid);
    const safeName = sanitizeDuelDisplayName(player.displayName);

    let joinResult: JoinDuelResult;
    try {
      // Step 1: Atomically add player to roomRef ONLY (avoids getAfter-on-update cross-doc failures)
      joinResult = await runTransaction(db, async (tx) => {
        const roomSnap = await tx.get(roomRef);
        if (!roomSnap.exists()) {
          return { status: 'not_found' } as JoinDuelResult;
        }

        const room = parseDuelRoom(roomSnap.id, roomSnap.data() as Record<string, unknown>);

        if (room.participantUids.includes(player.uid)) {
          return { status: 'joined', room } as JoinDuelResult;
        }

        if (room.status === 'finished' || room.participantUids.length >= MAX_DUEL_PLAYERS) {
          return { status: 'full', room } as JoinDuelResult;
        }

        const nextParticipants = [...room.participantUids, player.uid];
        const nextNames: Record<string, string> = {
          ...room.playerNames,
          [player.uid]: safeName,
        };

        tx.update(roomRef, {
          participantUids: nextParticipants,
          playerNames: nextNames,
          status: 'active',
          updatedAt: serverTimestamp(),
        });

        return {
          status: 'joined',
          room: {
            ...room,
            participantUids: nextParticipants,
            playerNames: nextNames,
            status: 'active',
          },
        } as JoinDuelResult;
      });
    } catch (error) {
      // Fallback: if a concurrent call already joined us right before this commit, accept it cleanly
      try {
        const latestSnap = await getDoc(roomRef);
        if (latestSnap.exists()) {
          const latestRoom = parseDuelRoom(
            latestSnap.id,
            latestSnap.data() as Record<string, unknown>,
          );
          if (latestRoom.participantUids.includes(player.uid)) {
            joinResult = { status: 'joined', room: latestRoom };
          } else {
            handleFirestoreError(error, OperationType.UPDATE, `duels/${roomId}`);
          }
        } else {
          return { status: 'not_found' };
        }
      } catch {
        handleFirestoreError(error, OperationType.UPDATE, `duels/${roomId}`);
      }
    }

    // Step 2: Ensure per-player state doc exists now that roomRef already includes player.uid
    if (joinResult.status === 'joined') {
      try {
        const pSnap = await getDoc(playerRef);
        if (!pSnap.exists()) {
          await setDoc(playerRef, {
            roomId,
            uid: player.uid,
            displayName: safeName,
            gameIndex: joinResult.room.gameIndex,
            currentGameScore: 0,
            currentGameAnswered: 0,
            readyGameIndex: -1,
            readyRound: -1,
            sessionTotalScore: 0,
            joinedAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        console.error('Non-fatal: failed to initialize duel player state doc:', err);
      }
    }

    return joinResult;
  })();

  inFlightJoins.set(inflightKey, run);
  try {
    return await run;
  } finally {
    inFlightJoins.delete(inflightKey);
  }
}

export function subscribeDuelRoom(
  roomId: string,
  onRoom: (room: DuelRoom) => void,
  onMissing: () => void,
  onError?: (error: unknown) => void,
): Unsubscribe {
  const roomRef = doc(db, 'duels', roomId);
  return onSnapshot(
    roomRef,
    (snap) => {
      if (!snap.exists()) {
        onMissing();
        return;
      }
      onRoom(parseDuelRoom(snap.id, snap.data() as Record<string, unknown>));
    },
    (error) => {
      if (onError) onError(error);
      else console.error('Duel room subscription error:', error);
    },
  );
}

export function subscribeDuelPlayers(
  roomId: string,
  onPlayers: (players: DuelPlayer[]) => void,
  onError?: (error: unknown) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'duels', roomId, 'players'),
    where('roomId', '==', roomId),
    limit(20),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list: DuelPlayer[] = [];
      snap.forEach((docSnap) => {
        list.push(parseDuelPlayer(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      list.sort((a, b) => {
        const ta = a.joinedAt?.toMillis?.() ?? 0;
        const tb = b.joinedAt?.toMillis?.() ?? 0;
        if (ta !== tb) return ta - tb;
        return a.uid.localeCompare(b.uid);
      });
      onPlayers(list);
    },
    (error) => {
      if (onError) onError(error);
      else console.error('Duel players subscription error:', error);
    },
  );
}

export function subscribeDuelSubmissions(
  roomId: string,
  onSubmissions: (items: DuelSubmission[]) => void,
  onError?: (error: unknown) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'duels', roomId, 'submissions'),
    where('roomId', '==', roomId),
    limit(400),
  );
  return onSnapshot(
    q,
    (snap) => {
      const items: DuelSubmission[] = [];
      snap.forEach((docSnap) => {
        items.push(parseDuelSubmission(docSnap.id, docSnap.data() as Record<string, unknown>));
      });
      onSubmissions(items);
    },
    (error) => {
      if (onError) onError(error);
      else console.error('Duel submissions subscription error:', error);
    },
  );
}

export interface SubmitDuelAnswerParams {
  roomId: string;
  gameIndex: number;
  roundIndex: number;
  uid: string;
  displayName: string;
  answerSummary: string;
  answerKind?: DuelAnswerKind;
  detailJson?: string;
  optionIndex: number;
  verdict: DuelVerdict;
  points: number;
  xpEarned: number;
  prevPlayer: DuelPlayer | null;
}

export async function submitDuelAnswer(params: SubmitDuelAnswerParams): Promise<void> {
  const safeGameIndex = Math.max(0, Math.min(100, Math.trunc(params.gameIndex)));
  const safeRound = Math.max(0, Math.min(500, Math.trunc(params.roundIndex)));
  const safePoints = roundScore(Math.min(10, Number(params.points) || 0));
  const safeXp = Math.max(0, Math.min(250, Math.round(Number(params.xpEarned) || 0)));
  const safeSummary =
    String(params.answerSummary || '')
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]+/g, ' ')
      .trim()
      .slice(0, 1200) || 'Antwort eingereicht';
  const safeKind: DuelAnswerKind =
    params.answerKind === 'mc' || params.answerKind === 'freetext' || params.answerKind === 'connect'
      ? params.answerKind
      : 'other';
  const safeDetailJson = String(params.detailJson || '').slice(0, 1600);
  const safeOptIdx = Number.isInteger(params.optionIndex)
    ? Math.max(-1, Math.min(30, params.optionIndex))
    : -1;
  const safeName = sanitizeDuelDisplayName(params.displayName);

  const submissionId = `g${safeGameIndex}_r${safeRound}_${params.uid}`;
  const subRef = doc(db, 'duels', params.roomId, 'submissions', submissionId);
  const playerRef = doc(db, 'duels', params.roomId, 'players', params.uid);

  const sameGame = params.prevPlayer && params.prevPlayer.gameIndex === safeGameIndex;
  const nextCurrentGameScore = sameGame
    ? roundScore((params.prevPlayer?.currentGameScore ?? 0) + safePoints)
    : safePoints;
  const nextCurrentGameAnswered = sameGame
    ? Math.min(500, (params.prevPlayer?.currentGameAnswered ?? 0) + 1)
    : 1;
  const nextSessionTotalScore = roundScore(
    (params.prevPlayer?.sessionTotalScore ?? 0) + safePoints,
  );

  const batch = writeBatch(db);
  batch.set(subRef, {
    roomId: params.roomId,
    gameIndex: safeGameIndex,
    roundIndex: safeRound,
    uid: params.uid,
    displayName: safeName,
    answerSummary: safeSummary,
    answerKind: safeKind,
    detailJson: safeDetailJson,
    optionIndex: safeOptIdx,
    verdict: params.verdict,
    points: safePoints,
    xpEarned: safeXp,
    createdAt: serverTimestamp(),
  });

  batch.update(playerRef, {
    displayName: safeName,
    gameIndex: safeGameIndex,
    currentGameScore: nextCurrentGameScore,
    currentGameAnswered: nextCurrentGameAnswered,
    sessionTotalScore: nextSessionTotalScore,
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.WRITE,
      `duels/${params.roomId}/submissions/${submissionId}`,
    );
  }
}

export interface UpdateDuelSubmissionVerdictParams {
  roomId: string;
  gameIndex: number;
  roundIndex: number;
  uid: string;
  prevSubmission: DuelSubmission;
  prevPlayer: DuelPlayer | null;
  verdict: DuelVerdict;
  points: number;
}

export async function updateDuelSubmissionVerdict(
  params: UpdateDuelSubmissionVerdictParams,
): Promise<void> {
  const safeGameIndex = Math.max(0, Math.min(100, Math.trunc(params.gameIndex)));
  const safeRound = Math.max(0, Math.min(500, Math.trunc(params.roundIndex)));
  const safePoints = roundScore(Math.min(10, Number(params.points) || 0));

  if (
    params.prevSubmission.verdict === params.verdict &&
    roundScore(params.prevSubmission.points) === safePoints
  ) {
    return;
  }

  const delta = safePoints - roundScore(params.prevSubmission.points);
  const submissionId = `g${safeGameIndex}_r${safeRound}_${params.uid}`;
  const subRef = doc(db, 'duels', params.roomId, 'submissions', submissionId);
  const playerRef = doc(db, 'duels', params.roomId, 'players', params.uid);

  const batch = writeBatch(db);
  batch.update(subRef, {
    verdict: params.verdict,
    points: safePoints,
    updatedAt: serverTimestamp(),
  });

  if (params.prevPlayer && Math.abs(delta) > 0.0001) {
    const sameGame = params.prevPlayer.gameIndex === safeGameIndex;
    const nextCurrentGameScore = sameGame
      ? roundScore(Math.max(0, params.prevPlayer.currentGameScore + delta))
      : safePoints;
    const nextSessionTotalScore = roundScore(
      Math.max(0, params.prevPlayer.sessionTotalScore + delta),
    );
    batch.update(playerRef, {
      currentGameScore: nextCurrentGameScore,
      sessionTotalScore: nextSessionTotalScore,
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `duels/${params.roomId}/submissions/${submissionId}`,
    );
  }
}

export async function markPlayerReadyForNext(params: {
  roomId: string;
  uid: string;
  gameIndex: number;
  roundIndex: number;
}): Promise<void> {
  const playerRef = doc(db, 'duels', params.roomId, 'players', params.uid);
  try {
    await updateDoc(playerRef, {
      readyGameIndex: Math.max(0, Math.min(100, Math.trunc(params.gameIndex))),
      readyRound: Math.max(0, Math.min(500, Math.trunc(params.roundIndex))),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.UPDATE,
      `duels/${params.roomId}/players/${params.uid}`,
    );
  }
}

export async function advanceDuelRound(roomId: string, currentRound: number): Promise<void> {
  const roomRef = doc(db, 'duels', roomId);
  const nextRound = Math.min(500, Math.max(0, Math.trunc(currentRound)) + 1);
  try {
    await updateDoc(roomRef, {
      currentRound: nextRound,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `duels/${roomId}`);
  }
}

const duelSyncActionQueueByRoom = new Map<string, Promise<void>>();

export async function triggerDuelSyncAction(params: {
  room: DuelRoom;
  action: Exclude<DuelSyncAction, ''>;
  target?: string;
  actorName: string;
}): Promise<void> {
  const { room, action, actorName } = params;
  const safeTarget = String(params.target || '')
    .replace(/[\r\n|]/g, '')
    .trim()
    .slice(0, 140);
  const safeActor = sanitizeDuelDisplayName(actorName);
  const roomRef = doc(db, 'duels', room.id);

  const prevChain = duelSyncActionQueueByRoom.get(room.id) ?? Promise.resolve();
  const nextChain = prevChain
    .catch(() => {
      // Keep queue moving even if a previous write failed
    })
    .then(async () => {
      try {
        await runTransaction(db, async (tx) => {
          const snap = await tx.get(roomRef);
          if (!snap.exists()) return;
          const live = snap.data() as Record<string, unknown>;
          if (live.status === 'finished') return;
          const liveGameIdx =
            typeof live.gameIndex === 'number' ? Math.max(0, Math.trunc(live.gameIndex)) : 0;
          const liveRound =
            typeof live.currentRound === 'number' ? Math.max(0, Math.trunc(live.currentRound)) : 0;
          const liveSeq =
            typeof live.syncSeq === 'number' ? Math.max(0, Math.trunc(live.syncSeq)) : 0;
          if (liveRound >= 500 || liveSeq >= 2000) return;

          const nextSeq = liveSeq + 1;
          const nextRound = liveRound + 1;
          const nextSeed = generateDuelSeed();
          const entry = `${liveGameIdx}|${nextSeq}|${action}|${nextSeed}|${safeTarget}`.slice(
            0,
            200,
          );
          const prevLog = Array.isArray(live.syncLog)
            ? live.syncLog.filter(
                (item): item is string =>
                  typeof item === 'string' && item.startsWith(`${liveGameIdx}|`),
              )
            : [];
          const nextLog = [...prevLog, entry].slice(-40);

          tx.update(roomRef, {
            syncSeq: nextSeq,
            syncAction: action,
            syncSeed: nextSeed,
            syncTarget: safeTarget,
            syncLog: nextLog,
            syncActorName: safeActor,
            currentRound: nextRound,
            updatedAt: serverTimestamp(),
          });
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `duels/${room.id}`);
      }
    });

  duelSyncActionQueueByRoom.set(room.id, nextChain);
  return nextChain;
}

export async function switchDuelGame(params: {
  room: DuelRoom;
  nextGame: DuelGameSelection;
  players: DuelPlayer[];
  currentGameSubmissions: DuelSubmission[];
}): Promise<void> {
  const { room, nextGame, players, currentGameSubmissions } = params;
  if (room.gameIndex >= 100) return;

  const archived = buildGameArchiveEntry(room, players, currentGameSubmissions);
  const nextCompletedGames =
    archived && room.completedGames.length < MAX_COMPLETED_GAMES
      ? [...room.completedGames, archived]
      : room.completedGames;

  const safeTabId = normalizeTabId(nextGame.tabId);
  const safeSubIndex = Number.isInteger(nextGame.subIndex)
    ? Math.max(-1, Math.min(30, nextGame.subIndex))
    : -1;
  const safeSubMode = normalizeSubMode(nextGame.subMode);
  const safeTitle = (nextGame.gameTitle || 'Duell').trim().slice(0, 120) || 'Duell';

  const roomRef = doc(db, 'duels', room.id);
  try {
    await updateDoc(roomRef, {
      gameIndex: room.gameIndex + 1,
      moduleId: nextGame.moduleId,
      tabId: safeTabId,
      subIndex: safeSubIndex,
      subMode: safeSubMode,
      gameTitle: safeTitle,
      seed: generateDuelSeed(),
      currentRound: 0,
      syncAction: '',
      syncTarget: '',
      syncLog: [],
      completedGames: nextCompletedGames,
      playerNames: buildMergedPlayerNames(room, players),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `duels/${room.id}`);
  }
}

export async function finishDuelSession(params: {
  room: DuelRoom;
  players: DuelPlayer[];
  currentGameSubmissions: DuelSubmission[];
}): Promise<void> {
  const { room, players, currentGameSubmissions } = params;
  if (room.status === 'finished') return;

  const archived = buildGameArchiveEntry(room, players, currentGameSubmissions);
  const nextCompletedGames =
    archived && room.completedGames.length < MAX_COMPLETED_GAMES
      ? [...room.completedGames, archived]
      : room.completedGames;

  const roomRef = doc(db, 'duels', room.id);
  try {
    await updateDoc(roomRef, {
      status: 'finished',
      completedGames: nextCompletedGames,
      playerNames: buildMergedPlayerNames(room, players),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `duels/${room.id}`);
  }
}

export async function fetchDuelHistoryForUser(uid: string): Promise<DuelRoom[]> {
  const q = query(
    collection(db, 'duels'),
    where('participantUids', 'array-contains', uid),
    limit(80),
  );
  try {
    const snap = await getDocs(q);
    const rooms: DuelRoom[] = [];
    snap.forEach((docSnap) => {
      const parsed = parseDuelRoom(docSnap.id, docSnap.data() as Record<string, unknown>);
      if (parsed.status === 'finished') {
        rooms.push(parsed);
      }
    });
    rooms.sort((a, b) => {
      const ta = a.updatedAt?.toMillis?.() ?? a.createdAt?.toMillis?.() ?? 0;
      const tb = b.updatedAt?.toMillis?.() ?? b.createdAt?.toMillis?.() ?? 0;
      return tb - ta;
    });
    return rooms;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'duels');
    return [];
  }
}

export function computeSessionTotalsByUid(room: DuelRoom): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const uid of room.participantUids) {
    totals[uid] = 0;
  }
  for (const g of room.completedGames) {
    for (const [uid, s] of Object.entries(g.scores)) {
      totals[uid] = roundScore((totals[uid] ?? 0) + s.score);
    }
  }
  return totals;
}

// =====================================================================
// Online Presence & Direct Real-Time Duel Invitations
// =====================================================================

export async function updateMyPresence(
  uid: string,
  displayName: string,
  online: boolean,
): Promise<void> {
  if (!uid) return;
  const ref = doc(db, 'presence', uid);
  try {
    await setDoc(ref, {
      uid,
      displayName: sanitizeDuelDisplayName(displayName),
      online,
      lastSeenAt: serverTimestamp(),
    });
  } catch {
    // Presence heartbeat is best-effort and must never disrupt user flows
  }
}

export async function fetchInvitableUsers(myUid: string): Promise<InvitableUser[]> {
  const map = new Map<string, InvitableUser>();
  const now = Date.now();

  const [presResult, lbResult] = await Promise.allSettled([
    getDocs(query(collection(db, 'presence'), limit(250))),
    getDocs(query(collection(db, 'leaderboard'), where('isPublic', '==', true), limit(500))),
  ]);

  if (lbResult.status === 'fulfilled') {
    lbResult.value.forEach((docSnap) => {
      const d = docSnap.data() as Record<string, unknown>;
      const uid = typeof d.uid === 'string' ? d.uid : docSnap.id;
      if (!uid || uid === myUid) return;
      const name =
        typeof d.displayName === 'string' && d.displayName.trim()
          ? d.displayName.trim()
          : 'Studierende';
      map.set(uid, {
        uid,
        displayName: name,
        isOnline: false,
        lastSeenMs: 0,
      });
    });
  } else {
    console.error('Failed to load leaderboard for duel invites:', lbResult.reason);
  }

  if (presResult.status === 'fulfilled') {
    presResult.value.forEach((docSnap) => {
      const d = docSnap.data() as Record<string, unknown>;
      const uid = typeof d.uid === 'string' ? d.uid : docSnap.id;
      if (!uid || uid === myUid) return;
      const name =
        typeof d.displayName === 'string' && d.displayName.trim()
          ? d.displayName.trim()
          : (map.get(uid)?.displayName ?? 'Studierende');
      const ts = d.lastSeenAt as Timestamp | null | undefined;
      const lastSeenMs = ts && typeof ts.toMillis === 'function' ? ts.toMillis() : 0;
      const isOnline = Boolean(d.online) && lastSeenMs > 0 && now - lastSeenMs < ONLINE_WINDOW_MS;
      map.set(uid, {
        uid,
        displayName: name,
        isOnline,
        lastSeenMs,
      });
    });
  } else {
    console.error('Failed to load presence for duel invites:', presResult.reason);
  }

  return Array.from(map.values()).sort((a, b) => {
    if (a.isOnline !== b.isOnline) return a.isOnline ? -1 : 1;
    if (a.lastSeenMs !== b.lastSeenMs) return b.lastSeenMs - a.lastSeenMs;
    return a.displayName.localeCompare(b.displayName, 'de-CH');
  });
}

export async function sendDuelInvite(params: {
  roomId: string;
  fromUid: string;
  fromName: string;
  toUid: string;
  gameTitle: string;
  moduleId: ModuleId;
}): Promise<string> {
  const inviteId = `inv_${generateDuelRoomId(12)}`;
  const ref = doc(db, 'duelInvites', inviteId);
  try {
    await setDoc(ref, {
      id: inviteId,
      roomId: params.roomId,
      fromUid: params.fromUid,
      fromName: sanitizeDuelDisplayName(params.fromName),
      toUid: params.toUid,
      gameTitle: (params.gameTitle || 'Duell-Session').trim().slice(0, 120) || 'Duell-Session',
      moduleId: params.moduleId,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel('psychdle_duel_invites_v1');
        ch.postMessage({ type: 'INVITE_SENT', toUid: params.toUid, inviteId });
        ch.close();
      }
    } catch {
      // Optional same-origin cross-tab hint
    }
    return inviteId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `duelInvites/${inviteId}`);
    return inviteId;
  }
}

function parsePendingInvitesFromSnapshot(snap: QuerySnapshot<DocumentData>): DuelInvite[] {
  const now = Date.now();
  const pending: DuelInvite[] = [];
  snap.forEach((docSnap) => {
    const inv = parseDuelInvite(docSnap.id, docSnap.data() as Record<string, unknown>);
    if (inv.status !== 'pending') return;
    const createdMs = inv.createdAt?.toMillis?.() ?? now;
    if (now - createdMs <= INVITE_TTL_MS) {
      pending.push(inv);
    }
  });
  pending.sort((a, b) => {
    const ta = a.createdAt?.toMillis?.() ?? 0;
    const tb = b.createdAt?.toMillis?.() ?? 0;
    return tb - ta;
  });
  return pending;
}

export async function fetchIncomingDuelInvites(myUid: string): Promise<DuelInvite[]> {
  const q = query(
    collection(db, 'duelInvites'),
    where('toUid', '==', myUid),
    limit(50),
  );
  const snap = await getDocs(q);
  return parsePendingInvitesFromSnapshot(snap);
}

export function subscribeIncomingDuelInvites(
  myUid: string,
  onInvites: (invites: DuelInvite[]) => void,
  onError?: (error: unknown) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'duelInvites'),
    where('toUid', '==', myUid),
    limit(50),
  );
  return onSnapshot(
    q,
    (snap) => {
      onInvites(parsePendingInvitesFromSnapshot(snap));
    },
    (error) => {
      if (onError) onError(error);
      else console.error('Duel invites subscription error:', error);
    },
  );
}

export async function respondToDuelInvite(
  inviteId: string,
  status: 'accepted' | 'declined',
): Promise<void> {
  const ref = doc(db, 'duelInvites', inviteId);
  try {
    // Delete responded invite so the recipient's inbox stays compact and never hits query limits
    await deleteDoc(ref);
  } catch {
    try {
      await updateDoc(ref, {
        status,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `duelInvites/${inviteId}`);
    }
  }
}
