import type {
  BadgeDefinition,
  ModuleConfig,
  ModuleId,
  ModuleProgress,
  TieredBadgeSeries,
} from '../types/platform';

export const MODULES: ModuleConfig[] = [
  {
    id: 'amdpdle',
    route: '/amdpdle',
    iframeSrc: '/modules/amdpdle/index.html',
    storageKey: 'amdpdle_beta_v1_state',
    title: 'AMDPdle',
    shortTitle: 'AMDPdle',
    courseCode: 'KP1 · ZHAW',
    subtitle: 'Psychischer Befund nach AMDP',
    description:
      '12 Befundbereiche und 100 Kernsymptome mit Mindmap, Zuordnungs-Übungen, Abgrenzungs-Duellen, 20 Fallvignetten und S/F/SF-Training.',
    accentColor: '#0F766E',
    accentSoft: '#F0FDFA',
    totalItems: 100,
    itemLabel: 'Symptome',
    totalCases: 20,
    caseLabel: 'Fallvignetten',
    modesCount: 5,
    highlights: ['100 Kernsymptome', '20 Fallvignetten', 'S/F/SF & Prüfung'],
    modes: [
      {
        id: 'mindmap',
        label: 'Mindmap & Selbstcheck',
        description: 'Alle 12 Befundbereiche und 100 Kernsymptome systematisch durchgehen und selbst einschätzen.',
        category: 'lernen',
      },
      {
        id: 'connect',
        label: 'Verbinden & Zuordnen',
        description: 'Symptome, Definitionen und Befundbereiche per Linien- und Zuordnungs-Training festigen.',
        category: 'ueben',
      },
      {
        id: 'duel',
        label: 'Abgrenzung & Freitext',
        description: 'Typische Verwechslungsgefahren trennen und Fachbegriffe im Freitext aktiv abrufen.',
        category: 'ueben',
      },
      {
        id: 'vignettes',
        label: 'Fallvignetten',
        description: '20 klinische Fallvignetten mit Befundmarkierung und Explorationsfragen bearbeiten.',
        category: 'fall',
      },
      {
        id: 'basics',
        label: 'S/F/SF & Prüfung',
        description: 'Selbst-/Fremdbeurteilung (S/F/SF), Grundlagen und Prüfungsfragen unter Zeitdruck trainieren.',
        category: 'pruefung',
      },
    ],
  },
  {
    id: 'icddle',
    route: '/icddle',
    iframeSrc: '/modules/icddle/index.html',
    storageKey: 'icddle_beta_v2_state',
    title: 'ICDdle',
    shortTitle: 'ICDdle',
    courseCode: 'KP1 · ZHAW',
    subtitle: 'ICD-10 Diagnosetrainer & ICD-11',
    description:
      '10 Diagnosegruppen, 60 Störungsbilder, Matrix-Trainer, Differentialdiagnostik-Duelle, 15 klinische Fälle und Zeitkriterien.',
    accentColor: '#4338CA',
    accentSoft: '#EEF2FF',
    totalItems: 60,
    itemLabel: 'Diagnosen',
    totalCases: 15,
    caseLabel: 'Diagnose-Fälle',
    modesCount: 6,
    highlights: ['60 ICD-10 Codes', '15 Diagnose-Fälle', 'Zeitkriterien & ICD-11'],
    modes: [
      {
        id: 'mindmap',
        label: 'Mindmap & Kriterien',
        description: '10 Diagnosegruppen und 60 ICD-10 Störungen strukturiert erkunden und abfragen.',
        category: 'lernen',
      },
      {
        id: 'matrix',
        label: 'Matrix-Trainer',
        description: 'ICD-10 Codes, Kategorien und Subtypen in drei Schwierigkeitsstufen sicher beherrschen.',
        category: 'ueben',
      },
      {
        id: 'connect',
        label: 'Verbinden & Zuordnen',
        description: 'Diagnosen, Leitsymptome und Gruppen verknüpfen und korrekt einsortieren.',
        category: 'ueben',
      },
      {
        id: 'duel',
        label: 'DD-Duell & Freitext',
        description: 'Differentialdiagnosen trennscharf abgrenzen und Codes aktiv im Freitext benennen.',
        category: 'ueben',
      },
      {
        id: 'lab',
        label: 'Diagnose-Labor',
        description: '15 klinische Fallvignetten Schritt für Schritt codieren und klinisch begründen.',
        category: 'fall',
      },
      {
        id: 'exam',
        label: 'Zeitkriterien & Prüfung',
        description: 'Zeitkriterien, ICD-11-Änderungen und Multiple-Choice-Prüfungsfragen trainieren.',
        category: 'pruefung',
      },
    ],
  },
  {
    id: 'kvtdle',
    route: '/kvtdle',
    iframeSrc: '/modules/kvtdle/index.html',
    storageKey: 'kvtdle_v1_state',
    title: 'KVTdle',
    shortTitle: 'KVTdle',
    courseCode: 'PS1-4 · ZHAW',
    subtitle: 'KVT-Fallkonzeption & Nachweis',
    description:
      '10-Kachel-Board, 36 Kern-Definitionen, Sortier- & Matrix-Training, Abgrenzungs-Duelle, 6 Fall-Nachweise und 30er-Prüfung.',
    accentColor: '#047857',
    accentSoft: '#ECFDF5',
    totalItems: 36,
    itemLabel: 'Definitionen',
    totalCases: 6,
    caseLabel: 'Fall-Nachweise',
    modesCount: 6,
    highlights: ['10-Kachel-Board', '6 Fall-Nachweise', '30er-Prüfung'],
    modes: [
      {
        id: 'board',
        label: '10-Kachel-Board',
        description: 'Die 10 Bausteine der KVT-Fallkonzeption (Situativ, Kontext, Therapie) im Überblick trainieren.',
        category: 'lernen',
      },
      {
        id: 'defs',
        label: 'Definitions-Check',
        description: '36 KVT-Kernbegriffe im Freitext definieren und anhand der Musterlösung selbst bewerten.',
        category: 'lernen',
      },
      {
        id: 'sys',
        label: 'Verbinden & Matrix',
        description: 'SORCK-Elemente, Verstärkungsprinzipien und Verfahren verbinden, sortieren und zuordnen.',
        category: 'ueben',
      },
      {
        id: 'duel',
        label: 'Abgrenzung & Freitext',
        description: 'KVT-Konzepte im Direktvergleich abgrenzen und in Beispielsätzen erkennen.',
        category: 'ueben',
      },
      {
        id: 'cases',
        label: 'Fall-Nachweis-Labor',
        description: '6 vollständige KVT-Prüfungsfälle kachelweise analysieren und belegen.',
        category: 'fall',
      },
      {
        id: 'sprint',
        label: 'Sprint & 30er-Prüfung',
        description: 'Tempotraining, Vergleichskarten und 30-Aufgaben-Prüfungssimulation mit Auswertung.',
        category: 'pruefung',
      },
    ],
  },
  {
    id: 'freuddle',
    route: '/freuddle',
    iframeSrc: '/modules/freuddle/index.html',
    storageKey: 'psydyn_b3_state',
    title: 'FREUDdle',
    shortTitle: 'FREUDdle',
    courseCode: 'PS1-1 · ZHAW',
    subtitle: 'Psychodynamische Ansätze (PsyDyn)',
    description:
      '6 Theorieblöcke, 81 Konzepte, 3-Stufen-Matrix, Abgrenzungs-Duelle, 12 Fälle im Therapielabor sowie A-Typ & Kprim-Prüfungsmodus.',
    accentColor: '#9F1239',
    accentSoft: '#FFF1F2',
    totalItems: 81,
    itemLabel: 'Konzepte',
    totalCases: 12,
    caseLabel: 'Therapie-Fälle',
    modesCount: 5,
    highlights: ['81 Konzepte', '12 Fälle & Matrix', 'A-Typ / Kprim'],
    modes: [
      {
        id: 'tab1',
        label: 'Mindmap & Konzepte',
        description: '6 Theorieblöcke und 81 psychodynamische Konzepte erkunden und aktiv abfragen.',
        category: 'lernen',
      },
      {
        id: 'tab2',
        label: 'Verbinden & Matrix',
        description: 'Schulen, Epochen, Autorinnen/Autoren und Techniken in der 3-Stufen-Matrix üben.',
        category: 'ueben',
      },
      {
        id: 'tab3',
        label: 'Abgrenzung & Freitext',
        description: 'Konflikt- vs. Strukturmodell, Abwehrmechanismen und Fachbegriffe abgrenzen.',
        category: 'ueben',
      },
      {
        id: 'tab4',
        label: 'Fall- & Therapielabor',
        description: '12 klinische Fallbeispiele psychodynamisch einordnen und Interventionen wählen.',
        category: 'fall',
      },
      {
        id: 'tab5',
        label: 'Sprint & A-Typ/Kprim',
        description: 'Schnellrunde, Theorie-Wandel und realistische A-Typ- sowie Kprim-Prüfungssimulation.',
        category: 'pruefung',
      },
    ],
  },
];

