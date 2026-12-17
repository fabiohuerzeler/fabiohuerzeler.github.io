import type { ModuleId } from '../types/platform';

export type ExamQuestionTypeId =
  | 'atyp'
  | 'kprim'
  | 'cloze'
  | 'single_tf'
  | 'open_explain'
  | 'dropdown_match';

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

export interface LiveDropdownMatchQuestion {
  id: string;
  moduleId: ModuleId;
  blockId: string;
  matchedBlockId?: string;
  matchedConcept?: string;
  difficulty?: ExamDifficulty;
  questionType: 'dropdown_match';
  conceptFocus: string;
  prompt: string;
  options: string[];
  rows: Array<{
    statement: string;
    correctOption: string;
    explanation: string;
  }>;
  sourceHint: string;
}

export type LiveExamQuestion =
  | LiveAtypQuestion
  | LiveKprimQuestion
  | LiveClozeQuestion
  | LiveSingleTfQuestion
  | LiveOpenExplainQuestion
  | LiveDropdownMatchQuestion;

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
    }
  | {
      kind: 'dropdown_match';
      choices: Record<string, string>;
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
    label: 'Kprim (4 Aussagen, je Richtig/Falsch)',
    shortLabel: 'Kprim (4 R/F)',
    examFormat: '4 Aussagen · Richtig / Falsch',
    scoringHint: '4/4 = 1 Pkt. · 3/4 = 0.5 Pkt. · ≤2/4 = 0 Pkt.',
    summary:
      'Vier einzelne fachliche Aussagen zu einem Thema werden unabhängig als «Richtig» oder «Falsch» bewertet – nach dem ZHAW-Kprim-Bewertungsschlüssel.',
    structureOutline: [
      'Gemeinsamer Themenkontext aus dem gewählten Prüfungsblock',
      '4 nummerierte Einzelaussagen mit je Richtig/Falsch-Wahl',
      'Auswertung nach ZHAW-Schema inkl. Erklärung pro Aussage',
    ],
    prefetchNote: 'Live-Einzelfrage · nächste Aufgabe wird im Hintergrund vorgeladen',
  },
  {
    id: 'cloze',
    order: '03',
    label: 'Lückentext (mehrere Lücken)',
    shortLabel: 'Lückentext',
    examFormat: '3–5 Lücken · Text / Wortbank',
    scoringHint: 'Auswertung pro Lücke inkl. Synonyme',
    summary:
      'Ein zusammenhängender fachlicher Text mit mehreren Lücken zum freien Ausfüllen oder direkten Zuordnen aus der gemischten Wortbank.',
    structureOutline: [
      'Prüfungsnaher Fachtext mit mehreren gezielten Begriffs-Lücken',
      'Wahlweise direkt eintippen oder per Klick aus der Wortbank zuordnen',
      'Begriffsgenaue Auswertung je Lücke mit Erklärung',
    ],
    prefetchNote: 'Live-Einzelfrage · nächste Aufgabe wird im Hintergrund vorgeladen',
  },
  {
    id: 'single_tf',
    order: '04',
    label: 'Einzel-Aussage Richtig/Falsch',
    shortLabel: 'Einzel-R/F',
    examFormat: '1 Aussage · Richtig / Falsch',
    scoringHint: 'Direkte Einschätzung + Erklärung',
    summary:
      'Eine präzise fachliche Aussage wird direkt als «Richtig» oder «Falsch» eingeschätzt – mit unmittelbarer fachlicher Erklärung danach.',
    structureOutline: [
      'Eine fokussierte, prüfungsrelevante Einzelaussage (50/50 balanciert)',
      'Schnelle Entscheidung: Richtig oder Falsch',
      'Prägnante Erklärung inkl. Korrektur bei falscher Aussage',
    ],
    prefetchNote: 'Live-Einzelfrage · nächste Aufgabe wird im Hintergrund vorgeladen',
  },
  {
    id: 'open_explain',
    order: '05',
    label: 'Offene Erklärfrage',
    shortLabel: 'Offene Frage',
    examFormat: 'Freitext + strukturiertes Feedback',
    scoringHint: 'Feedback: was sitzt · was fehlt noch',
    summary:
      'Eine offene Frage zum freien Erklären eines Konzepts oder Zusammenhangs mit anschliessendem strukturiertem Feedback (was sitzt, was fehlt noch, Musterlösung).',
    structureOutline: [
      'Prüfungsnahe Erklär- oder Abgrenzungsfrage mit optionalem Fokushinweis',
      'Freitextfeld für deine eigene Erklärung',
      'Strukturierte Rückmeldung (was sitzt, was fehlt noch) & Musterlösung',
    ],
    prefetchNote: 'Live-Einzelfrage · strukturiertes KI-Feedback nach dem Absenden',
  },
  {
    id: 'dropdown_match',
    order: '06',
    label: 'Dropdown-Zuordnung (5–8 Aussagen)',
    shortLabel: 'Dropdown (5–8)',
    examFormat: '5–8 Aussagen × Dropdown-Menü',
    scoringHint: 'Einzelauswertung pro Zeile',
    summary:
      'Fünf bis acht Aussagen untereinander mit je einem Dropdown-Menü zur Zuordnung – analog zu deinen AMDP- und ICD-Apps.',
    structureOutline: [
      '5–8 eigenständige Aussagen oder Beispiele untereinander',
      'Pro Aussage ein Dropdown-Menü mit gemischten Zieloptionen',
      'Zeilenweise Auswertung mit kurzer Begründung pro Zuordnung',
    ],
    prefetchNote: 'Live-Einzelfrage · nächste Aufgabe wird im Hintergrund vorgeladen',
  },
];

