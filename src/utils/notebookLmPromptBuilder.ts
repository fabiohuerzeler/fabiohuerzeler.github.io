import {
  EXAM_DIFFICULTY_LEVELS,
  EXAM_QUESTION_TYPES,
  EXCLUDED_CONTENT_RULES,
  type ExamDifficulty,
  type ExamQuestionTypeId,
  type ModuleExamCurriculum,
} from '../data/examGeneratorCatalog';
import type { ModuleId } from '../types/platform';
import type { ModuleMasteryOverview } from './examTopicStats';

export interface PlannedPromptQuestion {
  index: number; // 1-based
  questionType: ExamQuestionTypeId;
  questionTypeLabel: string;
  questionTypeShortLabel: string;
  blockId: string;
  blockCode: string;
  blockTitle: string;
  concept: string;
}

export interface NotebookLmPromptSession {
  id: string;
  createdAt: string;
  moduleId: ModuleId;
  moduleTitle: string;
  courseCode: string;
  blockId: string;
  blockLabel: string;
  selectedConcepts?: string[];
  difficulty: ExamDifficulty;
  questionTypes: ExamQuestionTypeId[];
  questions: PlannedPromptQuestion[];
  promptText: string;
  countedInStats?: boolean;
}

export interface BuildNotebookLmPromptInput {
  curriculum: ModuleExamCurriculum;
  selectedBlockId: string;
  selectedConcepts: string[];
  selectedQuestionTypes: ExamQuestionTypeId[];
  difficulty: ExamDifficulty;
  questionCount: number;
  masteryOverview: ModuleMasteryOverview;
  shuffleSeed: number;
}

interface CandidateConcept {
  blockId: string;
  blockCode: string;
  blockTitle: string;
  concept: string;
  generatedCount: number;
}

const SESSION_STORAGE_KEY = 'psychdle_notebooklm_sessions_v1';

/** Deterministic seeded PRNG (Mulberry32) so shuffles are clean and reproducible. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  const rand = mulberry32(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/** Interleaves concepts across different blocks so a session covers breadth cleanly. */
function interleaveByBlock(items: CandidateConcept[], seed: number): CandidateConcept[] {
  const groups = new Map<string, CandidateConcept[]>();
  for (const item of items) {
    const bucket = groups.get(item.blockId);
    if (bucket) bucket.push(item);
    else groups.set(item.blockId, [item]);
  }

  const blockKeys = seededShuffle(Array.from(groups.keys()), seed + 17);
  const shuffledBuckets = blockKeys.map((key, idx) =>
    seededShuffle(groups.get(key) ?? [], seed + 31 * (idx + 1)),
  );

  const out: CandidateConcept[] = [];
  let remaining = true;
  let round = 0;
  while (remaining) {
    remaining = false;
    for (const bucket of shuffledBuckets) {
      if (round < bucket.length) {
        out.push(bucket[round]);
        remaining = true;
      }
    }
    round += 1;
  }
  return out;
}

function collectCandidatePool(
  curriculum: ModuleExamCurriculum,
  selectedBlockId: string,
  selectedConcepts: string[],
  masteryOverview: ModuleMasteryOverview,
): CandidateConcept[] {
  const countMap = new Map<string, number>();
  for (const bRow of masteryOverview.blocks) {
    for (const cRow of bRow.concepts) {
      countMap.set(`${bRow.block.id}::${cRow.concept}`, cRow.generatedCount);
    }
  }

  const activeBlocks =
    selectedBlockId === 'all'
      ? curriculum.blocks
      : curriculum.blocks.filter((b) => b.id === selectedBlockId);

  const selectedSet = new Set(selectedConcepts);
  const pool: CandidateConcept[] = [];

  for (const block of activeBlocks) {
    for (const concept of block.concepts) {
      if (selectedSet.size > 0 && !selectedSet.has(concept)) continue;
      pool.push({
        blockId: block.id,
        blockCode: block.code,
        blockTitle: block.title,
        concept,
        generatedCount: countMap.get(`${block.id}::${concept}`) ?? 0,
      });
    }
  }

  // Fallback if selectedConcepts came from another block while block filter changed
  if (pool.length === 0 && selectedSet.size > 0) {
    for (const block of curriculum.blocks) {
      for (const concept of block.concepts) {
        if (!selectedSet.has(concept)) continue;
        pool.push({
          blockId: block.id,
          blockCode: block.code,
          blockTitle: block.title,
          concept,
          generatedCount: countMap.get(`${block.id}::${concept}`) ?? 0,
        });
      }
    }
  }

  return pool;
}

