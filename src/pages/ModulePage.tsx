import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, FileText, LayoutGrid, Play } from 'lucide-react';
import { ModuleSourcesPanel } from '../components/ModuleSourcesPanel';
import {
  MODULES,
  MODULE_MAP,
  createEmptyModuleProgress,
  readSavedModuleTab,
  readSavedSubTab,
  writeSavedModuleTab,
  writeSavedSubTab,
} from '../data/modules';
import { useModuleBar, type ModuleSubTabItem } from '../context/ModuleBarContext';
import { usePlatform } from '../context/PlatformContext';
import { useSourceViewer } from '../context/SourceViewerContext';
import type { ModuleId, ModuleMode } from '../types/platform';

interface ModulePageProps {
  moduleId: ModuleId;
}

const CATEGORY_LABELS: Record<ModuleMode['category'], string> = {
  lernen: '📖 Grundlagen & Überblick',
  ueben: '🎯 Aktives Training',
  fall: '🩺 Klinische Fälle',
  pruefung: '🎓 Prüfungssimulation',
};

export function ModulePage({ moduleId }: ModulePageProps) {
  const { profile, iframeVersion, handleModuleStateUpdate, awardDirectXp } = usePlatform();
  const { setActiveModuleTabs } = useModuleBar();
  const {
    openSourceLookup,
    openSourcePreview,
    getModuleSourceCount,
    pendingOverviewSources,
    clearPendingOverviewSources,
  } = useSourceViewer();
  const mod = MODULE_MAP[moduleId] ?? MODULES[0];
  const progress = profile.modules[mod.id] ?? createEmptyModuleProgress(mod.id);
  const sourceCount = getModuleSourceCount(mod.id);

  // Restore last active tab for this module from localStorage, or default to 'overview' for first-time visitors
  const [activeTab, setActiveTab] = useState<'overview' | string>(() => readSavedModuleTab(moduleId));
  const [overviewSection, setOverviewSection] = useState<'modes' | 'sources'>('modes');

  const [subTabs, setSubTabs] = useState<ModuleSubTabItem[]>([]);
  const activeTabRef = useRef<'overview' | string>(activeTab);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const iframeReadyRef = useRef(false);

  useEffect(() => {
    activeTabRef.current = activeTab;
    writeSavedModuleTab(moduleId, activeTab);
  }, [activeTab, moduleId]);

  // Restore last active tab whenever the user switches to a different subject
  useEffect(() => {
    const target = readSavedModuleTab(moduleId);
    setActiveTab(target);
    activeTabRef.current = target;
    setOverviewSection('modes');
    setSubTabs([]);
    iframeReadyRef.current = false;
  }, [moduleId, iframeVersion]);

  // Jump straight to the "Originalquellen hochladen" tab in the module overview when redirected from a game
  useEffect(() => {
    if (!pendingOverviewSources || pendingOverviewSources.moduleId !== mod.id) return;
    setActiveTab('overview');
    activeTabRef.current = 'overview';
    setOverviewSection('sources');
    clearPendingOverviewSources();
  }, [pendingOverviewSources, mod.id, clearPendingOverviewSources]);

  const sendTabToIframe = useCallback(
    (tabId: string, subIndex?: number | null) => {
      if (tabId === 'overview') return;
      const targetSub =
        typeof subIndex === 'number' ? subIndex : readSavedSubTab(mod.id, tabId);
      try {
        iframeRef.current?.contentWindow?.postMessage(
          {
            type: 'PSYCHDLE_SWITCH_TAB',
            moduleId: mod.id,
            tabId,
            subIndex: targetSub,
          },
          window.location.origin,
        );
      } catch {
        // Ignore cross-frame timing errors before load completes
      }
    },
    [mod.id],
  );

  const selectSubTab = useCallback(
    (index: number) => {
      const currentTab = activeTabRef.current;
      if (currentTab !== 'overview') {
        writeSavedSubTab(mod.id, currentTab, index);
      }
      setSubTabs((prev) => prev.map((item) => ({ ...item, active: item.index === index })));
      try {
        iframeRef.current?.contentWindow?.postMessage(
          {
            type: 'PSYCHDLE_SELECT_SUBTAB',
            moduleId: mod.id,
            index,
          },
          window.location.origin,
        );
      } catch {
        // Ignore cross-frame timing errors before load completes
      }
    },
    [mod.id],
  );

  const openMode = useCallback(
    (tabId: string, explicitSubIndex?: number) => {
      if (tabId !== 'overview' && typeof explicitSubIndex === 'number') {
        writeSavedSubTab(mod.id, tabId, explicitSubIndex);
      }
      setActiveTab(tabId);
      activeTabRef.current = tabId;
      setSubTabs([]);
      if (tabId !== 'overview' && iframeReadyRef.current) {
        const targetSub =
          typeof explicitSubIndex === 'number'
            ? explicitSubIndex
            : readSavedSubTab(mod.id, tabId);
        sendTabToIframe(tabId, targetSub);
        window.setTimeout(() => {
          try {
            iframeRef.current?.contentWindow?.postMessage(
              {
                type: 'PSYCHDLE_REQUEST_SUBTABS',
                moduleId: mod.id,
              },
              window.location.origin,
            );
          } catch {}
        }, 80);
      }
    },
    [sendTabToIframe, mod.id],
  );

  // Register active module tabs & Level-3 sub-games with Layout's hover/click collapsible Module Bar
  useEffect(() => {
    setActiveModuleTabs({
      moduleId: mod.id,
      activeTab,
      onSelectTab: openMode,
      subTabs: activeTab === 'overview' ? [] : subTabs,
      onSelectSubTab: selectSubTab,
    });
  }, [mod.id, activeTab, openMode, subTabs, selectSubTab, setActiveModuleTabs]);

  // Only clear registered tabs when unmounting ModulePage completely (never on tab switch)
  useEffect(() => {
    return () => setActiveModuleTabs(null);
  }, [setActiveModuleTabs]);

  const handleIframeLoad = useCallback(() => {
    iframeReadyRef.current = true;
    const target = activeTabRef.current;
    if (target !== 'overview') {
      const savedSub = readSavedSubTab(mod.id, target);
      // Wait briefly for module's DOMContentLoaded boot before ensuring saved tab + sub-tab are active
      window.setTimeout(() => {
        sendTabToIframe(target, savedSub);
      }, 70);
    }
  }, [sendTabToIframe, mod.id]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (
        data.type === 'PSYCHDLE_AWARD_XP' &&
        data.moduleId === moduleId &&
        typeof data.xp === 'number' &&
        data.xp > 0
      ) {
        awardDirectXp(moduleId, data.xp, typeof data.reason === 'string' ? data.reason : '', {
          correctDelta: typeof data.correctDelta === 'number' ? data.correctDelta : 0,
          casesDelta: typeof data.casesDelta === 'number' ? data.casesDelta : 0,
        });
      }

      if (
        data.type === 'PSYCHDLE_MODULE_STATE' &&
        data.moduleId === moduleId &&
        typeof data.rawJson === 'string'
      ) {
        handleModuleStateUpdate(
          moduleId,
          data.rawJson,
          Boolean(data.isInitial),
          Boolean(data.isNavigation),
        );
      }

      // Keep Subject Tab Strip synced if an internal button inside the module jumps to another tab
      if (
        data.type === 'PSYCHDLE_ACTIVE_TAB' &&
        data.moduleId === moduleId &&
        typeof data.tabId === 'string' &&
        activeTabRef.current !== 'overview'
      ) {
        const known = mod.modes.some((m) => m.id === data.tabId);
        if (known) {
          setActiveTab(data.tabId);
          activeTabRef.current = data.tabId;
        }
      }

      // Sync Level-3 sub-games within the active category into the collapsible Module Bar
      if (
        data.type === 'PSYCHDLE_SUBTABS' &&
        data.moduleId === moduleId &&
        Array.isArray(data.items)
      ) {
        const clean: ModuleSubTabItem[] = data.items
          .filter(
            (x: unknown): x is ModuleSubTabItem =>
              Boolean(x) &&
              typeof x === 'object' &&
              typeof (x as ModuleSubTabItem).index === 'number' &&
              typeof (x as ModuleSubTabItem).label === 'string',
          )
          .map((x: ModuleSubTabItem) => ({
            index: x.index,
            label: x.label,
            active: Boolean(x.active),
          }));
        setSubTabs(clean);
      }

      // Open floating Original Source PDF/diagram popup directly from any quiz/solution card
      if (data.type === 'PSYCHDLE_OPEN_SOURCE' && data.moduleId === moduleId) {
        const terms = Array.isArray(data.terms)
          ? data.terms.filter((t: unknown): t is string => typeof t === 'string' && t.trim().length > 0)
          : [];
        openSourceLookup({
          moduleId,
          query: typeof data.query === 'string' ? data.query : terms[0] ?? '',
          terms,
          title: typeof data.title === 'string' ? data.title : undefined,
        });
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [moduleId, mod.modes, handleModuleStateUpdate, awardDirectXp, openSourceLookup]);

  const firstModeId = mod.modes[0]?.id ?? 'mindmap';
  const reviewCount = progress.uncertainCount + progress.repeatCount;

  // Compute initial iframe URL once per module mount / reset so restored tab & sub-tab boot immediately without reloading on later tab switches
  const initialIframeSrc = useMemo(() => {
    const savedTab = readSavedModuleTab(mod.id);
    const bootTab = savedTab !== 'overview' ? savedTab : firstModeId;
    const savedSub = readSavedSubTab(mod.id, bootTab);
    const subParam = savedSub !== null ? `&sub=${savedSub}` : '';
    return `${mod.iframeSrc}?tab=${encodeURIComponent(bootTab)}${subParam}`;
  }, [mod.id, mod.iframeSrc, firstModeId, iframeVersion]);

  return (
    <div
      className={
        activeTab === 'overview'
          ? 'flex min-h-[calc(100dvh-3.5rem)] flex-col bg-[#F8FAFC] md:h-full md:min-h-0 md:flex-1 md:overflow-y-auto'
          : 'flex h-[calc(100dvh-3.5rem)] flex-col overflow-hidden bg-[#F8FAFC] md:h-full md:min-h-0 md:flex-1'
      }
    >
      {/* Unified ZHAW Subject Overview ("Was möchtest du heute trainieren?") */}
      {activeTab === 'overview' ? (
        <div className="mx-auto w-full max-w-[1920px] flex-1 px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          {/* Editorial Subject Header */}
          <section className="flex flex-col gap-3 border-b border-slate-200 pb-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-4xl">
              <p className="text-xs font-medium text-slate-500">
                {mod.courseCode} · {mod.subtitle}
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Was möchtest du heute in {mod.title} trainieren?
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {mod.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setOverviewSection('sources')}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  overviewSection === 'sources'
                    ? 'border-[#005A9C] bg-[#005A9C]/8 text-[#005A9C]'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#005A9C]/50 hover:text-[#005A9C]'
                }`}
              >
                <FileText className="h-4 w-4 text-[#005A9C]" />
                <span>Originalquellen</span>
                <span className="font-mono-num text-xs text-slate-500">({sourceCount})</span>
              </button>
              <button
                type="button"
                onClick={() => openMode(firstModeId)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#005A9C] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#004377] whitespace-nowrap cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Direkt starten</span>
              </button>
            </div>
          </section>

          {/* Overview Sub-Navigation Tabs: Trainingsbereiche vs. Originalquellen hochladen */}
          <div
            role="tablist"
            aria-label="Übersicht-Reiter"
            className="mt-4 flex flex-wrap items-center gap-1 border-b border-slate-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={overviewSection === 'modes'}
              onClick={() => setOverviewSection('modes')}
              className={`relative inline-flex min-h-[42px] items-center gap-2 px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                overviewSection === 'modes'
                  ? 'text-[#005A9C] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#005A9C]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
              <span>Trainingsbereiche</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={overviewSection === 'sources'}
              onClick={() => setOverviewSection('sources')}
              className={`relative inline-flex min-h-[42px] items-center gap-2 px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                overviewSection === 'sources'
                  ? 'text-[#005A9C] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#005A9C]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>Originalquellen hochladen</span>
              <span className="font-mono-num rounded-md bg-slate-100 px-1.5 py-0.5 text-xs text-slate-600">
                {sourceCount}
              </span>
            </button>
          </div>

          {overviewSection === 'sources' ? (
            <section aria-label="Originalquellen hochladen" className="mt-5 max-w-4xl">
              <ModuleSourcesPanel
                moduleId={mod.id}
                onOpenSource={(sourceId) => openSourcePreview(mod.id, sourceId)}
              />
            </section>
          ) : (
            <>
              {/* Compact 4-Stat Subject Progress Row (Tabular Numerals, Flat Cards) */}
              <section
                aria-label="Fachfortschritt"
                className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4"
              >
                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-xs font-medium text-slate-500">Fortschritt</p>
                    <p className="font-mono-num text-xl font-semibold text-slate-900">
                      {progress.progressPct}%
                    </p>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progress.progressPct}%`,
                        backgroundColor: mod.accentColor,
                      }}
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <p className="text-xs font-medium text-slate-500">Sicher beherrscht</p>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <p className="font-mono-num text-xl font-semibold text-emerald-700">
                      {progress.masteredCount}{' '}
                      <span className="text-sm font-medium text-slate-500">
                        / {progress.totalCount}
                      </span>
                    </p>
                    <p className="text-xs text-slate-500">{mod.itemLabel}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <p className="text-xs font-medium text-slate-500">Wiederholen &amp; unsicher</p>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <p className="font-mono-num text-xl font-semibold text-amber-700">
                      {reviewCount}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {progress.repeatCount} wiederholen · {progress.uncertainCount} unsicher
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                  <p className="text-xs font-medium text-slate-500">{mod.caseLabel}</p>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <p className="font-mono-num text-xl font-semibold text-slate-900">
                      {progress.casesCompleted}{' '}
                      <span className="text-sm font-medium text-slate-500">
                        / {mod.totalCases}
                      </span>
                    </p>
                    <p className="text-xs text-slate-500">abgeschlossen</p>
                  </div>
                </div>
              </section>

              {/* Standardized Training Modes Grid (3 Columns on Desktop for Above-the-Fold Visibility) */}
              <section aria-label="Trainingsbereiche" className="mt-5">
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">Trainingsbereiche</h3>
                  <p className="text-xs text-slate-500">
                    Wähle einen Bereich oder wechsle jederzeit über «Module» in der Kopfzeile
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
                  {mod.modes.map((mode, idx) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => openMode(mode.id)}
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all duration-150 hover:border-[#005A9C]/50 hover:shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                          <span className="font-medium">{CATEGORY_LABELS[mode.category]}</span>
                          <span className="font-mono-num text-slate-400">0{idx + 1}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-2.5">
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-base leading-none"
                            aria-hidden="true"
                          >
                            {mode.emoji}
                          </span>
                          <h4 className="text-[15px] font-bold text-slate-900 group-hover:text-[#005A9C]">
                            {mode.label}
                          </h4>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {mode.description}
                        </p>
                      </div>

                      <div className="mt-3.5 flex items-center justify-end border-t border-slate-100 pt-2.5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005A9C]">
                          <span>Bereich öffnen</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      ) : null}

      {/* Always-Mounted Zero-Loss Module Host Iframe (toggled cleanly via CSS so quiz state is never lost) */}
      <iframe
        ref={iframeRef}
        key={`${moduleId}-${iframeVersion}`}
        src={initialIframeSrc}
        onLoad={handleIframeLoad}
        title={`${mod.title} – ${mod.subtitle}`}
        className={
          activeTab === 'overview'
            ? 'hidden'
            : 'min-h-0 w-full flex-1 border-0 bg-[#F8FAFC]'
        }
      />
    </div>
  );
}
