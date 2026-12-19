import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDashed,
  Hash,
  Layers,
  Play,
  RotateCcw,
  Target,
} from 'lucide-react';
import type { ModuleExamCurriculum } from '../data/examGeneratorCatalog';
import type {
  BlockMasteryRow,
  MasteryStatus,
  ModuleMasteryOverview,
} from '../utils/examTopicStats';

interface ExamTopicOverviewProps {
  curriculum: ModuleExamCurriculum;
  overview: ModuleMasteryOverview;
  selectedBlockId: string;
  selectedConcepts: string[];
  expandedBlockIds: string[];
  isGenerating?: boolean;
  onToggleExpandBlock: (blockId: string) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  onSelectBlock: (blockId: string) => void;
  onToggleConcept: (concept: string, blockId: string) => void;
  onDirectPractice: (blockId: string, concept?: string) => void;
  onResetModuleStats: () => void;
}

type OverviewFilter = 'all' | MasteryStatus;
type OverviewSort = 'curriculum' | 'fewest';

const STATUS_META: Record<
  MasteryStatus,
  {
    label: string;
    shortLabel: string;
    textClass: string;
    barClass: string;
  }
> = {
  trained: {
    label: 'Bereits gelernt',
    shortLabel: 'Gelernt',
    textClass: 'text-emerald-700',
    barClass: 'bg-emerald-600',
  },
  open: {
    label: 'Noch offen',
    shortLabel: 'Offen',
    textClass: 'text-slate-500',
    barClass: 'bg-slate-300',
  },
};