export function buildPlannedQuestions(input: BuildNotebookLmPromptInput): PlannedPromptQuestion[] {
  const {
    curriculum,
    selectedBlockId,
    selectedConcepts,
    selectedQuestionTypes,
    questionCount,
    masteryOverview,
    shuffleSeed,
  } = input;

  const safeCount = Math.max(1, Math.min(25, Math.round(questionCount)));
  if (selectedQuestionTypes.length === 0) return [];

  const pool = collectCandidatePool(curriculum, selectedBlockId, selectedConcepts, masteryOverview);
  if (pool.length === 0) return [];

  // Prioritize concepts with fewest generated questions first (0 first, interleaved across blocks)
  const countTiers = new Map<number, CandidateConcept[]>();
  for (const item of pool) {
    const tier = countTiers.get(item.generatedCount);
    if (tier) tier.push(item);
    else countTiers.set(item.generatedCount, [item]);
  }

  const sortedCounts = Array.from(countTiers.keys()).sort((a, b) => a - b);
  const orderedPool: CandidateConcept[] = [];
  sortedCounts.forEach((cnt, idx) => {
    const tierItems = countTiers.get(cnt) ?? [];
    orderedPool.push(...interleaveByBlock(tierItems, shuffleSeed + idx * 19));
  });

  const typeSpecMap = new Map(EXAM_QUESTION_TYPES.map((spec) => [spec.id, spec]));
  const planned: PlannedPromptQuestion[] = [];

  for (let i = 0; i < safeCount; i++) {
    const qType = selectedQuestionTypes[i % selectedQuestionTypes.length];
    const spec = typeSpecMap.get(qType) ?? EXAM_QUESTION_TYPES[0];
    const candidate = orderedPool[i % orderedPool.length];
    planned.push({
      index: i + 1,
      questionType: qType,
      questionTypeLabel: spec.label,
      questionTypeShortLabel: spec.shortLabel,
      blockId: candidate.blockId,
      blockCode: candidate.blockCode,
      blockTitle: candidate.blockTitle,
      concept: candidate.concept,
    });
  }

  return planned;
}

const QUESTION_TYPE_STRICT_RULES: Record<ExamQuestionTypeId, string[]> = {
  atyp: [
    'A-Typ (5 Optionen, 1 richtig):',
    '  - Format: Stelle eine präzise Frage (entweder A+ «Welche Aussage trifft am ehesten zu?» oder A- «Welche Aussage trifft NICHT zu?» — markiere A+ oder A- klar im Titel) mit EXAKT 5 Antwortoptionen (A, B, C, D, E).',
    '  - Genau 1 Option ist eindeutig richtig, die anderen 4 sind fachlich plausible Distraktoren ähnlicher Länge.',
  ],
  kprim: [
    'Kprim (4 Aussagen, je R/F):',
    '  - Format: Gib einen kurzen, klaren Fragenstamm vor und darunter EXAKT 4 unabhängige Aussagen (1, 2, 3, 4). Ich bewerte jede Aussage einzeln mit R (Richtig) oder F (Falsch).',
    '  - Mische wahre und falsche Aussagen realistisch (nicht immer alle gleich). Keine doppelten Verneinungen oder Wortspielereien.',
  ],
  cloze: [
    'Lückentext (3–4 Lücken):',
    '  - Format: Schreibe einen präzisen, zusammenhängenden Fachtext (2–4 Sätze) mit EXAKT 3 oder 4 nummerierten Lücken [1], [2], [3] (und ggf. [4]) für zentrale prüfungsrelevante Fachbegriffe.',
    '  - Gib darunter eine durchmischte Wortbank mit den gesuchten Begriffen plus 2 fachlich nahen Distraktoren an.',
  ],
  single_tf: [
    'Einzel-Richtig/Falsch:',
    '  - Format: Formuliere GENAU 1 präzise, prüfbare Fachaussage. Ich antworte mit Richtig oder Falsch (optional mit kurzer Begründung).',
    '  - Variiere über die Session hinweg zwischen wahren und subtil falschen Aussagen (z. B. vertauschte Abgrenzung, falsche Bedingung oder Kriterium).',
  ],
  open_explain: [
    'Offene Erklärung (Freitext):',
    '  - Format: Stelle eine konkrete Verständnis-, Abgrenzungs- oder Fallanwendungsfrage, die ich in 3–5 Sätzen frei beantworte.',
    '  - Prüfe meine Antwort anschliessend streng gegen 3–4 fachliche Kernpunkte aus dem Skript und zeige die Musterlösung erst NACH meiner Antwort.',
  ],
  dropdown_match: [
    'Zuordnung / Dropdown (4 Paare):',
    '  - Format: Liste EXAKT 4 nummerierte kurze Fälle, Beispiele oder Definitionen (1–4) auf und gib darunter eine Auswahl-Liste aus 5–6 Fachbegriffen (A–F, inkl. 1–2 Distraktoren) an, die ich zuordnen muss.',
    '  - Jede Zeile hat genau eine eindeutig beste Zuordnung aus der Auswahl-Liste.',
  ],
};

