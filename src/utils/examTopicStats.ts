import type {
  ExamTopicBlock,
  ModuleExamCurriculum,
} from '../data/examGeneratorCatalog';
import type { ModuleId } from '../types/platform';

export type MasteryStatus = 'trained' | 'open';

export interface TopicStatEntry {
  attempts: number; // number of generated questions for this block/concept
  lastPracticedAt: string | null;
}

export interface ModuleTopicStats {
  blocks: Record<string, TopicStatEntry>;
  concepts: Record<string, TopicStatEntry>;
}

export type TopicMasteryStore = Record<ModuleId, ModuleTopicStats>;

export interface ConceptMasteryRow {
  concept: string;
  blockId: string;
  generatedCount: number;
  status: MasteryStatus;
  lastPracticedAt: string | null;
}

export interface BlockMasteryRow {
  block: ExamTopicBlock;
  generatedCount: number;
  status: MasteryStatus;
  trainedConceptsCount: number;
  openConceptsCount: number;
  coveragePct: number;
  concepts: ConceptMasteryRow[];
}

export interface PracticeRecommendation {
  blockId: string;
  blockCode: string;
  blockTitle: string;
  concept?: string;
  reason: string;
}

export interface ModuleMasteryOverview {
  blocks: BlockMasteryRow[];
  totalBlocks: number;
  trainedBlocks: number;
  openBlocks: number;
  totalConcepts: number;
  trainedConcepts: number;
  openConcepts: number;
  totalGeneratedQuestions: number;
  coveragePct: number;
  nextOpenTarget: PracticeRecommendation | null;
  leastPracticedTarget: PracticeRecommendation | null;
}

export interface BatchGeneratedTopicItem {
  blockId: string;
  concept: string;
}

const TOPIC_STATS_STORAGE_KEY = 'psychdle_live_exam_topic_stats_v1';

export function loadTopicMasteryStore(): TopicMasteryStore {
  try {
    const raw = localStorage.getItem(TOPIC_STATS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as TopicMasteryStore) : {};
  } catch {
    return {};
  }
}

