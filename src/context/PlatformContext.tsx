import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  EmailAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  BADGES,
  MAX_XP_STEP_PER_SYNC,
  MODULES,
  MODULE_MAP,
  createEmptyModuleProgress,
} from '../data/modules';
import { OperationType, auth, db, googleProvider, handleFirestoreError } from '../firebase';
import type {
  BadgeUnlockEvent,
  LeaderboardEntry,
  LevelUpEvent,
  ModuleId,
  ModuleProgress,
  PlatformToast,
  UserProfile,
} from '../types/platform';
import {
  computeLevelFromXp,
  computeUpdatedStreak,
  evaluateBadges,
  getCanonicalStorageKey,
  getIsoWeekId,
  getLocalDateString,
  mergeRawModuleStates,
  parseModuleProgress,
} from '../utils/gamification';

const PROFILE_STORAGE_KEY = 'psychdle_hub_profile_v1';
const DISPLAY_NAME_REGEX = /^[a-zA-Z0-9äöüÄÖÜß._\- ]+$/;

export interface PlatformContextValue {
  profile: UserProfile;
  authReady: boolean;
  firebaseEnabled: boolean;
  syncStatus: 'local' | 'syncing' | 'synced' | 'error';
  iframeVersion: number;
  toasts: PlatformToast[];
  levelUpEvent: LevelUpEvent | null;
  badgeUnlockQueue: BadgeUnlockEvent[];
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  dismissLevelUp: () => void;
  dismissBadgeUnlock: () => void;
  dismissToast: (id: string) => void;
  pushToast: (toast: Omit<PlatformToast, 'id'>) => void;
  handleModuleStateUpdate: (
    moduleId: ModuleId,
    rawJson: string,
    isInitial?: boolean,
    isNavigation?: boolean,
  ) => void;
  awardDirectXp: (
    moduleId: ModuleId,
    xp: number,
    reason?: string,
    deltas?: { correctDelta?: number; casesDelta?: number },
  ) => void;
  updateDisplayName: (name: string) => Promise<{ ok: boolean; error?: string }>;
  signInWithGoogle: () => Promise<{ ok: boolean; error?: string }>;
  signInWithEmail: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  registerWithEmail: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<{ ok: boolean; error?: string }>;
  signOutUser: () => Promise<void>;
  deleteAccount: (
    passwordForReauth?: string,
  ) => Promise<{ ok: boolean; requiresPasswordReauth?: boolean; error?: string }>;
  leaderboardAllTime: LeaderboardEntry[];
  leaderboardWeekly: LeaderboardEntry[];
  myAllTimeRank: number | null;
  myWeeklyRank: number | null;
  leaderboardLoading: boolean;
  refreshLeaderboard: () => Promise<void>;
  exportBackupJson: () => string;
  importBackupJson: (jsonText: string) => { ok: boolean; error?: string };
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

function sanitizeDisplayName(candidate: string | null | undefined): string {
  const cleaned = (candidate || '')
    .replace(/[^a-zA-Z0-9äöüÄÖÜß._\- ]/g, '')
    .trim()
    .slice(0, 24);
  return cleaned.length >= 2 ? cleaned : 'Studierende';
}

/**
 * Recursively converts any raw module JS state into a Firestore-safe native object:
 * - removes undefined values and functions
 * - avoids nested arrays (Firestore rejects array-of-arrays) by converting inner arrays to indexed maps
 * - caps top-level keys to stay well within security rule bounds (<= 80 keys)
 */
function sanitizeForFirestore(value: unknown, depth = 0): unknown {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') {
    if (typeof value === 'string' && value.length > 4000) {
      return value.slice(0, 4000);
    }
    return value;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  if (depth > 5) {
    return null;
  }
  if (Array.isArray(value)) {
    return value.slice(0, 200).map((item) => {
      if (Array.isArray(item)) {
        return { items: item.slice(0, 50).map((sub) => sanitizeForFirestore(sub, depth + 2)) };
      }
      const clean = sanitizeForFirestore(item, depth + 1);
      return clean === undefined ? null : clean;
    });
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>).slice(0, depth === 0 ? 75 : 250);
    const out: Record<string, unknown> = {};
    for (const [k, v] of entries) {
      if (v === undefined || typeof v === 'function') continue;
      const clean = sanitizeForFirestore(v, depth + 1);
      if (clean !== undefined) {
        out[k] = clean;
      }
    }
    return out;
  }
  return null;
}

