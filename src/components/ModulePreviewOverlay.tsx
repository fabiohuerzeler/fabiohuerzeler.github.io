import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Eye, Play } from 'lucide-react';
import { MODULE_MAP, createEmptyModuleProgress } from '../data/modules';
import { usePlatform } from '../context/PlatformContext';
import type { ModuleId, ModuleMode } from '../types/platform';

export interface LivePreviewTarget {
  moduleId: ModuleId;
  tabId: 'overview' | string;
  subIndex: number | null;
}

interface ModulePreviewOverlayProps {
  target: LivePreviewTarget | null;
  topOffset: number;
}

const CATEGORY_LABELS: Record<ModuleMode['category'], string> = {
  lernen: '📖 Grundlagen & Überblick',
  ueben: '🎯 Aktives Training',
  fall: '🩺 Klinische Fälle',
  pruefung: '🎓 Prüfungssimulation',
};

export function ModulePreviewOverlay({ target, topOffset }: ModulePreviewOverlayProps) {
  const { profile } = usePlatform();

  // Debounce ONLY cross-module swaps (80ms) so fast horizontal sweeps across Row 1 don't spawn extra iframe loads,
  // while same-module Spielbereich & Unterspiel hover previews switch instantaneously.
  const [renderedTarget, setRenderedTarget] = useState<LivePreviewTarget | null>(target);

  useEffect(() => {
    if (!target) {
      setRenderedTarget(null);
      return;
    }
    if (!renderedTarget || renderedTarget.moduleId === target.moduleId) {
      setRenderedTarget(target);
      return;
    }
    const timer = window.setTimeout(() => {
      setRenderedTarget(target);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [target, renderedTarget?.moduleId]);

  const mod = renderedTarget ? MODULE_MAP[renderedTarget.moduleId] ?? null : null;
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const iframeReadyRef = useRef(false);
  const lastTabRef = useRef<string | null>(null);
  const lastSubRef = useRef<number | null>(null);
  const latestTargetRef = useRef<LivePreviewTarget | null>(renderedTarget);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  latestTargetRef.current = renderedTarget;

  // Reset iframe readiness whenever the previewed module changes
  useEffect(() => {
    iframeReadyRef.current = false;
    lastTabRef.current = null;
    lastSubRef.current = null;
    setIframeLoaded(false);
  }, [renderedTarget?.moduleId]);

  // Compute initial iframe URL once per previewed moduleId so hovering across tabs/subtabs of the same module never reloads
  const initialPreviewSrc = useMemo(() => {
    if (!mod || !renderedTarget) return '';
    const firstModeId = mod.modes[0]?.id ?? 'mindmap';
    const bootTab = renderedTarget.tabId !== 'overview' ? renderedTarget.tabId : firstModeId;
    const subParam =
      typeof renderedTarget.subIndex === 'number' && renderedTarget.subIndex >= 0
        ? `&sub=${renderedTarget.subIndex}`
        : '';
    return `${mod.iframeSrc}?tab=${encodeURIComponent(bootTab)}${subParam}&preview=1`;
    // Intentionally keyed ONLY on mod.id so same-module tab/subtab hops use instant postMessage
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mod?.id]);

  const pushPreviewStateToIframe = useCallback((next: LivePreviewTarget) => {
    if (!iframeReadyRef.current || next.tabId === 'overview') return;
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      if (
        lastTabRef.current === next.tabId &&
        typeof next.subIndex === 'number' &&
        next.subIndex >= 0 &&
        lastSubRef.current !== next.subIndex
      ) {
        lastSubRef.current = next.subIndex;
        win.postMessage(
          {
            type: 'PSYCHDLE_SELECT_SUBTAB',
            moduleId: next.moduleId,
            index: next.subIndex,
          },
          window.location.origin,
        );
      } else {
        lastTabRef.current = next.tabId;
        lastSubRef.current = next.subIndex;
        win.postMessage(
          {
            type: 'PSYCHDLE_SWITCH_TAB',
            moduleId: next.moduleId,
            tabId: next.tabId,
            subIndex: next.subIndex,
          },
          window.location.origin,
        );
      }
    } catch {}
  }, []);

  // Switch previewed Spielbereich / Unterspiel immediately inside already-loaded preview iframe
  useEffect(() => {
    if (!renderedTarget || renderedTarget.tabId === 'overview') return;
    if (iframeReadyRef.current) {
      pushPreviewStateToIframe(renderedTarget);
    }
  }, [renderedTarget?.moduleId, renderedTarget?.tabId, renderedTarget?.subIndex, pushPreviewStateToIframe]);

  const handleIframeLoad = useCallback(() => {
    iframeReadyRef.current = true;
    const cur = latestTargetRef.current;
    if (cur && cur.tabId !== 'overview') {
      window.setTimeout(() => {
        const latest = latestTargetRef.current;
        if (latest && latest.moduleId === cur.moduleId && latest.tabId !== 'overview') {
          lastTabRef.current = null;
          lastSubRef.current = null;
          pushPreviewStateToIframe(latest);
        }
        setIframeLoaded(true);
      }, 65);
    } else {
      setIframeLoaded(true);
    }
  }, [pushPreviewStateToIframe]);

  if (!renderedTarget || !mod) return null;

  const progress = profile.modules[mod.id] ?? createEmptyModuleProgress(mod.id);
  const reviewCount = progress.uncertainCount + progress.repeatCount;
  const activeModeObj =
    renderedTarget.tabId !== 'overview'
      ? (mod.modes.find((m) => m.id === renderedTarget.tabId) ?? null)
      : null;
  const subLabel =
    activeModeObj &&
    typeof renderedTarget.subIndex === 'number' &&
    activeModeObj.subTabs?.[renderedTarget.subIndex]
      ? activeModeObj.subTabs[renderedTarget.subIndex]
      : null;

  return (
    <div
      aria-hidden="true"
      style={{ top: `${topOffset}px` }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 hidden flex-col overflow-hidden bg-[#F8FAFC] md:flex"
    >
      {/* Overview Preview (instant React render) */}
      {renderedTarget.tabId === 'overview' ? (
        <div className="mx-auto w-full max-w-[1920px] flex-1 overflow-hidden px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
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
            <div className="flex shrink-0 items-center gap-3">
              <span className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#005A9C] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap">
                <Play className="h-4 w-4 fill-current" />
                <span>Direkt starten</span>
              </span>
            </div>
          </section>

          <section className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-xs font-medium text-slate-500">Fortschritt</p>
                <p className="font-mono-num text-xl font-semibold text-slate-900">
                  {progress.progressPct}%
                </p>
              </div>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full"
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

          <section className="mt-5">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">Trainingsbereiche</h3>
            </div>
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
              {mod.modes.map((mode, idx) => (
                <div
                  key={`prev-mode-${mode.id}`}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                      <span className="font-medium">{CATEGORY_LABELS[mode.category]}</span>
                      <span className="font-mono-num text-slate-400">0{idx + 1}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-base leading-none">
                        {mode.emoji}
                      </span>
                      <h4 className="text-[15px] font-bold text-slate-900">{mode.label}</h4>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {mode.description}
                    </p>
                  </div>
                  <div className="mt-3.5 flex items-center justify-end border-t border-slate-100 pt-2.5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#005A9C]">
                      <span>Bereich öffnen</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : null}

      {/* Read-Only Live Game Preview Iframe (always mounted per previewed module for instant Level-2/3 switching) */}
      <div
        className={
          renderedTarget.tabId === 'overview'
            ? 'hidden'
            : 'relative flex min-h-0 w-full flex-1 flex-col bg-[#F8FAFC]'
        }
      >
        {!iframeLoaded ? (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#F8FAFC]">
            <div className="flex items-center gap-2.5 text-base font-bold text-slate-800">
              <span className="text-xl">{mod.emoji}</span>
              <span>{mod.title}</span>
              {activeModeObj ? (
                <>
                  <span className="text-slate-300">·</span>
                  <span className="text-[#005A9C]">{activeModeObj.label}</span>
                </>
              ) : null}
            </div>
            {subLabel ? <p className="text-xs font-medium text-slate-500">{subLabel}</p> : null}
          </div>
        ) : null}

        <iframe
          ref={iframeRef}
          key={`preview-${mod.id}`}
          src={initialPreviewSrc}
          onLoad={handleIframeLoad}
          tabIndex={-1}
          title={`Vorschau: ${mod.title}`}
          className={`min-h-0 w-full flex-1 border-0 bg-[#F8FAFC] transition-opacity duration-150 ${
            iframeLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Subtle Floating Preview Indicator */}
      <div className="fixed right-5 bottom-5 z-30 inline-flex items-center gap-2 rounded-xl border border-[#005A9C]/25 bg-white/95 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-lg backdrop-blur-md">
        <Eye className="h-3.5 w-3.5 text-[#005A9C]" />
        <span className="text-[#005A9C]">Vorschau</span>
        <span className="text-slate-300">·</span>
        <span>
          {mod.emoji} {mod.title}
          {activeModeObj ? ` › ${activeModeObj.label}` : ' › Übersicht'}
          {subLabel ? ` › ${subLabel}` : ''}
        </span>
        <span className="text-slate-300">·</span>
        <span className="font-normal text-slate-500">Klicken zum Auswählen</span>
      </div>
    </div>
  );
}