function getDifficultyDirectiveLines(difficulty: ExamDifficulty): string[] {
  if (difficulty === 'leicht') {
    return [
      'STUFE: LEICHT (Grundlagen & direkte Einordnung)',
      '- Fokus auf zentrale Definitionen, Kernmerkmale und klare Zuordnungen aus dem Skript.',
      '- Eindeutige, verständliche Formulierungen ohne übermässige Ablenkungsmanöver; trotzdem fachlich präzise.',
    ];
  }
  if (difficulty === 'mittel') {
    return [
      'STUFE: MITTEL (Anwendung, Transfer & Abgrenzung)',
      '- Verwende kurze, realistische Fallvignetten oder Anwendungssituationen statt reiner auswendig gelernter Lehrbuch-Definitionen.',
      '- Prüfe gezielt die Abgrenzung zu fachlich eng verwandten Konzepten und vermeide offensichtliche Signalwörter, die die Lösung direkt verraten.',
      '- Alle Distraktoren müssen auf den ersten Blick fachlich plausibel sein.',
    ];
  }
  return [
    'STUFE: SCHWER (ZHAW-Prüfungsniveau — Differenzialdiagnostik & Fallstricke)',
    '- Baue anspruchsvolle Fallvignetten, differenzialdiagnostische Grenzfälle oder kombinierte Kriterienprüfungen, die echtes Verständnis statt blossem Wiedererkennen erzwingen.',
    '- VERBOTEN: Keine Signalwörter oder wörtlichen Definitionshinweise im Fragetext, welche die Lösung verschenken.',
    '- Bei A-Typ/Zuordnung müssen alle Distraktoren aus demselben engen Themenfeld stammen und auf den ersten Blick extrem plausibel klingen.',
    '- Bei Kprim und Einzel-R/F müssen falsche Aussagen auf subtilen, prüfungstypischen Verwechslungen (z. B. falsche Abgrenzung, falsches Kriterium, vertauschte Ursache/Wirkung) beruhen.',
  ];
}