function readRawModuleState(moduleId: ModuleId): Record<string, unknown> | null {
  try {
    const canonical = window.localStorage.getItem(getCanonicalStorageKey(moduleId));
    const cfg = MODULE_MAP[moduleId];
    const candidateKeys = [
      ...(cfg?.storageKey ? [cfg.storageKey] : []),
      ...(cfg?.legacyStorageKeys ?? []),
    ];

    let chosenRaw = canonical;
    if (!chosenRaw) {
      for (const k of candidateKeys) {
        const val = window.localStorage.getItem(k);
        if (val) {
          chosenRaw = val;
          window.localStorage.setItem(getCanonicalStorageKey(moduleId), val);
          break;
        }
      }
    }
    if (!chosenRaw) return null;
    const parsed = JSON.parse(chosenRaw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function writeRawModuleState(moduleId: ModuleId, stateObj: Record<string, unknown>) {
  try {
    const serialized = JSON.stringify(stateObj);
    window.localStorage.setItem(getCanonicalStorageKey(moduleId), serialized);
    const cfg = MODULE_MAP[moduleId];
    if (cfg?.storageKey) {
      window.localStorage.setItem(cfg.storageKey, serialized);
    }
  } catch {
    // Ignore quota errors
  }
}

function buildModuleSummaries(modules: Record<ModuleId, ModuleProgress>) {
  const summaries: Record<
    string,
    { progressPct: number; masteredCount: number; totalCount: number; casesCompleted: number }
  > = {};
  for (const mod of MODULES) {
    const prog = modules[mod.id] ?? createEmptyModuleProgress(mod.id);
    summaries[mod.id] = {
      progressPct: prog.progressPct,
      masteredCount: prog.masteredCount,
      totalCount: prog.totalCount,
      casesCompleted: prog.casesCompleted,
    };
  }
  return summaries;
}

function buildInitialGuestProfile(): UserProfile {
  const currentWeek = getIsoWeekId();
  const baseModules: Record<ModuleId, ModuleProgress> = {};
  for (const mod of MODULES) {
    baseModules[mod.id] = parseModuleProgress(mod.id, readRawModuleState(mod.id));
  }

  const fallback: UserProfile = {
    uid: null,
    displayName: 'Gast',
    email: null,
    isGuest: true,
    needsOnboarding: false,
    xp: 0,
    weeklyXp: 0,
    weekId: currentWeek,
    level: 1,
    streak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    badges: [],
    totalCorrect: Object.values(baseModules).reduce((s, m) => s + m.correctCount, 0),
    casesCompleted: Object.values(baseModules).reduce((s, m) => s + m.casesCompleted, 0),
    modules: baseModules,
  };

  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) {
      const baselineMastered = Object.values(baseModules).reduce((s, m) => s + m.masteredCount, 0);
      const baselineCases = Object.values(baseModules).reduce((s, m) => s + m.casesCompleted, 0);
      const seedXp = Math.min(2000, baselineMastered * 15 + baselineCases * 40);
      const seeded: UserProfile = {
        ...fallback,
        xp: seedXp,
        weeklyXp: seedXp,
        level: computeLevelFromXp(seedXp),
        streak: seedXp > 0 ? 1 : 0,
        longestStreak: seedXp > 0 ? 1 : 0,
        lastActiveDate: seedXp > 0 ? getLocalDateString() : null,
      };
      seeded.badges = evaluateBadges(seeded);
      return seeded;
    }

    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    const mergedModules: Record<ModuleId, ModuleProgress> = {};
    for (const mod of MODULES) {
      mergedModules[mod.id] =
        baseModules[mod.id] ?? parsed.modules?.[mod.id] ?? createEmptyModuleProgress(mod.id);
    }

    const xp = typeof parsed.xp === 'number' && parsed.xp >= 0 ? Math.floor(parsed.xp) : 0;
    const weekMatches = parsed.weekId === currentWeek;
    const weeklyXp =
      weekMatches && typeof parsed.weeklyXp === 'number' && parsed.weeklyXp >= 0
        ? Math.min(xp, Math.floor(parsed.weeklyXp))
        : 0;

    const hydrated: UserProfile = {
      ...fallback,
      displayName:
        typeof parsed.displayName === 'string' && parsed.displayName.trim().length >= 2
          ? parsed.displayName.trim().slice(0, 24)
          : 'Gast',
      xp,
      weeklyXp,
      weekId: currentWeek,
      level: computeLevelFromXp(xp),
      streak: typeof parsed.streak === 'number' ? Math.max(0, parsed.streak) : 0,
      longestStreak: typeof parsed.longestStreak === 'number' ? Math.max(0, parsed.longestStreak) : 0,
      lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : null,
      badges: Array.isArray(parsed.badges) ? parsed.badges.filter((b): b is string => typeof b === 'string') : [],
      totalCorrect: Math.max(
        typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
        Object.values(mergedModules).reduce((s, m) => s + m.correctCount, 0),
      ),
      casesCompleted: Math.max(
        typeof parsed.casesCompleted === 'number' ? parsed.casesCompleted : 0,
        Object.values(mergedModules).reduce((s, m) => s + m.casesCompleted, 0),
      ),
      modules: mergedModules,
    };
    hydrated.badges = evaluateBadges(hydrated);
    return hydrated;
  } catch {
    return fallback;
  }
}

function mapAuthError(error: unknown): string {
  const code = (error as { code?: string })?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-Mail oder Passwort ist ungültig.';
    case 'auth/email-already-in-use':
      return 'Diese E-Mail-Adresse ist bereits registriert. Bitte melde dich an.';
    case 'auth/weak-password':
      return 'Bitte wähle ein Passwort mit mindestens 6 Zeichen.';
    case 'auth/invalid-email':
      return 'Bitte gib eine gültige E-Mail-Adresse ein.';
    case 'auth/popup-closed-by-user':
      return 'Google-Anmeldung wurde abgebrochen.';
    case 'auth/operation-not-allowed':
      return 'E-Mail/Passwort-Login muss zuerst einmalig in der Firebase Console unter Authentication → Sign-in method aktiviert werden (Google-Login funktioniert bereits).';
    default:
      return error instanceof Error ? error.message : 'Anmeldung fehlgeschlagen. Bitte versuche es erneut.';
  }
}

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(() => buildInitialGuestProfile());
  const [authReady, setAuthReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced' | 'error'>('local');
  const [iframeVersion, setIframeVersion] = useState(1);
  const [toasts, setToasts] = useState<PlatformToast[]>([]);
  const [levelUpEvent, setLevelUpEvent] = useState<LevelUpEvent | null>(null);
  const [badgeUnlockQueue, setBadgeUnlockQueue] = useState<BadgeUnlockEvent[]>([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [leaderboardAllTime, setLeaderboardAllTime] = useState<LeaderboardEntry[]>([]);
  const [leaderboardWeekly, setLeaderboardWeekly] = useState<LeaderboardEntry[]>([]);
  const [myAllTimeRank, setMyAllTimeRank] = useState<number | null>(null);
  const [myWeeklyRank, setMyWeeklyRank] = useState<number | null>(null);
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);

  const profileRef = useRef<UserProfile>(profile);
  profileRef.current = profile;

  // Tracks last persisted Firestore snapshot to enforce anti-cheat step bounds cleanly on updates
  const cloudSnapshotRef = useRef<{
    uid: string;
    xp: number;
    weeklyXp: number;
    weekId: string;
    streak: number;
    totalCorrect: number;
    casesCompleted: number;
  } | null>(null);

  const pendingRegistrationNameRef = useRef<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);
  const dirtyModulesRef = useRef<Set<ModuleId>>(new Set());
  const recentDirectXpRef = useRef<{ moduleId: ModuleId; at: number } | null>(null);

  const pushToast = useCallback((toast: Omit<PlatformToast, 'id'>) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const dismissLevelUp = useCallback(() => {
    setLevelUpEvent(null);
  }, []);

  const dismissBadgeUnlock = useCallback(() => {
    setBadgeUnlockQueue((prev) => prev.slice(1));
  }, []);

  // Persist local cache automatically
  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const syncInFlightRef = useRef<boolean>(false);

  const flushCloudSync = useCallback(async (isRetry = false): Promise<void> => {
    if (syncInFlightRef.current && !isRetry) {
      return;
    }

    const current = profileRef.current;
    const uid = current.uid;
    if (!uid || current.isGuest || !auth.currentUser || auth.currentUser.uid !== uid) {
      syncInFlightRef.current = false;
      return;
    }

    const prevCloud = cloudSnapshotRef.current;
    if (!prevCloud || prevCloud.uid !== uid) {
      syncInFlightRef.current = false;
      return;
    }

    syncInFlightRef.current = true;

    // Clamp deltas strictly as integers within Firestore Security Rules step limits
    const clampedXp = Math.floor(
      Math.min(prevCloud.xp + MAX_XP_STEP_PER_SYNC, Math.max(prevCloud.xp, current.xp)),
    );
    const currentWeek = getIsoWeekId();
    const clampedWeeklyXp = Math.floor(
      currentWeek === prevCloud.weekId
        ? Math.min(
            clampedXp,
            prevCloud.weeklyXp + MAX_XP_STEP_PER_SYNC,
            Math.max(prevCloud.weeklyXp, current.weeklyXp),
          )
        : Math.min(clampedXp, MAX_XP_STEP_PER_SYNC, Math.max(0, current.weeklyXp)),
    );
    const clampedLevel = computeLevelFromXp(clampedXp);
    const clampedStreak = Math.floor(
      Math.min(3650, Math.min(prevCloud.streak + 1, Math.max(0, current.streak))),
    );
    const clampedLongest = Math.floor(
      Math.min(3650, Math.max(clampedStreak, current.longestStreak)),
    );
    const clampedCorrect = Math.floor(
      Math.min(prevCloud.totalCorrect + 50, Math.max(prevCloud.totalCorrect, current.totalCorrect)),
    );
    const clampedCases = Math.floor(
      Math.min(
        1000,
        Math.min(prevCloud.casesCompleted + 5, Math.max(prevCloud.casesCompleted, current.casesCompleted)),
      ),
    );

    const safeName = sanitizeDisplayName(current.displayName);
    const dirtyMods = Array.from(dirtyModulesRef.current);
    dirtyModulesRef.current.clear();

    setSyncStatus('syncing');
    const batch = writeBatch(db);

    const userRef = doc(db, 'users', uid);
    batch.update(userRef, {
      displayName: safeName,
      xp: clampedXp,
      weeklyXp: clampedWeeklyXp,
      weekId: currentWeek,
      level: clampedLevel,
      streak: clampedStreak,
      longestStreak: clampedLongest,
      lastActiveDate: current.lastActiveDate || '',
      badges: current.badges.slice(0, 60),
      totalCorrect: clampedCorrect,
      casesCompleted: clampedCases,
      moduleSummaries: buildModuleSummaries(current.modules),
      updatedAt: serverTimestamp(),
    });

    const lbRef = doc(db, 'leaderboard', uid);
    batch.update(lbRef, {
      displayName: safeName,
      xp: clampedXp,
      weeklyXp: clampedWeeklyXp,
      weekId: currentWeek,
      level: clampedLevel,
      streak: clampedStreak,
      badgeCount: Math.min(60, current.badges.length),
      isPublic: true,
      updatedAt: serverTimestamp(),
    });

    for (const modId of dirtyMods) {
      const modProg = current.modules[modId];
      const rawObj = readRawModuleState(modId) || {};
      const modRef = doc(db, 'users', uid, 'modules', modId);
      batch.set(modRef, {
        uid,
        moduleId: modId,
        progressPct: Math.min(100, Math.max(0, Math.round(modProg.progressPct))),
        masteredCount: Math.min(500, Math.max(0, Math.round(modProg.masteredCount))),
        uncertainCount: Math.min(500, Math.max(0, Math.round(modProg.uncertainCount))),
        repeatCount: Math.min(500, Math.max(0, Math.round(modProg.repeatCount))),
        totalCount: Math.min(500, Math.max(1, Math.round(modProg.totalCount))),
        correctCount: Math.min(100000, Math.max(0, Math.round(modProg.correctCount))),
        casesCompleted: Math.min(200, Math.max(0, Math.round(modProg.casesCompleted))),
        rawState: sanitizeForFirestore(rawObj) as Record<string, unknown>,
        updatedAt: serverTimestamp(),
      });
    }

    try {
      await batch.commit();
      cloudSnapshotRef.current = {
        uid,
        xp: clampedXp,
        weeklyXp: clampedWeeklyXp,
        weekId: currentWeek,
        streak: clampedStreak,
        totalCorrect: clampedCorrect,
        casesCompleted: clampedCases,
      };
      setSyncStatus('synced');
      syncInFlightRef.current = false;

      // If rapid play exceeded a single anti-cheat sync step, flush the remainder cleanly
      const latest = profileRef.current;
      if (
        latest.uid === uid &&
        !latest.isGuest &&
        (latest.xp > clampedXp ||
          latest.totalCorrect > clampedCorrect ||
          latest.casesCompleted > clampedCases)
      ) {
        if (syncTimerRef.current !== null) {
          window.clearTimeout(syncTimerRef.current);
        }
        syncTimerRef.current = window.setTimeout(() => {
          syncTimerRef.current = null;
          void flushCloudSync().catch(() => {});
        }, 1800);
      }
    } catch (error) {
      // Re-queue dirty modules so nothing is lost on retry
      for (const modId of dirtyMods) {
        dirtyModulesRef.current.add(modId);
      }

      // If another open tab (e.g. a Duel tab) advanced cloud XP/counters, rebase once and retry cleanly
      if (!isRetry) {
        try {
          const freshSnap = await getDoc(userRef);
          if (freshSnap.exists()) {
            const d = freshSnap.data();
            const freshWeek = typeof d.weekId === 'string' ? d.weekId : currentWeek;
            const freshXp = typeof d.xp === 'number' ? Math.floor(d.xp) : prevCloud.xp;
            const freshWeeklyXp =
              typeof d.weeklyXp === 'number' ? Math.floor(d.weeklyXp) : prevCloud.weeklyXp;
            const freshStreak =
              typeof d.streak === 'number' ? Math.floor(d.streak) : prevCloud.streak;
            const freshCorrect =
              typeof d.totalCorrect === 'number'
                ? Math.floor(d.totalCorrect)
                : prevCloud.totalCorrect;
            const freshCases =
              typeof d.casesCompleted === 'number'
                ? Math.floor(d.casesCompleted)
                : prevCloud.casesCompleted;

            cloudSnapshotRef.current = {
              uid,
              xp: freshXp,
              weeklyXp: freshWeeklyXp,
              weekId: freshWeek,
              streak: freshStreak,
              totalCorrect: freshCorrect,
              casesCompleted: freshCases,
            };

            const deltaXp = Math.max(0, Math.floor(current.xp - prevCloud.xp));
            const rebasedXp = Math.max(freshXp, freshXp + deltaXp);
            const rebasedWeekly =
              currentWeek === freshWeek
                ? Math.min(rebasedXp, freshWeeklyXp + deltaXp)
                : Math.min(rebasedXp, deltaXp);
            const rebasedCorrect = Math.max(
              freshCorrect,
              freshCorrect + Math.max(0, Math.floor(current.totalCorrect - prevCloud.totalCorrect)),
            );
            const rebasedCases = Math.max(
              freshCases,
              freshCases + Math.max(0, Math.floor(current.casesCompleted - prevCloud.casesCompleted)),
            );

            const rebasedProfile: UserProfile = {
              ...profileRef.current,
              xp: rebasedXp,
              weeklyXp: rebasedWeekly,
              weekId: currentWeek,
              level: computeLevelFromXp(rebasedXp),
              streak: Math.max(freshStreak, profileRef.current.streak),
              longestStreak: Math.max(freshStreak, profileRef.current.longestStreak),
              totalCorrect: rebasedCorrect,
              casesCompleted: rebasedCases,
            };
            profileRef.current = rebasedProfile;
            setProfile(rebasedProfile);
            await flushCloudSync(true);
            return;
          }
        } catch {
          // Fall through to structured error reporting below
        }
      }

      syncInFlightRef.current = false;
      setSyncStatus('error');
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
    }
  }, []);

  const scheduleCloudSync = useCallback(
    (moduleId?: ModuleId) => {
      if (moduleId) {
        dirtyModulesRef.current.add(moduleId);
      }
      if (!profileRef.current.uid || profileRef.current.isGuest) return;
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
      syncTimerRef.current = window.setTimeout(() => {
        syncTimerRef.current = null;
        void flushCloudSync().catch(() => {
          // Error already logged via handleFirestoreError
        });
      }, 1500);
    },
    [flushCloudSync],
  );

  // Hydrate cloud profile & merge guest state on auth state change
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser: FirebaseUser | null) => {
      if (!fbUser) {
        cloudSnapshotRef.current = null;
        setSyncStatus('local');
        setProfile((prev) => ({
          ...prev,
          uid: null,
          email: null,
          isGuest: true,
          needsOnboarding: false,
        }));
        setAuthReady(true);
        return;
      }

      const uid = fbUser.uid;
      setSyncStatus('syncing');

      try {
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);

        const modsQuery = query(
          collection(db, 'users', uid, 'modules'),
          where('uid', '==', uid),
          limit(30),
        );
        const modsSnap = await getDocs(modsQuery);
        const cloudRawModules: Record<ModuleId, Record<string, unknown>> = {};
        modsSnap.forEach((docSnap) => {
          const data = docSnap.data();
          const mId = docSnap.id as ModuleId;
          if (mId in MODULE_MAP && data.rawState && typeof data.rawState === 'object') {
            cloudRawModules[mId] = data.rawState as Record<string, unknown>;
          }
        });

        const mergedModules: Record<ModuleId, ModuleProgress> = {};
        for (const mod of MODULES) {
          mergedModules[mod.id] = createEmptyModuleProgress(mod.id);
        }
        const mergedRawMap: Record<ModuleId, Record<string, unknown>> = {};

        for (const mod of MODULES) {
          const localRaw = readRawModuleState(mod.id);
          const cloudRaw = cloudRawModules[mod.id] ?? null;
          const mergedRaw = mergeRawModuleStates(mod.id, localRaw, cloudRaw);
          if (mergedRaw) {
            writeRawModuleState(mod.id, mergedRaw);
            mergedRawMap[mod.id] = mergedRaw;
            mergedModules[mod.id] = parseModuleProgress(mod.id, mergedRaw);
          }
        }

        const currentWeek = getIsoWeekId();
        const guest = profileRef.current;

        if (!userSnap.exists()) {
          // First-time sign-in: migrate local guest state to Firestore cleanly
          const initialName = pendingRegistrationNameRef.current
            ? sanitizeDisplayName(pendingRegistrationNameRef.current)
            : sanitizeDisplayName(
                guest.displayName !== 'Gast' ? guest.displayName : fbUser.displayName || fbUser.email?.split('@')[0],
              );
          const needsOnboarding = !pendingRegistrationNameRef.current && guest.displayName === 'Gast';
          pendingRegistrationNameRef.current = null;

          const initialXp = Math.min(2000, Math.max(0, Math.floor(guest.xp)));
          const initialWeeklyXp = Math.min(initialXp, Math.max(0, Math.floor(guest.weeklyXp)));
          const initialLevel = computeLevelFromXp(initialXp);
          const initialStreak = Math.min(3650, Math.max(0, Math.floor(guest.streak)));
          const initialLongest = Math.max(initialStreak, Math.floor(guest.longestStreak));
          const initialCorrect = Math.max(
            guest.totalCorrect,
            Object.values(mergedModules).reduce((s, m) => s + m.correctCount, 0),
          );
          const initialCases = Math.max(
            guest.casesCompleted,
            Object.values(mergedModules).reduce((s, m) => s + m.casesCompleted, 0),
          );

          const nextProfile: UserProfile = {
            uid,
            displayName: initialName,
            email: fbUser.email || '',
            isGuest: false,
            needsOnboarding,
            xp: initialXp,
            weeklyXp: initialWeeklyXp,
            weekId: currentWeek,
            level: initialLevel,
            streak: initialStreak,
            longestStreak: initialLongest,
            lastActiveDate: guest.lastActiveDate,
            badges: [],
            totalCorrect: initialCorrect,
            casesCompleted: initialCases,
            modules: mergedModules,
          };
          nextProfile.badges = evaluateBadges(nextProfile);

          const batch = writeBatch(db);
          batch.set(userRef, {
            uid,
            displayName: initialName,
            email: fbUser.email || '',
            xp: initialXp,
            weeklyXp: initialWeeklyXp,
            weekId: currentWeek,
            level: initialLevel,
            streak: initialStreak,
            longestStreak: initialLongest,
            lastActiveDate: guest.lastActiveDate || '',
            badges: nextProfile.badges.slice(0, 60),
            totalCorrect: initialCorrect,
            casesCompleted: initialCases,
            moduleSummaries: buildModuleSummaries(mergedModules),
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          batch.set(doc(db, 'leaderboard', uid), {
            uid,
            displayName: initialName,
            xp: initialXp,
            weeklyXp: initialWeeklyXp,
            weekId: currentWeek,
            level: initialLevel,
            streak: initialStreak,
            badgeCount: Math.min(60, nextProfile.badges.length),
            isPublic: true,
            updatedAt: serverTimestamp(),
          });

          for (const mod of MODULES) {
            const rawObj = mergedRawMap[mod.id];
            if (rawObj) {
              const mp = mergedModules[mod.id];
              batch.set(doc(db, 'users', uid, 'modules', mod.id), {
                uid,
                moduleId: mod.id,
                progressPct: mp.progressPct,
                masteredCount: mp.masteredCount,
                uncertainCount: mp.uncertainCount,
                repeatCount: mp.repeatCount,
                totalCount: mp.totalCount,
                correctCount: mp.correctCount,
                casesCompleted: mp.casesCompleted,
                rawState: sanitizeForFirestore(rawObj) as Record<string, unknown>,
                updatedAt: serverTimestamp(),
              });
            }
          }

          await batch.commit();
          cloudSnapshotRef.current = {
            uid,
            xp: initialXp,
            weeklyXp: initialWeeklyXp,
            weekId: currentWeek,
            streak: initialStreak,
            totalCorrect: initialCorrect,
            casesCompleted: initialCases,
          };

          setProfile(nextProfile);
          setIframeVersion((v) => v + 1);
          setSyncStatus('synced');

          if (initialXp > 0) {
            pushToast({
              title: 'Lokaler Fortschritt übernommen',
              detail: `${initialXp.toLocaleString('de-CH')} XP wurden in deinem Konto gesichert.`,
              tone: 'success',
            });
          }
        } else {
          // Returning user: load cloud profile & merge any new offline/guest progress safely
          const data = userSnap.data();
          const cloudXp = typeof data.xp === 'number' ? Math.floor(data.xp) : 0;
          const cloudWeekId = typeof data.weekId === 'string' ? data.weekId : currentWeek;
          const cloudWeeklyXp =
            typeof data.weeklyXp === 'number' && cloudWeekId === currentWeek
              ? Math.floor(data.weeklyXp)
              : 0;
          const cloudStreak = typeof data.streak === 'number' ? Math.floor(data.streak) : 0;
          const cloudLongest = typeof data.longestStreak === 'number' ? Math.floor(data.longestStreak) : cloudStreak;
          const cloudCorrect = typeof data.totalCorrect === 'number' ? Math.floor(data.totalCorrect) : 0;
          const cloudCases = typeof data.casesCompleted === 'number' ? Math.floor(data.casesCompleted) : 0;

          // If user practiced locally as guest before signing in, merge up to one valid sync step
          const guestDeltaXp = guest.isGuest ? Math.min(MAX_XP_STEP_PER_SYNC, Math.max(0, guest.xp - cloudXp)) : 0;
          const finalXp = cloudXp + guestDeltaXp;
          const finalWeeklyXp = Math.min(finalXp, cloudWeeklyXp + guestDeltaXp);
          const finalLevel = computeLevelFromXp(finalXp);
          const finalStreak = Math.min(cloudStreak + 1, Math.max(cloudStreak, guest.isGuest ? guest.streak : cloudStreak));
          const finalLongest = Math.max(cloudLongest, finalStreak);
          const finalCorrect = Math.min(
            cloudCorrect + 50,
            Math.max(cloudCorrect, Object.values(mergedModules).reduce((s, m) => s + m.correctCount, 0)),
          );
          const finalCases = Math.min(
            cloudCases + 5,
            Math.max(cloudCases, Object.values(mergedModules).reduce((s, m) => s + m.casesCompleted, 0)),
          );

          const cloudName = sanitizeDisplayName(typeof data.displayName === 'string' ? data.displayName : fbUser.displayName);

          const hydrated: UserProfile = {
            uid,
            displayName: cloudName,
            email: fbUser.email || (typeof data.email === 'string' ? data.email : ''),
            isGuest: false,
            needsOnboarding: false,
            xp: finalXp,
            weeklyXp: finalWeeklyXp,
            weekId: currentWeek,
            level: finalLevel,
            streak: finalStreak,
            longestStreak: finalLongest,
            lastActiveDate: typeof data.lastActiveDate === 'string' && data.lastActiveDate ? data.lastActiveDate : null,
            badges: Array.isArray(data.badges) ? data.badges.filter((b): b is string => typeof b === 'string') : [],
            totalCorrect: finalCorrect,
            casesCompleted: finalCases,
            modules: mergedModules,
          };
          hydrated.badges = evaluateBadges(hydrated);

          cloudSnapshotRef.current = {
            uid,
            xp: cloudXp,
            weeklyXp: cloudWeeklyXp,
            weekId: cloudWeekId,
            streak: cloudStreak,
            totalCorrect: cloudCorrect,
            casesCompleted: cloudCases,
          };

          setProfile(hydrated);
          setIframeVersion((v) => v + 1);

          // If merged state differs from cloud, commit one atomic sync batch
          if (guestDeltaXp > 0 || cloudWeekId !== currentWeek || Object.keys(mergedRawMap).length > modsSnap.size) {
            for (const mId of Object.keys(mergedRawMap) as ModuleId[]) {
              dirtyModulesRef.current.add(mId);
            }
            profileRef.current = hydrated;
            await flushCloudSync();
          } else {
            setSyncStatus('synced');
          }
        }
      } catch (error) {
        setSyncStatus('error');
        console.error('Error hydrating user from Firestore:', error);
        try {
          handleFirestoreError(error, OperationType.GET, `users/${uid}`);
        } catch {
          // Swallow inside auth listener so app stays usable locally
        }
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsubscribe();
  }, [flushCloudSync, pushToast]);

  const enqueueUnlockedBadges = useCallback((badgeIds: string[]) => {
    if (badgeIds.length === 0) return;
    const unlockedEvents: BadgeUnlockEvent[] = [];
    for (const badgeId of badgeIds) {
      const badgeDef = BADGES.find((b) => b.id === badgeId);
      if (badgeDef) {
        unlockedEvents.push({
          id: badgeDef.id,
          title: badgeDef.title,
          description: badgeDef.description,
          criteriaText: badgeDef.criteriaText,
          icon: badgeDef.icon,
          tier: badgeDef.tier,
          tierLabel: badgeDef.tierLabel,
          nextTierHint: badgeDef.nextTierHint,
        });
      }
    }
    if (unlockedEvents.length > 0) {
      setBadgeUnlockQueue((prev) => {
        const existingIds = new Set(prev.map((e) => e.id));
        const uniqueNew = unlockedEvents.filter((e) => !existingIds.has(e.id));
        return [...prev, ...uniqueNew];
      });
    }
  }, []);

  const awardDirectXp = useCallback(
    (
      moduleId: ModuleId,
      xp: number,
      reason = '',
      deltas?: { correctDelta?: number; casesDelta?: number },
    ) => {
      const earnedXp = Math.min(MAX_XP_STEP_PER_SYNC, Math.max(0, Math.round(xp)));
      recentDirectXpRef.current = { moduleId, at: Date.now() };
      if (earnedXp <= 0) return;

      const prevProfile = profileRef.current;
      const currentWeek = getIsoWeekId();
      const baseWeeklyXp = prevProfile.weekId === currentWeek ? prevProfile.weeklyXp : 0;
      const nextXp = prevProfile.xp + earnedXp;
      const nextWeeklyXp = Math.min(nextXp, baseWeeklyXp + earnedXp);
      const nextLevel = computeLevelFromXp(nextXp);

      const streakUpdate = computeUpdatedStreak(prevProfile.lastActiveDate, prevProfile.streak);
      const safeCorrectDelta = Math.min(25, Math.max(0, Math.round(deltas?.correctDelta ?? 0)));
      const safeCasesDelta = Math.min(5, Math.max(0, Math.round(deltas?.casesDelta ?? 0)));

      const candidateProfile: UserProfile = {
        ...prevProfile,
        xp: nextXp,
        weeklyXp: nextWeeklyXp,
        weekId: currentWeek,
        level: nextLevel,
        streak: streakUpdate.streak,
        longestStreak: Math.max(prevProfile.longestStreak, streakUpdate.streak),
        lastActiveDate: streakUpdate.lastActiveDate,
        totalCorrect: prevProfile.totalCorrect + safeCorrectDelta,
        casesCompleted: prevProfile.casesCompleted + safeCasesDelta,
      };

      const nextBadges = evaluateBadges(candidateProfile);
      const newlyUnlocked = nextBadges.filter((id) => !prevProfile.badges.includes(id));
      candidateProfile.badges = nextBadges;

      setProfile(candidateProfile);
      profileRef.current = candidateProfile;

      scheduleCloudSync(moduleId);

      const cleanReason = reason.trim();
      pushToast({
        title: `+${earnedXp} XP`,
        detail: cleanReason
          ? `${MODULE_MAP[moduleId].title} · ${cleanReason}`
          : `${MODULE_MAP[moduleId].title} · Gesamt ${nextXp.toLocaleString('de-CH')} XP`,
        tone: 'xp',
      });

      if (nextLevel > prevProfile.level) {
        setLevelUpEvent({ newLevel: nextLevel, totalXp: nextXp });
      }

      enqueueUnlockedBadges(newlyUnlocked);
    },
    [enqueueUnlockedBadges, pushToast, scheduleCloudSync],
  );

  const handleModuleStateUpdate = useCallback(
    (moduleId: ModuleId, rawJson: string, isInitial = false, isNavigation = false) => {
      let parsedRaw: Record<string, unknown> | null = null;
      try {
        const obj = JSON.parse(rawJson);
        if (obj && typeof obj === 'object') {
          parsedRaw = obj as Record<string, unknown>;
        }
      } catch {
        return;
      }

      const nextModProgress = parseModuleProgress(moduleId, parsedRaw);
      const prevProfile = profileRef.current;
      const prevModProgress = prevProfile.modules[moduleId] ?? createEmptyModuleProgress(moduleId);

      const deltaMastered = Math.max(0, nextModProgress.masteredCount - prevModProgress.masteredCount);
      const deltaCorrect = Math.max(0, nextModProgress.correctCount - prevModProgress.correctCount);
      const deltaCases = Math.max(0, nextModProgress.casesCompleted - prevModProgress.casesCompleted);

      // Avoid double-counting XP if the game just reported complexity-weighted XP via awardDirectXp
      const recentDirect = recentDirectXpRef.current;
      const handledDirectly =
        !isInitial &&
        recentDirect !== null &&
        recentDirect.moduleId === moduleId &&
        Date.now() - recentDirect.at < 800;

      const suppressXp = isInitial || isNavigation || handledDirectly;
      const rawEarnedXp = suppressXp
        ? 0
        : deltaMastered * 15 + deltaCorrect * 10 + deltaCases * 40;
      const earnedXp = Math.min(MAX_XP_STEP_PER_SYNC, rawEarnedXp);

      const currentWeek = getIsoWeekId();
      const baseWeeklyXp = prevProfile.weekId === currentWeek ? prevProfile.weeklyXp : 0;
      const nextXp = prevProfile.xp + earnedXp;
      const nextWeeklyXp = Math.min(nextXp, baseWeeklyXp + earnedXp);
      const nextLevel = computeLevelFromXp(nextXp);

      const hasActivity =
        !isNavigation &&
        (earnedXp > 0 || (!isInitial && (deltaMastered > 0 || deltaCorrect > 0 || deltaCases > 0)));
      const streakUpdate = hasActivity
        ? computeUpdatedStreak(prevProfile.lastActiveDate, prevProfile.streak)
        : { streak: prevProfile.streak, lastActiveDate: prevProfile.lastActiveDate };

      const nextModules: Record<ModuleId, ModuleProgress> = {
        ...prevProfile.modules,
        [moduleId]: nextModProgress,
      };

      const candidateProfile: UserProfile = {
        ...prevProfile,
        xp: nextXp,
        weeklyXp: nextWeeklyXp,
        weekId: currentWeek,
        level: nextLevel,
        streak: streakUpdate.streak,
        longestStreak: Math.max(prevProfile.longestStreak, streakUpdate.streak),
        lastActiveDate: streakUpdate.lastActiveDate,
        totalCorrect: Math.max(
          prevProfile.totalCorrect + (suppressXp ? 0 : deltaCorrect),
          Object.values(nextModules).reduce((s, m) => s + m.correctCount, 0),
        ),
        casesCompleted: Math.max(
          prevProfile.casesCompleted + (suppressXp ? 0 : deltaCases),
          Object.values(nextModules).reduce((s, m) => s + m.casesCompleted, 0),
        ),
        modules: nextModules,
      };

      const nextBadges = evaluateBadges(candidateProfile);
      const newlyUnlocked = nextBadges.filter((id) => !prevProfile.badges.includes(id));
      candidateProfile.badges = nextBadges;

      setProfile(candidateProfile);
      profileRef.current = candidateProfile;

      if (!isInitial) {
        scheduleCloudSync(moduleId);
      }

      if (earnedXp > 0) {
        pushToast({
          title: `+${earnedXp} XP`,
          detail: `${MODULE_MAP[moduleId].title} · Gesamt ${nextXp.toLocaleString('de-CH')} XP`,
          tone: 'xp',
        });
      }

      if (nextLevel > prevProfile.level) {
        setLevelUpEvent({ newLevel: nextLevel, totalXp: nextXp });
      }

      if (!isInitial && newlyUnlocked.length > 0) {
        enqueueUnlockedBadges(newlyUnlocked);
      }
    },
    [enqueueUnlockedBadges, pushToast, scheduleCloudSync],
  );

  const updateDisplayName = useCallback(
    async (rawName: string) => {
      const cleaned = rawName.trim();
      if (cleaned.length < 2 || cleaned.length > 24) {
        return { ok: false, error: 'Der Anzeigename muss zwischen 2 und 24 Zeichen lang sein.' };
      }
      if (!DISPLAY_NAME_REGEX.test(cleaned)) {
        return {
          ok: false,
          error: 'Bitte verwende nur Buchstaben, Zahlen, Leerzeichen, Punkt, Bindestrich oder Unterstrich.',
        };
      }

      const current = profileRef.current;
      if (current.uid && !current.isGuest && auth.currentUser) {
        try {
          const batch = writeBatch(db);
          batch.update(doc(db, 'users', current.uid), {
            displayName: cleaned,
            updatedAt: serverTimestamp(),
          });
          batch.update(doc(db, 'leaderboard', current.uid), {
            displayName: cleaned,
            updatedAt: serverTimestamp(),
          });
          await batch.commit();
        } catch (error) {
          try {
            handleFirestoreError(error, OperationType.UPDATE, `users/${current.uid}`);
          } catch {
            // Logged structured error
          }
          return { ok: false, error: 'Anzeigename konnte nicht gespeichert werden. Bitte versuche es erneut.' };
        }
      }

      setProfile((prev) => ({
        ...prev,
        displayName: cleaned,
        needsOnboarding: false,
      }));
      pushToast({
        title: 'Anzeigename gespeichert',
        detail: `Du erscheinst nun als «${cleaned}».`,
        tone: 'success',
      });
      return { ok: true };
    },
    [pushToast],
  );

  const signInWithGoogle = useCallback(async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: mapAuthError(error) };
    }
  }, []);

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: mapAuthError(error) };
    }
  }, []);

  const registerWithEmail = useCallback(
    async (email: string, password: string, displayName: string) => {
      const cleaned = displayName.trim();
      if (cleaned.length < 2 || cleaned.length > 24 || !DISPLAY_NAME_REGEX.test(cleaned)) {
        return {
          ok: false,
          error: 'Bitte gib ein gültiges Pseudonym (2–24 Zeichen, Buchstaben/Zahlen) ein.',
        };
      }
      try {
        pendingRegistrationNameRef.current = cleaned;
        await createUserWithEmailAndPassword(auth, email, password);
        return { ok: true };
      } catch (error) {
        pendingRegistrationNameRef.current = null;
        return { ok: false, error: mapAuthError(error) };
      }
    },
    [],
  );

  const signOutUser = useCallback(async () => {
    if (syncTimerRef.current !== null) {
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
      await flushCloudSync().catch(() => {});
    }
    await signOut(auth);
    pushToast({
      title: 'Abgemeldet',
      detail: 'Dein Spielstand bleibt sicher in deinem Konto gespeichert.',
      tone: 'info',
    });
  }, [flushCloudSync, pushToast]);

  const deleteAccount = useCallback(
    async (
      passwordForReauth?: string,
    ): Promise<{ ok: boolean; requiresPasswordReauth?: boolean; error?: string }> => {
      const user = auth.currentUser;
      if (!user) {
        return { ok: false, error: 'Du bist aktuell nicht angemeldet.' };
      }

      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }

      const uid = user.uid;
      const hasPasswordProvider = user.providerData.some((p) => p.providerId === 'password');
      const hasGoogleProvider = user.providerData.some((p) => p.providerId === 'google.com');
      const lastSignInMs = user.metadata.lastSignInTime ? Date.parse(user.metadata.lastSignInTime) : 0;
      const isStaleSession = !lastSignInMs || Date.now() - lastSignInMs > 4 * 60 * 1000;

      // Ensure fresh authentication BEFORE removing Firestore documents so a cancelled re-auth never leaves partial state
      try {
        if (passwordForReauth && user.email && hasPasswordProvider) {
          const cred = EmailAuthProvider.credential(user.email, passwordForReauth);
          await reauthenticateWithCredential(user, cred);
        } else if (isStaleSession) {
          if (hasGoogleProvider) {
            await reauthenticateWithPopup(user, googleProvider);
          } else if (hasPasswordProvider) {
            return {
              ok: false,
              requiresPasswordReauth: true,
              error: 'Zur Sicherheit braucht es kurz dein Passwort, bevor der Account gelöscht wird.',
            };
          }
        }
      } catch (error) {
        const code = (error as { code?: string })?.code || '';
        if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
          return { ok: false, error: 'Bestätigung über Google wurde abgebrochen.' };
        }
        return {
          ok: false,
          requiresPasswordReauth: hasPasswordProvider && !hasGoogleProvider,
          error: mapAuthError(error),
        };
      }

      // 1. Delete subcollection documents while parent users/{uid} document still exists
      try {
        const [modulesSnap, tasksSnap] = await Promise.all([
          getDocs(query(collection(db, 'users', uid, 'modules'), where('uid', '==', uid))).catch(
            () => null,
          ),
          getDocs(query(collection(db, 'users', uid, 'liveExamTasks'), where('uid', '==', uid))).catch(
            () => null,
          ),
        ]);

        const subDocs = [
          ...(modulesSnap ? modulesSnap.docs : []),
          ...(tasksSnap ? tasksSnap.docs : []),
        ];

        for (let i = 0; i < subDocs.length; i += 400) {
          const batch = writeBatch(db);
          for (const d of subDocs.slice(i, i + 400)) {
            batch.delete(d.ref);
          }
          await batch.commit();
        }

        // 2. Delete leaderboard projection & user root document
        const [userSnap, lbSnap] = await Promise.all([
          getDoc(doc(db, 'users', uid)).catch(() => null),
          getDoc(doc(db, 'leaderboard', uid)).catch(() => null),
        ]);

        if (userSnap?.exists() || lbSnap?.exists()) {
          const rootBatch = writeBatch(db);
          if (lbSnap?.exists()) {
            rootBatch.delete(doc(db, 'leaderboard', uid));
          }
          if (userSnap?.exists()) {
            rootBatch.delete(doc(db, 'users', uid));
          }
          await rootBatch.commit();
        }
      } catch (error) {
        try {
          handleFirestoreError(error, OperationType.DELETE, `users/${uid}`);
        } catch {
          // Structured error logged
        }
        return {
          ok: false,
          error: 'Cloud-Daten konnten nicht gelöscht werden. Bitte versuche es erneut.',
        };
      }

      // 3. Delete Firebase Auth account
      try {
        await deleteUser(user);
      } catch (error) {
        const code = (error as { code?: string })?.code || '';
        if (code === 'auth/requires-recent-login') {
          if (hasGoogleProvider) {
            try {
              await reauthenticateWithPopup(user, googleProvider);
              await deleteUser(user);
            } catch (reauthErr) {
              return { ok: false, error: mapAuthError(reauthErr) };
            }
          } else {
            return {
              ok: false,
              requiresPasswordReauth: true,
              error: 'Bitte gib zur Bestätigung kurz dein Passwort ein.',
            };
          }
        } else {
          return { ok: false, error: mapAuthError(error) };
        }
      }

      // 4. Reset local platform profile state cleanly back to guest mode
      cloudSnapshotRef.current = null;
      dirtyModulesRef.current.clear();
      try {
        window.localStorage.removeItem(PROFILE_STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      const cleanGuest = buildInitialGuestProfile();
      setProfile(cleanGuest);
      profileRef.current = cleanGuest;
      setSyncStatus('local');
      setLeaderboardAllTime([]);
      setLeaderboardWeekly([]);
      setMyAllTimeRank(null);
      setMyWeeklyRank(null);

      pushToast({
        title: 'Account dauerhaft gelöscht',
        detail: 'Dein Konto und alle Cloud-Daten wurden vollständig entfernt.',
        tone: 'success',
      });
      return { ok: true };
    },
    [pushToast],
  );

  const refreshLeaderboard = useCallback(async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) return;

    setLeaderboardLoading(true);
    try {
      const q = query(
        collection(db, 'leaderboard'),
        where('isPublic', '==', true),
        limit(500),
      );
      const snap = await getDocs(q);
      const currentWeek = getIsoWeekId();

      const allEntries: LeaderboardEntry[] = [];
      snap.forEach((d) => {
        const data = d.data();
        allEntries.push({
          uid: String(data.uid || d.id),
          displayName: String(data.displayName || 'Studierende'),
          xp: typeof data.xp === 'number' ? data.xp : 0,
          weeklyXp:
            data.weekId === currentWeek && typeof data.weeklyXp === 'number' ? data.weeklyXp : 0,
          weekId: String(data.weekId || currentWeek),
          level: typeof data.level === 'number' ? data.level : 1,
          streak: typeof data.streak === 'number' ? data.streak : 0,
          badgeCount: typeof data.badgeCount === 'number' ? data.badgeCount : 0,
        });
      });

      const sortedAll = [...allEntries].sort((a, b) => b.xp - a.xp || a.uid.localeCompare(b.uid));
      const sortedWeek = [...allEntries]
        .filter((e) => e.weeklyXp > 0 || e.uid === uid)
        .sort((a, b) => b.weeklyXp - a.weeklyXp || a.uid.localeCompare(b.uid));

      setLeaderboardAllTime(sortedAll);
      setLeaderboardWeekly(sortedWeek);

      const allIdx = sortedAll.findIndex((e) => e.uid === uid);
      const weekIdx = sortedWeek.findIndex((e) => e.uid === uid);
      setMyAllTimeRank(allIdx >= 0 ? allIdx + 1 : null);
      setMyWeeklyRank(weekIdx >= 0 ? weekIdx + 1 : null);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, 'leaderboard');
      } catch {
        // Logged structured error
      }
    } finally {
      setLeaderboardLoading(false);
    }
  }, []);

  const exportBackupJson = useCallback(() => {
    const rawModules: Record<string, unknown> = {};
    for (const mod of MODULES) {
      const state = readRawModuleState(mod.id);
      if (state) rawModules[mod.id] = state;
    }
    return JSON.stringify(
      {
        backupVersion: 1,
        exportedAt: new Date().toISOString(),
        profile: {
          displayName: profileRef.current.displayName,
          xp: profileRef.current.xp,
          weeklyXp: profileRef.current.weeklyXp,
          weekId: profileRef.current.weekId,
          streak: profileRef.current.streak,
          longestStreak: profileRef.current.longestStreak,
          lastActiveDate: profileRef.current.lastActiveDate,
          badges: profileRef.current.badges,
        },
        modules: rawModules,
      },
      null,
      2,
    );
  }, []);

  const importBackupJson = useCallback(
    (jsonText: string) => {
      try {
        const parsed = JSON.parse(jsonText) as {
          modules?: Record<string, unknown>;
          profile?: Partial<UserProfile>;
        };
        if (!parsed || typeof parsed !== 'object' || !parsed.modules || typeof parsed.modules !== 'object') {
          return { ok: false, error: 'Ungültiges Backup-Format.' };
        }

        const nextModules: Record<ModuleId, ModuleProgress> = { ...profileRef.current.modules };
        for (const mod of MODULES) {
          const importedRaw = parsed.modules[mod.id];
          if (importedRaw && typeof importedRaw === 'object' && !Array.isArray(importedRaw)) {
            const merged = mergeRawModuleStates(
              mod.id,
              readRawModuleState(mod.id),
              importedRaw as Record<string, unknown>,
            );
            if (merged) {
              writeRawModuleState(mod.id, merged);
              nextModules[mod.id] = parseModuleProgress(mod.id, merged);
              dirtyModulesRef.current.add(mod.id);
            }
          }
        }

        const prev = profileRef.current;
        const importedXp =
          typeof parsed.profile?.xp === 'number' && parsed.profile.xp > prev.xp
            ? prev.isGuest
              ? Math.floor(parsed.profile.xp)
              : Math.min(prev.xp + MAX_XP_STEP_PER_SYNC, Math.floor(parsed.profile.xp))
            : prev.xp;
        const nextProfile: UserProfile = {
          ...prev,
          xp: importedXp,
          level: computeLevelFromXp(importedXp),
          modules: nextModules,
          totalCorrect: Math.max(
            prev.totalCorrect,
            Object.values(nextModules).reduce((s, m) => s + m.correctCount, 0),
          ),
          casesCompleted: Math.max(
            prev.casesCompleted,
            Object.values(nextModules).reduce((s, m) => s + m.casesCompleted, 0),
          ),
        };
        nextProfile.badges = evaluateBadges(nextProfile);

        setProfile(nextProfile);
        profileRef.current = nextProfile;
        setIframeVersion((v) => v + 1);
        scheduleCloudSync();
        pushToast({
          title: 'Backup wiederhergestellt',
          detail: 'Dein gespeicherter Lernstand wurde erfolgreich zusammengeführt.',
          tone: 'success',
        });
        return { ok: true };
      } catch {
        return { ok: false, error: 'Die Datei konnte nicht gelesen werden (kein gültiges JSON).' };
      }
    },
    [pushToast, scheduleCloudSync],
  );

  // Re-scan local module progress on cross-tab storage events
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      const matched = MODULES.find(
        (m) => m.storageKey === e.key || getCanonicalStorageKey(m.id) === e.key,
      );
      if (matched && e.newValue) {
        handleModuleStateUpdate(matched.id, e.newValue, false);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [handleModuleStateUpdate]);

  const value = useMemo<PlatformContextValue>(
    () => ({
      profile,
      authReady,
      firebaseEnabled: true,
      syncStatus,
      iframeVersion,
      toasts,
      levelUpEvent,
      badgeUnlockQueue,
      authModalOpen,
      setAuthModalOpen,
      dismissLevelUp,
      dismissBadgeUnlock,
      dismissToast,
      pushToast,
      handleModuleStateUpdate,
      awardDirectXp,
      updateDisplayName,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      signOutUser,
      deleteAccount,
      leaderboardAllTime,
      leaderboardWeekly,
      myAllTimeRank,
      myWeeklyRank,
      leaderboardLoading,
      refreshLeaderboard,
      exportBackupJson,
      importBackupJson,
    }),
    [
      profile,
      authReady,
      syncStatus,
      iframeVersion,
      toasts,
      levelUpEvent,
      badgeUnlockQueue,
      authModalOpen,
      dismissLevelUp,
      dismissBadgeUnlock,
      dismissToast,
      pushToast,
      handleModuleStateUpdate,
      awardDirectXp,
      updateDisplayName,
      signInWithGoogle,
      signInWithEmail,
      registerWithEmail,
      signOutUser,
      deleteAccount,
      leaderboardAllTime,
      leaderboardWeekly,
      myAllTimeRank,
      myWeeklyRank,
      leaderboardLoading,
      refreshLeaderboard,
      exportBackupJson,
      importBackupJson,
    ],
  );

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error('usePlatform must be used within PlatformProvider');
  }
  return ctx;
}