export const MODULE_MAP: Record<ModuleId, ModuleConfig> = Object.fromEntries(
  MODULES.map((m) => [m.id, m]),
);

export const XP_PER_LEVEL = 250;
export const MAX_XP_STEP_PER_SYNC = 250;

export const TIERED_BADGE_SERIES: TieredBadgeSeries[] = [
  {
    seriesId: 'mastery',
    title: 'Wissensbasis',
    description: 'Beherrsche Kernthemen über alle Fächer hinweg sicher.',
    unitLabel: 'Themen sicher',
    metricKey: 'totalMastered',
    icon: 'graduation',
    tiers: [
      { id: 'mastery_1', tier: 'bronze', tierLabel: 'Bronze', threshold: 25, criteriaText: '25 Themen auf «sicher»' },
      { id: 'mastery_2', tier: 'silver', tierLabel: 'Silber', threshold: 75, criteriaText: '75 Themen auf «sicher»' },
      { id: 'mastery_3', tier: 'gold', tierLabel: 'Gold', threshold: 150, criteriaText: '150 Themen auf «sicher»' },
      { id: 'exam_ready', tier: 'platinum', tierLabel: 'Platin', threshold: 200, criteriaText: '200 Themen auf «sicher»' },
    ],
  },
  {
    seriesId: 'correct',
    title: 'Treffsicherheit',
    description: 'Sammle richtige Antworten in Duellen, Matrizen und Prüfungen.',
    unitLabel: 'richtige Antworten',
    metricKey: 'totalCorrect',
    icon: 'check',
    tiers: [
      { id: 'correct_1', tier: 'bronze', tierLabel: 'Bronze', threshold: 15, criteriaText: '15 richtige Antworten' },
      { id: 'correct_2', tier: 'silver', tierLabel: 'Silber', threshold: 50, criteriaText: '50 richtige Antworten' },
      { id: 'correct_3', tier: 'gold', tierLabel: 'Gold', threshold: 150, criteriaText: '150 richtige Antworten' },
      { id: 'correct_4', tier: 'platinum', tierLabel: 'Platin', threshold: 400, criteriaText: '400 richtige Antworten' },
    ],
  },
  {
    seriesId: 'cases',
    title: 'Klinische Praxis',
    description: 'Löse Fallvignetten, Diagnose-Fälle und Fallkonzeptionen.',
    unitLabel: 'Fälle gelöst',
    metricKey: 'totalCases',
    icon: 'stethoscope',
    tiers: [
      { id: 'case_1', tier: 'bronze', tierLabel: 'Bronze', threshold: 2, criteriaText: '2 klinische Fälle gelöst' },
      { id: 'case_pro', tier: 'silver', tierLabel: 'Silber', threshold: 5, criteriaText: '5 klinische Fälle gelöst' },
      { id: 'case_3', tier: 'gold', tierLabel: 'Gold', threshold: 15, criteriaText: '15 klinische Fälle gelöst' },
      { id: 'case_4', tier: 'platinum', tierLabel: 'Platin', threshold: 35, criteriaText: '35 klinische Fälle gelöst' },
    ],
  },
  {
    seriesId: 'streak',
    title: 'Lernrhythmus',
    description: 'Trainiere an aufeinanderfolgenden Tagen ohne Unterbruch.',
    unitLabel: 'Tage in Folge',
    metricKey: 'bestStreak',
    icon: 'flame',
    tiers: [
      { id: 'streak_3', tier: 'bronze', tierLabel: 'Bronze', threshold: 3, criteriaText: '3 Tage Tages-Streak' },
      { id: 'streak_7', tier: 'silver', tierLabel: 'Silber', threshold: 7, criteriaText: '7 Tage Tages-Streak' },
      { id: 'streak_14', tier: 'gold', tierLabel: 'Gold', threshold: 14, criteriaText: '14 Tage Tages-Streak' },
      { id: 'streak_30', tier: 'platinum', tierLabel: 'Platin', threshold: 30, criteriaText: '30 Tage Tages-Streak' },
    ],
  },
  {
    seriesId: 'xp',
    title: 'Erfahrung & Level',
    description: 'Sammle kontinuierlich XP in der gesamten Prüfungsvorbereitung.',
    unitLabel: 'Gesamt-XP',
    metricKey: 'xp',
    icon: 'trophy',
    tiers: [
      { id: 'xp_1', tier: 'bronze', tierLabel: 'Bronze', threshold: 250, criteriaText: '250 XP (Level 2)' },
      { id: 'level_5', tier: 'silver', tierLabel: 'Silber', threshold: 1000, criteriaText: '1’000 XP (Level 5)' },
      { id: 'xp_3', tier: 'gold', tierLabel: 'Gold', threshold: 2500, criteriaText: '2’500 XP (Level 11)' },
      { id: 'xp_4', tier: 'platinum', tierLabel: 'Platin', threshold: 5000, criteriaText: '5’000 XP (Level 21)' },
    ],
  },
  {
    seriesId: 'modules_mastered',
    title: 'Fach-Meisterschaft',
    description: 'Bringe ganze Prüfungsfächer auf 80 % Fortschritt oder mehr.',
    unitLabel: 'Fächer ≥ 80 %',
    metricKey: 'modulesMastered80',
    icon: 'award',
    tiers: [
      { id: 'module_complete', tier: 'bronze', tierLabel: 'Bronze', threshold: 1, criteriaText: '1 Fach auf ≥ 80 %' },
      { id: 'mod_master_2', tier: 'silver', tierLabel: 'Silber', threshold: 2, criteriaText: '2 Fächer auf ≥ 80 %' },
      { id: 'mod_master_3', tier: 'gold', tierLabel: 'Gold', threshold: 3, criteriaText: '3 Fächer auf ≥ 80 %' },
      { id: 'mod_master_4', tier: 'platinum', tierLabel: 'Platin', threshold: 4, criteriaText: '4 Fächer auf ≥ 80 %' },
    ],
  },
  {
    seriesId: 'weekly_sprint',
    title: 'Wochen-Sprint',
    description: 'Bleib fokussiert und sammle XP innerhalb einer Lernwoche.',
    unitLabel: 'XP diese Woche',
    metricKey: 'weeklyXp',
    icon: 'zap',
    tiers: [
      { id: 'week_1', tier: 'bronze', tierLabel: 'Bronze', threshold: 100, criteriaText: '100 XP in einer Woche' },
      { id: 'week_2', tier: 'silver', tierLabel: 'Silber', threshold: 300, criteriaText: '300 XP in einer Woche' },
      { id: 'week_3', tier: 'gold', tierLabel: 'Gold', threshold: 600, criteriaText: '600 XP in einer Woche' },
      { id: 'week_4', tier: 'platinum', tierLabel: 'Platin', threshold: 1000, criteriaText: '1’000 XP in einer Woche' },
    ],
  },
];