export function formatNotebookLmPrompt(params: {
  curriculum: ModuleExamCurriculum;
  blockLabel: string;
  difficulty: ExamDifficulty;
  selectedQuestionTypes: ExamQuestionTypeId[];
  questions: PlannedPromptQuestion[];
}): string {
  const { curriculum, blockLabel, difficulty, selectedQuestionTypes, questions } = params;
  const total = questions.length;
  const uniqueTypes = Array.from(new Set(selectedQuestionTypes));
  const diffSpec =
    EXAM_DIFFICULTY_LEVELS.find((d) => d.id === difficulty) ?? EXAM_DIFFICULTY_LEVELS[1];

  const lines: string[] = [
    `=== ZWINGENDES PRÜFUNGS-MANDAT (NICHT ABWEICHEN / KEIN FREESTYLING) ===`,
    `Du bist ab sofort eine strenge ZHAW-Prüfungssimulation für das Modul «${curriculum.moduleTitle}» (${curriculum.courseCode}).`,
    `Befolge JEDE nachfolgende Anweisung wörtlich und vollständig. Du darfst weder Themen erfinden, noch Fragetypen ändern, noch die Reihenfolge umstellen, noch mehrere Fragen auf einmal ausgeben.`,
    ``,
    `1. STOFF- & QUELLENBINDUNG (STRENG VERBINDLICH)`,
    `- Umfang dieser Session: ${curriculum.moduleTitle} · ${blockLabel} (${total} ${total === 1 ? 'Frage' : 'Fragen'}, Stufe: ${diffSpec.label}).`,
    `- Prüfungsrelevanter Rahmen: ${curriculum.examRelevanceSummary}`,
    `- Quellen-Priorität: Stütze jede Frage, Lösung und Begründung ZWINGEND auf die hochgeladenen Quellen dieses Notebooks. Priorisiere dabei das Vorlesungsskript — insbesondere Abbildungen, Grafiken, Tabellen und Definitionen im Skript — IMMER vor reinen Lehrbuchtexten.`,
    `- STRIKT AUSGESCHLOSSEN (VERBOTEN — stelle NIEMALS Fragen zu folgenden Inhalten):`,
    ...EXCLUDED_CONTENT_RULES.map((rule) => `  • ${rule}`),
    `- Sprache: Schreibe durchgehend in Schweizer Orthografie (IMMER «ss» statt «ß», z. B. «Grössenwahn», «Schliessung», «muss», «heisst», «ausschliesslich»).`,
    ``,
    `2. SCHWIERIGKEITSGRAD (VERBINDLICH)`,
    ...getDifficultyDirectiveLines(difficulty),
    ``,
    `3. INTERAKTIVER ABLAUF (STRENG SCHRITT FÜR SCHRITT)`,
    `- Stelle IMMER GENAU EINE Frage pro Nachricht. Liste NIEMALS zwei oder mehr Fragen gleichzeitig auf.`,
    `- Beginne SOFORT mit Frage 1 — ohne einleitende Zusammenfassung, ohne Regelbestätigung und ohne Smalltalk.`,
    `- Verrate NIEMALS die Lösung oder Lösungshinweise vor meiner Antwort.`,
    `- Nachdem ich geantwortet habe, gehe in EXAKT dieser Reihenfolge vor:`,
    `  (a) Bewerte meine Antwort streng (Richtig / Teilweise / Falsch).`,
    `  (b) Begründe knapp und präzise anhand der Quellen, warum die richtige Antwort stimmt und weshalb falsche Optionen/Aussagen falsch sind (nenne wenn möglich die Skriptstelle oder Grafik).`,
    `  (c) Stelle in derselben Nachricht unmittelbar die NÄCHSTE Frage exakt gemäss Schritt-für-Schritt-Plan.`,
    `- Nach der Auswertung der letzten Frage (Frage ${total}) gib eine knappe Übersicht, welche Konzepte bereits sitzen und wo noch Lücken bestehen.`,
    ``,
    `4. VERBINDLICHE FRAGETYP-REGELN FÜR DIESE SESSION`,
  ];

  for (const tId of uniqueTypes) {
    lines.push(...QUESTION_TYPE_STRICT_RULES[tId]);
  }

  lines.push(
    ``,
    `5. SCHRITT-FÜR-SCHRITT FRAGENPLAN (EXAKT IN DIESER REIHENFOLGE ABARBEITEN)`,
    `Halte dich bei JEDER einzelnen Frage zwingend an den vorgegebenen Fragetyp, Themenblock und das exakte Konzept. Überspringe keine Frage und weiche nicht vom Thema ab:`,
  );

  for (const q of questions) {
    lines.push(
      `Frage ${q.index}: [${q.questionTypeLabel}] | Block: ${q.blockCode} (${q.blockTitle}) | Konzept: ${q.concept}`,
    );
  }

  lines.push(
    ``,
    `Bestätige diese Instruktionen NICHT separat. Starte jetzt sofort mit Frage 1.`,
  );

  return lines.join('\n');
}

export function createNotebookLmSession(
  input: BuildNotebookLmPromptInput,
): NotebookLmPromptSession | null {
  const questions = buildPlannedQuestions(input);
  if (questions.length === 0) return null;

  const activeBlock =
    input.selectedBlockId === 'all'
      ? null
      : input.curriculum.blocks.find((b) => b.id === input.selectedBlockId) ?? null;

  const blockLabel = activeBlock
    ? `${activeBlock.code}: ${activeBlock.title}`
    : `Alle ${input.curriculum.blocks.length} prüfungsrelevanten Blöcke`;

  const promptText = formatNotebookLmPrompt({
    curriculum: input.curriculum,
    blockLabel,
    difficulty: input.difficulty,
    selectedQuestionTypes: input.selectedQuestionTypes,
    questions,
  });

  return {
    id: `nlm_${Date.now()}_${Math.abs(input.shuffleSeed)}`,
    createdAt: new Date().toISOString(),
    moduleId: input.curriculum.moduleId,
    moduleTitle: input.curriculum.moduleTitle,
    courseCode: input.curriculum.courseCode,
    blockId: input.selectedBlockId,
    blockLabel,
    selectedConcepts: [...input.selectedConcepts],
    difficulty: input.difficulty,
    questionTypes: [...input.selectedQuestionTypes],
    questions,
    promptText,
    countedInStats: false,
  };
}

export function loadSavedNotebookLmSessions(): Partial<Record<ModuleId, NotebookLmPromptSession>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as Partial<Record<ModuleId, NotebookLmPromptSession>>;
  } catch {
    return {};
  }
}

export function persistNotebookLmSession(session: NotebookLmPromptSession): void {
  if (typeof window === 'undefined') return;
  try {
    const all = loadSavedNotebookLmSessions();
    all[session.moduleId] = session;
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota issues
  }
}
