import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowLeftRight, ArrowRight, ChevronDown, Play } from 'lucide-react';
import { MODULES, MODULE_MAP, createEmptyModuleProgress } from '../data/modules';
import { usePlatform } from '../context/PlatformContext';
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
  const navigate = useNavigate();
  const mod = MODULE_MAP[moduleId] ?? MODULES[0];
  const progress = profile.modules[mod.id] ?? createEmptyModuleProgress(mod.id);

  // Restore last active tab for this module from localStorage, or default to 'overview' for first-time visitors
  const [activeTab, setActiveTab] = useState<'overview' | string>(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('psychdle_last_module_tabs_v1') || '{}');
      const last = stored[moduleId];
      const modObj = MODULE_MAP[moduleId];
      if (last && (last === 'overview' || modObj?.modes.some((m) => m.id === last))) {
        return last;
      }
    } catch {}
    return 'overview';
  });

  const activeTabRef = useRef<'overview' | string>(activeTab);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const iframeReadyRef = useRef(false);

  useEffect(() => {
    activeTabRef.current = activeTab;
    try {
      const stored = JSON.parse(localStorage.getItem('psychdle_last_module_tabs_v1') || '{}');
      stored[moduleId] = activeTab;
      localStorage.setItem('psychdle_last_module_tabs_v1', JSON.stringify(stored));
    } catch {}
  }, [activeTab, moduleId]);

  // Restore last active tab whenever the user switches to a different subject
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('psychdle_last_module_tabs_v1') || '{}');
      const last = stored[moduleId];
      const modObj = MODULE_MAP[moduleId];
      const target = last && (last === 'overview' || modObj?.modes.some((m) => m.id === last)) ? last : 'overview';
      setActiveTab(target);
      activeTabRef.current = target;
    } catch {
      setActiveTab('overview');
      activeTabRef.current = 'overview';
    }
    iframeReadyRef.current = false;
  }, [moduleId, iframeVersion]);

  const sendTabToIframe = useCallback(
    (tabId: string) => {
      if (tabId === 'overview') return;
      try {
        iframeRef.current?.contentWindow?.postMessage(
          {
            type: 'PSYCHDLE_SWITCH_TAB',
            moduleId: mod.id,
            tabId,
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
    (tabId: string) => {
      setActiveTab(tabId);
      activeTabRef.current = tabId;
      if (iframeReadyRef.current) {
        sendTabToIframe(tabId);
      }
    },
    [sendTabToIframe],
  );

  const handleIframeLoad = useCallback(() => {
    iframeReadyRef.current = true;
    const target = activeTabRef.current;
    if (target !== 'overview') {
      // Wait briefly for module's DOMContentLoaded boot before switching tab
      window.setTimeout(() => {
        sendTabToIframe(target);
      }, 60);
    }
  }, [sendTabToIframe]);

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
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [moduleId, mod.modes, handleModuleStateUpdate, awardDirectXp]);

  const firstModeId = mod.modes[0]?.id ?? 'mindmap';
  const reviewCount = progress.uncertainCount + progress.repeatCount;

  return (
    <div className="flex min-h-[calc(100vh-3.5rem-3.5rem)] flex-col bg-[#F8FAFC] md:min-h-[calc(100vh-3.5rem)]">
      {/* Unified ZHAW Subject Header & Tab Strip (Identical across all subjects) */}
      <div className="border-b border-slate-200 bg-white">
        {/* Compact Subject Context Row */}
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 px-3 py-2 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Hub</span>
            </Link>

            <span className="h-4 w-px bg-slate-200 shrink-0" aria-hidden="true" />

            <div className="flex min-w-0 items-center gap-2">
              <span className="text-base leading-none shrink-0" aria-hidden="true">
                {mod.emoji}
              </span>
              <h1 className="truncate text-sm font-bold text-slate-900">{mod.title}</h1>
              <span className="hidden text-xs text-slate-500 md:inline truncate">
                · {mod.subtitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Desktop Subject Switcher */}
            <div className="hidden items-center gap-1 rounded-lg bg-slate-100 p-0.5 lg:flex">
              {MODULES.map((m) => {
                const active = m.id === moduleId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => navigate(m.route)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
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

            {/* Mobile / Tablet Subject Switcher */}
            <div className="relative inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border-[1.5px] border-[#005A9C]/50 bg-[#EFF6FF] px-3 py-1.5 text-xs font-bold text-[#005A9C] shadow-xs transition-colors hover:border-[#005A9C] hover:bg-[#DBEAFE] focus-within:border-[#005A9C] focus-within:ring-2 focus-within:ring-[#005A9C]/30 lg:hidden">
              <ArrowLeftRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">Fach wechseln</span>
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              <select
                aria-label="Fach wechseln"
                value={moduleId}
                onChange={(e) => navigate(MODULE_MAP[e.target.value as ModuleId].route)}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              >
                {MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.emoji} {m.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Compact Tabular Progress & XP */}
            <div className="flex items-center gap-2 text-xs text-slate-600 whitespace-nowrap shrink-0">
              <div className="hidden w-16 sm:block">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progress.progressPct}%`,
                      backgroundColor: mod.accentColor,
                    }}
                  />
                </div>
              </div>
              <span className="font-mono-num font-semibold text-slate-800">
                {progress.progressPct}%
              </span>
              <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="font-mono-num hidden font-semibold text-[#005A9C] sm:inline">
                {profile.xp.toLocaleString('de-CH')} XP
              </span>
            </div>
          </div>
        </div>

        {/* Unified Subject Tab Strip: Übersicht + all training areas of this subject */}
        <div className="border-t border-slate-100">
          <nav
            aria-label={`Trainingsbereiche in ${mod.title}`}
            className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-3 sm:px-6"
          >
            <button
              type="button"
              onClick={() => {
                setActiveTab('overview');
                activeTabRef.current = 'overview';
              }}
              className={`relative inline-flex min-h-[42px] items-center gap-1.5 px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-[13px] ${
                activeTab === 'overview'
                  ? 'text-[#005A9C] after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-[#005A9C]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span aria-hidden="true">🏠</span>
              <span>Übersicht</span>
            </button>

            {mod.modes.map((mode) => {
              const isSelected = activeTab === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => openMode(mode.id)}
                  className={`relative inline-flex min-h-[42px] items-center gap-1.5 px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-[13px] ${
                    isSelected
                      ? 'text-[#005A9C] after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-[#005A9C]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span aria-hidden="true">{mode.emoji}</span>
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Unified ZHAW Subject Overview ("Was möchtest du heute trainieren?") */}
      {activeTab === 'overview' ? (
        <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {/* Editorial Subject Header */}
          <section className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-slate-500">
                {mod.courseCode} · {mod.subtitle}
              </p>
              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Was möchtest du heute in {mod.title} trainieren?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {mod.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => openMode(firstModeId)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#005A9C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377] whitespace-nowrap"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Direkt starten</span>
              </button>
            </div>
          </section>

          {/* Compact 4-Stat Subject Progress Row (Tabular Numerals, Flat Cards) */}
          <section
            aria-label="Fachfortschritt"
            className="mt-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Fortschritt</p>
              <p className="font-mono-num mt-1.5 text-2xl font-semibold text-slate-900">
                {progress.progressPct}%
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${progress.progressPct}%`,
                    backgroundColor: mod.accentColor,
                  }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Sicher beherrscht</p>
              <p className="font-mono-num mt-1.5 text-2xl font-semibold text-emerald-700">
                {progress.masteredCount}{' '}
                <span className="text-sm font-medium text-slate-500">
                  / {progress.totalCount}
                </span>
              </p>
              <p className="mt-1.5 text-xs text-slate-500">{mod.itemLabel}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Wiederholen &amp; unsicher</p>
              <p className="font-mono-num mt-1.5 text-2xl font-semibold text-amber-700">
                {reviewCount}
              </p>
              <p className="mt-1.5 text-xs text-slate-500">
                {progress.repeatCount} wiederholen · {progress.uncertainCount} unsicher
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">{mod.caseLabel}</p>
              <p className="font-mono-num mt-1.5 text-2xl font-semibold text-slate-900">
                {progress.casesCompleted}{' '}
                <span className="text-sm font-medium text-slate-500">
                  / {mod.totalCases}
                </span>
              </p>
              <p className="mt-1.5 text-xs text-slate-500">abgeschlossen</p>
            </div>
          </section>

          {/* Standardized Training Modes Grid */}
          <section aria-label="Trainingsbereiche" className="mt-7">
            <div className="mb-3.5 flex items-baseline justify-between gap-4">
              <h3 className="text-base font-bold text-slate-900">Trainingsbereiche</h3>
              <p className="text-xs text-slate-500">
                Wähle einen Bereich oder wechsle jederzeit über die obere Tab-Leiste
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {mod.modes.map((mode, idx) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => openMode(mode.id)}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all duration-150 hover:border-[#005A9C]/50 hover:shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="font-medium">{CATEGORY_LABELS[mode.category]}</span>
                      <span className="font-mono-num text-slate-400">0{idx + 1}</span>
                    </div>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-lg leading-none"
                        aria-hidden="true"
                      >
                        {mode.emoji}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-[#005A9C]">
                        {mode.label}
                      </h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {mode.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-end border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005A9C]">
                      <span>Bereich öffnen</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : null}

      {/* Always-Mounted Zero-Loss Module Host Iframe (toggled cleanly via CSS so quiz state is never lost) */}
      <iframe
        ref={iframeRef}
        key={`${moduleId}-${iframeVersion}`}
        src={`${mod.iframeSrc}?tab=${encodeURIComponent(firstModeId)}`}
        onLoad={handleIframeLoad}
        title={`${mod.title} – ${mod.subtitle}`}
        className={
          activeTab === 'overview'
            ? 'hidden'
            : 'h-[calc(100vh-3.5rem-3.5rem-5.75rem)] w-full flex-1 border-0 bg-[#F8FAFC] md:h-[calc(100vh-3.5rem-5.75rem)]'
        }
      />
    </div>
  );
}
