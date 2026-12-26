import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ClipboardCheck,
  ClipboardCopy,
  ExternalLink,
  FileText,
  Search,
  ShieldCheck,
  Shuffle,
  X,
} from 'lucide-react';
import { useSourceViewer } from '../context/SourceViewerContext';
import {
  EXAM_DIFFICULTY_LEVELS,
  EXAM_QUESTION_TYPES,
  EXCLUDED_CONTENT_RULES,
  countModuleExamConcepts,
  getCurriculumForModule,
  type ExamDifficulty,
  type ExamQuestionTypeId,
} from '../data/examGeneratorCatalog';
import { MODULES } from '../data/modules';
import type { ModuleId } from '../types/platform';
import {
  clearModuleTopicStats,
  computeModuleMasteryOverview,
  loadTopicMasteryStore,
  persistTopicMasteryStore,
  recordGeneratedPromptQuestions,
  type TopicMasteryStore,
} from '../utils/examTopicStats';
import {
  NOTEBOOKLM_PROMPT_CHAR_LIMIT,
  createNotebookLmSession,
  loadSavedNotebookLmSessions,
  persistNotebookLmSession,
  type NotebookLmPromptSession,
} from '../utils/notebookLmPromptBuilder';
import { ExamTopicOverview } from './ExamTopicOverview';

interface ExamLiveGeneratorPanelProps {
  moduleId: ModuleId;
  onModuleChange?: (nextModuleId: ModuleId) => void;
  onOpenModuleSources?: (targetModuleId: ModuleId) => void;
}

