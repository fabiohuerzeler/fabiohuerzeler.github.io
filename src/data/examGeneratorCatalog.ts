import type { ModuleId } from '../types/platform';

export type ExamQuestionTypeId =
  | 'atyp'
  | 'kprim'
  | 'cloze'
  | 'single_tf'
  | 'open_explain';

export type ExamDifficulty = 'leicht' | 'mittel' | 'schwer';

export interface ExamDifficultySpec {
  id: ExamDifficulty;
  label: string;
  description: string;
}

export const EXAM_DIFFICULTY_LEVELS: ExamDifficultySpec[] = [
  {
    id: 'leicht',
    label: 'Leicht',
    description: 'Grundlagen, klare Definitionen und direkte Zuordnung',
  },
  {
    id: 'mittel',
    label: 'Mittel',
    description: 'Fallvignetten, Transfer und Abgrenzung eng verwandter Konzepte',
  },
  {
    id: 'schwer',
    label: 'Schwer',
    description: 'Prüfungsniveau: Differenzialdiagnostik, Kriterien und subtile Fallstricke',
  },
];

export interface ExamQuestionTypeSpec {
  id: ExamQuestionTypeId;
  order: string;
  label: string;
  shortLabel: string;
  examFormat: string;
  scoringHint: string;
  summary: string;
  structureOutline: string[];
  prefetchNote: string;
}

export interface ExamTopicBlock {
  id: string;
  code: string;
  title: string;
  examScopeNote: string;
  concepts: string[];
}

export interface ModuleExamCurriculum {
  moduleId: ModuleId;
  moduleTitle: string;
  courseCode: string;
  curriculumSource: string;
  examRelevanceSummary: string;
  promptGuardrailNote?: string;
  blocks: ExamTopicBlock[];
}

export interface LiveAtypQuestion {
  id: string;
  moduleId: ModuleId;
  blockId: string;
  matchedBlockId?: string;
  matchedConcept?: string;
  difficulty?: ExamDifficulty;
  questionType: 'atyp';
  conceptFocus: string;
  subtype: 'A+' | 'A-';
  prompt: string;
  options: string[];
  correctIndex: number;
  optionExplanations: string[];
  explanation: string;
  sourceHint: string;
}

export interface LiveKprimQuestion {
  id: string;
  moduleId: ModuleId;
  blockId: string;
  matchedBlockId?: string;
  matchedConcept?: string;
  difficulty?: ExamDifficulty;
  questionType: 'kprim';
  conceptFocus: string;
  prompt: string;
  statements: Array<{
    text: string;
    isTrue: boolean;
    explanation: string;
  }>;
  sourceHint: string;
}

export interface LiveClozeBlank {
  index: number;
  answer: string;
  acceptedSynonyms: string[];
  explanation: string;
}

export interface LiveClozeQuestion {
  id: string;
  moduleId: ModuleId;
  blockId: string;
  matchedBlockId?: string;
  matchedConcept?: string;
  difficulty?: ExamDifficulty;
  questionType: 'cloze';
  conceptFocus: string;
  prompt: string;
  textWithPlaceholders: string;
  blanks: LiveClozeBlank[];
  wordBank: string[];
  explanation: string;
  sourceHint: string;
}

export interface LiveSingleTfQuestion {
  id: string;
  moduleId: ModuleId;
  blockId: string;
  matchedBlockId?: string;
  matchedConcept?: string;
  difficulty?: ExamDifficulty;
  questionType: 'single_tf';
  conceptFocus: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
  sourceHint: string;
}

export interface LiveOpenExplainQuestion {
  id: string;
  moduleId: ModuleId;
  blockId: string;
  matchedBlockId?: string;
  matchedConcept?: string;
  difficulty?: ExamDifficulty;
  questionType: 'open_explain';
  conceptFocus: string;
  prompt: string;
  contextHint: string;
  modelAnswer: string;
  keyPoints: string[];
  sourceHint: string;
}

export type LiveExamQuestion =
  | LiveAtypQuestion
  | LiveKprimQuestion
  | LiveClozeQuestion
  | LiveSingleTfQuestion
  | LiveOpenExplainQuestion;

export interface OpenEvalFeedback {
  scorePct: number;
  verdict: 'sitzt' | 'teilweise' | 'luecke';
  whatSits: string[];
  whatIsMissing: string[];
  summaryFeedback: string;
}

export type UserAnswerSnapshot =
  | {
      kind: 'none';
    }
  | {
      kind: 'atyp';
      selectedIndex: number;
      selectedText: string;
    }
  | {
      kind: 'kprim';
      choices: Record<string, boolean>;
    }
  | {
      kind: 'cloze';
      inputs: Record<string, string>;
    }
  | {
      kind: 'single_tf';
      choice: boolean;
    }
  | {
      kind: 'open_explain';
      text: string;
      feedback: OpenEvalFeedback;
    };

export interface SavedTaskAttempt {
  attemptedAt: string;
  passed: boolean;
  scoreRatio: number;
  scoreLabel: string;
  userAnswer: UserAnswerSnapshot;
}

export interface SavedExamTaskItem {
  id: string;
  moduleId: ModuleId;
  blockId: string;
  resolvedBlockId: string;
  resolvedBlockLabel: string;
  conceptFocus: string;
  matchedConcept: string;
  questionType: ExamQuestionTypeId;
  promptPreview: string;
  status: 'saved' | 'solved_correct' | 'review';
  scoreLabel: string;
  latestScoreRatio: number;
  attemptCount: number;
  bookmarked: boolean;
  createdAt: string;
  lastAttemptedAt: string;
  latestAnswer: UserAnswerSnapshot;
  attempts: SavedTaskAttempt[];
  question: LiveExamQuestion;
}

export const EXCLUDED_CONTENT_RULES: string[] = [
  'Vorschau- und Ausblick-Folien (z. B. Vorschau FS 2027)',
  'Reine organisatorische Hinweise (Termine, Raumangaben, Leistungsnachweis-Logistik)',
  'Gruppenaufgaben, Diskussionsimpulse und nicht prüfungsrelevante Exkurse',
  'Explizit als «nicht prüfungsrelevant» oder «nur zur Vertiefung» markierte Inhalte',
];

