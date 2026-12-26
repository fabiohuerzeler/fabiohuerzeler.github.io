import {
  EXAM_DIFFICULTY_LEVELS,
  EXAM_QUESTION_TYPES,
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

export const NOTEBOOKLM_PROMPT_CHAR_LIMIT = 4200;

const SESSION_STORAGE_KEY = 'psychdle_notebooklm_sessions_v4';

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

const QUESTION_TYPE_COMPACT_RULES: Record<ExamQuestionTypeId, string> = {
  atyp:
    '- A-Typ (1 Karte): Single-Choice mit exakt 5 Optionen (A–E), 1 richtig; klar A+ («trifft zu») oder A− («trifft NICHT zu»); plausible Distraktoren.',
  kprim:
    '- Kprim (1 Mehrfachauswahl-Karte · fester Stamm + 4 Satzendungen): Nutze das native Mehrfachauswahl-Layout (mehrere richtige Optionen ankreuzbar!). Oben steht ein fester, offener Satzstamm mit «Kreuze alle richtigen Aussagen an: [Stamm, z. B. Bei einer Psychose …]». Die EXAKT 4 Antwortmöglichkeiten sind 4 Satzendungen, die den Stamm grammatikalisch fortsetzen («… [Endung 1]» bis «… [Endung 4]»). Mische richtige und falsche Endungen realistisch (z. B. 1–3 richtige; keine Doppelverneinungen).',
  cloze:
    '- Lückentext (1 Karte): EXAKT 1 Lücke («_____») pro Karte (NIEMALS 2+ Lücken!). 1–2 Fachtext-Sätze als 1-Lücken-Karte oder Single-Choice (4–5 Fachbegriffe).',
  single_tf:
    '- Einzel-R/F (1 Karte): Single-Choice mit EXAKT 2 Optionen («Richtig» / «Falsch», keine 3.–5. Option!). 1 präzise Fachaussage + richtig oder falsch.',
  open_explain:
    '- Offene Frage (1 Karte): Native Freitextfrage (3–5 Sätze Antwort) mit 3–4 klaren Kernpunkten aus dem Skript in der Lösung.',
};

const QUESTION_TYPE_PLAN_TAG: Record<ExamQuestionTypeId, string> = {
  atyp: 'A-Typ',
  kprim: 'Kprim (Mehrfach)',
  cloze: 'Lücke 1×',
  single_tf: 'Einzel-R/F',
  open_explain: 'Offen',
};

function getCompactDifficultyDirective(difficulty: ExamDifficulty): string {
  if (difficulty === 'leicht') {
    return 'NIVEAU LEICHT: Zentrale Definitionen, Kernmerkmale & klare Zuordnungen aus dem Skript; präzise und eindeutig.';
  }
  if (difficulty === 'mittel') {
    return 'NIVEAU MITTEL: Kurze Fallvignetten & Transfer statt blosser Definitionen; Abgrenzung verwandter Konzepte; plausible Distraktoren ohne verräterische Signalwörter.';
  }
  return 'NIVEAU SCHWER (Prüfungsniveau): Anspruchsvolle Fallvignetten, Differenzialdiagnostik & subtile Verwechslungen; KEINE verräterischen Signalwörter; extrem plausible Distraktoren aus demselben Feld.';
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
    `ZHAW-PRÜFUNGSSIMULATION (STRENG OHNE FREESTYLING): «${curriculum.moduleTitle}» (${curriculum.courseCode}) | ${blockLabel} | Stufe: ${diffSpec.label} | ${total} ${total === 1 ? 'Frage' : 'Fragen'}.`,
    `QUELLEN & VERBOTE: Nur hochgeladene Quellen nutzen (Skript, Grafiken & Tabellen VOR Lehrbuch). VERBOTEN: Literaturhinweise/Autoren/Jahreszahlen, Orga/Prüfungsdaten, Meta-Folien, Nebendetails ohne Fachwert. Sprache: Schweizer Deutsch (IMMER «ss» statt «ß»).`,
    ...(curriculum.promptGuardrailNote ? [curriculum.promptGuardrailNote] : []),
    `NOTEBOOKLM-LAYOUT: Nutze NUR native Widgets (Single-Choice, Mehrfachauswahl, Offene Frage, 1-Lücken-Text). KEINE Tabellen, KEINE Mehrfach-Lücken! Halte Reihenfolge & Formate wörtlich ein.`,
    getCompactDifficultyDirective(difficulty),
    ``,
    `FORMATE:`,
    ...uniqueTypes.map((tId) => QUESTION_TYPE_COMPACT_RULES[tId]),
    ``,
    `FEEDBACK: Lösung nie im Fragetext verraten; kurze Quellen-Begründung pro Karte (warum richtig/falsch). Bei Chat-Modus immer 1 Frage pro Nachricht. Starte direkt mit Frage 1.`,
    ``,
    `AUFGABENPLAN (exakte Reihenfolge):`,
  ];

  for (const q of questions) {
    lines.push(
      `${q.index}. [${QUESTION_TYPE_PLAN_TAG[q.questionType]}] ${q.blockCode}: ${q.concept}`,
    );
  }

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