export const MILESTONE_BADGES: BadgeDefinition[] = [
  {
    id: 'first_round',
    title: 'Erste Runde',
    description: 'Du hast deine erste Übung oder Lernkarte abgeschlossen.',
    criteriaText: '1 richtige Antwort oder 1 beherrschtes Thema',
    icon: 'sparkles',
  },
  {
    id: 'all_four_started',
    title: 'Breit aufgestellt',
    description: 'In allen verfügbaren Prüfungsfächern mindestens 10 % erreicht.',
    criteriaText: '≥ 10 % in jedem verfügbaren Fach',
    icon: 'layers',
  },
  {
    id: 'amdp_pro',
    title: 'AMDP-Befundprofi',
    description: 'Mindestens die Hälfte des psychischen Befunds nach AMDP gemeistert.',
    criteriaText: '≥ 50 % Fortschritt in AMDPdle',
    icon: 'clipboard',
  },
  {
    id: 'icd_pro',
    title: 'ICD-Codierprofi',
    description: 'Mindestens die Hälfte der ICD-10 Diagnosen und Kriterien im Griff.',
    criteriaText: '≥ 50 % Fortschritt in ICDdle',
    icon: 'book',
  },
  {
    id: 'kvt_pro',
    title: 'KVT-Konzeptprofi',
    description: 'Mindestens die Hälfte der KVT-Fallkonzeption sicher beherrscht.',
    criteriaText: '≥ 50 % Fortschritt in KVTdle',
    icon: 'target',
  },
  {
    id: 'freud_pro',
    title: 'PsyDyn-Kenner',
    description: 'Mindestens die Hälfte der psychodynamischen Konzepte verinnerlicht.',
    criteriaText: '≥ 50 % Fortschritt in FREUDdle',
    icon: 'brain',
  },
];

const FLATTENED_TIER_BADGES: BadgeDefinition[] = TIERED_BADGE_SERIES.flatMap((series) =>
  series.tiers.map((step, idx) => {
    const nextStep = series.tiers[idx + 1];
    return {
      id: step.id,
      title: `${series.title} · ${step.tierLabel}`,
      description: series.description,
      criteriaText: step.criteriaText,
      icon: series.icon,
      tier: step.tier,
      tierLabel: step.tierLabel,
      seriesId: series.seriesId,
      nextTierHint: nextStep ? `Nächste Stufe (${nextStep.tierLabel}): ${nextStep.criteriaText}` : undefined,
    };
  }),
);

export const BADGES: BadgeDefinition[] = [...MILESTONE_BADGES, ...FLATTENED_TIER_BADGES];

export function createEmptyModuleProgress(moduleId: ModuleId): ModuleProgress {
  const cfg = MODULE_MAP[moduleId];
  return {
    moduleId,
    progressPct: 0,
    masteredCount: 0,
    uncertainCount: 0,
    repeatCount: 0,
    totalCount: cfg?.totalItems ?? 50,
    correctCount: 0,
    casesCompleted: 0,
    lastUpdatedAt: null,
  };
}