export const MODULE_EXAM_CURRICULA: Record<ModuleId, ModuleExamCurriculum> = {
  amdpdle: {
    moduleId: 'amdpdle',
    moduleTitle: 'AMDPdle',
    courseCode: 'Klinische Psychologie · Diagnostik',
    curriculumSource: 'In-App Mindmap & 100 prüfungsrelevante AMDP-Symptome (12 Bereiche)',
    examRelevanceSummary:
      'Umfasst die 12 AMDP-Befundbereiche mit Fremd-/Selbstbeurteilung, Abgrenzungen und klinischer Erkennung. Nicht prüfungsrelevante Exkurse und Organisatorisches bleiben ausgeschlossen.',
    blocks: [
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
    ],
  },

  icddle: {
    moduleId: 'icddle',
    moduleTitle: 'ICDdle',
    courseCode: 'Klinische Psychologie · Klassifikation',
    curriculumSource: 'In-App Mindmap & 60 prüfungsrelevante ICD-10-Diagnosen (10 Gruppen)',
    examRelevanceSummary:
      'Streng begrenzt auf die 60 prüfungsrelevanten ICD-10-Einträge (Blöcke 2, 3 und 4), Zeitkriterien, Differenzialdiagnostik und prüfungsrelevante ICD-11-Neuerungen.',
    blocks: [
      {
        id: 'icd-affektiv',
        code: 'F30–F34',
        title: 'Affektive Störungen',
        examScopeNote: 'Hypomanie, Manie, Bipolare Störungen, Depression, Zyklothymia & Dysthymia',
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
        ],
      },
      {
        id: 'icd-angst',
        code: 'F40–F41',
        title: 'Angststörungen',
        examScopeNote: 'Phobische Störungen, Panikstörung und Generalisierte Angststörung',
        concepts: [
          'F40.00 Agoraphobie ohne Panikstörung',
          'F40.01 Agoraphobie mit Panikstörung',
          'F40.1 Soziale Phobien',
          'F40.2 Spezifische (isolierte) Phobien',
          'F41.0 Panikstörung',
          'F41.1 Generalisierte Angststörung',
        ],
      },
      {
        id: 'icd-zwang',
        code: 'F42',
        title: 'Zwangsstörungen',
        examScopeNote: 'Zwangsgedanken, Zwangshandlungen und gemischte Form',
        concepts: [
          'F42.0 Vorwiegend Zwangsgedanken oder Grübelzwang',
          'F42.1 Vorwiegend Zwangshandlungen (Zwangsrituale)',
          'F42.2 Zwangsgedanken und -handlungen, gemischt',
        ],
      },
      {
        id: 'icd-somatoform',
        code: 'F45',
        title: 'Somatoforme Störungen',
        examScopeNote: 'Somatisierung, Hypochondrie, autonome Funktions- & Schmerzstörung',
        concepts: [
          'F45.0 Somatisierungsstörung',
          'F45.2 Hypochondrische Störung',
          'F45.3 Somatoforme autonome Funktionsstörung',
          'F45.4 Anhaltende somatoforme Schmerzstörung',
        ],
      },
      {
        id: 'icd-belastung',
        code: 'F43',
        title: 'Belastungsbezogene Störungen',
        examScopeNote: 'Akute Belastungsreaktion, PTBS und Anpassungsstörungen',
        concepts: [
          'F43.0 Akute Belastungsreaktion',
          'F43.1 Posttraumatische Belastungsstörung (PTBS)',
          'F43.2 Anpassungsstörungen',
        ],
      },
      {
        id: 'icd-substanz',
        code: 'F10–F19',
        title: 'Substanzgebrauchsstörungen',
        examScopeNote: 'Intoxikation, schädlicher Gebrauch, Abhängigkeit, Entzug & Delir',
        concepts: [
          'F10.0 Akute Alkoholintoxikation',
          'F10.1 Schädlicher Gebrauch von Alkohol',
          'F10.2 Alkoholabhängigkeitssyndrom',
          'F10.3 Alkoholentzugssyndrom',
          'F10.4 Alkoholentzugssyndrom mit Delir (Delirium tremens)',
          'F10.5 Psychotische Störung durch Alkohol',
        ],
      },
      {
        id: 'icd-essstoerung',
        code: 'F50',
        title: 'Essstörungen',
        examScopeNote: 'Anorexia nervosa (Typen) und Bulimia nervosa',
        concepts: [
          'F50.00 Anorexia nervosa, restriktiver Typus',
          'F50.01 Anorexia nervosa, Binge-Eating/Purging-Typus',
          'F50.2 Bulimia nervosa',
        ],
      },
      {
        id: 'icd-persoenlichkeit',
        code: 'F60',
        title: 'Persönlichkeitsstörungen',
        examScopeNote: 'Allgemeine PS-Kriterien und spezifische F60-Untertypen',
        concepts: [
          'F60 Allgemeine Kriterien Persönlichkeitsstörung',
          'F60.0 Paranoide Persönlichkeitsstörung',
          'F60.1 Schizoide Persönlichkeitsstörung',
          'F60.2 Dissoziale Persönlichkeitsstörung',
          'F60.30 Emotional instabile PS, impulsiver Typ',
          'F60.31 Emotional instabile PS, Borderline-Typ',
          'F60.4 Histrionische Persönlichkeitsstörung',
          'F60.5 Anankastische (zwanghafte) PS',
          'F60.6 Ängstliche (vermeidende) PS',
          'F60.7 Abhängige (dependente) PS',
        ],
      },
      {
        id: 'icd-schizophrenie',
        code: 'F20',
        title: 'Schizophrenie',
        examScopeNote: 'Allgemeine Schizophrenie-Kriterien und Subtypen',
        concepts: [
          'F20 Allgemeine Kriterien Schizophrenie',
          'F20.0 Paranoide Schizophrenie',
          'F20.1 Hebephrene Schizophrenie',
          'F20.2 Katatone Schizophrenie',
          'F20.3 Undifferenzierte Schizophrenie',
        ],
      },
      {
        id: 'icd-demenz',
        code: 'F00–F03',
        title: 'Demenz / Neurokognitiv',
        examScopeNote: 'Allgemeine Demenz-Kriterien und Alzheimer-Subtypen',
        concepts: [
          'F00–F03 Allgemeine Kriterien Demenz',
          'F00.0 Demenz bei Alzheimer-Krankheit, früher Beginn (< 65 J.)',
          'F00.1 Demenz bei Alzheimer-Krankheit, später Beginn (> 65 J.)',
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
    courseCode: 'Systemische Therapie · Theorie, Schulen & Praxis',
    curriculumSource: 'In-App Mindmap & 64 prüfungsrelevante Kernkonzepte (8 Blöcke)',
    examRelevanceSummary:
      'Deckt die 8 prüfungsrelevanten Blöcke ab (Systemtheorie, Konstruktivismus, Kommunikation, Synergetik, Schulen I & II, Haltung/Diagnostik, Basisinterventionen & Settings).',
    blocks: [
      {
        id: 'sys-b1',
        code: 'Block 1',
        title: 'Systemtheorie, Kybernetik & Selbstorganisation',
        examScopeNote: 'Zirkularität, Kybernetik 1./2. Ordnung, Chaos, Attraktoren & Autopoiese',
        concepts: [
          'System & Bio-psycho-soziales Modell',
          'Zirkuläre Kausalität & Interpunktion',
          'SystemischERes Denken (Varga von Kibéd)',
          'Kybernetik 1. vs. 2. Ordnung',
          'Selbstorganisation, Entropie & Negentropie',
          'Deterministisches Chaos & Attraktoren',
          'Autopoiese',
          'Mechanistisches vs. systemisches Weltbild',
        ],
      },
      {
        id: 'sys-b2',
        code: 'Block 2',
        title: 'Radikaler Konstruktivismus & Evolution',
        examScopeNote: 'Viabilität, operationale Schliessung, Perturbation & Embodiment',
        concepts: [
          'Triviale vs. nicht-triviale Maschinen',
          'Radikaler Konstruktivismus & Viabilität',
          'Undifferenzierte Kodierung & Er-Rechnen von Realität',
          'Operationale Schliessung',
          'Strukturdeterminiertheit & Perturbation',
          '«The map is not the territory»',
          'Strukturelle Kopplung & Embodiment',
          'Koevolution & Variation-Selektion-Retention',
        ],
      },
      {
        id: 'sys-b3',
        code: 'Block 3',
        title: 'Kommunikation, Unterscheiden & soziale Systeme',
        examScopeNote: 'Spencer-Brown, Inferenzleiter, Watzlawick, Luhmann & Tetralemma',
        concepts: [
          'Modifiziertes Sender-Empfänger-Modell & Information',
          'Kalkül der Form (Spencer-Brown)',
          'Re-Entry',
          'Inferenzleiter (Ladder of Inference)',
          'Beschreiben, Erklären, Bewerten',
          '5 Axiome der Kommunikation (Watzlawick)',
          'Soziale Systeme & doppelte Kontingenz (Luhmann)',
          'Paradoxieentfaltung & Tetralemma',
        ],
      },
      {
        id: 'sys-b4',
        code: 'Block 4',
        title: 'Systemische Therapie: Ziele, Synergetik & Spannungsfelder',
        examScopeNote: 'Wirkfaktoren, Schiepek, 7 Zuflüsse, Synergetik & 8 Generische Prinzipien',
        concepts: [
          'Wirkfaktoren, Passung & Jingle-Jangle-Fallacy',
          'Definition & Ziele der Systemischen Therapie',
          'Merkmale systemischer Praxis & RLI (Schiepek)',
          '7 Theoretische Zuflüsse der Systemischen Therapie',
          'Kybernetik 1 vs. Kybernetik 2 im Therapiekontext',
          'Synergetik (Hermann Haken)',
          '8 Generische Prinzipien (Haken & Schiepek)',
          'Metatheorie & 2 Spannungsfelder der Systemischen Therapie',
        ],
      },
      {
        id: 'sys-b5',
        code: 'Block 5',
        title: 'Entstehungsgeschichte: Satir & Mehrgenerationen',
        examScopeNote: 'Satir, Bowen, Boszormenyi-Nagy und Heidelberger Schule (Stierlin)',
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
        code: 'Block 6',
        title: 'Schulen II: MRI, Struktur, Mailänder & Moderne',
        examScopeNote: 'Bateson, MRI, Minuchin, Mailänder Modell, Lösungsorientiert, Narrativ & SYMPA',
        concepts: [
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
        code: 'Block 7',
        title: 'Haltung, Beziehung, Erstgespräch & Diagnostik',
        examScopeNote: 'Ochs, Metastabilität, Ethikprinzipien, Joining, 4 A’s & Diagnostik',
        concepts: [
          'Systemische Grundhaltung (Ochs, 2013)',
          'Therapeutische Beziehung: Metastabilität & Instabilität',
          'Klient:in vs. Patient:in & 4 Ethikprinzipien',
          'Erstgespräch: Joining, Allparteilichkeit, Phasen & Sitzordnung',
          "4 A's der Auftragsklärung (von Schlippe & Schweitzer)",
          'Systemische Problem- vs. Zielbeschreibung',
          'Systemische Diagnostik & 4 Dimensionen (Davidson et al.)',
        ],
      },
      {
        id: 'sys-b8',
        code: 'Block 8',
        title: 'Basisinterventionen & Settings',
        examScopeNote: 'Genogramm, Reframing, Systemisches Fragen, Skulpturen & Settings',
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
    ],
  },
};

export function getCurriculumForModule(moduleId: ModuleId): ModuleExamCurriculum {
  return MODULE_EXAM_CURRICULA[moduleId] ?? MODULE_EXAM_CURRICULA.amdpdle;
}

export function countModuleExamConcepts(curriculum: ModuleExamCurriculum): number {
  return curriculum.blocks.reduce((sum, block) => sum + block.concepts.length, 0);
}
