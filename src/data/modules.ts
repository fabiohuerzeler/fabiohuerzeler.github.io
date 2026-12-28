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
    emoji: '🧠',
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
    modesCount: 6,
    highlights: ['100 Kernsymptome', '20 Fallvignetten', 'S/F/SF & Lernziele'],
    modes: [
      {
        id: 'mindmap',
        emoji: '🗺️',
        label: 'Mindmap & Selbstcheck',
        description: 'Alle 12 Befundbereiche und 100 Kernsymptome systematisch durchgehen und selbst einschätzen.',
        category: 'lernen',
        subTabs: ['🗺️ Übersicht', '✍️ AMDP Definitions-Check (1–100)'],
      },
      {
        id: 'connect',
        emoji: '🔗',
        label: 'Verbinden & Zuordnen',
        description: 'Symptome, Definitionen und Befundbereiche per Linien- und Zuordnungs-Training festigen.',
        category: 'ueben',
        subTabs: ['🔗 Linien-Verbinden (6 Paare)', '📦 Bereichs-Sortierer (12 Bereiche)'],
      },
      {
        id: 'duel',
        emoji: '⚔️',
        label: 'Abgrenzung & Freitext',
        description: 'Typische Verwechslungsgefahren trennen und Fachbegriffe im Freitext aktiv abrufen.',
        category: 'ueben',
        subTabs: ['⚔️ Abgrenzungs-Duell (100 Duelle)', '✍️ Aussage → Symptom (1–100 Freitext)'],
      },
      {
        id: 'vignettes',
        emoji: '🩺',
        label: 'Diagnose',
        description: '20 klinische Fallvignetten mit Befundmarkierung sowie einen freien AMDP-Befund für eigene Echtfälle bearbeiten und lokal speichern.',
        category: 'fall',
        subTabs: ['🩺 Fallvignetten (20)', '📝 Freier Befund'],
      },
      {
        id: 'basics',
        emoji: '⚡',
        label: 'S/F/SF & Prüfung',
        description: 'Selbst-/Fremdbeurteilung (S/F/SF), Grundlagen und Prüfungsfragen unter Zeitdruck trainieren.',
        category: 'pruefung',
        subTabs: [
          '⚡ S/F/SF-Sprint (alle 100)',
          '📊 ICD-10-Eignung (9 Störungsbilder)',
          '🎓 Original-Quiz E-Lerneinheit 1 (16 Fragen)',
        ],
      },
      {
        id: 'lernziele',
        emoji: '🎯',
        label: 'Lernziele',
        description:
          'Alle offiziellen KP1-Lernziele (Skript 1–6) linear nach Skript oder nach Störungsbild/E-Lerneinheit mit Typ A, Kprim und Dropdown-Zuordnung trainieren.',
        category: 'lernen',
      },
    ],
  },
  {
    id: 'icddle',
    emoji: '📋',
    route: '/icddle',
    iframeSrc: '/modules/icddle/index.html',
    storageKey: 'icddle_beta_v2_state',
    title: 'ICDdle',
    shortTitle: 'ICDdle',
    courseCode: 'KP1 · ZHAW',
    subtitle: 'ICD-10 Diagnosetrainer & ICD-11',
    description:
      '10 Diagnosegruppen, 61 Störungsbilder, Matrix-Trainer, Differentialdiagnostik-Duelle, 61 klinische Fälle und Zeitkriterien.',
    accentColor: '#4338CA',
    accentSoft: '#EEF2FF',
    totalItems: 61,
    itemLabel: 'Diagnosen',
    totalCases: 61,
    caseLabel: 'Diagnose-Fälle',
    modesCount: 6,
    highlights: ['61 ICD-10 Codes', '61 Diagnose-Fälle', 'Lernziele & ICD-11'],
    modes: [
      {
        id: 'mindmap',
        emoji: '🗺️',
        label: 'Mindmap & Kriterien',
        description: '10 Diagnosegruppen und 61 ICD-10 Störungen nach Code sortiert erkunden und abfragen.',
        category: 'lernen',
        subTabs: ['🗺️ Übersicht', '✍️ ICD-10 Kriterien-Check (1–61)'],
      },
      {
        id: 'connect',
        emoji: '🔗',
        label: 'Verbinden & Zuordnen',
        description: 'Diagnosen, Leitsymptome und Gruppen verknüpfen, einsortieren und im 3-Stufen-Matrix-Trainer sicher beherrschen.',
        category: 'ueben',
        subTabs: ['🔗 Linien-Verbinden (6 Paare)', '📦 Cluster-Sortierer (Persönlichkeitsstörungen)', '🧩 Matrix-Trainer'],
      },
      {
        id: 'duel',
        emoji: '⚔️',
        label: 'DD-Duell & Freitext',
        description: 'Differentialdiagnosen trennscharf abgrenzen und Codes aktiv im Freitext benennen.',
        category: 'ueben',
        subTabs: ['⚔️ DD-Duell (61 Abgrenzungen)', '✍️ Fallzitat → ICD-10 (Freitext, alle 61)'],
      },
      {
        id: 'lab',
        emoji: '🩺',
        label: 'Diagnose',
        description: '61 klinische Fallvignetten codieren, die Freie Diagnose (61) nutzen oder im Real-Life ICD-10 Voll-Diagnostik-Tool alle Blöcke F00–F99 anhand voller WHO-Kriterien prüfen und lokal speichern.',
        category: 'fall',
        subTabs: ['🩺 61 Diagnose-Fälle', '🔍 Freie Diagnose (61)', '📖 ICD-10 Voll-Diagnostik (F00–F99)'],
      },
      {
        id: 'exam',
        emoji: '⚡',
        label: 'Zeitkriterien & Prüfung',
        description: 'Zeitkriterien, ICD-11-Änderungen und Multiple-Choice-Prüfungsfragen trainieren.',
        category: 'pruefung',
        subTabs: [
          '⏱️ Zeitkriterien-Sprint (Alle 19)',
          '🔄 ICD-10 → ICD-11 Wandel (10 Gruppen)',
          '🎓 KP1 Prüfungsfragen (61 Fragen)',
        ],
      },
      {
        id: 'lernziele',
        emoji: '🎯',
        label: 'Lernziele',
        description:
          'Alle offiziellen KP1-Lernziele (Skript 1–6) linear nach Skript oder nach Störungsbild/E-Lerneinheit mit Typ A, Kprim und Dropdown-Zuordnung trainieren.',
        category: 'lernen',
      },
    ],
  },
  {
    id: 'kvtdle',
    emoji: '🎯',
    route: '/kvtdle',
    iframeSrc: '/modules/kvtdle/index.html',
    storageKey: 'kvtdle_v1_state',
    title: 'KVTdle',
    shortTitle: 'KVTdle',
    courseCode: 'PS1-4 · ZHAW',
    subtitle: 'KVT-Fallkonzeption & Nachweis',
    description:
      '10-Kachel-Board, 36 Kern-Definitionen, Sortier- & Matrix-Training, Abgrenzungs-Duelle, 6 Fall-Nachweise, 30er-Prüfung und 240 Lernziele-Fall-Aussagen.',
    accentColor: '#047857',
    accentSoft: '#ECFDF5',
    totalItems: 36,
    itemLabel: 'Definitionen',
    totalCases: 6,
    caseLabel: 'Fall-Nachweise',
    modesCount: 6,
    highlights: ['10-Kachel-Board', '240 Fall-Aussagen · Lernziele', '6 Fall-Nachweise'],
    modes: [
      {
        id: 'board',
        emoji: '🗺️',
        label: 'Mindmap & Selbstcheck',
        description: 'Die 10 Bausteine der KVT-Fallkonzeption erkunden und alle 36 Kernbegriffe im Definitions-Check aktiv abrufen.',
        category: 'lernen',
        subTabs: ['🗺️ Übersicht', '✍️ KVT Definitions-Check (1–36)'],
      },
      {
        id: 'sys',
        emoji: '🔗',
        label: 'Verbinden & Matrix',
        description: 'SORCK-Elemente, Verstärkungsprinzipien und Verfahren verbinden, sortieren und zuordnen.',
        category: 'ueben',
        subTabs: ['1. SVG-Linien-Verbinden', '2. Kategorien-Sortierer', '3. 3-Stufen-Matrix-Trainer'],
      },
      {
        id: 'duel',
        emoji: '⚔️',
        label: 'Abgrenzung & Freitext',
        description: 'KVT-Konzepte im Direktvergleich abgrenzen und in Beispielsätzen erkennen.',
        category: 'ueben',
        subTabs: ['1. Abgrenzungs-Duell (36)', '2. Freitext-Konzept-Erkennung (10)'],
      },
      {
        id: 'cases',
        emoji: '🩺',
        label: 'Fall-Nachweis-Labor',
        description: '6 vollständige KVT-Prüfungsfälle kachelweise analysieren und belegen.',
        category: 'fall',
      },
      {
        id: 'sprint',
        emoji: '⚡',
        label: 'Sprint & 30er-Prüfung',
        description: 'Tempotraining, Vergleichskarten und 30-Aufgaben-Prüfungssimulation mit Auswertung.',
        category: 'pruefung',
        subTabs: [
          '1. Voll-Deck-Sprint (30)',
          '2. Vergleichskarten ohne Spoiler (6)',
          '3. 30-Aufgaben-Prüfung & Verlauf',
        ],
      },
      {
        id: 'lernziele',
        emoji: '🎯',
        label: 'Lernziele',
        description:
          '240 eigenständige Fall-Aussagen (ohne Überschneidung mit dem Fall-Nachweis-Labor) zufällig den 10 Nachweis-Kacheln und 35 Feldern (alle 44 Nachweis-Elemente) zuordnen – mit Passungs-Rangliste (100%-Fit & Dafür/Dagegen), Schwächenanalyse und Fehler-Wiederholung.',
        category: 'lernen',
      },
    ],
  },
  {
    id: 'freuddle',
    emoji: '🛋️',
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
    modesCount: 6,
    highlights: ['81 Konzepte', '12 Fälle & Matrix', '24 Lernziele · A/Kprim'],
    modes: [
      {
        id: 'tab1',
        emoji: '🗺️',
        label: 'Mindmap & Konzepte',
        description: '6 Theorieblöcke und 81 psychodynamische Konzepte erkunden und aktiv abfragen.',
        category: 'lernen',
        subTabs: ['🗺️ Übersicht', '✍️ Psychodynamik Konzept-Check (1–43)'],
      },
      {
        id: 'tab2',
        emoji: '🔗',
        label: 'Verbinden & Matrix',
        description: 'Schulen, Epochen, Autorinnen/Autoren und Techniken in der 3-Stufen-Matrix üben.',
        category: 'ueben',
        subTabs: [
          'Linien-Verbinden (SVG)',
          'Kategorien-Sortierer (Drag & Klick)',
          '3-Stufen-Matrix-Trainer (TAB1–TAB6)',
        ],
      },
      {
        id: 'tab3',
        emoji: '⚔️',
        label: 'Abgrenzung & Freitext',
        description: 'Konflikt- vs. Strukturmodell, Abwehrmechanismen und Fachbegriffe abgrenzen.',
        category: 'ueben',
        subTabs: ['Abgrenzungs-Duelle (43 Kprim-Fallen)', 'Freitext-Erkennung (30 Begriffe & Autor:innen)'],
      },
      {
        id: 'tab4',
        emoji: '🩺',
        label: 'Fall- & Therapielabor',
        description: '12 klinische Fallbeispiele psychodynamisch einordnen und Interventionen wählen.',
        category: 'fall',
      },
      {
        id: 'tab5',
        emoji: '⚡',
        label: 'Sprint & A-Typ/Kprim',
        description: 'Schnellrunde, Theorie-Wandel und realistische A-Typ- sowie Kprim-Prüfungssimulation.',
        category: 'pruefung',
        subTabs: [
          'Voll-Deck-Sprint (24 Karten · Tasten 1–4)',
          'Wandelkarten (Damals vs. Heute)',
          'MC-Prüfungspool (16 A-Typ + 10 Kprim)',
        ],
      },
      {
        id: 'lernziele',
        emoji: '🎯',
        label: 'Lernziele',
        description:
          'Alle 24 PS1-1 Lernziele über 6 Themenblöcke, 8 Mikroscripts & TAB1–TAB6 nach Dr. Christine Widmer im ZHAW-Format (Typ A+/A-, Kprim & 1:1-Dropdowns) trainieren.',
        category: 'lernen',
      },
    ],
  },
  {
    id: 'humandle',
    emoji: '🌱',
    route: '/humandle',
    iframeSrc: '/modules/humandle/index.html',
    storageKey: 'humandle_v1_state',
    title: 'HUMANdle',
    shortTitle: 'HUMANdle',
    courseCode: 'PS1-3 · ZHAW',
    subtitle: 'Humanistische Psychotherapie & Ansätze',
    description:
      'Trainiert alle 4 Prüfungsblöcke der Humanistischen Psychotherapie mit 44 Kernkonzepten, 8 Praxisfällen, Abgrenzungsduellen, Zuordnungsdecks sowie 40 prüfungsnahen MC-Fragen in A+/A-, Typ N und Kprim.',
    accentColor: '#15803D',
    accentSoft: '#F0FDF4',
    totalItems: 44,
    itemLabel: 'Konzepte',
    totalCases: 8,
    caseLabel: 'Praxisfälle',
    modesCount: 6,
    highlights: ['44 Kernkonzepte', '20 offizielle Lernziele', 'A+/A-, Typ N & Kprim'],
    modes: [
      {
        id: 'tab1',
        emoji: '🗺️',
        label: 'Mindmap & Selbstcheck',
        description: 'Alle 4 Themenblöcke und 44 Kernkonzepte systematisch erkunden und aktiv abrufen.',
        category: 'lernen',
        subTabs: ['🗺️ Übersicht', '✍️ HUMANdle Definitions-Check (1–44)'],
      },
      {
        id: 'tab2',
        emoji: '🔗',
        label: 'Verbinden & Sortieren',
        description: 'Begründer, Arbeitsfoki, Studienbefunde, Phasen und Grundmotivationen sicher zuordnen.',
        category: 'ueben',
        subTabs: ['🔗 Linien-Verbinden', '🗂️ Kategorien-Sortierer', '🧩 3-Stufen-Matrix'],
      },
      {
        id: 'tab3',
        emoji: '⚔️',
        label: 'Abgrenzung & Freitext',
        description: 'Typische Prüfungs-Verwechslungspaare trennscharf abgrenzen und Fachbegriffe frei abrufen.',
        category: 'ueben',
        subTabs: ['⚔️ Abgrenzungs-Duell (45)', '⌨️ Freitext-Erkennung'],
      },
      {
        id: 'tab4',
        emoji: '🩺',
        label: 'Fall- & Praxislabor',
        description: '8 realitätsnahe Therapiesitzungs-Vignetten anhand exakter Textbelege analysieren und vertiefen.',
        category: 'fall',
      },
      {
        id: 'tab5',
        emoji: '⚡',
        label: 'Sprint, Vergleich & Prüfung',
        description: 'Ebenen-Sprint, Modellvergleiche und realistische ZHAW-Prüfungsfragen (A+/A-, Typ N, Kprim) trainieren.',
        category: 'pruefung',
        subTabs: [
          '⚡ Ebenen-Sprint',
          '⚖️ Modellvergleiche',
          '📝 Prüfungsfragen-Pool',
          '🎓 30er-Prüfung & Verlauf',
        ],
      },
      {
        id: 'lernziele',
        emoji: '🎯',
        label: 'Lernziele',
        description:
          'Alle 20 offiziellen PS1-3 Lernziele über 4 Prüfungsblöcke (inkl. aller 15 Original-Beispielfragen von Dr. Tondorf) mit Typ A+/A-, Typ N (4 aus 8), Kprim und Dropdown-Zuordnung trainieren.',
        category: 'lernen',
      },
    ],
  },
  {
    id: 'systemdle',
    emoji: '🌀',
    route: '/systemdle',
    iframeSrc: '/modules/systemdle/index.html',
    storageKey: 'systemdle_v1_state',
    title: 'SYSTEMdle',
    shortTitle: 'SYSTEMdle',
    courseCode: 'PS1-2 · ZHAW',
    subtitle: 'Systemische Therapie & A&O (2:1 Hartmann-Riemer / Rey)',
    description:
      '8 Themenblöcke, 60 folientreue Kernkonzepte (40 Hartmann-Riemer 🎯 Lernziele + 20 Andrea Rey) und 8 Praxisfälle — abgestimmt auf die 24-Fragen-Moodle-Prüfung (16 HR + 8 Rey, inkl. Original-Mentimeter).',
    accentColor: '#0F766E',
    accentSoft: '#F0FDFA',
    totalItems: 60,
    itemLabel: 'Konzepte',
    totalCases: 8,
    caseLabel: 'Praxisfälle',
    modesCount: 6,
    highlights: ['60 Kernkonzepte (2:1)', '33 offizielle Lernziele', '24er-Moodle-Prüfung'],
    modes: [
      {
        id: 'tab1',
        emoji: '🗺️',
        label: 'Mindmap & Selbstcheck',
        description: 'Alle 8 Themenblöcke (Hartmann-Riemer zuerst, dann Rey) und 60 Kernkonzepte erkunden sowie aktiv abrufen.',
        category: 'lernen',
        subTabs: ['🗺️ Übersicht', '✍️ SYSTEMdle Definitions-Check (1–60)'],
      },
      {
        id: 'tab2',
        emoji: '🔗',
        label: 'Verbinden & Sortieren',
        description: 'Schulen, Diagnostik-Dimensionen, 4 A’s, Fragetypen, Theoretiker:innen und Weltbilder sicher zuordnen.',
        category: 'ueben',
        subTabs: ['🔗 Linien-Verbinden', '🗂️ Kategorien-Sortierer', '🧩 3-Stufen-Matrix'],
      },
      {
        id: 'tab3',
        emoji: '⚔️',
        label: 'Abgrenzung & Freitext',
        description: 'Typische Prüfungs-Verwechslungspaare (40 HR : 20 Rey) abgrenzen und zentrale Fachbegriffe frei abrufen.',
        category: 'ueben',
        subTabs: ['⚔️ Abgrenzungs-Duell (60)', '⌨️ Freitext-Erkennung'],
      },
      {
        id: 'tab4',
        emoji: '🩺',
        label: 'Fall- & Praxislabor',
        description: '6 klinisch-systemische Fälle (Hartmann-Riemer) und 2 A&O-Fälle (Rey) anhand exakter Textbelege analysieren.',
        category: 'fall',
      },
      {
        id: 'tab5',
        emoji: '⚡',
        label: 'Sprint, Vergleich & Prüfung',
        description: 'Ebenen-Sprint, 12 Modellvergleiche, 48 Prüfungsfragen (inkl. 11 Original-Mentimeter) und 24er-Moodle-Prüfung (16 HR + 8 Rey).',
        category: 'pruefung',
        subTabs: [
          '⚡ Ebenen-Sprint',
          '⚖️ Modellvergleiche',
          '📝 Prüfungsfragen-Pool',
          '🎓 24er-Moodle-Prüfung & Verlauf',
        ],
      },
      {
        id: 'lernziele',
        emoji: '🎯',
        label: 'Lernziele',
        description:
          'Alle 33 offiziellen PS1-2 Lernziele (22 Hartmann-Riemer + 11 Andrea Rey, 2:1 gewichtet) linear nach Foliensatz oder nach Themenblock mit Typ A, Kprim und Dropdown-Zuordnung trainieren.',
        category: 'lernen',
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
  {
    id: 'human_pro',
    title: 'HPT-Kenner',
    description: 'Mindestens die Hälfte der humanistischen Konzepte und Ansätze gemeistert.',
    criteriaText: '≥ 50 % Fortschritt in HUMANdle',
    icon: 'sparkles',
  },
  {
    id: 'system_pro',
    title: 'Systemik-Kenner',
    description: 'Mindestens die Hälfte der systemischen Konzepte und Ansätze gemeistert.',
    criteriaText: '≥ 50 % Fortschritt in SYSTEMdle',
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

export const LAST_MODULE_TABS_KEY = 'psychdle_last_module_tabs_v1';
export const LAST_MODULE_SUBTABS_KEY = 'psychdle_last_module_subtabs_v1';

export function readSavedModuleTab(moduleId: ModuleId): 'overview' | string {
  try {
    const stored = JSON.parse(localStorage.getItem(LAST_MODULE_TABS_KEY) || '{}');
    const last = stored[moduleId];
    const modObj = MODULE_MAP[moduleId];
    if (last && (last === 'overview' || modObj?.modes.some((m) => m.id === last))) {
      return last;
    }
  } catch {}
  return 'overview';
}

export function writeSavedModuleTab(moduleId: ModuleId, tabId: 'overview' | string): void {
  try {
    const stored = JSON.parse(localStorage.getItem(LAST_MODULE_TABS_KEY) || '{}');
    stored[moduleId] = tabId;
    localStorage.setItem(LAST_MODULE_TABS_KEY, JSON.stringify(stored));
  } catch {}
}

export function readSavedSubTab(moduleId: ModuleId, tabId: string): number | null {
  if (!tabId || tabId === 'overview') return null;
  try {
    const stored = JSON.parse(localStorage.getItem(LAST_MODULE_SUBTABS_KEY) || '{}');
    const val = stored[`${moduleId}:${tabId}`];
    if (typeof val === 'number' && Number.isInteger(val) && val >= 0) {
      return val;
    }
  } catch {}
  return null;
}

export function writeSavedSubTab(moduleId: ModuleId, tabId: string, index: number): void {
  if (!tabId || tabId === 'overview' || !Number.isInteger(index) || index < 0) return;
  try {
    const stored = JSON.parse(localStorage.getItem(LAST_MODULE_SUBTABS_KEY) || '{}');
    stored[`${moduleId}:${tabId}`] = index;
    localStorage.setItem(LAST_MODULE_SUBTABS_KEY, JSON.stringify(stored));
  } catch {}
}