function StatusIndicator({ status, compact = false }: { status: MasteryStatus; compact?: boolean }) {
  const meta = STATUS_META[status];
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${meta.textClass}`}>
      {status === 'trained' ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <CircleDashed className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
}

function sortBlocks(rows: BlockMasteryRow[], sortMode: OverviewSort): BlockMasteryRow[] {
  if (sortMode === 'curriculum') return rows;
  return [...rows].sort((a, b) => {
    if (a.generatedCount !== b.generatedCount) {
      return a.generatedCount - b.generatedCount;
    }
    return a.coveragePct - b.coveragePct;
  });
}

export function ExamTopicOverview({
  curriculum,
  overview,
  selectedBlockId,
  selectedConcepts,
  expandedBlockIds,
  isGenerating = false,
  onToggleExpandBlock,
  onExpandAll,
  onCollapseAll,
  onSelectBlock,
  onToggleConcept,
  onDirectPractice,
  onResetModuleStats,
}: ExamTopicOverviewProps) {
  const [statusFilter, setStatusFilter] = useState<OverviewFilter>('all');
  const [sortMode, setSortMode] = useState<OverviewSort>('curriculum');
  const [confirmReset, setConfirmReset] = useState(false);

  const displayedBlocks = useMemo(() => {
    const filtered =
      statusFilter === 'all'
        ? overview.blocks
        : overview.blocks.filter((row) => row.status === statusFilter);
    return sortBlocks(filtered, sortMode);
  }, [overview.blocks, statusFilter, sortMode]);

  const primaryRecommendation = overview.nextOpenTarget ?? overview.leastPracticedTarget;

  return (
    <section
      aria-label="Themen-Überblick: bereits gelernt und generierte Fragen"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            03 · Themen-Überblick (Bereits gelernt &amp; generierte Fragen)
          </p>
          <h4 className="mt-0.5 flex items-center gap-2 text-base font-bold text-slate-900">
            <Layers className="h-4 w-4 text-[#005A9C]" aria-hidden="true" />
            <span>Prüfungsrelevanter Lernstand in {curriculum.moduleTitle}</span>
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Jeder erstellte NotebookLM-Prompt zählt automatisch mit, welche Themenblöcke und
            Konzepte du bereits gelernt hast und wie viele Fragen pro Thema generiert wurden.
          </p>
        </div>

        {/* Reset Generator Topic Stats (inline confirmation) */}
        {overview.totalGeneratedQuestions > 0 ? (
          <div className="flex shrink-0 items-center gap-2">
            {confirmReset ? (
              <div className="flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs">
                <span className="font-medium text-rose-900">Zähler zurücksetzen?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetModuleStats();
                    setConfirmReset(false);
                  }}
                  className="font-semibold text-rose-700 hover:underline cursor-pointer"
                >
                  Ja
                </button>
                <span aria-hidden="true" className="text-rose-300">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="font-medium text-slate-600 hover:underline cursor-pointer"
                >
                  Abbrechen
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stand zurücksetzen</span>
              </button>
            )}
          </div>
        ) : null}
      </div>

      {/* 4-Card Summary Strip */}
      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">Bereits gelernt</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          </div>
          <p className="font-mono-num mt-1.5 text-xl font-bold text-emerald-700">
            {overview.trainedBlocks}{' '}
            <span className="text-xs font-medium text-slate-500">
              / {overview.totalBlocks} Blöcke
            </span>
          </p>
          <p className="font-mono-num mt-0.5 text-[11px] text-slate-500">
            {overview.trainedConcepts} von {overview.totalConcepts} Konzepten gelernt
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">Noch offen</span>
            <CircleDashed className="h-4 w-4 text-slate-400" aria-hidden="true" />
          </div>
          <p className="font-mono-num mt-1.5 text-xl font-bold text-slate-800">
            {overview.openBlocks}{' '}
            <span className="text-xs font-medium text-slate-500">
              {overview.openBlocks === 1 ? 'Block' : 'Blöcke'}
            </span>
          </p>
          <p className="font-mono-num mt-0.5 text-[11px] text-slate-500">
            {overview.openConcepts}{' '}
            {overview.openConcepts === 1 ? 'Konzept' : 'Konzepte'} noch offen
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">Generierte Fragen</span>
            <Hash className="h-4 w-4 text-[#005A9C]" aria-hidden="true" />
          </div>
          <p className="font-mono-num mt-1.5 text-xl font-bold text-[#005A9C]">
            {overview.totalGeneratedQuestions}
          </p>
          <p className="font-mono-num mt-0.5 text-[11px] text-slate-500">
            {overview.totalGeneratedQuestions === 1
              ? 'Frage in Prompts geplant'
              : 'Fragen in Prompts geplant'}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-600">Stoff-Abdeckung</span>
            <Target className="h-4 w-4 text-[#005A9C]" aria-hidden="true" />
          </div>
          <p className="font-mono-num mt-1.5 text-xl font-bold text-slate-900">
            {overview.coveragePct}%
          </p>
          <p className="font-mono-num mt-0.5 text-[11px] text-slate-500">
            der prüfungsrelevanten Konzepte
          </p>
        </div>
      </div>

      {/* Direct Practice Recommendation Bar */}
      {primaryRecommendation ? (
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-slate-500">
              {overview.nextOpenTarget
                ? 'Empfohlener nächster Fokus (noch offenes Thema)'
                : 'Empfohlener nächster Fokus (bisher wenigste Fragen)'}
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">
              {primaryRecommendation.blockCode}: {primaryRecommendation.blockTitle}
              {primaryRecommendation.concept ? ` · ${primaryRecommendation.concept}` : ''}
            </p>
            <p className="mt-0.5 text-xs text-slate-600">{primaryRecommendation.reason}</p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isGenerating}
              onClick={() =>
                onDirectPractice(
                  primaryRecommendation.blockId,
                  primaryRecommendation.concept,
                )
              }
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004377] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Prompt für dieses Thema erstellen</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Filter & Sort Controls */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(
            [
              { id: 'all', label: `Alle (${overview.totalBlocks})` },
              { id: 'open', label: `Noch offen (${overview.openBlocks})` },
              { id: 'trained', label: `Bereits gelernt (${overview.trainedBlocks})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`font-mono-num min-h-[34px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                statusFilter === tab.id
                  ? 'bg-white text-[#005A9C] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <button
            type="button"
            onClick={() =>
              setSortMode((prev) => (prev === 'curriculum' ? 'fewest' : 'curriculum'))
            }
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 transition-colors hover:border-slate-300 whitespace-nowrap cursor-pointer"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span>
              Sortierung: {sortMode === 'curriculum' ? 'Lehrplan' : 'Wenigste Fragen zuerst'}
            </span>
          </button>

          <div className="inline-flex items-center gap-1.5">
            <button
              type="button"
              onClick={onExpandAll}
              className="inline-flex min-h-[34px] items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              Alles ausklappen
            </button>
            <button
              type="button"
              onClick={onCollapseAll}
              className="inline-flex min-h-[34px] items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              Alles einklappen
            </button>
          </div>
        </div>
      </div>

      {/* Block Rows */}
      {displayedBlocks.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-5 py-7 text-center text-xs text-slate-600">
          In dieser Filteransicht gibt es aktuell keine Themenblöcke. Wähle «Alle», um den gesamten
          prüfungsrelevanten Stoff zu sehen.
        </div>
      ) : (
        <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
          {displayedBlocks.map((row) => {
            const { block } = row;
            const isExpanded = expandedBlockIds.includes(block.id);
            const isSelectedBlock = selectedBlockId === block.id;
            const meta = STATUS_META[row.status];

            return (
              <div key={block.id} className="bg-white first:rounded-t-xl last:rounded-b-xl">
                <div className="flex flex-col gap-3 px-4 py-3.5 lg:flex-row lg:items-center lg:justify-between">
                  <button
                    type="button"
                    onClick={() => onToggleExpandBlock(block.id)}
                    aria-expanded={isExpanded}
                    className="flex min-w-0 flex-1 items-start gap-2.5 text-left cursor-pointer"
                  >
                    {isExpanded ? (
                      <ChevronDown
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span className="font-mono-num text-xs font-semibold text-[#005A9C]">
                          {block.code}
                        </span>
                        <span className="text-sm font-semibold text-slate-900">{block.title}</span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <StatusIndicator status={row.status} />
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">{block.examScopeNote}</p>

                      {/* Compact Coverage Bar & Generated Count Metrics */}
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${meta.barClass}`}
                            style={{ width: `${row.coveragePct}%` }}
                          />
                        </div>
                        <span className="font-mono-num font-medium text-slate-700">
                          {row.generatedCount > 0
                            ? `${row.generatedCount} ${
                                row.generatedCount === 1 ? 'Frage' : 'Fragen'
                              } generiert`
                            : 'Noch keine Frage generiert'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">
                          {row.trainedConceptsCount} / {block.concepts.length} Konzepte gelernt
                        </span>
                      </div>
                    </div>
                  </button>

                  <div className="flex shrink-0 flex-wrap items-center gap-2 pl-6 lg:pl-0">
                    <button
                      type="button"
                      disabled={isGenerating}
                      onClick={() => onDirectPractice(block.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#005A9C] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#004377] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap cursor-pointer"
                    >
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                      <span>Direkt üben</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectBlock(isSelectedBlock ? 'all' : block.id)}
                      className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        isSelectedBlock
                          ? 'border-[#005A9C] bg-[#005A9C]/8 text-[#005A9C]'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {isSelectedBlock ? 'Aktiv gewählt' : 'Wählen'}
                    </button>
                  </div>
                </div>

                {/* Expanded Per-Concept List */}
                {isExpanded ? (
                  <div className="border-t border-slate-100 bg-slate-50/60 px-4 py-3">
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                      {row.concepts.map((cRow) => {
                        const isPicked = selectedConcepts.includes(cRow.concept);
                        return (
                          <div
                            key={cRow.concept}
                            className={`flex items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-xs transition-colors ${
                              isPicked
                                ? 'border-[#005A9C] bg-[#005A9C]/6'
                                : 'border-slate-200 bg-white'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => onToggleConcept(cRow.concept, block.id)}
                              className="min-w-0 flex-1 text-left cursor-pointer"
                            >
                              <div className="flex items-start gap-2">
                                <span
                                  className={`mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${
                                    isPicked
                                      ? 'border-[#005A9C] bg-[#005A9C] text-white'
                                      : 'border-slate-300 bg-white'
                                  }`}
                                  aria-hidden="true"
                                >
                                  {isPicked ? <Check className="h-2.5 w-2.5" /> : null}
                                </span>
                                <div className="min-w-0">
                                  <p
                                    className={`leading-snug ${
                                      isPicked
                                        ? 'font-semibold text-[#005A9C]'
                                        : 'font-medium text-slate-800'
                                    }`}
                                  >
                                    {cRow.concept}
                                  </p>
                                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500">
                                    <StatusIndicator status={cRow.status} compact />
                                    {cRow.generatedCount > 0 ? (
                                      <>
                                        <span aria-hidden="true">·</span>
                                        <span className="font-mono-num">
                                          {cRow.generatedCount}{' '}
                                          {cRow.generatedCount === 1 ? 'Frage' : 'Fragen'} generiert
                                        </span>
                                      </>
                                    ) : null}
                                  </div>
                                </div>
                              </div>
                            </button>

                            <button
                              type="button"
                              disabled={isGenerating}
                              onClick={() => onDirectPractice(block.id, cRow.concept)}
                              className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap cursor-pointer"
                            >
                              <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                              <span>Üben</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      )}

      {/* Exam-Scope Notice */}
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-500">
        <p className="flex items-center gap-1.5">
          <BookOpen className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
          <span>
            Ausschliesslich prüfungsrelevante Themenblöcke und Konzepte – Vorschau FS 2027,
            Organisatorisches und Gruppenaufgaben bleiben ausgeschlossen.
          </span>
        </p>
      </div>
    </section>
  );
}
