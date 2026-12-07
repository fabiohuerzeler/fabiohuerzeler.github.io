import type { BadgeDefinition, ModuleConfig, ModuleId, ModuleProgress } from '../types/platform';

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

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first_round',
    title: 'Erste Runde',
    description: 'Du hast deine erste Übung oder Lernkarte abgeschlossen.',
    criteriaText: '1 richtige Antwort oder 1 beherrschtes Thema',
    icon: 'sparkles',
  },
  {
    id: 'streak_3',
    title: 'Dranbleiber',
    description: 'Drei Tage hintereinander aktiv gelernt.',
    criteriaText: '3 Tage Tages-Streak',
    icon: 'flame',
  },
  {
    id: 'streak_7',
    title: '7 Tage in Folge',
    description: 'Eine ganze Woche ohne Unterbruch trainiert.',
    criteriaText: '7 Tage Tages-Streak',
    icon: 'calendar',
  },
  {
    id: 'module_complete',
    title: 'Modul abgeschlossen',
    description: 'Mindestens ein Lernmodul zu 80 % oder mehr gemeistert.',
    criteriaText: '≥ 80 % Fortschritt in einem Modul',
    icon: 'award',
  },
  {
    id: 'all_four_started',
    title: 'Alle Module im Griff',
    description: 'In allen Lernmodulen mindestens 10 % Fortschritt erreicht.',
    criteriaText: '≥ 10 % in jedem verfügbaren Modul',
    icon: 'layers',
  },
  {
    id: 'case_pro',
    title: 'Fall-Profi',
    description: 'Fünf klinische Fallvignetten oder Diagnoselabor-Fälle gelöst.',
    criteriaText: '5 abgeschlossene Fälle',
    icon: 'stethoscope',
  },
  {
    id: 'level_5',
    title: 'Level 5 erreicht',
    description: 'Über 1’000 Gesamt-XP in der Prüfungsvorbereitung gesammelt.',
    criteriaText: 'Mindestens Level 5 (1’000 XP)',
    icon: 'trophy',
  },
  {
    id: 'exam_ready',
    title: 'Prüfungsreif',
    description: 'Über alle Module hinweg mindestens 200 Kernthemen sicher beherrscht.',
    criteriaText: '200 Themen auf «sicher»',
    icon: 'graduation',
  },
];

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