const QUESTION_COUNT_PRESETS = [3, 5, 8, 10, 12, 15] as const;

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function ExamLiveGeneratorPanel({
  moduleId,
  onModuleChange,
  onOpenModuleSources,
}: ExamLiveGeneratorPanelProps) {
  const { getModuleSourceCount, sourcesByModule } = useSourceViewer();

  const [selectedModuleId, setSelectedModuleId] = useState<ModuleId>(moduleId);
  const [selectedBlockId, setSelectedBlockId] = useState<string>('all');
  const [selectedConcepts, setSelectedConcepts] = useState<string[]>([]);
  const [conceptSearch, setConceptSearch] = useState('');
  const [selectedQuestionTypes, setSelectedQuestionTypes] = useState<ExamQuestionTypeId[]>([]);
  const [difficulty, setDifficulty] = useState<ExamDifficulty>('mittel');
  const [questionCount, setQuestionCount] = useState<number>(8);
  const [expandedBlockIds, setExpandedBlockIds] = useState<string[]>([]);
  const [showExclusionDetails, setShowExclusionDetails] = useState(false);

  // Saved NotebookLM prompt sessions per module (persisted locally)
  const [sessionsByModule, setSessionsByModule] = useState<
    Partial<Record<ModuleId, NotebookLmPromptSession>>
  >(() => loadSavedNotebookLmSessions());
  const [copiedNotice, setCopiedNotice] = useState(false);

  // Section 03: Tracks which topics/concepts were already learned & how many questions were generated
  const [topicStatsStore, setTopicStatsStore] = useState<TopicMasteryStore>(() =>
    loadTopicMasteryStore(),
  );

  const generatorStageRef = useRef<HTMLElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Sync default module whenever parent route module changes
  useEffect(() => {
    setSelectedModuleId(moduleId);
    setSelectedBlockId('all');
    setSelectedConcepts([]);
    setConceptSearch('');
    setExpandedBlockIds([]);
  }, [moduleId]);

  const curriculum = useMemo(
    () => getCurriculumForModule(selectedModuleId),
    [selectedModuleId],
  );
  const totalConcepts = useMemo(
    () => countModuleExamConcepts(curriculum),
    [curriculum],
  );
  const moduleSources = sourcesByModule[selectedModuleId] ?? [];
  const moduleSourceCount = getModuleSourceCount(selectedModuleId);

  const activeSession = sessionsByModule[selectedModuleId] ?? null;

  const activeBlock = useMemo(
    () => curriculum.blocks.find((b) => b.id === selectedBlockId) ?? null,
    [curriculum.blocks, selectedBlockId],
  );

  const visibleConcepts = useMemo(() => {
    const base = activeBlock
      ? activeBlock.concepts.map((concept) => ({
          concept,
          blockId: activeBlock.id,
          blockCode: activeBlock.code,
          blockTitle: activeBlock.title,
        }))
      : curriculum.blocks.flatMap((block) =>
          block.concepts.map((concept) => ({
            concept,
            blockId: block.id,
            blockCode: block.code,
            blockTitle: block.title,
          })),
        );

    const q = conceptSearch.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (entry) =>
        entry.concept.toLowerCase().includes(q) ||
        entry.blockTitle.toLowerCase().includes(q) ||
        entry.blockCode.toLowerCase().includes(q),
    );
  }, [activeBlock, curriculum.blocks, conceptSearch]);

  const selectedQuestionSpecs = useMemo(
    () =>
      selectedQuestionTypes
        .map((id) => EXAM_QUESTION_TYPES.find((t) => t.id === id))
        .filter((spec): spec is (typeof EXAM_QUESTION_TYPES)[number] => Boolean(spec)),
    [selectedQuestionTypes],
  );

  const activeDifficultySpec = useMemo(
    () =>
      EXAM_DIFFICULTY_LEVELS.find((d) => d.id === difficulty) ?? EXAM_DIFFICULTY_LEVELS[1],
    [difficulty],
  );

  const masteryOverview = useMemo(
    () => computeModuleMasteryOverview(curriculum, topicStatsStore),
    [curriculum, topicStatsStore],
  );

  // Check if current settings differ from the active prompt session
  const sessionOutOfSync = useMemo(() => {
    if (!activeSession || selectedQuestionTypes.length === 0) return false;
    if (activeSession.blockId !== selectedBlockId) return true;
    if (activeSession.difficulty !== difficulty) return true;
    if (activeSession.questions.length !== questionCount) return true;
    if (activeSession.questionTypes.join(',') !== selectedQuestionTypes.join(',')) return true;
    const prevConcepts = [...(activeSession.selectedConcepts ?? [])].sort().join('||');
    const curConcepts = [...selectedConcepts].sort().join('||');
    if (prevConcepts !== curConcepts) return true;
    return false;
  }, [
    activeSession,
    selectedBlockId,
    selectedConcepts,
    difficulty,
    questionCount,
    selectedQuestionTypes,
  ]);

  const toggleQuestionType = (typeId: ExamQuestionTypeId) => {
    setSelectedQuestionTypes((prev) => {
      if (prev.includes(typeId)) {
        return prev.filter((id) => id !== typeId);
      }
      return [...prev, typeId];
    });
  };

  const selectAllQuestionTypes = () => {
    setSelectedQuestionTypes((prev) => {
      const missing = EXAM_QUESTION_TYPES.map((t) => t.id).filter((id) => !prev.includes(id));
      return [...prev, ...missing];
    });
  };

  const countSessionInOverview = useCallback((session: NotebookLmPromptSession) => {
    if (session.countedInStats) return session;

    const batch = session.questions.map((q) => ({
      blockId: q.blockId,
      concept: q.concept,
    }));
    setTopicStatsStore((prev) => {
      const next = recordGeneratedPromptQuestions(prev, session.moduleId, batch);
      persistTopicMasteryStore(next);
      return next;
    });

    const marked: NotebookLmPromptSession = { ...session, countedInStats: true };
    persistNotebookLmSession(marked);
    setSessionsByModule((prev) => ({
      ...prev,
      [session.moduleId]: marked,
    }));
    return marked;
  }, []);

  const buildAndActivatePrompt = useCallback(
    (override?: {
      blockId?: string;
      selectedConcepts?: string[];
      questionTypes?: ExamQuestionTypeId[];
      count?: number;
      autoCopy?: boolean;
      recordNow?: boolean;
    }) => {
      const targetTypes = override?.questionTypes ?? selectedQuestionTypes;
      if (targetTypes.length === 0) return;

      const targetBlockId = override?.blockId ?? selectedBlockId;
      const targetConcepts = override?.selectedConcepts ?? selectedConcepts;
      const targetCount = override?.count ?? questionCount;

      const seed = Math.floor(Date.now() % 2147483647) ^ Math.floor(Math.random() * 100000);
      const nextSession = createNotebookLmSession({
        curriculum,
        selectedBlockId: targetBlockId,
        selectedConcepts: targetConcepts,
        selectedQuestionTypes: targetTypes,
        difficulty,
        questionCount: targetCount,
        masteryOverview,
        shuffleSeed: seed,
      });

      if (!nextSession) return;

      const shouldRecord = override?.recordNow ?? Boolean(override?.autoCopy);
      const finalSession: NotebookLmPromptSession = shouldRecord
        ? { ...nextSession, countedInStats: true }
        : nextSession;

      if (shouldRecord) {
        const batch = finalSession.questions.map((q) => ({
          blockId: q.blockId,
          concept: q.concept,
        }));
        setTopicStatsStore((prev) => {
          const next = recordGeneratedPromptQuestions(prev, selectedModuleId, batch);
          persistTopicMasteryStore(next);
          return next;
        });
      }

      persistNotebookLmSession(finalSession);
      setSessionsByModule((prev) => ({
        ...prev,
        [selectedModuleId]: finalSession,
      }));

      if (override?.autoCopy) {
        void copyTextToClipboard(finalSession.promptText).then((ok) => {
          if (!ok) return;
          setCopiedNotice(true);
          if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
          copyTimerRef.current = window.setTimeout(() => setCopiedNotice(false), 2400);
        });
      }
    },
    [
      curriculum,
      selectedModuleId,
      selectedBlockId,
      selectedConcepts,
      selectedQuestionTypes,
      difficulty,
      questionCount,
      masteryOverview,
    ],
  );

  const handleCopyPrompt = async () => {
    if (!activeSession) return;
    countSessionInOverview(activeSession);
    const ok = await copyTextToClipboard(activeSession.promptText);
    if (!ok) return;
    setCopiedNotice(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedNotice(false), 2400);
  };

  const handleDirectPracticeFromOverview = useCallback(
    (targetBlockId: string, targetConcept?: string) => {
      const nextConcepts = targetConcept ? [targetConcept] : [];
      const targetTypes: ExamQuestionTypeId[] =
        selectedQuestionTypes.length > 0 ? selectedQuestionTypes : ['atyp'];
      if (selectedQuestionTypes.length === 0) {
        setSelectedQuestionTypes(targetTypes);
      }
      setSelectedBlockId(targetBlockId);
      setSelectedConcepts(nextConcepts);

      const focusedCount = targetConcept ? Math.min(questionCount, 5) : questionCount;
      buildAndActivatePrompt({
        blockId: targetBlockId,
        selectedConcepts: nextConcepts,
        questionTypes: targetTypes,
        count: focusedCount,
        autoCopy: true,
        recordNow: true,
      });

      generatorStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [selectedQuestionTypes, questionCount, buildAndActivatePrompt],
  );

  const handleResetModuleTopicStats = useCallback(() => {
    setTopicStatsStore((prev) => {
      const next = clearModuleTopicStats(prev, selectedModuleId);
      persistTopicMasteryStore(next);
      return next;
    });
  }, [selectedModuleId]);

  const handleSelectModule = (nextModuleId: ModuleId) => {
    setSelectedModuleId(nextModuleId);
    setSelectedBlockId('all');
    setSelectedConcepts([]);
    setConceptSearch('');
    setExpandedBlockIds([]);
    onModuleChange?.(nextModuleId);
  };

  const handleSelectBlock = (nextBlockId: string) => {
    setSelectedBlockId(nextBlockId);
    setSelectedConcepts([]);
  };

  const toggleConceptSelection = (concept: string, blockId?: string) => {
    if (blockId && selectedBlockId !== 'all' && selectedBlockId !== blockId) {
      setSelectedBlockId(blockId);
      setSelectedConcepts([concept]);
      return;
    }
    setSelectedConcepts((prev) =>
      prev.includes(concept) ? prev.filter((c) => c !== concept) : [...prev, concept],
    );
  };

  const toggleOverviewBlock = (blockId: string) => {
    setExpandedBlockIds((prev) =>
      prev.includes(blockId) ? prev.filter((id) => id !== blockId) : [...prev, blockId],
    );
  };

  const activeBlockLabel = activeBlock
    ? `${activeBlock.code}: ${activeBlock.title}`
    : `Alle ${curriculum.blocks.length} prüfungsrelevanten Blöcke`;

  return (
    <div className="mt-5 space-y-6 pb-8">
      {/* Header & Stoff-Treue Guardrail */}
      <section
        aria-label="Prüfungsfragen-Generator Übersicht"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
              <span>{curriculum.courseCode}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">{curriculum.blocks.length} Themenblöcke</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">{totalConcepts} prüfungsrelevante Konzepte</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num">
                {moduleSourceCount}{' '}
                {moduleSourceCount === 1 ? 'Originalquelle' : 'Originalquellen'} verknüpft
              </span>
            </div>
            <h3 className="mt-1.5 text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
              Prüfungsfragen-Generator für NotebookLM
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Erstelle ohne KI-API einen zwingenden Schritt-für-Schritt-Prompt für NotebookLM mit
              striktem Prüfungsfokus und behalte automatisch den Überblick, was du bereits gelernt
              hast und wie viele Fragen pro Thema generiert wurden.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowExclusionDetails((prev) => !prev)}
              aria-expanded={showExclusionDetails}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 whitespace-nowrap cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4 text-[#005A9C]" aria-hidden="true" />
              <span>Stoff- &amp; Prüfungs-Treue</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-150 ${
                  showExclusionDetails ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Module Switcher (Segmented Control) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {MODULES.map((m) => {
              const isSelected = m.id === selectedModuleId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectModule(m.id)}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#005A9C] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span aria-hidden="true">{m.emoji}</span>
                  <span>{m.shortTitle}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs text-slate-500">Quelle: {curriculum.curriculumSource}</p>
        </div>

        {showExclusionDetails ? (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
            <p className="font-semibold text-slate-900">
              Oberstes Gebot: Ausschliesslich prüfungsrelevanter Stoff
            </p>
            <p className="mt-1 text-slate-600">{curriculum.examRelevanceSummary}</p>
            {curriculum.promptGuardrailNote ? (
              <p className="mt-2.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700">
                <span className="font-semibold text-slate-900">Im Prompt aktiv verankert: </span>
                {curriculum.promptGuardrailNote}
              </p>
            ) : null}
            <p className="mt-3 font-semibold text-slate-900">
              Im NotebookLM-Prompt strikt ausgeschlossen:
            </p>
            <ul className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {EXCLUDED_CONTENT_RULES.map((rule) => (
                <li key={rule} className="flex items-start gap-2 text-slate-600">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>

      {/* Main Two-Zone Workspace: Left = Topic/Concept Selection, Right = 6 Question Types + NotebookLM Prompt */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 xl:items-start">
        {/* Section 1: Auswahl des prüfungsrelevanten Themas / Konzepts */}
        <section
          aria-label="Auswahl des prüfungsrelevanten Themas und Konzepts"
          className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-5"
        >
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-500">01 · Stoffauswahl</p>
              <h4 className="mt-0.5 text-base font-bold text-slate-900">
                Prüfungsrelevantes Thema &amp; Konzept
              </h4>
            </div>
            {selectedConcepts.length > 0 ? (
              <button
                type="button"
                onClick={() => setSelectedConcepts([])}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#005A9C] hover:underline cursor-pointer whitespace-nowrap"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Auswahl zurücksetzen</span>
              </button>
            ) : null}
          </div>

          {/* Block / Domain Selector */}
          <div className="mt-4">
            <label
              htmlFor="exam-gen-block-select"
              className="block text-xs font-semibold text-slate-700"
            >
              Themenblock / Bereich ({curriculum.moduleTitle})
            </label>
            <select
              id="exam-gen-block-select"
              value={selectedBlockId}
              onChange={(e) => handleSelectBlock(e.target.value)}
              className="mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 transition-colors focus:border-[#005A9C] focus:outline-none"
            >
              <option value="all">
                Alle {curriculum.blocks.length} prüfungsrelevanten Blöcke ({totalConcepts} Konzepte)
              </option>
              {curriculum.blocks.map((block) => (
                <option key={block.id} value={block.id}>
                  {block.code}: {block.title} ({block.concepts.length})
                </option>
              ))}
            </select>
            {activeBlock ? (
              <p className="mt-1.5 text-xs text-slate-500">{activeBlock.examScopeNote}</p>
            ) : null}
          </div>

          {/* Concept Search + Multi-Select List */}
          <div className="mt-4">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="exam-gen-concept-search"
                className="text-xs font-semibold text-slate-700"
              >
                Einzelne Konzepte eingrenzen (optional)
              </label>
              <span className="font-mono-num text-xs text-slate-500">
                {selectedConcepts.length === 0
                  ? 'Alle im Block'
                  : `${selectedConcepts.length} gewählt`}
              </span>
            </div>

            <div className="relative mt-1.5">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="exam-gen-concept-search"
                type="search"
                value={conceptSearch}
                onChange={(e) => setConceptSearch(e.target.value)}
                placeholder="Konzept oder Stichwort suchen…"
                className="min-h-[40px] w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#005A9C] focus:bg-white focus:outline-none"
              />
            </div>

            <div
              role="listbox"
              aria-label="Prüfungsrelevante Konzepte"
              aria-multiselectable="true"
              className="mt-2.5 max-h-[290px] divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200 bg-white"
            >
              {visibleConcepts.length === 0 ? (
                <div className="px-3.5 py-6 text-center text-xs text-slate-500">
                  Keine prüfungsrelevanten Konzepte für «{conceptSearch}» gefunden.
                </div>
              ) : (
                visibleConcepts.map((entry) => {
                  const isChecked = selectedConcepts.includes(entry.concept);
                  return (
                    <button
                      key={`${entry.blockId}-${entry.concept}`}
                      type="button"
                      role="option"
                      aria-selected={isChecked}
                      onClick={() => toggleConceptSelection(entry.concept)}
                      className={`flex w-full items-start justify-between gap-3 px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                        isChecked
                          ? 'bg-[#005A9C]/6 text-[#005A9C]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className={`leading-snug ${isChecked ? 'font-semibold' : 'font-medium'}`}>
                          {entry.concept}
                        </p>
                        {selectedBlockId === 'all' ? (
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {entry.blockCode} · {entry.blockTitle}
                          </p>
                        ) : null}
                      </div>
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          isChecked
                            ? 'border-[#005A9C] bg-[#005A9C] text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isChecked ? <Check className="h-3 w-3" /> : null}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Read-only Linked Uploaded Sources Status */}
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                  <FileText className="h-3.5 w-3.5 text-[#005A9C]" aria-hidden="true" />
                  <span>Hochgeladene Unterlagen ({curriculum.moduleTitle})</span>
                </p>
                {moduleSourceCount > 0 ? (
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    <span className="font-mono-num font-semibold text-slate-800">
                      {moduleSourceCount}
                    </span>{' '}
                    {moduleSourceCount === 1
                      ? 'Originalquelle lokal im Modul hinterlegt'
                      : 'Originalquellen lokal im Modul hinterlegt'}
                    {moduleSources.length > 0
                      ? ` (${moduleSources
                          .slice(0, 2)
                          .map((s) => s.name)
                          .join(', ')}${moduleSources.length > 2 ? ' …' : ''})`
                      : ''}
                    . Im Prompt ist zwingend hinterlegt, dass NotebookLM Skript &amp; Grafiken vor
                    Lehrbuchtexten priorisiert.
                  </p>
                ) : (
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Der Prompt weist NotebookLM verbindlich an, nur deine dort hochgeladenen
                    prüfungsrelevanten Skripte (Grafiken zuerst) zu nutzen.
                  </p>
                )}
              </div>

              {onOpenModuleSources ? (
                <button
                  type="button"
                  onClick={() => onOpenModuleSources(selectedModuleId)}
                  className="shrink-0 text-xs font-semibold text-[#005A9C] hover:underline whitespace-nowrap cursor-pointer"
                >
                  Quellen öffnen
                </button>
              ) : null}
            </div>
          </div>
        </section>

        {/* Section 2: 5 Fragetypen (Mehrfachauswahl + Rotation) & NotebookLM Prompt */}
        <section
          ref={generatorStageRef}
          data-tour="generator-stage"
          aria-label="NotebookLM Prompt-Generator"
          className="scroll-mt-16 rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-500">02 · NotebookLM Prompt</p>
              <h4 className="mt-0.5 text-base font-bold text-slate-900">
                Fragetypen wählen (einzeln oder Rotation)
              </h4>
            </div>
            <div className="flex items-center gap-3 text-xs">
              {selectedQuestionTypes.length < EXAM_QUESTION_TYPES.length ? (
                <button
                  type="button"
                  onClick={selectAllQuestionTypes}
                  className="font-semibold text-[#005A9C] hover:underline cursor-pointer"
                >
                  Alle {EXAM_QUESTION_TYPES.length} wählen
                </button>
              ) : null}
              {selectedQuestionTypes.length > 0 ? (
                <button
                  type="button"
                  onClick={() => setSelectedQuestionTypes([])}
                  className="font-medium text-slate-500 hover:text-slate-800 hover:underline cursor-pointer"
                >
                  Auswahl leeren
                </button>
              ) : null}
            </div>
          </div>

          <div
            role="group"
            data-tour="generator-types"
            aria-label="Fragetypen auswählen (Mehrfachauswahl für Rotation möglich)"
            className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {EXAM_QUESTION_TYPES.map((spec) => {
              const selectionIdx = selectedQuestionTypes.indexOf(spec.id);
              const isSelected = selectionIdx !== -1;
              return (
                <button
                  key={spec.id}
                  type="button"
                  data-tour-qtype={spec.shortLabel}
                  aria-pressed={isSelected}
                  onClick={() => toggleQuestionType(spec.id)}
                  className={`flex min-h-[78px] flex-col justify-between rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#005A9C] bg-[#005A9C]/5 text-slate-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono-num font-semibold ${
                        isSelected ? 'text-[#005A9C]' : 'text-slate-400'
                      }`}
                    >
                      {isSelected && selectedQuestionTypes.length > 1 ? (
                        <span
                          className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-md bg-[#005A9C] px-1 text-[11px] font-bold text-white"
                          title={`Position ${selectionIdx + 1} in der Rotation`}
                        >
                          {selectionIdx + 1}
                        </span>
                      ) : isSelected ? (
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded bg-[#005A9C] text-white">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                      ) : (
                        <span>{spec.order}</span>
                      )}
                    </span>
                    <span className="truncate text-[11px] text-slate-500">{spec.examFormat}</span>
                  </div>
                  <p
                    className={`mt-2 text-sm font-bold leading-snug ${
                      isSelected ? 'text-[#005A9C]' : 'text-slate-900'
                    }`}
                  >
                    {spec.shortLabel}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Schwierigkeitsstufe + Anzahl Fragen */}
          <div className="mt-4 space-y-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-800">Schwierigkeitsstufe</p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {activeDifficultySpec.description}
                </p>
              </div>
              <div
                role="radiogroup"
                aria-label="Schwierigkeitsstufe wählen"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-100 p-1"
              >
                {EXAM_DIFFICULTY_LEVELS.map((lvl) => {
                  const isActive = lvl.id === difficulty;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      role="radio"
                      data-tour-difficulty={lvl.label}
                      aria-checked={isActive}
                      onClick={() => setDifficulty(lvl.id)}
                      className={`min-h-[32px] rounded-md px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? lvl.id === 'schwer'
                            ? 'bg-rose-700 text-white shadow-xs'
                            : lvl.id === 'mittel'
                              ? 'bg-[#005A9C] text-white shadow-xs'
                              : 'bg-emerald-700 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-2.5">
              <span className="text-xs font-semibold text-slate-800">Anzahl Fragen</span>
              <div
                role="radiogroup"
                aria-label="Anzahl Fragen im NotebookLM-Prompt"
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
              >
                {QUESTION_COUNT_PRESETS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={questionCount === n}
                    onClick={() => setQuestionCount(n)}
                    className={`font-mono-num min-h-[28px] min-w-[30px] rounded-md px-2 py-0.5 text-xs font-semibold transition-colors cursor-pointer ${
                      questionCount === n
                        ? 'bg-white text-[#005A9C] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Action Bar */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
            <div className="min-w-0 text-xs text-slate-600">
              {selectedQuestionSpecs.length === 0 ? (
                <p className="font-semibold text-slate-800">Noch kein Fragetyp gewählt</p>
              ) : selectedQuestionSpecs.length > 1 ? (
                <p className="font-semibold text-slate-900">
                  Rotation ({selectedQuestionSpecs.length} Typen):{' '}
                  <span className="font-medium text-[#005A9C]">
                    {selectedQuestionSpecs
                      .map((spec, idx) => `${idx + 1}. ${spec.shortLabel}`)
                      .join(' → ')}
                  </span>
                </p>
              ) : (
                <p className="font-semibold text-slate-900">{selectedQuestionSpecs[0].label}</p>
              )}
              <p className="mt-0.5 truncate">
                {curriculum.moduleTitle} · {activeBlockLabel} · {activeDifficultySpec.label} ·{' '}
                <span className="font-mono-num">{questionCount} Fragen</span>
                {selectedConcepts.length > 0
                  ? ` · ${selectedConcepts.length} Konzept${selectedConcepts.length === 1 ? '' : 'e'}`
                  : ''}
              </p>
            </div>

            <button
              type="button"
              data-tour="generator-build-btn"
              disabled={selectedQuestionTypes.length === 0}
              onClick={() => buildAndActivatePrompt({ autoCopy: true, recordNow: true })}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl bg-[#005A9C] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004377] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 whitespace-nowrap cursor-pointer"
            >
              <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {activeSession ? 'Neuen Prompt erstellen & kopieren' : 'Prompt erstellen & kopieren'}
              </span>
            </button>
          </div>

          {/* Active Stage: NotebookLM Prompt OR Ready State */}
          <div className="mt-4">
            {!activeSession && selectedQuestionSpecs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Wähle oben einen oder mehrere Fragetypen aus
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Der Generator plant jede Frage Schritt für Schritt (Fragetyp, Themenblock und
                      exaktes Konzept) und erzeugt einen zwingenden Prompt für NotebookLM. Jede
                      generierte Frage wird direkt in deinem Themen-Überblick mitgezählt.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={selectAllQuestionTypes}
                    className="inline-flex min-h-[36px] shrink-0 items-center rounded-lg border border-[#005A9C]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#005A9C] transition-colors hover:bg-[#005A9C]/5 whitespace-nowrap cursor-pointer"
                  >
                    Alle {EXAM_QUESTION_TYPES.length} Fragetypen wählen
                  </button>
                </div>
              </div>
            ) : !activeSession ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 p-5">
                <p className="text-sm font-semibold text-slate-900">
                  Bereit für deinen NotebookLM-Prompt ({questionCount} Fragen ·{' '}
                  {activeDifficultySpec.label})
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Klicke oben auf «Prompt erstellen &amp; kopieren». Jede der {questionCount} Fragen
                  wird exakt einem prüfungsrelevanten Konzept und dem rotierenden Fragetyp
                  zugeordnet und direkt im Themen-Überblick verbucht.
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-white">
                {/* Session Metadata Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-4 py-2.5 rounded-t-xl">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">Aktiver NotebookLM-Prompt</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num font-semibold text-slate-700">
                      {activeSession.questions.length}{' '}
                      {activeSession.questions.length === 1 ? 'Frage' : 'Fragen'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {EXAM_DIFFICULTY_LEVELS.find((d) => d.id === activeSession.difficulty)
                        ?.label ?? activeSession.difficulty}
                    </span>
                  </div>

                  {activeSession.countedInStats ? (
                    <span className="text-xs font-semibold text-emerald-700">
                      Im Themen-Überblick gezählt
                    </span>
                  ) : (
                    <span className="text-xs text-slate-500">
                      Wird beim Kopieren gezählt
                    </span>
                  )}
                </div>

                {sessionOutOfSync ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 bg-amber-50/70 px-4 py-2 text-xs text-amber-900">
                    <span>
                      Du hast oben neue Einstellungen gewählt. Klicke «Neuen Prompt erstellen», um
                      den Plan zu aktualisieren.
                    </span>
                    <button
                      type="button"
                      onClick={() => buildAndActivatePrompt({ autoCopy: true, recordNow: true })}
                      className="font-semibold text-[#005A9C] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      Jetzt aktualisieren
                    </button>
                  </div>
                ) : null}

                <div className="p-4 space-y-4">
                  {/* Step-by-Step Question Plan Preview */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-800">
                        Schritt-für-Schritt Fragenplan ({activeSession.blockLabel})
                      </p>
                      <button
                        type="button"
                        disabled={selectedQuestionTypes.length === 0}
                        onClick={() => buildAndActivatePrompt({ autoCopy: false, recordNow: false })}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005A9C] hover:underline disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                      >
                        <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Konzepte neu mischen</span>
                      </button>
                    </div>

                    <ol className="mt-2 max-h-[210px] divide-y divide-slate-100 overflow-y-auto rounded-lg border border-slate-200 bg-slate-50/50">
                      {activeSession.questions.map((q) => (
                        <li
                          key={q.index}
                          className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 px-3 py-2 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <span className="font-mono-num font-bold text-slate-900">
                              Frage {q.index}:
                            </span>{' '}
                            <span className="font-semibold text-[#005A9C]">
                              {q.questionTypeShortLabel}
                            </span>{' '}
                            <span className="text-slate-300" aria-hidden="true">
                              ·
                            </span>{' '}
                            <span className="font-medium text-slate-800">{q.concept}</span>
                          </div>
                          <span className="shrink-0 text-[11px] text-slate-500">
                            {q.blockCode}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Ready-to-Copy Strict Prompt Box */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <p className="text-xs font-semibold text-slate-800">
                          Zwingender Prompt für NotebookLM
                        </p>
                        <span
                          className={`font-mono-num text-[11px] font-medium ${
                            activeSession.promptText.length > NOTEBOOKLM_PROMPT_CHAR_LIMIT
                              ? 'text-amber-700'
                              : 'text-slate-500'
                          }`}
                        >
                          {activeSession.promptText.length.toLocaleString('de-CH')} /{' '}
                          {NOTEBOOKLM_PROMPT_CHAR_LIMIT.toLocaleString('de-CH')} Zeichen
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyPrompt}
                          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                            copiedNotice
                              ? 'bg-emerald-700 text-white'
                              : 'bg-[#005A9C] text-white hover:bg-[#004377]'
                          }`}
                        >
                          {copiedNotice ? (
                            <>
                              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Prompt kopiert</span>
                            </>
                          ) : (
                            <>
                              <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Prompt kopieren</span>
                            </>
                          )}
                        </button>

                        <a
                          href="https://notebooklm.google.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] whitespace-nowrap"
                        >
                          <span>NotebookLM öffnen</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <pre className="mt-2 max-h-[280px] overflow-y-auto whitespace-pre-wrap break-words rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-[11.5px] leading-relaxed text-slate-800">
                      {activeSession.promptText}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Section 3: Themen-Überblick (Bereits gelernt & generierte Fragen pro Thema) */}
      <ExamTopicOverview
        curriculum={curriculum}
        overview={masteryOverview}
        selectedBlockId={selectedBlockId}
        selectedConcepts={selectedConcepts}
        expandedBlockIds={expandedBlockIds}
        isGenerating={false}
        onToggleExpandBlock={toggleOverviewBlock}
        onExpandAll={() => setExpandedBlockIds(curriculum.blocks.map((b) => b.id))}
        onCollapseAll={() => setExpandedBlockIds([])}
        onSelectBlock={handleSelectBlock}
        onToggleConcept={(concept, blockId) => toggleConceptSelection(concept, blockId)}
        onDirectPractice={handleDirectPracticeFromOverview}
        onResetModuleStats={handleResetModuleTopicStats}
      />
    </div>
  );
}