export function persistTopicMasteryStore(store: TopicMasteryStore): void {
  try {
    localStorage.setItem(TOPIC_STATS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

function addGeneratedCount(
  prev: TopicStatEntry | undefined,
  nowIso: string,
): TopicStatEntry {
  const prevCount = typeof prev?.attempts === 'number' && prev.attempts > 0 ? prev.attempts : 0;
  return {
    attempts: prevCount + 1,
    lastPracticedAt: nowIso,
  };
}

export function recordGeneratedPromptQuestions(
  store: TopicMasteryStore,
  moduleId: ModuleId,
  items: BatchGeneratedTopicItem[],
): TopicMasteryStore {
  if (items.length === 0) return store;
  const nowIso = new Date().toISOString();
  const modStats = store[moduleId] ?? { blocks: {}, concepts: {} };
  const nextBlocks = { ...modStats.blocks };
  const nextConcepts = { ...modStats.concepts };

  for (const item of items) {
    if (item.blockId) {
      nextBlocks[item.blockId] = addGeneratedCount(nextBlocks[item.blockId], nowIso);
    }
    if (item.concept) {
      nextConcepts[item.concept] = addGeneratedCount(nextConcepts[item.concept], nowIso);
    }
  }

  return {
    ...store,
    [moduleId]: {
      blocks: nextBlocks,
      concepts: nextConcepts,
    },
  };
}

export function clearModuleTopicStats(
  store: TopicMasteryStore,
  moduleId: ModuleId,
): TopicMasteryStore {
  const next = { ...store };
  delete next[moduleId];
  return next;
}

export function computeModuleMasteryOverview(
  curriculum: ModuleExamCurriculum,
  store: TopicMasteryStore,
): ModuleMasteryOverview {
  const modStats = store[curriculum.moduleId] ?? { blocks: {}, concepts: {} };

  let trainedBlocks = 0;
  let openBlocks = 0;
  let totalConcepts = 0;
  let trainedConcepts = 0;
  let openConcepts = 0;
  let totalGeneratedQuestions = 0;

  const blockRows: BlockMasteryRow[] = curriculum.blocks.map((block) => {
    const bStat = modStats.blocks[block.id];
    const blockCount = bStat?.attempts ?? 0;
    totalGeneratedQuestions += blockCount;

    let bTrainedC = 0;
    let bOpenC = 0;

    const conceptRows: ConceptMasteryRow[] = block.concepts.map((concept) => {
      totalConcepts += 1;
      const cStat = modStats.concepts[concept];
      const cCount = cStat?.attempts ?? 0;
      const status: MasteryStatus = cCount > 0 ? 'trained' : 'open';

      if (status === 'trained') {
        trainedConcepts += 1;
        bTrainedC += 1;
      } else {
        openConcepts += 1;
        bOpenC += 1;
      }

      return {
        concept,
        blockId: block.id,
        generatedCount: cCount,
        status,
        lastPracticedAt: cStat?.lastPracticedAt ?? null,
      };
    });

    const blockStatus: MasteryStatus = blockCount > 0 || bTrainedC > 0 ? 'trained' : 'open';
    if (blockStatus === 'trained') trainedBlocks += 1;
    else openBlocks += 1;

    const coveragePct =
      block.concepts.length > 0 ? Math.round((bTrainedC / block.concepts.length) * 100) : 0;

    return {
      block,
      generatedCount: blockCount,
      status: blockStatus,
      trainedConceptsCount: bTrainedC,
      openConceptsCount: bOpenC,
      coveragePct,
      concepts: conceptRows,
    };
  });

  // Next completely open block (or first block with open concepts)
  let nextOpenTarget: PracticeRecommendation | null = null;
  const firstOpenBlock = blockRows.find((r) => r.status === 'open');
  if (firstOpenBlock) {
    nextOpenTarget = {
      blockId: firstOpenBlock.block.id,
      blockCode: firstOpenBlock.block.code,
      blockTitle: firstOpenBlock.block.title,
      reason: 'Noch keine Fragen generiert',
    };
  } else {
    const blockWithOpenConcept = blockRows.find((r) => r.openConceptsCount > 0);
    if (blockWithOpenConcept) {
      const openC = blockWithOpenConcept.concepts.find((c) => c.status === 'open');
      nextOpenTarget = {
        blockId: blockWithOpenConcept.block.id,
        blockCode: blockWithOpenConcept.block.code,
        blockTitle: blockWithOpenConcept.block.title,
        concept: openC?.concept,
        reason: `${blockWithOpenConcept.openConceptsCount} ${
          blockWithOpenConcept.openConceptsCount === 1 ? 'Konzept' : 'Konzepte'
        } in diesem Block noch offen`,
      };
    }
  }

  // Least practiced block (for when everything has been touched at least once)
  let leastPracticedTarget: PracticeRecommendation | null = null;
  if (blockRows.length > 0) {
    const sortedByCount = [...blockRows].sort((a, b) => a.generatedCount - b.generatedCount);
    const lowest = sortedByCount[0];
    const lowestConcept = [...lowest.concepts].sort(
      (a, b) => a.generatedCount - b.generatedCount,
    )[0];
    leastPracticedTarget = {
      blockId: lowest.block.id,
      blockCode: lowest.block.code,
      blockTitle: lowest.block.title,
      concept: lowestConcept?.concept,
      reason:
        lowest.generatedCount === 0
          ? 'Noch keine Fragen generiert'
          : `Bisher ${lowest.generatedCount} ${
              lowest.generatedCount === 1 ? 'Frage' : 'Fragen'
            } generiert`,
    };
  }

  const coveragePct =
    totalConcepts > 0 ? Math.round((trainedConcepts / totalConcepts) * 100) : 0;

  return {
    blocks: blockRows,
    totalBlocks: curriculum.blocks.length,
    trainedBlocks,
    openBlocks,
    totalConcepts,
    trainedConcepts,
    openConcepts,
    totalGeneratedQuestions,
    coveragePct,
    nextOpenTarget,
    leastPracticedTarget,
  };
}