export const EXAM_QUESTION_TYPES: ExamQuestionTypeSpec[] = [
  {
    id: 'atyp',
    order: '01',
    label: 'A-Typ (5 Optionen, 1 richtig)',
    shortLabel: 'A-Typ (5 Opt.)',
    examFormat: '1 aus 5 Optionen',
    scoringHint: '1 Punkt bei korrekter Wahl',
    summary:
      'Einfachwahl-Prüfungsfrage mit fünf ungefähr gleich langen, grammatikalisch parallelen Antwortoptionen (A–E), von denen genau eine korrekt ist.',
    structureOutline: [
      'Fragestamm mit klarer Markierung (A+ oder A−)',
      '5 zufällig gleichverteilte Antwortoptionen (Positionen 0–4) mit plausiblen Distraktoren',
      'Begründung für die richtige Lösung und jede einzelne Option',
    ],
    prefetchNote: 'Live-Einzelfrage · nächste Aufgabe wird im Hintergrund vorgeladen',
  },
  {
    id: 'kprim',
    order: '02',
    label: 'Kprim (Mehrfachauswahl · 4 Endungen)',
    shortLabel: 'Kprim (Mehrfachauswahl)',
    examFormat: 'Mehrfachauswahl · 4 Endungen',
    scoringHint: 'Alle richtigen Endungen ankreuzen',
    summary:
      'Ein fester Satzstamm oben («Kreuze alle richtigen Aussagen an: …») und vier Satzendungen als Mehrfachauswahl – alle zutreffenden Aussagen werden angekreuzt.',
    structureOutline: [
      'Fester, offener Satzstamm oben («Kreuze alle richtigen Aussagen an: Bei …»)',
      '4 Satzendungen («… …») als native Mehrfachauswahl-Optionen',
      'Realistische Mischung aus richtigen und falschen Endungen',
    ],
    prefetchNote: 'Als native Mehrfachauswahl-Karte mit festem Stamm für NotebookLM',
  },
  {
    id: 'cloze',
    order: '03',
    label: 'Lückentext (1 Lücke pro Karte)',
    shortLabel: 'Lückentext (1 Lücke)',
    examFormat: '1 Lücke · präziser Fachbegriff',
    scoringHint: '1 zentrale Begriffs-Lücke pro Karte',
    summary:
      'Ein kurzer, prüfungsnaher Fachtext mit genau einer zentralen Begriffs-Lücke – exakt passend für NotebookLMs natives Lückentext-Format.',
    structureOutline: [
      '1–3 prüfungsrelevante Sätze mit exakt 1 Lücke (_____)',
      'Gesuchter Fachbegriff stammt eindeutig aus dem Skript',
      'Keine Mehrfach-Lücken pro Karte',
    ],
    prefetchNote: 'Exakt 1 Lücke pro Karte für NotebookLM',
  },
  {
    id: 'single_tf',
    order: '04',
    label: 'Einzel-R/F (2 Optionen: Richtig / Falsch)',
    shortLabel: 'Einzel-R/F',
    examFormat: '1 Karte · Richtig / Falsch',
    scoringHint: 'Single-Choice mit 2 Optionen',
    summary:
      'Eine präzise fachliche Aussage als Single-Choice-Karte mit exakt zwei klickbaren Optionen («Richtig» / «Falsch») und unmittelbarer Begründung.',
    structureOutline: [
      '1 fokussierte, prüfungsrelevante Fachaussage',
      'Exakt 2 Antwortoptionen: «Richtig» oder «Falsch»',
      'Prägnante Erklärung inkl. Korrektur bei falscher Aussage',
    ],
    prefetchNote: 'Als 2-Optionen-Single-Choice-Karte für NotebookLM',
  },
  {
    id: 'open_explain',
    order: '05',
    label: 'Offene Erklärfrage (Freitext)',
    shortLabel: 'Offene Frage',
    examFormat: 'Freitext + Kernpunkte',
    scoringHint: 'Musterlösung mit 3–4 Kernpunkten',
    summary:
      'Eine offene Frage zum freien Erklären oder Abgrenzen eines Konzepts in 3–5 Sätzen mit anschliessendem Abgleich gegen die Skript-Kernpunkte.',
    structureOutline: [
      'Prüfungsnahe Erklär-, Abgrenzungs- oder Fallanwendungsfrage',
      'Freitextantwort in 3–5 Sätzen',
      'Auswertung gegen 3–4 fachliche Kernpunkte & Musterlösung',
    ],
    prefetchNote: 'Natives Freitext-Format in NotebookLM',
  },
];

