import {
  BADGES,
  MODULE_MAP,
  TIERED_BADGE_SERIES,
  XP_PER_LEVEL,
  createEmptyModuleProgress,
} from '../data/modules';
import type { BadgeMetricKey, ModuleId, ModuleProgress, UserProfile } from '../types/platform';

const STATUS_PRIORITY: Record<string, number> = {
  wiederholen: 1,
  unsicher: 2,
  sicher: 3,
};

const KNOWN_STATUS_MAP_KEYS = [
  'symStatus',
  'st',
  'defStatus',
  'subStatus',
  'ftStatus',
  'ftSt',
  'statuses',
  'itemStatus',
  'cardStatus',
  'mastery',
];

export function getCanonicalStorageKey(moduleId: ModuleId): string {
  return `psychdle_canonical_state_${moduleId}`;
}

export function getLocalDateString(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getIsoWeekId(date = new Date()): string {
  const target = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((target.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${target.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function computeLevelFromXp(xp: number): number {
  const safeXp = Math.max(0, Math.floor(xp));
  return Math.floor(safeXp / XP_PER_LEVEL) + 1;
}

export function computeLevelProgress(xp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  pct: number;
} {
  const safeXp = Math.max(0, Math.floor(xp));
  const level = computeLevelFromXp(safeXp);
  const currentLevelXp = safeXp % XP_PER_LEVEL;
  const pct = Math.min(100, Math.round((currentLevelXp / XP_PER_LEVEL) * 100));
  return {
    level,
    currentLevelXp,
    nextLevelXp: XP_PER_LEVEL,
    pct,
  };
}

export function computeUpdatedStreak(
  lastActiveDate: string | null,
  currentStreak: number,
  todayStr = getLocalDateString(),
): { streak: number; lastActiveDate: string } {
  if (!lastActiveDate) {
    return { streak: Math.max(1, currentStreak), lastActiveDate: todayStr };
  }
  if (lastActiveDate === todayStr) {
    return { streak: Math.max(1, currentStreak), lastActiveDate: todayStr };
  }

  const prev = new Date(`${lastActiveDate}T00:00:00`);
  const curr = new Date(`${todayStr}T00:00:00`);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86400000);

  if (diffDays === 1) {
    return { streak: Math.max(1, currentStreak) + 1, lastActiveDate: todayStr };
  }
  if (diffDays > 1) {
    return { streak: 1, lastActiveDate: todayStr };
  }
  return { streak: Math.max(1, currentStreak), lastActiveDate };
}

function isStatusMap(val: unknown): val is Record<string, string> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false;
  const entries = Object.values(val as Record<string, unknown>);
  if (entries.length === 0) return false;
  return entries.some((v) => v === 'sicher' || v === 'unsicher' || v === 'wiederholen');
}

function countStatuses(map: unknown): { sicher: number; unsicher: number; wiederholen: number } {
  let sicher = 0;
  let unsicher = 0;
  let wiederholen = 0;
  if (map && typeof map === 'object' && !Array.isArray(map)) {
    for (const val of Object.values(map as Record<string, unknown>)) {
      if (val === 'sicher') sicher++;
      else if (val === 'unsicher') unsicher++;
      else if (val === 'wiederholen') wiederholen++;
    }
  }
  return { sicher, unsicher, wiederholen };
}

function safeNum(v: unknown): number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
}

/**
 * Schema-resilient progress parser supporting all existing modules AND future Gemini-generated modules.
 * Falls back to scanning generic status maps & counters if an update renames internal fields.
 */
export function parseModuleProgress(moduleId: ModuleId, rawState: Record<string, unknown> | null): ModuleProgress {
  const base = createEmptyModuleProgress(moduleId);
  if (!rawState || typeof rawState !== 'object') {
    return base;
  }

  const cfg = MODULE_MAP[moduleId];
  const totalItems = cfg?.totalItems ?? 50;
  const totalCases = cfg?.totalCases ?? 10;

  let mastered = 0;
  let uncertain = 0;
  let repeat = 0;
  let correctCount = 0;
  let casesCompleted = 0;

  if (moduleId === 'amdpdle') {
    const counts = countStatuses(rawState.symStatus ?? rawState.statuses);
    mastered = counts.sicher;
    uncertain = counts.unsicher;
    repeat = counts.wiederholen;
    const sfsf = (rawState.sfsf as Record<string, unknown> | undefined) ?? {};
    const exam = (rawState.exam as Record<string, unknown> | undefined) ?? {};
    correctCount =
      safeNum(rawState.duelScore) +
      safeNum(rawState.vigTotalHits) +
      safeNum(rawState.vigExplHits) +
      safeNum(sfsf.hits) +
      Math.max(safeNum(rawState.examTotalHits), safeNum(exam.hits));
    casesCompleted = Array.isArray(rawState.vigDoneIds)
      ? Math.min(totalCases, rawState.vigDoneIds.length)
      : 0;
  } else if (moduleId === 'icddle') {
    const counts = countStatuses(rawState.st ?? rawState.statuses);
    mastered = counts.sicher;
    uncertain = counts.unsicher;
    repeat = counts.wiederholen;
    const mxE = (rawState.mxE as Record<string, unknown> | undefined) ?? {};
    const mxM = (rawState.mxM as Record<string, unknown> | undefined) ?? {};
    const mxH = (rawState.mxH as Record<string, unknown> | undefined) ?? {};
    const ts = (rawState.ts as Record<string, unknown> | undefined) ?? {};
    const mc = (rawState.mc as Record<string, unknown> | undefined) ?? {};
    correctCount =
      safeNum(rawState.dSc) +
      safeNum(rawState.labH) +
      safeNum(rawState.labQH) +
      safeNum(mxE.h) +
      safeNum(mxM.h) +
      safeNum(mxH.h) +
      safeNum(ts.h) +
      safeNum(mc.h);
    casesCompleted = Array.isArray(rawState.labDoneIds)
      ? Math.min(totalCases, rawState.labDoneIds.length)
      : 0;
  } else if (moduleId === 'kvtdle') {
    const counts = countStatuses(rawState.defStatus ?? rawState.statuses);
    mastered = counts.sicher;
    uncertain = counts.unsicher;
    repeat = counts.wiederholen;
    correctCount = safeNum(rawState.right ?? rawState.correctCount);
    const caseDone = rawState.caseDone;
    casesCompleted =
      caseDone && typeof caseDone === 'object' ? Math.min(totalCases, Object.keys(caseDone).length) : 0;
  } else if (moduleId === 'freuddle') {
    const counts = countStatuses(rawState.statuses ?? rawState.defStatus);
    mastered = counts.sicher;
    uncertain = counts.unsicher;
    repeat = counts.wiederholen;
    correctCount = safeNum(rawState.correctCount ?? rawState.right);
    const completedCases = rawState.caseDoneIds ?? rawState.casesCompleted ?? rawState.caseDone;
    if (Array.isArray(completedCases)) {
      casesCompleted = Math.min(totalCases, completedCases.length);
    } else if (completedCases && typeof completedCases === 'object') {
      casesCompleted = Math.min(totalCases, Object.keys(completedCases).length);
    } else {
      casesCompleted = 0;
    }
  } else if (moduleId === 'humandle' || moduleId === 'systemdle') {
    const counts = countStatuses(rawState.statuses);
    mastered = counts.sicher;
    uncertain = counts.unsicher;
    repeat = counts.wiederholen;
    correctCount = safeNum(rawState.correctCount);
    casesCompleted = Array.isArray(rawState.caseDoneIds)
      ? Math.min(totalCases, rawState.caseDoneIds.length)
      : 0;
  } else {
    // Generic resilient parser for future added modules
    for (const key of KNOWN_STATUS_MAP_KEYS) {
      if (isStatusMap(rawState[key])) {
        const counts = countStatuses(rawState[key]);
        if (counts.sicher + counts.unsicher + counts.wiederholen > mastered + uncertain + repeat) {
          mastered = counts.sicher;
          uncertain = counts.unsicher;
          repeat = counts.wiederholen;
        }
      }
    }
    correctCount = Math.max(safeNum(rawState.correctCount), safeNum(rawState.right), safeNum(rawState.score));
    const done = rawState.caseDone ?? rawState.casesCompleted;
    if (Array.isArray(done)) casesCompleted = Math.min(totalCases, done.length);
    else if (done && typeof done === 'object') casesCompleted = Math.min(totalCases, Object.keys(done).length);
    else casesCompleted = Math.min(totalCases, safeNum(done));
  }

  const itemRatio = totalItems > 0 ? Math.min(1, mastered / totalItems) : 0;
  const activityRatio =
    totalCases > 0
      ? Math.min(1, (casesCompleted + Math.min(correctCount / 10, totalCases)) / totalCases)
      : Math.min(1, correctCount / 20);
  const progressPct =
    mastered >= totalItems
      ? 100
      : Math.min(100, Math.round(itemRatio * 85 + activityRatio * 15));

  return {
    moduleId,
    progressPct,
    masteredCount: Math.min(totalItems, mastered),
    uncertainCount: uncertain,
    repeatCount: repeat,
    totalCount: totalItems,
    correctCount,
    casesCompleted,
    lastUpdatedAt: new Date().toISOString(),
  };
}

/**
 * Forward-compatible state merger: preserves unknown future fields, takes higher mastery
 * ('sicher' > 'unsicher' > 'wiederholen') on any status map, and takes max on numeric progress counters.
 */
export function mergeRawModuleStates(
  _moduleId: ModuleId,
  localRaw: Record<string, unknown> | null,
  cloudRaw: Record<string, unknown> | null,
): Record<string, unknown> | null {
  if (!localRaw) return cloudRaw;
  if (!cloudRaw) return localRaw;

  const merged: Record<string, unknown> = { ...cloudRaw, ...localRaw };
  const allKeys = new Set([...Object.keys(cloudRaw), ...Object.keys(localRaw)]);

  for (const key of allKeys) {
    const a = cloudRaw[key];
    const b = localRaw[key];

    // Merge status maps by highest mastery priority
    if (KNOWN_STATUS_MAP_KEYS.includes(key) || isStatusMap(a) || isStatusMap(b)) {
      const mapA = a && typeof a === 'object' && !Array.isArray(a) ? (a as Record<string, string>) : {};
      const mapB = b && typeof b === 'object' && !Array.isArray(b) ? (b as Record<string, string>) : {};
      const out: Record<string, string> = { ...mapA };
      for (const [k, v] of Object.entries(mapB)) {
        const prevPrio = STATUS_PRIORITY[out[k]] ?? 0;
        const nextPrio = STATUS_PRIORITY[v] ?? 0;
        if (nextPrio >= prevPrio) {
          out[k] = v;
        }
      }
      merged[key] = out;
      continue;
    }

    // Union completed-case maps (e.g. caseDone)
    if (key === 'caseDone' && a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
      merged[key] = { ...(a as Record<string, unknown>), ...(b as Record<string, unknown>) };
      continue;
    }

    // Union completed-case ID arrays (e.g. caseDoneIds, labDoneIds, vigDoneIds)
    if (['caseDoneIds', 'labDoneIds', 'vigDoneIds'].includes(key) && (Array.isArray(a) || Array.isArray(b))) {
      const listA = Array.isArray(a) ? a : [];
      const listB = Array.isArray(b) ? b : [];
      merged[key] = Array.from(new Set([...listA, ...listB]));
      continue;
    }

    // Preserve highest progress counters across updates & devices
    if (
      ['duelScore', 'vigTotalHits', 'vigExplHits', 'examTotalHits', 'labH', 'labQH', 'dSc', 'right', 'total', 'xp', 'correctCount', 'totalCount'].includes(key) &&
      (typeof a === 'number' || typeof b === 'number')
    ) {
      merged[key] = Math.max(safeNum(a), safeNum(b));
    }
  }

  return merged;
}

export function getBadgeMetricValue(profile: UserProfile, metricKey: BadgeMetricKey): number {
  const modList = Object.values(profile.modules);
  switch (metricKey) {
    case 'totalMastered':
      return modList.reduce((acc, m) => acc + m.masteredCount, 0);
    case 'totalCorrect':
      return Math.max(
        profile.totalCorrect,
        modList.reduce((acc, m) => acc + m.correctCount, 0),
      );
    case 'totalCases':
      return Math.max(
        profile.casesCompleted,
        modList.reduce((acc, m) => acc + m.casesCompleted, 0),
      );
    case 'bestStreak':
      return Math.max(profile.streak, profile.longestStreak);
    case 'xp':
      return profile.xp;
    case 'modulesMastered80':
      return modList.filter((m) => m.progressPct >= 80).length;
    case 'weeklyXp':
      return profile.weeklyXp;
  }
}

export function evaluateBadges(profile: UserProfile): string[] {
  const earned = new Set<string>(profile.badges);
  const modList = Object.values(profile.modules);
  const totalMastered = getBadgeMetricValue(profile, 'totalMastered');
  const totalCorrect = getBadgeMetricValue(profile, 'totalCorrect');

  // 1. Multi-tier badge series (Bronze -> Silber -> Gold -> Platin)
  for (const series of TIERED_BADGE_SERIES) {
    const val = getBadgeMetricValue(profile, series.metricKey);
    for (const step of series.tiers) {
      if (val >= step.threshold) {
        earned.add(step.id);
      }
    }
  }

  // 2. Milestone badges
  if (totalCorrect >= 1 || totalMastered >= 1 || profile.xp >= 10) {
    earned.add('first_round');
  }
  if (modList.length > 0 && modList.every((m) => m.progressPct >= 10)) {
    earned.add('all_four_started');
  }
  if ((profile.modules.amdpdle?.progressPct ?? 0) >= 50) {
    earned.add('amdp_pro');
  }
  if ((profile.modules.icddle?.progressPct ?? 0) >= 50) {
    earned.add('icd_pro');
  }
  if ((profile.modules.kvtdle?.progressPct ?? 0) >= 50) {
    earned.add('kvt_pro');
  }
  if ((profile.modules.freuddle?.progressPct ?? 0) >= 50) {
    earned.add('freud_pro');
  }
  if ((profile.modules.humandle?.progressPct ?? 0) >= 50) {
    earned.add('human_pro');
  }
  if ((profile.modules.systemdle?.progressPct ?? 0) >= 50) {
    earned.add('system_pro');
  }

  return BADGES.map((b) => b.id).filter((id) => earned.has(id));
}

export function computeOverallProgress(modules: Record<ModuleId, ModuleProgress>): {
  pct: number;
  totalMastered: number;
  totalItems: number;
  totalCases: number;
} {
  const list = Object.values(modules);
  const totalMastered = list.reduce((s, m) => s + m.masteredCount, 0);
  const totalItems = list.reduce((s, m) => s + m.totalCount, 0);
  const totalCases = list.reduce((s, m) => s + m.casesCompleted, 0);
  const pct =
    list.length > 0 ? Math.round(list.reduce((s, m) => s + m.progressPct, 0) / list.length) : 0;
  return { pct, totalMastered, totalItems, totalCases };
}
