// Open string alias so future modules (e.g. 'sozdle', 'statdle') plug in cleanly without schema breaks
export type ModuleId = string;

export interface ModuleMode {
  id: string;
  emoji: string;
  label: string;
  description: string;
  category: 'lernen' | 'ueben' | 'fall' | 'pruefung';
  subTabs?: string[];
}

export interface ModuleConfig {
  id: ModuleId;
  emoji: string;
  route: string;
  iframeSrc: string;
  storageKey: string;
  legacyStorageKeys?: string[];
  title: string;
  shortTitle: string;
  courseCode: string;
  subtitle: string;
  description: string;
  accentColor: string;
  accentSoft: string;
  totalItems: number;
  itemLabel: string;
  totalCases: number;
  caseLabel: string;
  modesCount: number;
  highlights: string[];
  modes: ModuleMode[];
}

export interface ModuleProgress {
  moduleId: ModuleId;
  progressPct: number;
  masteredCount: number;
  uncertainCount: number;
  repeatCount: number;
  totalCount: number;
  correctCount: number;
  casesCompleted: number;
  lastUpdatedAt: string | null;
}

export type BadgeIconName =
  | 'sparkles'
  | 'flame'
  | 'calendar'
  | 'award'
  | 'layers'
  | 'stethoscope'
  | 'trophy'
  | 'graduation'
  | 'check'
  | 'zap'
  | 'clipboard'
  | 'book'
  | 'target'
  | 'brain';

export type BadgeTierLevel = 'bronze' | 'silver' | 'gold' | 'platinum';

export type BadgeMetricKey =
  | 'totalMastered'
  | 'totalCorrect'
  | 'totalCases'
  | 'bestStreak'
  | 'xp'
  | 'modulesMastered80'
  | 'weeklyXp';

export interface BadgeTierStep {
  id: string;
  tier: BadgeTierLevel;
  tierLabel: 'Bronze' | 'Silber' | 'Gold' | 'Platin';
  threshold: number;
  criteriaText: string;
}

export interface TieredBadgeSeries {
  seriesId: string;
  title: string;
  description: string;
  unitLabel: string;
  metricKey: BadgeMetricKey;
  icon: BadgeIconName;
  tiers: BadgeTierStep[];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  criteriaText: string;
  icon: BadgeIconName;
  tier?: BadgeTierLevel;
  tierLabel?: 'Bronze' | 'Silber' | 'Gold' | 'Platin';
  seriesId?: string;
  nextTierHint?: string;
}

export interface BadgeUnlockEvent {
  id: string;
  title: string;
  description: string;
  criteriaText: string;
  icon: BadgeIconName;
  tier?: BadgeTierLevel;
  tierLabel?: 'Bronze' | 'Silber' | 'Gold' | 'Platin';
  nextTierHint?: string;
}

export interface UserProfile {
  uid: string | null;
  displayName: string;
  email: string | null;
  isGuest: boolean;
  needsOnboarding: boolean;
  xp: number;
  weeklyXp: number;
  weekId: string;
  level: number;
  streak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  badges: string[];
  totalCorrect: number;
  casesCompleted: number;
  modules: Record<ModuleId, ModuleProgress>;
}

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  xp: number;
  weeklyXp: number;
  weekId: string;
  level: number;
  streak: number;
  badgeCount: number;
  updatedAt?: unknown;
}

export interface PlatformToast {
  id: string;
  title: string;
  detail?: string;
  tone: 'xp' | 'badge' | 'info' | 'success' | 'error';
}

export interface LevelUpEvent {
  newLevel: number;
  totalXp: number;
}