export const MODULE_EXAM_CURRICULA: Record<ModuleId, ModuleExamCurriculum> = {
  amdpdle: {
    moduleId: 'amdpdle',
    moduleTitle: 'AMDPdle',
    courseCode: 'KP1 · Grundlagen, Erstgespräch & AMDP-Befund (Skript 1–2 & 6)',
    curriculumSource: 'Offizielle KP1-Lernziele (Block 1A/1B, Skript 1–2 & 6) + 100 AMDP-Symptome (12 Bereiche)',
    examRelevanceSummary:
      'Umfasst neben allen 100 AMDP-Befundmerkmalen (12 Bereiche) nun sämtliche KP1-Grundlagen-Lernziele aus Block 1A (Störungsbegriff, Modelle, Klassifikation, Epidemiologie), Block 1B (Erstgespräch, Anamnese, Befund-Diagnose-Verhältnis) sowie strukturierte Interviews (Skript 6). AMDP-Schweregrade und nicht prüfungsrelevante Exkurse bleiben strikt ausgeschlossen.',
    promptGuardrailNote:
      'KP1-PRÜFUNGSSCOPE (Skript 1–2 & 6): Alle Block-1A/1B-Lernziele (Störungsbegriff, Modelle, DSM-5/ICD-10/ICD-11, Epidemiologie, Erstgespräch, Befund-Diagnose-Logik, AMDP #1–#100, S/F/SF & strukturierte Interviews). NICHT prüfungsrelevant: AMDP-Schweregrade (leicht/mittel/schwer), auswendige ICD-11-Codes.',
    blocks: [
      {
        id: 'amdp-b1a',
        code: 'Skript 1 · Block 1A',
        title: 'Einführung: Störungsbegriff, Modelle, Klassifikation & Epidemiologie',
        examScopeNote: 'Offizielle KP1-Lernziele LZ 1.1–1.5 (Skript 1, S. 18–76)',
        concepts: [
          'Begriff der psychischen Störung (Devianz, 5 Normarten, Leidensdruck & DSM-5-Ausschluss)',
          'Dimensionales vs. kategoriales Störungsverständnis & Kontinuumsmodell',
          'Modellperspektiven psychischer Erkrankungen (neurobiologisch, kognitiv-behavioral, psychodynamisch)',
          'Integratives Vulnerabilitäts-Stress-Modell (am Beispiel Depression)',
          'Historische Bedeutung von Klassifikationssystemen, Zweck von Diagnosen & Rosenhan-Studie',
          'Allgemeine Unterschiede zwischen DSM-5, ICD-10 und ICD-11',
          'Epidemiologische Grundbegriffe: Punkt-, 12-Monats-, Lebenszeitprävalenz & Inzidenz',
          'Komorbidität, DALY & QALY, Risk Ratio (RR) vs. Odds Ratio (OR)',
          'Häufigkeit, durchschnittliches Ersterkrankungsalter, Bevölkerungsunterschiede (SES) & CH-Kosten',
        ],
      },
      {
        id: 'amdp-b1b',
        code: 'Skript 2 · Block 1B',
        title: 'Psychiatrisches Erstgespräch & Befund-Diagnose-Verhältnis',
        examScopeNote: 'Offizielle KP1-Lernziele LZ 1.6–1.9 (Skript 2, S. 12–39)',
        concepts: [
          'Ziele, 3 Phasen (Eröffnung, Exploration, Abschluss) & 5 Anamnesebereiche des Erstgesprächs',
          'Informationsgewinnung im Erstgespräch (Setting, Schweigepflicht, Eigen-/Fremdanamnese, Exploration)',
          'Verhältnis psychopathologischer Befund vs. psychiatrische Diagnose (Symptom → Syndrom → Diagnose)',
          'Obligate vs. unspezifische Symptome & AMDP-Eignung für verschiedene ICD-10-Diagnosen',
          'AMDP-System: 12 Bereiche, deskriptiv-querschnittliches Vorgehen & Erhebung ohne Schweregrad',
          'Selbst- vs. Fremdbeurteilung (S / F / SF) im AMDP-System',
        ],
      },
      {
        id: 'amdp-1',
        code: 'Bereich 1',
        title: 'Bewusstseinsstörungen',
        examScopeNote: 'Quantitative & qualitative Bewusstseinsstörungen (#1–#4)',
        concepts: [
          '#1 Bewusstseinsverminderung',
          '#2 Bewusstseinstrübung',
          '#3 Bewusstseinseinengung',
          '#4 Bewusstseinsverschiebung',
        ],
      },
      {
        id: 'amdp-2',
        code: 'Bereich 2',
        title: 'Orientierungsstörungen',
        examScopeNote: 'Zeit, Ort, Situation & eigene Person (#5–#8)',
        concepts: [
          '#5 Zeitliche Orientierungsstörung',
          '#6 Örtliche Orientierungsstörung',
          '#7 Situative Orientierungsstörung',
          '#8 Orientierungsstörung über die eigene Person',
        ],
      },
      {
        id: 'amdp-3',
        code: 'Bereich 3',
        title: 'Aufmerksamkeits- und Gedächtnisstörungen',
        examScopeNote: 'Auffassung, Konzentration, Merkfähigkeit & Paramnesien (#9–#14)',
        concepts: [
          '#9 Auffassungsstörungen',
          '#10 Konzentrationsstörungen',
          '#11 Merkfähigkeitsstörungen',
          '#12 Gedächtnisstörungen',
          '#13 Konfabulationen',
          '#14 Paramnesien',
        ],
      },
      {
        id: 'amdp-4',
        code: 'Bereich 4',
        title: 'Formale Denkstörungen',
        examScopeNote: 'Ablauf, Tempo, Kohärenz und Sprachneubildungen (#15–#26)',
        concepts: [
          '#15 Gehemmt',
          '#16 Verlangsamt',
          '#17 Umständlich',
          '#18 Eingeengt',
          '#19 Perseverierend',
          '#20 Grübeln',
          '#21 Gedankendrängen',
          '#22 Ideenflüchtig',
          '#23 Vorbeireden',
          '#24 Gesperrt / Gedankenabreissen',
          '#25 Inkohärent / zerfahren',
          '#26 Neologismen',
        ],
      },
      {
        id: 'amdp-5',
        code: 'Bereich 5',
        title: 'Befürchtungen und Zwänge',
        examScopeNote: 'Misstrauen, Hypochondrie, Phobien und Zwangssymptome (#27–#32)',
        concepts: [
          '#27 Misstrauen',
          '#28 Hypochondrie',
          '#29 Phobien',
          '#30 Zwangsdenken',
          '#31 Zwangsimpulse',
          '#32 Zwangshandlungen',
        ],
      },
      {
        id: 'amdp-6',
        code: 'Bereich 6',
        title: 'Wahn',
        examScopeNote: 'Wahnformen, Wahndynamik und Wahninhalte (#33–#46)',
        concepts: [
          '#33 Wahnstimmung',
          '#34 Wahnwahrnehmung',
          '#35 Wahneinfall',
          '#36 Wahngedanken',
          '#37 Systematisierter Wahn',
          '#38 Wahndynamik',
          '#39 Beziehungswahn',
          '#40 Beeinträchtigungs- und Verfolgungswahn',
          '#41 Eifersuchtswahn',
          '#42 Schuldwahn',
          '#43 Verarmungswahn',
          '#44 Hypochondrischer Wahn',
          '#45 Grössenwahn',
          '#46 Andere Wahninhalte',
        ],
      },
      {
        id: 'amdp-7',
        code: 'Bereich 7',
        title: 'Sinnestäuschungen',
        examScopeNote: 'Illusionen und Halluzinationen aller Sinnesmodalitäten (#47–#52)',
        concepts: [
          '#47 Illusionen',
          '#48 Stimmenhören',
          '#49 Andere akustische Halluzinationen',
          '#50 Optische Halluzinationen',
          '#51 Körperhalluzinationen',
          '#52 Geruchs- und Geschmackshalluzinationen',
        ],
      },
      {
        id: 'amdp-8',
        code: 'Bereich 8',
        title: 'Ich-Störungen',
        examScopeNote: 'Derealisation, Depersonalisation & Fremdbeeinflussung (#53–#58)',
        concepts: [
          '#53 Derealisation',
          '#54 Depersonalisation',
          '#55 Gedankenausbreitung',
          '#56 Gedankenentzug',
          '#57 Gedankeneingebung',
          '#58 Andere Fremdbeeinflussungserlebnisse',
        ],
      },
      {
        id: 'amdp-9',
        code: 'Bereich 9',
        title: 'Störungen der Affektivität',
        examScopeNote: 'Stimmungslage, Affektmodulation und Erlebensqualitäten (#59–#79)',
        concepts: [
          '#59 Ratlos',
          '#60 Gefühl der Gefühllosigkeit',
          '#61 Affektarm',
          '#62 Störung der Vitalgefühle',
          '#63 Deprimiert',
          '#64 Hoffnungslos',
          '#65 Ängstlich',
          '#66 Euphorisch',
          '#67 Dysphorisch',
          '#68 Gereizt',
          '#69 Innerlich unruhig',
          '#70 Klagsam / jammerig',
          '#71 Insuffizienzgefühle',
          '#72 Gesteigertes Selbstwertgefühl',
          '#73 Schuldgefühle',
          '#74 Verarmungsgefühle',
          '#75 Ambivalent',
          '#76 Parathymie',
          '#77 Affektlabil',
          '#78 Affektinkontinent',
          '#79 Affektstarr',
        ],
      },
      {
        id: 'amdp-10',
        code: 'Bereich 10',
        title: 'Antriebs- und psychomotorische Störungen',
        examScopeNote: 'Antriebsniveau, Psychomotorik und Sprachantrieb (#80–#88)',
        concepts: [
          '#80 Antriebsarm',
          '#81 Antriebsgehemmt',
          '#82 Antriebsgesteigert',
          '#83 Motorisch unruhig',
          '#84 Parakinesen',
          '#85 Manieriert / bizarr',
          '#86 Theatralisch',
          '#87 Mutistisch',
          '#88 Logorrhoisch',
        ],
      },
      {
        id: 'amdp-11',
        code: 'Bereich 11',
        title: 'Circadiane Besonderheiten',
        examScopeNote: 'Tagesschwankungen der Symptomatik (#89–#91)',
        concepts: ['#89 Morgens schlechter', '#90 Abends schlechter', '#91 Abends besser'],
      },
      {
        id: 'amdp-12',
        code: 'Bereich 12',
        title: 'Andere Störungen',
        examScopeNote: 'Sozialverhalten, Suizidalität und Krankheitseinsicht (#92–#100)',
        concepts: [
          '#92 Sozialer Rückzug',
          '#93 Soziale Umtriebigkeit',
          '#94 Aggressivität',
          '#95 Suizidalität',
          '#96 Selbstbeschädigung',
          '#97 Mangel an Krankheitsgefühl',
          '#98 Mangel an Krankheitseinsicht',
          '#99 Ablehnung der Behandlung',
          '#100 Pflegebedürftigkeit',
        ],
      },
      {
        id: 'amdp-s6',
        code: 'Skript 6 · Synthese',
        title: 'Strukturierte klinische Interviews & Diagnostik-Synthese',
        examScopeNote: 'Offizielles KP1-Lernziel LZ 4.4 (Skript 6, S. 3–23)',
        concepts: [
          'Strukturierte & standardisierte Interviews (Mini-DIPS, CIDI, DIA-X-5, SKID)',
          'Strukturierte Interviews im Kinder- & Jugendbereich (DAWBA, K-SADS, MINI-KID, SIVA, Baby-DIPS)',
          'Zusammenspiel von Erstgespräch, AMDP-Befund, strukturiertem Interview & ICD-Diagnose',
        ],
      },
    ],
  },

  icddle: {
    moduleId: 'icddle',
    moduleTitle: 'ICDdle',
    courseCode: 'KP1 · Alle Lernziele, Störungsbilder & ICD-10/11 (Skript 1–6)',
    curriculumSource: 'Alle 24 offiziellen ZHAW-KP1-Lernziele (Skript 1–6) + 60 prüfungsrelevante ICD-10-Diagnosen',
    examRelevanceSummary:
      'Deckt sämtliche 24 offiziellen KP1-Lernziele über alle 6 Vorlesungsskripts ab: Grundlagen & Epidemiologie (Skript 1), Erstgespräch & Befund-Diagnose-Logik (Skript 2), alle Störungsgruppen inkl. Prävalenz, Verlauf, Komorbidität, DD & ICD-11-Wandel (Skript 3–5) sowie strukturierte Interviews (Skript 6). Bei F34.0/F34.1, F45.0–.4 und F10.0–.5 gilt strikt: nur klinisches Erscheinungsbild / Logik, KEINE Einzelkriterien. Ausgeschlossen: Exkurs Wochenbett, Entstehungsmodelle Alkohol/Essstörungen, Liquormarker/NIA-AA, auswendige ICD-11-Codes, Burnout/F62-Kriterien.',
    promptGuardrailNote:
      'KP1-PRÜFUNGSSCOPE (Skript 1–6): Alle 24 offiziellen ZHAW-KP1-Lernziele (Grundlagen, Erstgespräch/Befund, Störungsbilder, Prävalenz, Verlauf, Komorbidität, DD, ICD-10→11 & Interviews). WICHTIG: Bei F34.0/F34.1, F45.0/.2–.4 und F10.0–.5 NUR klinisches Erscheinungsbild & Klassifikationslogik (KEINE ICD-10-Einzelkriterien!). NICHT prüfungsrelevant: Exkurs Wochenbett, Alkohol-/Essstörungs-Entstehungsmodelle, Liquormarker/NIA-AA, auswendige ICD-11-Codes, IPDE/SKID-Schweregrade, Burnout/F62-Kriterien.',
    blocks: [
      {
        id: 'kp1-b1a',
        code: 'Skript 1 · Block 1A',
        title: 'Einführung: Störungsbegriff, Modelle, Klassifikation & Epidemiologie',
        examScopeNote: 'Offizielle KP1-Lernziele LZ 1.1–1.5 (Skript 1, S. 18–76)',
        concepts: [
          'Begriff der psychischen Störung (Devianz, 5 Normarten, Leidensdruck & DSM-5-Ausschluss)',
          'Dimensionales vs. kategoriales Störungsverständnis & Kontinuumsmodell',
          'Modellperspektiven psychischer Erkrankungen (neurobiologisch, kognitiv-behavioral, psychodynamisch)',
          'Integratives Vulnerabilitäts-Stress-Modell (am Beispiel Depression)',
          'Historische Bedeutung von Klassifikationssystemen, Zweck von Diagnosen & Rosenhan-Studie',
          'Allgemeine Unterschiede zwischen DSM-5, ICD-10 und ICD-11',
          'Epidemiologische Grundbegriffe: Punkt-, 12-Monats-, Lebenszeitprävalenz & Inzidenz',
          'Komorbidität, DALY & QALY, Risk Ratio (RR) vs. Odds Ratio (OR)',
          'Häufigkeit, durchschnittliches Ersterkrankungsalter, Bevölkerungsunterschiede (SES) & CH-Kosten',
        ],
      },
      {
        id: 'kp1-b1b',
        code: 'Skript 2 · Block 1B',
        title: 'Psychiatrisches Erstgespräch & Psychopathologischer Befund',
        examScopeNote: 'Offizielle KP1-Lernziele LZ 1.6–1.9 (Skript 2, S. 12–39)',
        concepts: [
          'Ziele, 3 Phasen (Eröffnung, Exploration, Abschluss) & 5 Anamnesebereiche des Erstgesprächs',
          'Informationsgewinnung im Erstgespräch (Setting, Schweigepflicht, Eigen-/Fremdanamnese, Exploration)',
          'Verhältnis psychopathologischer Befund vs. psychiatrische Diagnose (Symptom → Syndrom → Diagnose)',
          'Obligate vs. unspezifische Symptome & AMDP-Eignung für verschiedene ICD-10-Diagnosen',
          'AMDP-System: 12 Bereiche, deskriptiv-querschnittliches Vorgehen & S/F/SF-Prinzip (ohne Schweregrad)',
        ],
      },
      {
        id: 'icd-affektiv',
        code: 'F30–F34 · Skript 3',
        title: 'Affektive Störungen',
        examScopeNote: 'F30–F33 volle Kriterien; F34.0 & F34.1 NUR klinisches Erscheinungsbild; inkl. Prävalenz, Verlauf, Komorbidität, DD & ICD-11',
        concepts: [
          'F30.0 Hypomanie',
          'F30.1 Manie ohne psychotische Symptome',
          'F30.2 Manie mit psychotischen Symptomen',
          'F31.0 Bipolare Störung, ggw. hypomanische Episode',
          'F31.1 Bipolare Störung, ggw. manische Episode ohne Psychose',
          'F31.2 Bipolare Störung, ggw. manische Episode mit Psychose',
          'F31.3 Bipolare Störung, ggw. leichte/mittelgradige Depression',
          'F31.4 Bipolare Störung, ggw. schwere Depression ohne Psychose',
          'F31.5 Bipolare Störung, ggw. schwere Depression mit Psychose',
          'F31.6 Bipolare Störung, ggw. gemischte Episode',
          'F32.0 Leichte depressive Episode',
          'F32.1 Mittelgradige depressive Episode',
          'F32.2 Schwere depressive Episode ohne psychotische Symptome',
          'F32.3 Schwere depressive Episode mit psychotischen Symptomen',
          'F33.0–F33.3 Rezidivierende depressive Störung (leicht bis schwer)',
          'F34.0 Zyklothymia',
          'F34.1 Dysthymia',
          'Affektive Störungen: Prävalenz, Geschlechtsverteilung, Ersterkrankungsalter, Verlauf & Suizidrisiko',
          'Affektive Störungen: Komorbiditäten, Differenzialdiagnosen & Diagnoseverzögerung bei Bipolar',
          'Affektive Störungen: ICD-10 → ICD-11 Wandel (3 Symptomcluster, Bipolar I vs. II)',
        ],
      },
      {
        id: 'icd-angst',
        code: 'F40–F41 · Skript 3',
        title: 'Angststörungen',
        examScopeNote: 'F40.0–.2 & F41.0–.1 volle Kriterien; inkl. normale vs. pathologische Angst, Prävalenz, Verlauf, DD & ICD-11',
        concepts: [
          'F40.00 Agoraphobie ohne Panikstörung',
          'F40.01 Agoraphobie mit Panikstörung',
          'F40.1 Soziale Phobien',
          'F40.2 Spezifische (isolierte) Phobien',
          'F41.0 Panikstörung',
          'F41.1 Generalisierte Angststörung',
          'Angststörungen: Normale vs. pathologische Angst sowie spontane vs. phobische Angst',
          'Angststörungen: Prävalenz, Spontanverlauf, Komorbiditäten & Differenzialdiagnosen',
          'Angststörungen: ICD-10 → ICD-11 Wandel (Auflösung der Kindheitskategorie, eigene Gruppe)',
        ],
      },
      {
        id: 'icd-zwang',
        code: 'F42 · Skript 3',
        title: 'Zwangsstörungen',
        examScopeNote: 'F42.0–.2 volle Kriterien; inkl. Prävalenz, Komorbiditäten, DD & ICD-11-Wandel',
        concepts: [
          'F42.0 Vorwiegend Zwangsgedanken oder Grübelzwang',
          'F42.1 Vorwiegend Zwangshandlungen (Zwangsrituale)',
          'F42.2 Zwangsgedanken und -handlungen, gemischt',
          'Zwangsstörungen: Prävalenz, Geschlechtsverhältnis, Verlauf, Komorbiditäten & Differenzialdiagnosen',
          'Zwangsstörungen: ICD-10 → ICD-11 Wandel (Wegfall zwingender Ich-Dystonie, Einsichtsgrad)',
        ],
      },
      {
        id: 'icd-somatoform',
        code: 'F45 · Skript 3',
        title: 'Somatoforme Störungen',
        examScopeNote: 'NUR klinisches Erscheinungsbild (KEINE ICD-10-Einzelkriterien!), Prävalenz, Komorbidität, DD & fundamentaler ICD-11-Wandel',
        concepts: [
          'F45.0 Somatisierungsstörung',
          'F45.2 Hypochondrische Störung',
          'F45.3 Somatoforme autonome Funktionsstörung',
          'F45.4 Anhaltende somatoforme Schmerzstörung',
          'Somatoforme Störungen: Hauptmerkmal, Prävalenz (Bevölkerung vs. Hausarzt), Komorbidität & DD',
          'Somatoforme Störungen: Fundamentaler ICD-10 → ICD-11 Wandel (Somatische Belastungsstörung)',
        ],
      },
      {
        id: 'icd-belastung',
        code: 'F43 · Skript 4',
        title: 'Belastungsbezogene Störungen & Trauma',
        examScopeNote: 'F43.1 (Fokus), F43.0, F43.2 + Traumabegriff, Trauma-Arten, Bonanno-Verläufe, Prävalenz, DD & ICD-11',
        concepts: [
          'F43.0 Akute Belastungsreaktion',
          'F43.1 Posttraumatische Belastungsstörung (PTBS)',
          'F43.2 Anpassungsstörungen',
          'Traumabegriff, Trauma-Klassifikation (Maercker) & prototypische Verläufe (Bonanno / Resilienz)',
          'Belastungsstörungen: Prävalenz, Komorbiditäten & Abgrenzung F43.0 / F43.1 / F43.2',
          'Belastungsstörungen: ICD-10 → ICD-11 Wandel (kPTBS, anhaltende Trauerstörung, Wegfall ABR als Störung)',
        ],
      },
      {
        id: 'icd-substanz',
        code: 'F10–F19 · Skript 4',
        title: 'Substanzgebrauchsstörungen (Fokus Alkohol)',
        examScopeNote: 'F10.0–F10.5 NUR klinisches Erscheinungsbild & Klassifikationslogik (KEINE Einzelkriterien!); inkl. WHO-Abhängigkeit, Epidemiologie, Folgen & ICD-11',
        concepts: [
          'F10.0 Akute Alkoholintoxikation',
          'F10.1 Schädlicher Gebrauch von Alkohol',
          'F10.2 Alkoholabhängigkeitssyndrom',
          'F10.3 Alkoholentzugssyndrom',
          'F10.4 Alkoholentzugssyndrom mit Delir (Delirium tremens)',
          'F10.5 Psychotische Störung durch Alkohol',
          'Psychotrope Substanzen, WHO-Abhängigkeitskonzept (Craving vs. physisch) & ICD-10-Klassifikationslogik',
          'Substanzstörungen: Epidemiologie (DE/CH), Standardgläser/Rauschtrinken, Behandlungs- & Rückfallquote',
          'Substanzstörungen: Körperliche & psychosoziale Folgen (Wernicke/Korsakow, Lebenserwartung) & Komorbidität',
          'Substanzstörungen: ICD-10 → ICD-11 Wandel (3 statt 6 Abhängigkeitskriterien, Verhaltenssüchte)',
        ],
      },
      {
        id: 'icd-essstoerung',
        code: 'F50 · Skript 4',
        title: 'Essstörungen',
        examScopeNote: 'F50.00, F50.01, F50.2 volle Kriterien; inkl. somatische Folgen, Epidemiologie, Verlauf, Mortalität, DD & ICD-11',
        concepts: [
          'F50.00 Anorexia nervosa, restriktiver Typus',
          'F50.01 Anorexia nervosa, Binge-Eating/Purging-Typus',
          'F50.2 Bulimia nervosa',
          'Essstörungen: Körperliche & psychische Folgen (Amenorrhoe, Osteoporose, Lanugo, Elektrolyte, Mortalität)',
          'Essstörungen: Epidemiologie, Ersterkrankungsalter, Verlauf, Komorbidität & DD (inkl. Adipositas)',
          'Essstörungen: ICD-10 → ICD-11 Wandel (Binge-Eating, ARFID, BN-Frequenz 1×/Woche, Schweregrade)',
        ],
      },
      {
        id: 'icd-persoenlichkeit',
        code: 'F60 · Skript 5',
        title: 'Persönlichkeitsstörungen',
        examScopeNote: 'Allgemeine Kriterien für PS voll + klinisches Erscheinungsbild F60.0–.7, Cluster A/B/C, Prävalenz, Komorbidität, DD & dimensionales ICD-11-Modell',
        concepts: [
          'F60 Allgemeine Kriterien Persönlichkeitsstörung',
          'F60.0 Paranoide Persönlichkeitsstörung',
          'F60.1 Schizoide Persönlichkeitsstörung',
          'F60.2 Dissoziale Persönlichkeitsstörung',
          'F60.30 Emotional instabile Persönlichkeitsstörung, impulsiver Typ',
          'F60.31 Emotional instabile Persönlichkeitsstörung, Borderline-Typ',
          'F60.4 Histrionische Persönlichkeitsstörung',
          'F60.5 Anankastische (zwanghafte) Persönlichkeitsstörung',
          'F60.6 Ängstliche (vermeidende) Persönlichkeitsstörung',
          'F60.7 Abhängige (dependente) Persönlichkeitsstörung',
          'Persönlichkeitsstörungen: Cluster A/B/C, Prävalenz (Bevölkerung vs. Klinik/Forensik) & Komorbidität',
          'Persönlichkeitsstörungen: Differenzialdiagnose (F07 organisch, F62) & Suizidhäufigkeit',
          'Persönlichkeitsstörungen: Fundamentaler ICD-10 → ICD-11 Wandel (dimensionaler Schweregrad, Borderline-Muster)',
        ],
      },
      {
        id: 'icd-schizophrenie',
        code: 'F20–F21 · Skript 5',
        title: 'Schizophrenie & Schizotype Störung',
        examScopeNote: 'Allgemeine Schizophrenie-Kriterien voll + Erscheinungsbild F20.0–.3, Positiv-/Negativsymptomatik, Recovery, Epidemiologie, DD & ICD-11',
        concepts: [
          'F20 Allgemeine Kriterien Schizophrenie',
          'F20.0 Paranoide Schizophrenie',
          'F20.1 Hebephrene Schizophrenie',
          'F20.2 Katatone Schizophrenie',
          'F20.3 Undifferenzierte Schizophrenie',
          'F21 Schizotype Störung',
          'Schizophrenie: Psychosebegriff sowie Positiv- vs. Negativsymptomatik (Expressivität vs. Erleben)',
          'Schizophrenie: Epidemiologie (Prävalenz, Altersgipfel), Verlauf (Good Outcome vs. Recovery) & Komorbidität',
          'Schizophrenie: ICD-10 → ICD-11 Wandel (Wegfall Subtypen & Erstrang-Priorität, Verlaufsspezifikatoren)',
        ],
      },
      {
        id: 'icd-demenz',
        code: 'F00–F03 · Skript 5',
        title: 'Demenz / Neurokognitive Störungen',
        examScopeNote: 'Allgemeine Demenz-Kriterien + F00.0/.1, Alzheimer-Stadien vs. vaskuläre Demenz, Epidemiologie, reversible DD & ICD-11 (ohne Liquormarker/NIA-AA)',
        concepts: [
          'F00–F03 Allgemeine Kriterien Demenz',
          'F00.0 Demenz bei Alzheimer-Krankheit, früher Beginn (< 65 J.)',
          'F00.1 Demenz bei Alzheimer-Krankheit, später Beginn (> 65 J.)',
          'Demenz: Alzheimer-Stadien (leicht/mittel/schwer) vs. Vaskuläre Demenz & Epidemiologie',
          'Demenz: Differenzialdiagnosen (Pseudodemenz bei Depression, Delir & 10 % reversible Ursachen)',
          'Demenz: ICD-10 → ICD-11 Wandel (Neurokognitive Störungen in Kapitel 06 / 08)',
        ],
      },
      {
        id: 'kp1-s6',
        code: 'Skript 6 · Synthese',
        title: 'Strukturierte Diagnostik & KP1-Prüfungssynthese',
        examScopeNote: 'Offizielles KP1-Lernziel LZ 4.4 (Skript 6, S. 3–23)',
        concepts: [
          'Strukturierte & standardisierte Interviews (Mini-DIPS, CIDI, DIA-X-5, SKID)',
          'Interviews im Kinder- & Jugendbereich (DAWBA, K-SADS, MINI-KID, SIVA, Baby-DIPS)',
          'Prüfungsabgrenzung: Volle ICD-10-Kriterien vs. nur klinisches Erscheinungsbild (F34, F45, F10)',
          'Systematischer Überblick: Zentrale ICD-10 → ICD-11-Veränderungen über alle KP1-Störungsgruppen',
        ],
      },
    ],
  },

  kvtdle: {
    moduleId: 'kvtdle',
    moduleTitle: 'KVTdle',
    courseCode: 'Kognitive Verhaltenstherapie · Fallkonzeption',
    curriculumSource: 'In-App Mindmap, 10 Fallkonzeptions-Kacheln & 36 Kernkonzepte (1.–3. Welle)',
    examRelevanceSummary:
      'Basierend auf den 10 prüfungsrelevanten KVT-Kacheln (SORKC-Mikroanalyse, Kontextfaktoren, Therapieplanung über alle 3 Wellen und Beziehungsgestaltung).',
    blocks: [
      {
        id: 'kvt-k1',
        code: 'Kachel 1 · Situativ',
        title: 'Vorausgehende Bedingungen (S)',
        examScopeNote: 'Interne und externe Auslösebedingungen vor R',
        concepts: ['Vorausgehende Bedingungen (S) – internal vs. external'],
      },
      {
        id: 'kvt-k2',
        code: 'Kachel 2 · Situativ',
        title: 'Problemverhalten (R)',
        examScopeNote: 'Kognitive, emotionale, physiologische und motorische Ebene',
        concepts: ['4 Ebenen des Problemverhaltens (R)'],
      },
      {
        id: 'kvt-k3',
        code: 'Kachel 3 · Situativ',
        title: 'Nachfolgende Bedingungen (C)',
        examScopeNote: 'Operante Verstärkung, Bestrafung, Kontingenz und Funktionalität',
        concepts: [
          'Positive vs. Negative Verstärkung (C+ / C-)',
          'Bestrafung Typ I vs. Bestrafung Typ II',
          'Kontingenz (K) & Verstärkerbilanz',
          'Kurzfristige vs. langfristige Konsequenzen (Funktionalität)',
        ],
      },
      {
        id: 'kvt-k4',
        code: 'Kachel 4 · Situativ',
        title: 'Relevante Schemata (O)',
        examScopeNote: 'Organismusvariable, Beck, Ellis (REVT), 4F und Emotionstheorie',
        concepts: [
          'Organismusvariable (O) im SORKC-Modell',
          'Kognitive Triade nach Beck',
          '6 logische Fehler nach Beck',
          '3 grundlegende Imperative nach Ellis (REVT)',
          'Symptom Stress (Ellis)',
          '4 biologische Bewältigungsstrategien (4F)',
          'Primäre vs. sekundäre Emotionen (3a. Welle)',
          'Warum sind Schemata veränderungsresistent?',
        ],
      },
      {
        id: 'kvt-k5',
        code: 'Kachel 5 · Kontext',
        title: 'Personenfaktoren',
        examScopeNote: 'Biologische, biografische und dispositionelle Prädispositionen',
        concepts: ['Prädisponierende Personenfaktoren'],
      },
      {
        id: 'kvt-k6',
        code: 'Kachel 6 · Kontext',
        title: 'Umweltfaktoren',
        examScopeNote: 'Soziale, familiäre und kontextuelle Prägungsfaktoren',
        concepts: ['Prädisponierende Umweltfaktoren'],
      },
      {
        id: 'kvt-k7',
        code: 'Kachel 7 · Kontext',
        title: 'Grundbedürfnisse',
        examScopeNote: 'Grawe, Epstein, Deci & Ryan sowie Inkongruenz/Diskordanz',
        concepts: [
          '4 Grundbedürfnisse (Grawe / Epstein / Deci & Ryan)',
          'Konsistenz, Inkongruenz und Diskordanz (Grawe)',
        ],
      },
      {
        id: 'kvt-k8',
        code: 'Kachel 8 · Kontext',
        title: 'Auslösender Faktor',
        examScopeNote: 'Vulnerabilitäts-Stress-Modell und Schwellenkonzept',
        concepts: ['Vulnerabilitäts-Stress-Modell (4 Faktorgruppen)'],
      },
      {
        id: 'kvt-k9',
        code: 'Kachel 9 · Therapie',
        title: 'Therapieplanung (1.–3. Welle)',
        examScopeNote: 'Ressourcen, Verhaltenstherapie, kognitive Methoden, Schematherapie, DBT & ACT',
        concepts: [
          'Personale vs. soziale Ressourcen',
          'Stimuluskontrolle (1. Welle)',
          'Extinktion, Gegenkonditionierung & Habituation',
          'Exposition & Konfrontation (1. Welle)',
          'Aktivitätsaufbau & Verstärkerpläne (1. Welle)',
          'Sokratischer Dialog (2. Welle)',
          '7-Spalten-Gedankenprotokoll (Beck)',
          'Verhaltensexperiment / Realitätstest (2. Welle)',
          '4 Arten der Selbstverbalisation (Meichenbaum)',
          'Schematherapie-Modusmodell (Young, 3a. Welle)',
          'Dual-Prozessmodell (Typ-1 vs. Typ-2)',
          'Achtsamkeit & Veränderungsmechanismen (3b. Welle)',
          'DBT: Zielhierarchie, Spannungskurve & Stresstoleranz',
          'ACT: Kognitive Fusion, Defusion & Werte (Hayes)',
        ],
      },
      {
        id: 'kvt-k10',
        code: 'Kachel 10 · Therapie',
        title: 'Beziehungsgestaltung',
        examScopeNote: 'Wampold, allgemeine Wirkfaktoren nach Grawe und Sachse/TTMC',
        concepts: [
          'Biomedizinisches vs. Kontextuelles Modell (Wampold)',
          '5 allgemeine Wirkfaktoren nach Grawe & Duales Modell',
          '6 Beziehungsmotive (Sachse) & TTMC-Rollen',
        ],
      },
    ],
  },

  freuddle: {
    moduleId: 'freuddle',
    moduleTitle: 'FREUDdle',
    courseCode: 'Psychodynamische Ansätze · Psychoanalyse',
    curriculumSource: 'In-App Mindmap & 43 prüfungsrelevante Kernkonzepte (6 Blöcke)',
    examRelevanceSummary:
      'Streng auf die 6 prüfungsrelevanten Themenblöcke ausgerichtet (inkl. Zuordnungslogik der Abwehr ohne einzelne AWM-Listen auswendig). Ausblicke und Organisatorisches bleiben aussen vor.',
    blocks: [
      {
        id: 'freud-1',
        code: 'Block 1',
        title: 'Einführung & Anfänge (1885–1895)',
        examScopeNote: 'Grundmodell, Charcot, Breuer, Entwurf und Paradigmenwechsel',
        concepts: [
          'Psychodynamische Ansätze – Grundmodell',
          'Von der Neurophysiologie zur Metapsychologie',
          'Jean-Martin Charcot & Hysterie',
          'Breuer & Freud: Eingeklemmter Affekt & Konversion',
          'Entwurf einer Psychologie (1885)',
          'Verführungstheorie & Paradigmenwechsel',
        ],
      },
      {
        id: 'freud-2',
        code: 'Block 2',
        title: 'Klassische PSA: Traum & Trieb (1900–1920)',
        examScopeNote: 'Traumdeutung, Triebtheorien, Ödipuskomplex und psychosexuelle Phasen',
        concepts: [
          'Die Traumdeutung – Geburtsstunde der Psychoanalyse',
          'Tagesrest, latenter Traumgedanke & Traumarbeit',
          'Dynamisches Unbewusstes & Traumdeutung damals vs. heute',
          'Triebbegriff & Psychodynamik',
          'Die 3 Triebtheorien Freuds (1910 / 1914 / 1920)',
          'Ödipuskomplex',
          'Psychosexuelle Entwicklungsphasen (1905)',
          'Fixierung & Regression (3 Wege der Symptomentstehung)',
        ],
      },
      {
        id: 'freud-3',
        code: 'Block 3',
        title: 'Topisches, Instanzen- & Konfliktmodell (1900–1923)',
        examScopeNote: 'Topik, Prinzipien/Prozesse, Instanzenmodell und Konfliktdeutung',
        concepts: [
          'Topisches Modell der Psyche (1900)',
          'Lust- vs. Realitätsprinzip & Primär- vs. Sekundärprozess',
          'Wunsch & Affekt im Regulierungsmodell',
          'Instanzen- oder Strukturmodell (1923)',
          'Konfliktmodell, Wiederholungszwang & Konfliktdeutung',
        ],
      },
      {
        id: 'freud-4',
        code: 'Block 4',
        title: 'Therapeutische Technik (heute)',
        examScopeNote: 'Setting, Grundregel, Widerstand, Abstinenz, Übertragung & Gegenübertragung',
        concepts: [
          'Rahmenbedingungen: Setting, Couch & Frequenz',
          'Grundregel – Freie Assoziation',
          'Widerstand & Widerstandsanalyse',
          'Gleichschwebende Aufmerksamkeit & W. Bion',
          'Abstinenzregel',
          'Übertragung & neuere Übertragungskonzepte',
          'Arbeitsbündnis & therapeutische Ich-Spaltung',
          'Gegenübertragung',
          'Deuten & Durcharbeiten',
        ],
      },
      {
        id: 'freud-5',
        code: 'Block 5',
        title: 'Nach Freud: Ich-Psychologie & Beziehung (ab 1936)',
        examScopeNote: 'Anna Freud, Hartmann, Abwehrsystematik, Klein, Fairbairn & Winnicott',
        concepts: [
          'Ich-Psychologie – Grundmodell & Störungsverständnis',
          'Anna Freud (1936): Das Ich und die Abwehrmechanismen',
          'Heinz Hartmann (1939): Primäre autonome Ich-Funktionen',
          'Systematik der Abwehr nach 3 Ebenen & Strukturniveaus',
          'Objektbeziehungstheorie – Grundmodell & Repräsentanzen',
          'Melanie Klein',
          'W. R. D. Fairbairn',
          'D. W. Winnicott: Good enough mother & Falsches Selbst',
        ],
      },
      {
        id: 'freud-6',
        code: 'Block 6',
        title: 'Struktur, Selbst & Affektregulierung (ab 2. Hälfte 20. Jh.)',
        examScopeNote: 'Strukturtheorie, Kohut, Daniel Stern und Mentalisierung (Fonagy et al.)',
        concepts: [
          'Strukturtheorie: Strukturelle Störung vs. Konfliktpathologie',
          'Selbstpsychologie – Heinz Kohut (Narzissmus & Selbstregulierung)',
          'Kohuts Kernbegriffe & Empathische Behandlungstechnik',
          'Daniel Stern (1985) & Interaktive Affektregulierung',
          'Fonagy, Gergely, Jurist & Target (2002) – Empirische Brücke',
          'Affektspiegelung & Markierung',
          'Mentalisierung & Metakognition',
        ],
      },
    ],
  },

  humandle: {
    moduleId: 'humandle',
    moduleTitle: 'HUMANdle',
    courseCode: 'Humanistische Psychotherapie · Grundlagen & Ansätze',
    curriculumSource: 'In-App Mindmap & 44 prüfungsrelevante Kernkonzepte (4 Blöcke)',
    examRelevanceSummary:
      'Stützt sich ausschliesslich auf die 4 prüfungsrelevanten Themenblöcke (Menschenbild/Rogers, Geschichte/Wissenschaft & Wirksamkeit, Philosophische Wurzeln, Humanistische Verfahren).',
    blocks: [
      {
        id: 'hum-b1',
        code: 'Block 1',
        title: 'Humanistisches Menschenbild & Grundlagen',
        examScopeNote: 'Bugental, Krisenverständnis, Rogers (1957), VEE und Therapieprozess',
        concepts: [
          'Definition Humanistische Ansätze',
          'Vier Abstraktionsebenen von Beziehung',
          'Humanistisches Menschenbild (Bugental)',
          'Humanistisches Verständnis psychischer Krisen',
          'Humanistisch-psychotherapeutische Haltung',
          '6 Bedingungen nach Carl Rogers (1957)',
          'Therapeut*innenvariablen & Therapeutisches Agens',
          'Verbalisierung emotionaler Erlebnisinhalte (VEE)',
          'Therapieprozess: Anfang und Mitte',
          'Therapieprozess: Das Ende',
        ],
      },
      {
        id: 'hum-b2',
        code: 'Block 2',
        title: 'Geschichte & Wissenschaft',
        examScopeNote: 'Vier Kräfte, AHP, PAP-S-Studie (ZHAW), Dodo-Bird & Metamodelle',
        concepts: [
          'Die vier Kräfte der Psychotherapie',
          'Gesellschaftliche Entwicklung USA (1930er–1980er)',
          'Berufspolitik & Gründung der AHP (1963)',
          'Carl Rogers: Wissenschaftsverständnis & Machtverzicht',
          'Geschichte im deutschsprachigen Raum',
          'Störungstheorie vs. Therapietheorie',
          'Allgemeine Wirksamkeit von Psychotherapie & Grenzen',
          'Dodo-Bird Verdict',
          'PAP-S Studie (ZHAW)',
          'Medizinisches vs. Kontextuelles Metamodell (3 Pathways)',
          'Effektstärken kontextueller vs. spezifischer Wirkfaktoren',
          'Wirksamkeit Humanistischer Psychotherapie (Elliott et al.)',
        ],
      },
      {
        id: 'hum-b3',
        code: 'Block 3',
        title: 'Philosophische Wurzeln',
        examScopeNote: 'Aktualisierungstendenz, Phänomenologie, Inkongruenz, Holismus & Dialog',
        concepts: [
          'Aktualisierungs- & Selbstaktualisierungstendenz',
          'Prinzip der Nicht-Direktivität',
          'Phänomenologische Grundhaltung',
          'Innerer Bezugsrahmen & Subjektives Erleben',
          'Implizit-Erahntes vs. Explizit-Symbolisiertes',
          'Inkongruenzmodell (Selbstkonzept vs. Erfahrung)',
          'Holismus & Gestaltpsychologie',
          'Konzept der Begegnung (Dialogphilosophie)',
          'Nachsymbolisierung & Anerkennung des Anderen',
          'Existenzialismus & Existenzielle Freiheit',
        ],
      },
      {
        id: 'hum-b4',
        code: 'Block 4',
        title: 'Humanistische Ansätze',
        examScopeNote: 'Personzentriert, Gestalt, Psychodrama, Körper, Existenzanalyse, EFT & Focusing',
        concepts: [
          'Überblick Humanistische Ansätze & Arbeitsfoki',
          'Personzentrierte Psychotherapie: Entwicklung & Menschenbild',
          'Personzentrierte Erklärungsmechanismen (3 Veränderungswege)',
          'Gestalttherapie: Begründer, Stile & Grundbegriffe',
          'Gestalttherapie: Vorgehen & Techniken',
          'Psychodrama: Begründer, Handeln & Soziometrie',
          'Psychodrama: 4 Elemente, 3 Phasen & Techniken',
          'Körperpsychotherapie (Wilhelm Reich & Nachfolger)',
          'Existenzanalyse & Logotherapie: Noogene Neurose & 4 Grundmotivationen',
          'Existenzanalyse: Methoden & 3 Wege zum Sinn (Frankl)',
          'Emotionsfokussierte Psychotherapie (EFT)',
          'Focusing (Gene Gendlin): Felt Sense, Felt Shift & 6 Schritte',
        ],
      },
    ],
  },

  systemdle: {
    moduleId: 'systemdle',
    moduleTitle: 'SYSTEMdle',
    courseCode: 'PS1-2 · Systemische Therapie (2/3) & A&O (1/3)',
    curriculumSource: 'Originalfolien & 33 offizielle Lernziele (22 Hartmann-Riemer + 11 Andrea Rey in 8 Blöcken, 2:1 gewichtet)',
    examRelevanceSummary:
      'Streng ausgerichtet an der echten 24-Fragen-Moodle-Prüfung: 2/3 Dr. Matthias Hartmann-Riemer (16 Fragen, 22 Lernziele in Blöcken 1–5) und 1/3 Andrea Rey (8 Fragen: 5 A-Typ + 3 Kprim, 11 Lernziele in Blöcken 6–8).',
    blocks: [
      {
        id: 'sys-b4',
        code: 'Block 1 (HR)',
        title: 'Systemische Therapie: Ziele, Synergetik & Spannungsfelder',
        examScopeNote: 'HR Teil 1 (LZ 1.1–1.4): Definition/Ziele, 7 Zuflüsse, Kybernetik 1/2, Synergetik, 8 Prinzipien, 2 Grundheuristiken & Spannungsfelder',
        concepts: [
          '2 Grundheuristiken & Wirkfaktoren der Systemischen Therapie',
          'Definition & Ziele der Systemischen Therapie',
          '7 Theoretische Zuflüsse der Systemischen Therapie',
          'Kybernetik 1 vs. Kybernetik 2 im Therapiekontext',
          'Synergetik (Hermann Haken)',
          '8 Generische Prinzipien (Haken & Schiepek)',
          'Metatheorie & 2 Spannungsfelder der Systemischen Therapie',
        ],
      },
      {
        id: 'sys-b5',
        code: 'Block 2 (HR)',
        title: 'Entstehungsgeschichte: Satir & Mehrgenerationen',
        examScopeNote: 'HR Teil 1 (LZ 1.5–1.6): Entstehungsgeschichte/Wenden, Satir, Bowen, Boszormenyi-Nagy & Stierlin',
        concepts: [
          'Entstehungsgeschichte, Konstruktivistische & Emotionale Wende',
          'Wachstumsorientierte Familientherapie & 4 Stressmuster (Satir)',
          'Familienskulptur & Familienrekonstruktion (Satir)',
          "Bowen'sche Theorie & Differenzierung des Selbst",
          '3 Reaktionsmuster auf Stress nach Bowen',
          'Kontextuelle Familientherapie & Beziehungskonten (Boszormenyi-Nagy)',
          '5 Dysfunktionale Kontodynamiken (Boszormenyi-Nagy)',
          'Heidelberger Schule: Delegation & Bezogene Individuation (Stierlin)',
        ],
      },
      {
        id: 'sys-b6',
        code: 'Block 3 (HR)',
        title: 'Schulen II: Kommunikation, MRI, Struktur, Mailänder & Moderne',
        examScopeNote: 'HR Teil 2 (LZ 2.1–2.4): 5 Axiome, Double-Bind, Expressed Emotion, MRI, Minuchin, Mailänder, Lösungsorientiert, Reflecting Team & Psychiatrie',
        concepts: [
          '5 Axiome der Kommunikation (Watzlawick)',
          'Double-Bind (Gregory Bateson)',
          'MRI-Ansatz, Lösung 1./2. Ordnung, Paradoxe Intervention & Reframing',
          'Expressed-Emotion-Konzept',
          'Strukturelle Familientherapie: Strukturmerkmale (Minuchin)',
          '5 Techniken der Strukturellen Familientherapie (Minuchin)',
          'Das Mailänder Modell (Selvini Palazzoli)',
          'Lösungsorientierte Kurzzeit- & Hypnosystemische Therapie',
          'Narrative Therapie & Reflecting Team',
          'Systemische Psychiatrie & SYMPA',
        ],
      },
      {
        id: 'sys-b7',
        code: 'Block 4 (HR)',
        title: 'Haltung, Beziehung, Erstgespräch & Diagnostik',
        examScopeNote: 'HR Teil 2–3 (LZ 2.5 & 3.1–3.3): Grundhaltung (Ochs), Metastabilität, Joining, Allparteilichkeit, 4 A’s & 4 Dimensionen der Systemdiagnostik',
        concepts: [
          'Systemische Grundhaltung (Ochs, 2013)',
          'Therapeutische Beziehung: Metastabilität & Instabilität',
          'Klient:in vs. Patient:in & 4 Ethikprinzipien',
          'Erstgespräch: Joining, Allparteilichkeit, Phasen & Sitzordnung',
          "4 A's der Auftragsklärung (Anlass, Anliegen, Auftrag, Abmachung/Kontrakt)",
          'Systemische Problem- vs. Zielbeschreibung',
          'Systemische Diagnostik & 4 Dimensionen (historisch, strukturell, prozessbezogen, entwicklungspsychologisch)',
        ],
      },
      {
        id: 'sys-b8',
        code: 'Block 5 (HR)',
        title: 'Basisinterventionen & Settings',
        examScopeNote: 'HR Teil 3–4 (LZ 3.4–3.6 & 4.1–4.5): Genogramm, Ressourcen, 4 Fragearten, Skulpturen, Innere Anteile & Settings',
        concepts: [
          'Genogrammarbeit (McGoldrick vs. Hildenbrand)',
          'Ressourcenaktivierung, Ressourceninterview & Reframing',
          'Systemisches Fragen (4 Arten)',
          'Skulpturverfahren: Lebende Skulptur & Hellinger-Abgrenzung',
          'Skulptur mit Figuren/Objekten (FAST & FSPlay)',
          'Arbeit mit inneren Anteilen',
          'Fraktalität, Systemische Einzel- & Paartherapie (Jelloushek)',
          'Familientherapie, Multifamilientherapie (Asen) & Helfersysteme',
        ],
      },
      {
        id: 'sys-b1',
        code: 'Block 6 (Rey)',
        title: 'Systemtheorie, Kybernetik, Autopoiese & Weltbilder',
        examScopeNote: 'Rey Teil 1 (LZ 1.1–1.4): Systembegriff, Emergenz, SystemischERes Denken, Kybernetik 1./2. Ordnung, Reflexivität, Zirkularität, Autopoiese, Selbstorganisation & Weltbilder',
        concepts: [
          'Systembegriff, Emergenz, Bio-psycho-soziales Modell & 10. Gebot (Simon)',
          'SystemischERes Denken & Choreografien (Varga von Kibéd)',
          'Kybernetik 1. vs. 2. Ordnung, Reflexivität & Zirkularität',
          'Autopoiese vs. Selbstorganisation (Entropie, Negentropie, Dissipative Strukturen)',
          'Mechanistisches vs. systemisches Weltbild (Königswieser & Hillebrand)',
          'Grundhaltung der Beratungsperson & Transfer in Coaching & Organisationsberatung',
        ],
      },
      {
        id: 'sys-b2',
        code: 'Block 7 (Rey)',
        title: 'Kommunikation, Unterscheiden, Kopplung & Koevolution',
        examScopeNote: 'Rey Teil 2 (LZ 2.1–2.4): Macht (Arendt), Modifiziertes Sender-Empfänger-Modell, Bateson, Spencer-Brown, Luhmann, Inferenzleiter, Kopplung, Koevolution & 15 Schritte (Schmidt)',
        concepts: [
          'Macht systemisch (Arendt) & Kommunikation als Verhaltenskoordination',
          'Modifiziertes Sender-Empfänger-Modell & Wahrgebung (Rovelli, von Foerster)',
          'Information (Bateson) & Kalkül der Form / Re-Entry (Spencer-Brown)',
          'Luhmanns 3 Sinndimensionen & 3 autopoietische Systemtypen',
          'Beschreiben, Erklären, Bewerten (Hammer-Geschichte) & Inferenzleiter (Argyris)',
          'Strukturelle Kopplung (Maturana), Embodiment & Koevolution (Weick: Variation–Selektion–Retention)',
          '15 Schritte hypnosystemischer Beratung (Gunther Schmidt)',
        ],
      },
      {
        id: 'sys-b3',
        code: 'Block 8 (Rey)',
        title: 'Radikaler Konstruktivismus, Wahrgebung & Nicht-triviale Maschinen',
        examScopeNote: 'Rey Teil 3 (LZ 3.1–3.3): Radikaler Konstruktivismus, Viabilität, Operationale Schliessung, Strukturdeterminiertheit, Landkarte vs. Landschaft & Nicht-triviale Maschinen',
        concepts: [
          'Radikaler Konstruktivismus, Viabilität (von Glasersfeld) & Beobachtung 1./2. Ordnung',
          'Operationale Schliessung, Strukturdeterminiertheit & Perturbation',
          'Wahrnehmung = Wahrgebung & Umgang mit Restriktionen',
          'Landschaft vs. Landkarte («The map is not the territory», Korzybski)',
          'Triviale vs. nicht-triviale Maschinen (von Foerster, Simon)',
          'Grundannahmen sozialer Systeme (Königswieser & Hildebrand) & Systemisches Menschenbild (Buber, von Foerster)',
        ],
      },
    ],
  },
};

export function getCurriculumForModule(moduleId: ModuleId): ModuleExamCurriculum {
  return MODULE_EXAM_CURRICULA[moduleId] ?? MODULE_EXAM_CURRICULA.amdpdle;
}

export function countModuleExamConcepts(curriculum: ModuleExamCurriculum): number {
  return curriculum.blocks.reduce((sum, block) => sum + block.concepts.length, 0);
}
