import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderOpen,
  GripHorizontal,
  Loader2,
  Maximize2,
  Minimize2,
  MonitorUp,
  PanelBottomOpen,
  RotateCcw,
  RotateCw,
  Search,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { ModuleId } from '../types/platform';
import type { SourceWindowLiveState } from '../utils/sourceWindowSync';
import type {
  PDFDocumentLoadingTask,
  PDFDocumentProxy,
  RenderTask,
} from 'pdfjs-dist/types/src/display/api';
import { MODULES, MODULE_MAP } from '../data/modules';
import { useSourceViewer } from '../context/SourceViewerContext';
import { ModuleSourcesPanel } from './ModuleSourcesPanel';
import {
  findMatchingScriptSource,
  getPageRotation,
  getSourceRecord,
  normalizeForSearch,
  pdfjsLib,
  searchModuleSources,
  setPageRotation,
  sortSourcesByPriority,
  type LocalSourceMeta,
  type SourcePageTarget,
  type SourceRotation,
  type SourceSearchHit,
} from '../utils/pdfSourceStore';

interface HighlightBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

const MIN_WIDTH = 440;
const MIN_HEIGHT = 360;

interface FloatingBox {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Computes a sensible uniform default size & position (used when the screen is mostly full,
 * e.g. Falllabor, Mindmap, or dense grids) or adapts cleanly into empty space below/beside
 * the currently visible game content.
 */
function computeSmartDefaultBox(): FloatingBox {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  const margin = 16;

  const headerRect =
    typeof document !== 'undefined'
      ? document.querySelector('header')?.getBoundingClientRect()
      : null;
  const headerBottom = headerRect
    ? Math.max(48, Math.min(84, Math.ceil(headerRect.bottom)))
    : 56;

  const usableH = Math.max(320, vh - headerBottom - margin * 2);

  // Generous uniform fallback size when the whole screen is actively used (e.g. Falllabor)
  const uniformW = Math.min(820, Math.max(Math.min(560, vw - margin * 2), Math.round(vw * 0.54)));
  const uniformH = Math.min(820, Math.max(Math.min(540, usableH), Math.round(usableH * 0.88)));
  const uniformBox: FloatingBox = {
    x: Math.max(margin, vw - uniformW - margin),
    y: Math.max(headerBottom + 10, headerBottom + Math.round((vh - headerBottom - uniformH) / 2)),
    w: Math.min(uniformW, Math.max(320, vw - margin * 2)),
    h: Math.min(uniformH, Math.max(300, vh - headerBottom - margin * 2)),
  };

  if (typeof document === 'undefined' || vw < 768) {
    return uniformBox;
  }

  // Measure actually occupied visible content inside the active same-origin module iframe (or <main>)
  let contentLeft = vw;
  let contentRight = 0;
  let contentBottom = 0;
  let foundVisibleContent = false;

  const CONTENT_SELECTOR =
    'h1, h2, h3, h4, p, button, input, textarea, select, table, canvas, svg, img, li, a, label, [role="button"], [role="radiogroup"], [role="tablist"]';

  try {
    const iframe = document.querySelector<HTMLIFrameElement>('main iframe');
    const iframeRect = iframe?.getBoundingClientRect();
    const isIframeVisible =
      Boolean(iframe && iframe.offsetParent !== null && iframeRect && iframeRect.width > 120 && iframeRect.height > 120);

    if (isIframeVisible && iframe && iframeRect && iframe.contentDocument?.body) {
      const idoc = iframe.contentDocument;
      const win = idoc.defaultView;
      const nodes = idoc.body.querySelectorAll<HTMLElement>(CONTENT_SELECTOR);
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        const r = el.getBoundingClientRect();
        if (r.width < 6 || r.height < 6) continue;
        if (r.bottom <= 2 || r.top >= iframeRect.height - 2) continue;
        if (win) {
          const cs = win.getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) {
            continue;
          }
        }
        const absLeft = iframeRect.left + r.left;
        const absRight = iframeRect.left + r.right;
        const absBottom = iframeRect.top + r.bottom;
        if (absBottom > contentBottom) contentBottom = absBottom;
        if (absLeft < contentLeft) contentLeft = absLeft;
        if (absRight > contentRight) contentRight = absRight;
        foundVisibleContent = true;
      }
    }
  } catch {
    // Ignore cross-frame access issues and fall back cleanly to uniform size
  }

  if (!foundVisibleContent || contentBottom < headerBottom + 60) {
    return uniformBox;
  }

  // Add breathing room below card border/padding
  const occupiedBottom = Math.min(vh, Math.ceil(contentBottom + 24));
  const emptyBelow = vh - occupiedBottom - margin;

  // Priority 1: Generous empty area underneath the active game card (e.g. Duell, Quiz, Sprint)
  if (emptyBelow >= 340) {
    const spanW = Math.max(0, contentRight - contentLeft);
    const targetW =
      spanW >= 640
        ? Math.min(vw - margin * 2, Math.round(spanW + 32))
        : Math.min(vw - margin * 2, Math.max(760, Math.round(vw * 0.84)));
    const targetX =
      spanW >= 640
        ? Math.max(margin, Math.min(vw - targetW - margin, Math.round(contentLeft - 16)))
        : Math.max(margin, Math.round((vw - targetW) / 2));

    return {
      x: targetX,
      y: occupiedBottom,
      w: targetW,
      h: Math.max(MIN_HEIGHT, Math.min(vh - occupiedBottom - margin, emptyBelow)),
    };
  }

  // Priority 2: Generous empty column to the right of the active game card
  const occupiedRight = Math.min(vw, Math.ceil(contentRight + 24));
  const emptyRight = vw - occupiedRight - margin;
  if (emptyRight >= 480) {
    const targetW = Math.min(860, emptyRight);
    const targetH = Math.max(MIN_HEIGHT, vh - headerBottom - margin * 2);
    return {
      x: Math.max(margin, vw - targetW - margin),
      y: headerBottom + margin,
      w: targetW,
      h: targetH,
    };
  }

  // Fallback: Screen is actively filled (e.g. Falllabor, Mindmap) -> generous uniform size
  return uniformBox;
}

interface SourceViewerPopupProps {
  standalone?: boolean;
  hostWindow?: Window;
}

export function SourceViewerPopup({
  standalone = false,
  hostWindow,
}: SourceViewerPopupProps = {}) {
  const navigate = useNavigate();
  const {
    isOpen,
    activeModuleId,
    activeView,
    lookupQuery,
    lookupTerms,
    lookupTitle,
    lookupSourceId,
    lookupPageTarget,
    lookupNonce,
    restoredLiveState,
    sourcesByModule,
    setActiveView,
    setActiveModuleId,
    openExternalWindow,
    redockExternalWindow,
    requestOverviewSourcesTab,
    closePopup,
  } = useSourceViewer();

  const hostWin = hostWindow ?? (typeof window !== 'undefined' ? window : undefined);
  const effectiveIsOpen = standalone || isOpen;

  const mod = MODULE_MAP[activeModuleId] ?? MODULES[0];
  const moduleSources: LocalSourceMeta[] = useMemo(
    () => sortSourcesByPriority(sourcesByModule[activeModuleId] ?? []),
    [sourcesByModule, activeModuleId],
  );

  // Search, customizable term selection & navigation state
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [availableTerms, setAvailableTerms] = useState<string[]>([]);
  const [selectedTerms, setSelectedTerms] = useState<string[]>([]);
  const [selectedHitIdx, setSelectedHitIdx] = useState(0);
  const [activeSourceId, setActiveSourceId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pinnedTarget, setPinnedTarget] = useState<{
    nonce: number;
    target: SourcePageTarget;
  } | null>(null);
  const appliedPinNonceRef = useRef<number | null>(null);
  const appliedRestoreNonceRef = useRef<number | null>(null);
  const preserveLiveStateNonceRef = useRef<number | null>(null);
  const [zoom, setZoom] = useState(1.0);
  const [pageRotation, setPageRotationState] = useState<SourceRotation>(0);
  const [showHitsDrawer, setShowHitsDrawer] = useState(false);

  // Rendered content state
  const [isRendering, setIsRendering] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [canvasDims, setCanvasDims] = useState<{ width: number; height: number } | null>(null);
  const [highlightBoxes, setHighlightBoxes] = useState<HighlightBox[]>([]);

  // Floating window position & size state (desktop)
  const [isMaximized, setIsMaximized] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(() => (hostWin ? hostWin.innerWidth : 1440));
  const [isDesktop, setIsDesktop] = useState(() => (hostWin ? hostWin.innerWidth >= 768 : true));
  const [box, setBox] = useState<FloatingBox>(() => computeSmartDefaultBox());
  const [interactionMode, setInteractionMode] = useState<'none' | 'drag' | 'resize'>('none');
  const [showEdgeDetachHint, setShowEdgeDetachHint] = useState(false);
  const [popupBlockedHint, setPopupBlockedHint] = useState(false);
  const dragOriginRef = useRef<{
    pointerX: number;
    pointerY: number;
    startX: number;
    startY: number;
    startW: number;
    startH: number;
  } | null>(null);

  // Canvas & PDF document caching refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pdfCacheRef = useRef<{
    sourceId: string;
    doc: PDFDocumentProxy;
    loadingTask: PDFDocumentLoadingTask;
  } | null>(null);
  const renderSeqRef = useRef(0);
  const renderTaskRef = useRef<RenderTask | null>(null);
  const renderPromiseRef = useRef<Promise<unknown> | null>(null);

  // Track desktop vs mobile breakpoint cleanly without permanently shrinking box below usable size
  useEffect(() => {
    if (!hostWin) return;
    const onResize = () => {
      const vw = hostWin.innerWidth;
      const vh = hostWin.innerHeight;
      const nowDesktop = vw >= 768;
      setViewportWidth(vw);
      setIsDesktop(nowDesktop);
      if (!nowDesktop || standalone) return;
      setBox((prev) => {
        const maxW = Math.max(320, vw - 24);
        const maxH = Math.max(300, vh - 24);
        const w = Math.min(maxW, Math.max(Math.min(MIN_WIDTH, maxW), prev.w));
        const h = Math.min(maxH, Math.max(Math.min(MIN_HEIGHT, maxH), prev.h));
        const x = Math.min(Math.max(12, prev.x), Math.max(12, vw - w - 12));
        const y = Math.min(Math.max(12, prev.y), Math.max(12, vh - h - 12));
        return { x, y, w, h };
      });
    };
    onResize();
    hostWin.addEventListener('resize', onResize);
    return () => hostWin.removeEventListener('resize', onResize);
  }, [hostWin, standalone]);

  // Always open as smartly sized compact window adapting to empty screen space (or uniform size if full)
  const prevOpenRef = useRef(false);
  useEffect(() => {
    if (standalone) return;
    if (isOpen && !prevOpenRef.current) {
      setIsMaximized(false);
      setShowEdgeDetachHint(false);
      setPopupBlockedHint(false);
      setBox(computeSmartDefaultBox());
    } else if (!isOpen) {
      setShowEdgeDetachHint(false);
      setPopupBlockedHint(false);
    }
    prevOpenRef.current = isOpen;
  }, [isOpen, standalone]);

  // Keep external OS window title synced with active module
  useEffect(() => {
    if (!standalone || !hostWin) return;
    try {
      hostWin.document.title = `${mod.title} – Originalquellen – Psychdle`;
    } catch {
      // Ignore if window is closing
    }
  }, [standalone, hostWin, mod.title]);

  // Exit PDF fullscreen first on Escape; support Left/Right arrow keys for fast page flipping
  useEffect(() => {
    if (!effectiveIsOpen || !hostWin) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isMaximized) {
          setIsMaximized(false);
        } else if (!standalone) {
          closePopup();
        }
        return;
      }

      if (activeView !== 'viewer') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase() ?? '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentPage((p) => Math.max(1, p - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const maxPage =
          moduleSources.find((s) => s.id === activeSourceId)?.pageCount ??
          moduleSources[0]?.pageCount ??
          1;
        setCurrentPage((p) => Math.min(maxPage, p + 1));
      }
    };
    hostWin.addEventListener('keydown', onKey);
    return () => hostWin.removeEventListener('keydown', onKey);
  }, [effectiveIsOpen, hostWin, isMaximized, standalone, closePopup, activeView, moduleSources, activeSourceId]);

  // Sync incoming lookup query & detected terms from game trigger (or restored live handoff state)
  useEffect(() => {
    if (!effectiveIsOpen) return;

    if (
      restoredLiveState &&
      restoredLiveState.nonce === lookupNonce &&
      appliedRestoreNonceRef.current !== lookupNonce
    ) {
      const s = restoredLiveState.state;
      appliedRestoreNonceRef.current = lookupNonce;
      preserveLiveStateNonceRef.current = lookupNonce;
      setPinnedTarget(null);
      appliedPinNonceRef.current = null;
      setAvailableTerms(s.availableTerms);
      setSelectedTerms(s.selectedTerms);
      setActiveQuery(s.activeQuery);
      setSearchInput(s.searchInput);
      setSelectedHitIdx(s.selectedHitIdx);
      setActiveSourceId(s.activeSourceId);
      setCurrentPage(Math.max(1, s.currentPage));
      setZoom(Math.max(0.6, Math.min(2.4, s.zoom || 1.0)));
      return;
    }

    if (preserveLiveStateNonceRef.current !== lookupNonce) {
      preserveLiveStateNonceRef.current = null;
    }

    if (lookupSourceId) {
      setPinnedTarget(null);
      appliedPinNonceRef.current = null;
      setAvailableTerms([]);
      setSelectedTerms([]);
      setSearchInput('');
      setActiveQuery('');
      setSelectedHitIdx(0);
      setActiveSourceId(lookupSourceId);
      setCurrentPage(1);
      return;
    }

    const UI_NOISE_RE =
      /^(richtig|falsch|korrekt|nicht\s+ganz|teilweise|leider|super|perfekt|übersehen|lösung|treffer|fehlend|hinweis|tipp|begründung|erklärung|auswertung|weiter|zurück|prüfen|frage|aufgabe|karte|duell|fall|runde|stufe|block|kapitel)\b(\s*\d+(\s*\/\s*\d+)?)?[.!?]*$/i;
    const deduped: string[] = [];
    const seen = new Set<string>();
    for (const raw of lookupTerms) {
      const cleaned = raw
        .replace(/\s+(übersehen|richtig|falsch|lösung|korrekt|gewählt|ausgewählt|treffer|fehlend)$/i, '')
        .replace(/^[:–—·\-•\s]+|[:–—·\-•!?.\s]+$/g, '')
        .trim();
      if (!cleaned || cleaned.length < 2) continue;
      if (UI_NOISE_RE.test(cleaned)) continue;
      if (/^(frage|aufgabe|karte|duell|fall|runde)\s*\d+(\s*\/\s*\d+)?/i.test(cleaned)) continue;
      if (/^\d+\s*\/\s*\d+$/.test(cleaned)) continue;
      const key = normalizeForSearch(cleaned);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      deduped.push(cleaned);
    }

    setAvailableTerms(deduped);
    setSelectedHitIdx(0);

    const hasExplicitPageTarget = Boolean(
      lookupPageTarget &&
        (lookupPageTarget.pageStart || lookupPageTarget.skriptNum || lookupPageTarget.fileHint),
    );

    if (hasExplicitPageTarget && lookupPageTarget) {
      // Pin exact cited Skript PDF & slide page (while keeping keywords active for on-page highlighting)
      setPinnedTarget({ nonce: lookupNonce, target: lookupPageTarget });
      appliedPinNonceRef.current = null;
      setSelectedTerms(deduped.slice(0, 4));
      setSearchInput('');
      setActiveQuery('');
      return;
    }

    setPinnedTarget(null);
    appliedPinNonceRef.current = null;

    if (deduped.length === 0) {
      setSelectedTerms([]);
      setSearchInput(lookupQuery);
      setActiveQuery(lookupQuery);
    } else if (deduped.length <= 3) {
      // Focused single-task lookup: pre-select all detected terms so matching pages open right away
      setSelectedTerms(deduped);
      setSearchInput('');
      setActiveQuery('');
    } else {
      // Multi-term game (e.g. Linien zuordnen with 6–12 items): let the user pick only the terms they actually want to search
      setSelectedTerms([]);
      setSearchInput('');
      setActiveQuery('');
    }
  }, [
    lookupNonce,
    lookupQuery,
    lookupTerms,
    lookupSourceId,
    lookupPageTarget,
    restoredLiveState,
    effectiveIsOpen,
  ]);

  const hasActiveSearchCriteria = Boolean(activeQuery.trim() || selectedTerms.length > 0);

  // Compute ranked search hits across all PDFs/images of the active module
  const searchHits: SourceSearchHit[] = useMemo(
    () => searchModuleSources(moduleSources, activeQuery, selectedTerms, 35),
    [moduleSources, activeQuery, selectedTerms],
  );

  // Auto-jump to top matching source & page whenever search hits or module sources update
  useEffect(() => {
    if (!effectiveIsOpen || activeView !== 'viewer') return;

    if (preserveLiveStateNonceRef.current === lookupNonce) {
      if (moduleSources.length === 0) return;
      if (activeSourceId && moduleSources.some((s) => s.id === activeSourceId)) {
        return;
      }
      preserveLiveStateNonceRef.current = null;
    }

    if (lookupSourceId && !hasActiveSearchCriteria) {
      const exists = moduleSources.some((s) => s.id === lookupSourceId);
      if (exists) {
        setActiveSourceId(lookupSourceId);
        return;
      }
    }

    // Priority 1: Direct cited Skript + exact slide page (e.g. "Skript 1 · S. 66–68")
    if (pinnedTarget) {
      if (appliedPinNonceRef.current === pinnedTarget.nonce) {
        return;
      }
      const matchedSource = findMatchingScriptSource(
        moduleSources,
        pinnedTarget.target,
        selectedTerms,
      );
      if (matchedSource) {
        const exactPage = Math.max(
          1,
          Math.min(pinnedTarget.target.pageStart ?? 1, matchedSource.pageCount),
        );
        appliedPinNonceRef.current = pinnedTarget.nonce;
        setActiveSourceId(matchedSource.id);
        setCurrentPage(exactPage);
        const matchingHitIdx = searchHits.findIndex(
          (h) => h.sourceId === matchedSource.id && h.pageNumber === exactPage,
        );
        setSelectedHitIdx(matchingHitIdx >= 0 ? matchingHitIdx : 0);
        return;
      }
    }

    if (searchHits.length > 0 && hasActiveSearchCriteria) {
      const best = searchHits[0];
      setSelectedHitIdx(0);
      setActiveSourceId(best.sourceId);
      setCurrentPage(best.pageNumber);
    } else if (moduleSources.length > 0) {
      const currentStillExists = moduleSources.some((s) => s.id === activeSourceId);
      if (!currentStillExists) {
        setActiveSourceId(moduleSources[0].id);
        setCurrentPage(1);
      }
    } else {
      setActiveSourceId(null);
      setCurrentPage(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    searchHits,
    activeModuleId,
    activeView,
    effectiveIsOpen,
    hasActiveSearchCriteria,
    pinnedTarget,
    moduleSources,
    lookupNonce,
  ]);

  const activeSourceMeta = useMemo(
    () => moduleSources.find((s) => s.id === activeSourceId) ?? moduleSources[0] ?? null,
    [moduleSources, activeSourceId],
  );

  const hasModuleSources = moduleSources.length > 0;
  const isPdfFullscreen = isMaximized && activeView === 'viewer' && hasModuleSources;
  const [stageSizeTick, setStageSizeTick] = useState(0);

  // Re-render PDF/image crisply whenever the stage dimensions change (e.g. toggling fullscreen or resizing)
  useEffect(() => {
    if (!effectiveIsOpen || activeView !== 'viewer' || !hasModuleSources) return;
    const el = stageRef.current;
    const ObserverCtor =
      (hostWin as (Window & typeof globalThis) | undefined)?.ResizeObserver ??
      (typeof ResizeObserver !== 'undefined' ? ResizeObserver : null);
    if (!el || !ObserverCtor) return;
    let lastW = el.clientWidth;
    let lastH = el.clientHeight;
    let timer: number | null = null;
    const observer = new ObserverCtor(() => {
      const nextW = el.clientWidth;
      const nextH = el.clientHeight;
      if (Math.abs(nextW - lastW) <= 6 && Math.abs(nextH - lastH) <= 6) return;
      lastW = nextW;
      lastH = nextH;
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setStageSizeTick((t) => t + 1);
      }, 60);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [effectiveIsOpen, activeView, hasModuleSources, isPdfFullscreen, hostWin]);

  const activeHit = hasActiveSearchCriteria ? (searchHits[selectedHitIdx] ?? null) : null;

  // Load persisted rotation whenever active source or page changes
  useEffect(() => {
    if (!activeSourceMeta) {
      setPageRotationState(0);
      return;
    }
    const effectivePage = activeSourceMeta.mimeType.includes('pdf') ? currentPage : 1;
    setPageRotationState(getPageRotation(activeSourceMeta.id, effectivePage));
  }, [activeSourceMeta, currentPage]);

  const handleRotate = (delta: -90 | 90) => {
    if (!activeSourceMeta) return;
    const effectivePage = activeSourceMeta.mimeType.includes('pdf') ? currentPage : 1;
    const saved = setPageRotation(activeSourceMeta.id, effectivePage, pageRotation + delta);
    setPageRotationState(saved);
  };

  const handleResetRotation = () => {
    if (!activeSourceMeta) return;
    const effectivePage = activeSourceMeta.mimeType.includes('pdf') ? currentPage : 1;
    const saved = setPageRotation(activeSourceMeta.id, effectivePage, 0);
    setPageRotationState(saved);
  };

  // Cleanup active render task & cached PDF document on unmount
  useEffect(() => {
    return () => {
      renderSeqRef.current += 1;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // Ignore if already settled
        }
        renderTaskRef.current = null;
      }
      renderPromiseRef.current = null;
      if (pdfCacheRef.current) {
        void pdfCacheRef.current.loadingTask.destroy();
        pdfCacheRef.current = null;
      }
    };
  }, []);

  // Wait until any in-flight PDF.js canvas render finishes or cancels cleanly before touching the canvas
  const waitForCanvasLock = useCallback(async (seq: number): Promise<boolean> => {
    while (renderPromiseRef.current) {
      const prevTask = renderTaskRef.current;
      const prevPromise = renderPromiseRef.current;
      if (prevTask) {
        try {
          prevTask.cancel();
        } catch {
          // Ignore if already finished/cancelled
        }
      }
      try {
        await prevPromise;
      } catch {
        // Expected RenderingCancelledException or aborted render
      }
      if (renderTaskRef.current === prevTask) {
        renderTaskRef.current = null;
      }
      if (renderPromiseRef.current === prevPromise) {
        renderPromiseRef.current = null;
      }
      if (seq !== renderSeqRef.current) {
        return false;
      }
    }
    return seq === renderSeqRef.current;
  }, []);

  // Render active PDF page (with crisp Retina DPI, saved rotation + amber highlight boxes) or standalone rotated image onto canvas
  const renderCurrentPage = useCallback(async () => {
    if (!effectiveIsOpen || activeView !== 'viewer' || !activeSourceMeta) return;
    const seq = ++renderSeqRef.current;

    // Immediately signal cancellation of any running PDF.js render task
    if (renderTaskRef.current) {
      try {
        renderTaskRef.current.cancel();
      } catch {
        // Ignore if already finished/cancelled
      }
    }

    setIsRendering(true);
    setRenderError(null);

    try {
      const record = await getSourceRecord(activeSourceMeta.id);
      if (seq !== renderSeqRef.current) return;
      if (!record) {
        setRenderError('Die lokale Datei konnte nicht mehr gefunden werden.');
        setIsRendering(false);
        return;
      }

      // Standalone diagram image source rendered crisply on Retina canvas with persistent rotation
      if (!record.mimeType.includes('pdf')) {
        const url = URL.createObjectURL(record.blob);
        try {
          const img = await new Promise<HTMLImageElement>((resolve, reject) => {
            const el = new Image();
            el.onload = () => resolve(el);
            el.onerror = () => reject(new Error('Bild konnte nicht geladen werden.'));
            el.src = url;
          });
          if (seq !== renderSeqRef.current) return;

          // Ensure no lingering PDF.js render owns the shared canvas before drawing the image
          if (!(await waitForCanvasLock(seq))) return;

          const canvas = canvasRef.current;
          if (!canvas) {
            setIsRendering(false);
            return;
          }

          const isQuarterTurn = pageRotation === 90 || pageRotation === 270;
          const naturalW = Math.max(1, img.naturalWidth);
          const naturalH = Math.max(1, img.naturalHeight);
          const rotatedBaseW = isQuarterTurn ? naturalH : naturalW;
          const rotatedBaseH = isQuarterTurn ? naturalW : naturalH;

          const stagePad = isPdfFullscreen ? 16 : 28;
          const stageWidth = Math.max(300, (stageRef.current?.clientWidth ?? 580) - stagePad);
          const stageHeight = Math.max(260, (stageRef.current?.clientHeight ?? 580) - stagePad);
          const isLandscape = rotatedBaseW > rotatedBaseH;
          const fitScale =
            isPdfFullscreen || standalone
              ? isLandscape
                ? Math.min(stageWidth / rotatedBaseW, stageHeight / rotatedBaseH)
                : Math.min(stageWidth, 1480) / rotatedBaseW
              : Math.min(stageWidth, 1080) / rotatedBaseW;
          const finalScale = Math.max(0.2, Math.min(3.5, fitScale * zoom));
          const displayW = Math.max(1, Math.floor(rotatedBaseW * finalScale));
          const displayH = Math.max(1, Math.floor(rotatedBaseH * finalScale));

          const dpr = Math.min((hostWin?.devicePixelRatio ?? window.devicePixelRatio) || 1, 2.25);
          canvas.width = Math.floor(displayW * dpr);
          canvas.height = Math.floor(displayH * dpr);
          canvas.style.width = `${displayW}px`;
          canvas.style.height = `${displayH}px`;
          setCanvasDims({ width: displayW, height: displayH });
          setHighlightBoxes([]);

          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, displayW, displayH);
            ctx.save();
            ctx.translate(displayW / 2, displayH / 2);
            ctx.rotate((pageRotation * Math.PI) / 180);
            const drawW = isQuarterTurn ? displayH : displayW;
            const drawH = isQuarterTurn ? displayW : displayH;
            ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
            ctx.restore();
          }
          setIsRendering(false);
          return;
        } finally {
          URL.revokeObjectURL(url);
        }
      }

      // Reuse cached PDFDocumentProxy for fast page flipping inside same PDF
      let pdfDoc: PDFDocumentProxy;
      if (pdfCacheRef.current && pdfCacheRef.current.sourceId === record.id) {
        pdfDoc = pdfCacheRef.current.doc;
      } else {
        if (pdfCacheRef.current) {
          // Ensure active render on previous PDF settles before destroying its document
          if (!(await waitForCanvasLock(seq))) return;
          void pdfCacheRef.current.loadingTask.destroy();
          pdfCacheRef.current = null;
        }
        const buf = await record.blob.arrayBuffer();
        if (seq !== renderSeqRef.current) return;
        const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buf) });
        pdfDoc = await loadingTask.promise;
        if (seq !== renderSeqRef.current) {
          void loadingTask.destroy();
          return;
        }
        pdfCacheRef.current = { sourceId: record.id, doc: pdfDoc, loadingTask };
      }

      const clampedPage = Math.max(1, Math.min(currentPage, pdfDoc.numPages));
      const page = await pdfDoc.getPage(clampedPage);
      if (seq !== renderSeqRef.current) return;

      // Guarantee exclusive canvas ownership: wait for any prior PDF.js render() to cancel/finish
      if (!(await waitForCanvasLock(seq))) return;

      const stagePad = isPdfFullscreen ? 16 : 28;
      const stageWidth = Math.max(300, (stageRef.current?.clientWidth ?? 580) - stagePad);
      const stageHeight = Math.max(260, (stageRef.current?.clientHeight ?? 580) - stagePad);
      const totalRotation = (((page.rotate || 0) + pageRotation) % 360 + 360) % 360;
      const baseViewport = page.getViewport({ scale: 1, rotation: totalRotation });
      const isLandscape = baseViewport.width > baseViewport.height;
      const fitScale =
        isPdfFullscreen || standalone
          ? isLandscape
            ? Math.min(stageWidth / baseViewport.width, stageHeight / baseViewport.height)
            : Math.min(stageWidth, 1480) / baseViewport.width
          : Math.min(stageWidth, 1080) / baseViewport.width;
      const finalScale = Math.max(0.45, Math.min(3.2, fitScale * zoom));
      const viewport = page.getViewport({ scale: finalScale, rotation: totalRotation });

      const canvas = canvasRef.current;
      if (!canvas) {
        setIsRendering(false);
        return;
      }

      const dpr = Math.min((hostWin?.devicePixelRatio ?? window.devicePixelRatio) || 1, 2.25);
      const pixelW = Math.max(1, Math.floor(viewport.width * dpr));
      const pixelH = Math.max(1, Math.floor(viewport.height * dpr));
      canvas.width = pixelW;
      canvas.height = pixelH;
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      setCanvasDims({ width: Math.floor(viewport.width), height: Math.floor(viewport.height) });

      const visibleCtx = canvas.getContext('2d');
      if (!visibleCtx) {
        setIsRendering(false);
        return;
      }

      // CRITICAL for external OS windows: PDF.js registers embedded PDF FontFaces in the main
      // window's document.fonts. Rendering onto an offscreen canvas owned by the main document
      // and blitting the crisp Retina bitmap to the external window canvas guarantees 100% of
      // embedded PDF fonts render cleanly (zero tofu boxes [][][]).
      const useMainDocumentBuffer = canvas.ownerDocument !== document;
      let renderTargetCanvas: HTMLCanvasElement = canvas;
      let renderCtx: CanvasRenderingContext2D = visibleCtx;

      if (useMainDocumentBuffer) {
        const bufferCanvas = document.createElement('canvas');
        bufferCanvas.width = pixelW;
        bufferCanvas.height = pixelH;
        const bufferCtx = bufferCanvas.getContext('2d');
        if (bufferCtx) {
          renderTargetCanvas = bufferCanvas;
          renderCtx = bufferCtx;
        }
      }

      renderCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderCtx.clearRect(0, 0, viewport.width, viewport.height);

      const renderTask = page.render({
        canvasContext: renderCtx,
        viewport,
        canvas: renderTargetCanvas,
      });
      renderTaskRef.current = renderTask;
      renderPromiseRef.current = renderTask.promise;

      try {
        await renderTask.promise;
      } finally {
        if (renderTaskRef.current === renderTask) {
          renderTaskRef.current = null;
        }
        if (renderPromiseRef.current === renderTask.promise) {
          renderPromiseRef.current = null;
        }
      }
      if (seq !== renderSeqRef.current) return;

      if (useMainDocumentBuffer && renderTargetCanvas !== canvas) {
        visibleCtx.setTransform(1, 0, 0, 1, 0, 0);
        visibleCtx.clearRect(0, 0, pixelW, pixelH);
        visibleCtx.drawImage(renderTargetCanvas, 0, 0);
      }

      // Compute exact highlight boxes on this rendered PDF page for matched / selected terms
      const termsToHighlight = Array.from(
        new Set(
          [
            ...(activeHit &&
            activeHit.sourceId === record.id &&
            activeHit.pageNumber === clampedPage
              ? activeHit.matchedTerms
              : []),
            ...selectedTerms.flatMap((t) =>
              normalizeForSearch(t)
                .split(/[^a-z0-9äöü.]+/i)
                .filter((part) => part.length >= 3),
            ),
            ...normalizeForSearch(activeQuery)
              .split(/[^a-z0-9äöü.]+/i)
              .filter((t) => t.length >= 3),
          ]
            .map((t) => normalizeForSearch(t))
            .filter((t) => t.length >= 3),
        ),
      );

      if (termsToHighlight.length > 0) {
        const textContent = await page.getTextContent();
        if (seq !== renderSeqRef.current) return;

        const boxes: HighlightBox[] = [];
        for (const rawItem of textContent.items) {
          if (!('str' in rawItem) || !rawItem.str.trim()) continue;
          const itemNorm = normalizeForSearch(rawItem.str);
          if (!itemNorm) continue;

          const matched = termsToHighlight.some((term) => itemNorm.includes(term));
          if (!matched) continue;

          const tx = pdfjsLib.Util.transform(viewport.transform, rawItem.transform);
          const fontHeight = Math.hypot(tx[2], tx[3]) || Math.abs(tx[0]) || 12;
          const itemWidth = Math.max(12, (rawItem.width || 0) * viewport.scale);
          const left = tx[4];
          const top = tx[5] - fontHeight * 0.88;

          boxes.push({
            left: Math.max(0, left - 2),
            top: Math.max(0, top - 1),
            width: itemWidth + 4,
            height: fontHeight * 1.18,
          });
        }
        setHighlightBoxes(boxes.slice(0, 60));
      } else {
        setHighlightBoxes([]);
      }
    } catch (err) {
      const errName = (err as { name?: string } | null)?.name ?? '';
      const errMsg = err instanceof Error ? err.message : String(err ?? '');
      if (
        seq !== renderSeqRef.current ||
        errName === 'RenderingCancelledException' ||
        /RenderingCancelled|cancelled/i.test(errMsg)
      ) {
        return;
      }
      if (/same canvas during multiple render/i.test(errMsg)) {
        // Recover silently on next animation frame if an external canvas lock raced
        window.requestAnimationFrame(() => {
          if (seq === renderSeqRef.current) {
            setStageSizeTick((t) => t + 1);
          }
        });
        return;
      }
      setRenderError(
        err instanceof Error ? err.message : 'PDF-Seite konnte nicht gerendert werden.',
      );
    } finally {
      if (seq === renderSeqRef.current) {
        setIsRendering(false);
      }
    }
  }, [
    effectiveIsOpen,
    activeView,
    activeSourceMeta,
    currentPage,
    zoom,
    pageRotation,
    activeHit,
    activeQuery,
    selectedTerms,
    isPdfFullscreen,
    standalone,
    waitForCanvasLock,
    hostWin,
  ]);

  useEffect(() => {
    void renderCurrentPage();
    return () => {
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch {
          // Ignore if already settled
        }
      }
    };
  }, [renderCurrentPage, isMaximized, stageSizeTick]);

  // Pointer drag & resize handlers
  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (standalone || !isDesktop || isMaximized) return;
    if ((e.target as HTMLElement).closest('button, a, input, select')) return;
    e.preventDefault();
    dragOriginRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      startX: box.x,
      startY: box.y,
      startW: box.w,
      startH: box.h,
    };
    setInteractionMode('drag');
  };

  const startResize = (e: React.PointerEvent<HTMLDivElement>) => {
    if (standalone || !isDesktop || isMaximized) return;
    e.preventDefault();
    e.stopPropagation();
    dragOriginRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      startX: box.x,
      startY: box.y,
      startW: box.w,
      startH: box.h,
    };
    setInteractionMode('resize');
  };

  useEffect(() => {
    if (interactionMode === 'none') return;

    const onMove = (e: PointerEvent) => {
      const origin = dragOriginRef.current;
      if (!origin) return;
      const dx = e.clientX - origin.pointerX;
      const dy = e.clientY - origin.pointerY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (interactionMode === 'drag') {
        const rawX = origin.startX + dx;
        const rawY = origin.startY + dy;
        const nextX = Math.min(Math.max(8, rawX), Math.max(8, vw - origin.startW - 8));
        const nextY = Math.min(Math.max(8, rawY), Math.max(8, vh - 56));
        setBox((prev) => ({ ...prev, x: nextX, y: nextY }));
        if (rawX < -18 || rawX > vw - origin.startW + 18 || rawY < -14) {
          setShowEdgeDetachHint(true);
        }
      } else if (interactionMode === 'resize') {
        const nextW = Math.min(vw - origin.startX - 8, Math.max(MIN_WIDTH, origin.startW + dx));
        const nextH = Math.min(vh - origin.startY - 8, Math.max(MIN_HEIGHT, origin.startH + dy));
        setBox((prev) => ({ ...prev, w: nextW, h: nextH }));
      }
    };

    const onUp = () => {
      dragOriginRef.current = null;
      setInteractionMode('none');
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [interactionMode]);

  const buildCurrentLiveState = (): SourceWindowLiveState => ({
    activeSourceId: activeSourceMeta?.id ?? activeSourceId,
    currentPage,
    availableTerms,
    selectedTerms,
    activeQuery,
    searchInput,
    zoom,
    selectedHitIdx,
  });

  const handleDetachClick = () => {
    setShowEdgeDetachHint(false);
    const opened = openExternalWindow(buildCurrentLiveState());
    if (!opened) {
      setPopupBlockedHint(true);
    } else {
      setPopupBlockedHint(false);
    }
  };

  const handleRedockClick = () => {
    redockExternalWindow(buildCurrentLiveState());
  };

  const jumpToHit = (index: number) => {
    const hit = searchHits[index];
    if (!hit) return;
    preserveLiveStateNonceRef.current = null;
    setPinnedTarget(null);
    appliedPinNonceRef.current = null;
    setSelectedHitIdx(index);
    setActiveSourceId(hit.sourceId);
    setCurrentPage(hit.pageNumber);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    preserveLiveStateNonceRef.current = null;
    setPinnedTarget(null);
    appliedPinNonceRef.current = null;
    const cleaned = searchInput.trim();
    setActiveQuery(cleaned);
    setSelectedHitIdx(0);
  };

  const toggleTerm = (term: string) => {
    preserveLiveStateNonceRef.current = null;
    setPinnedTarget(null);
    appliedPinNonceRef.current = null;
    setSelectedTerms((prev) => {
      const exists = prev.includes(term);
      return exists ? prev.filter((t) => t !== term) : [...prev, term];
    });
    setSelectedHitIdx(0);
  };

  const selectAllTerms = () => {
    preserveLiveStateNonceRef.current = null;
    setPinnedTarget(null);
    appliedPinNonceRef.current = null;
    setSelectedTerms(availableTerms);
    setSelectedHitIdx(0);
  };

  const clearSelectedTerms = () => {
    preserveLiveStateNonceRef.current = null;
    setPinnedTarget(null);
    appliedPinNonceRef.current = null;
    setSelectedTerms([]);
    setSelectedHitIdx(0);
  };

  const handleGoToModuleUploadTab = () => {
    if (standalone) {
      setActiveView('manage');
      return;
    }
    requestOverviewSourcesTab(activeModuleId);
    navigate(mod.route);
  };

  if (!effectiveIsOpen) return null;

  const isPdfActive = activeSourceMeta?.mimeType.includes('pdf') ?? false;
  const pageCount = activeSourceMeta?.pageCount ?? 1;
  const currentPageHasNoText =
    isPdfActive &&
    activeSourceMeta &&
    !(activeSourceMeta.pagesText[currentPage - 1] || '').trim();

  const effectiveWidth = standalone || isMaximized ? viewportWidth : box.w;
  const windowStyle: React.CSSProperties =
    standalone || isMaximized
      ? { inset: 0 }
      : !isDesktop
        ? { inset: '8px 8px 64px 8px' }
        : { left: box.x, top: box.y, width: box.w, height: box.h };

  return (
    <>
      {/* Transparent drag/resize shield so iframes underneath never steal pointer events */}
      {interactionMode !== 'none' ? (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-[55] ${
            interactionMode === 'drag' ? 'cursor-grabbing' : 'cursor-nwse-resize'
          }`}
        />
      ) : null}

      {/* Mobile backdrop (only in compact mode) */}
      {!standalone && !isDesktop && !isMaximized ? (
        <div
          aria-hidden="true"
          onClick={closePopup}
          className="fixed inset-0 z-[54] bg-slate-900/35 backdrop-blur-[2px]"
        />
      ) : null}

      <aside
        role={standalone ? 'main' : 'dialog'}
        aria-label={`Originalquellen – ${mod.title}`}
        style={windowStyle}
        className={`fixed flex flex-col overflow-hidden bg-white ${
          standalone
            ? 'z-10 rounded-none border-0 shadow-none'
            : isMaximized
              ? 'z-[80] rounded-none border-0 shadow-none'
              : 'z-[60] rounded-2xl border border-slate-200 shadow-[0_24px_60px_rgba(15,23,42,0.22)]'
        }`}
      >
        {/* Draggable Top Bar (hidden in pure PDF fullscreen so only the PDF fills the screen) */}
        {!isPdfFullscreen ? (
        <div
          onPointerDown={startDrag}
          className={`flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/95 px-3.5 py-2.5 select-none ${
            !standalone && isDesktop && !isMaximized ? 'cursor-grab active:cursor-grabbing' : ''
          }`}
        >
          <div className="flex min-w-0 items-center gap-2">
            {!standalone && isDesktop && !isMaximized ? (
              <GripHorizontal className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            ) : null}
            <span className="text-base leading-none shrink-0" aria-hidden="true">
              {mod.emoji}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                {standalone ? (
                  <select
                    aria-label="Modul wählen"
                    value={activeModuleId}
                    onChange={(e) => {
                      preserveLiveStateNonceRef.current = null;
                      setActiveModuleId(e.target.value as ModuleId);
                    }}
                    className="max-w-[180px] truncate rounded-md border border-slate-200 bg-white px-2 py-0.5 text-xs font-bold text-slate-900 focus:border-[#005A9C] focus:outline-none cursor-pointer"
                  >
                    {MODULES.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.title}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className="truncate">{mod.title}</span>
                )}
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="truncate font-semibold text-[#005A9C]">Originalquellen</span>
              </div>
              {lookupTitle && activeView === 'viewer' ? (
                <p className="truncate text-[11px] text-slate-500">{lookupTitle}</p>
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {/* Segmented Mode Switch: Viewer vs. Sources Manager */}
            <div className="flex items-center rounded-lg bg-slate-200/70 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setActiveView('viewer')}
                className={`rounded-md px-2.5 py-1 transition-colors whitespace-nowrap cursor-pointer ${
                  activeView === 'viewer'
                    ? 'bg-white text-[#005A9C] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Durchsuchen
              </button>
              <button
                type="button"
                onClick={() => setActiveView('manage')}
                className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 transition-colors whitespace-nowrap cursor-pointer ${
                  activeView === 'manage'
                    ? 'bg-white text-[#005A9C] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Quellen</span>
                <span className="font-mono-num text-[11px] opacity-80">
                  ({moduleSources.length})
                </span>
              </button>
            </div>

            {standalone ? (
              <button
                type="button"
                onClick={handleRedockClick}
                aria-label="Zurück ins Hauptfenster andocken"
                title="Wieder im Hauptfenster anzeigen"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#005A9C]/40 hover:bg-[#EBF4FB] hover:text-[#005A9C] cursor-pointer"
              >
                <PanelBottomOpen className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Ins Hauptfenster</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleDetachClick}
                aria-label="In eigenem Fenster öffnen für zweiten Bildschirm"
                title="In eigenem Fenster öffnen (frei auf 2. Bildschirm ziehen – alle Quellen & Fragen synchronisieren live)"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#005A9C]/40 hover:bg-[#EBF4FB] hover:text-[#005A9C] cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Externes Fenster</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsMaximized((v) => !v)}
              aria-label={isMaximized ? 'Zurück zur normalen Ansicht' : 'PDF im Vollbild öffnen'}
              title={isMaximized ? 'Zurück zur normalen Ansicht' : 'PDF im Vollbild öffnen'}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
            >
              {isMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>

            {!standalone ? (
              <button
                type="button"
                onClick={closePopup}
                aria-label="Popup schliessen"
                title="Schliessen (Esc)"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>
        ) : null}

        {/* Popup-Blocker Notice (if browser blocked window.open) */}
        {popupBlockedHint && !standalone && !isPdfFullscreen ? (
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-900">
            <span>
              Dein Browser hat das neue Fenster blockiert. Bitte erlaube Popups für diese Seite in
              der Adressleiste und klicke nochmals auf «Externes Fenster».
            </span>
            <button
              type="button"
              onClick={() => setPopupBlockedHint(false)}
              aria-label="Hinweis schliessen"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-amber-700 hover:bg-amber-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : null}

        {/* Edge-Drag Helper Banner: appears when user tries dragging the popup past the screen edge */}
        {showEdgeDetachHint && !popupBlockedHint && !standalone && !isPdfFullscreen ? (
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#005A9C]/20 bg-[#EBF4FB] px-3.5 py-2 text-xs text-slate-800">
            <div className="flex min-w-0 items-center gap-2">
              <MonitorUp className="h-4 w-4 shrink-0 text-[#005A9C]" aria-hidden="true" />
              <span>
                Für deinen zweiten Bildschirm öffne die Originalquellen als eigenes Fenster – alle
                Quellen und neuen Fragen laufen dort live mit.
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={handleDetachClick}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#005A9C] px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#004377] cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Externes Fenster öffnen</span>
              </button>
              <button
                type="button"
                onClick={() => setShowEdgeDetachHint(false)}
                aria-label="Hinweis schliessen"
                className="flex h-6 w-6 items-center justify-center rounded-md text-slate-500 hover:bg-white/70 hover:text-slate-800 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : null}

        {/* BODY: VIEWER MODE */}
        {activeView === 'viewer' ? (
          moduleSources.length === 0 ? (
            /* Clickable Empty-State Notice redirecting directly to the Module Overview Upload Tab */
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <div className="mx-auto w-full max-w-md">
                <button
                  type="button"
                  onClick={handleGoToModuleUploadTab}
                  className="group w-full rounded-2xl border-2 border-dashed border-[#005A9C]/35 bg-[#EBF4FB]/60 p-6 text-center transition-all hover:border-[#005A9C] hover:bg-[#EBF4FB] cursor-pointer"
                >
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#005A9C] shadow-xs">
                    <Upload className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    Keine Originalquellen für {mod.title} hochgeladen
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Klicke hier, um direkt zum Reiter{' '}
                    <span className="font-semibold text-slate-900">
                      «Originalquellen hochladen»
                    </span>{' '}
                    in der {mod.title}-Übersicht zu wechseln und deine PDFs, Bilder, Ordner oder
                    ZIP-Archive hinzuzufügen.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#005A9C] px-4 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#004377]">
                    <FolderOpen className="h-3.5 w-3.5" />
                    <span>Zu «Originalquellen hochladen» wechseln</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </button>

                {availableTerms.length > 0 ? (
                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left">
                    <p className="text-[11px] font-semibold text-slate-500">
                      Erkannte Begriffe aus dieser Aufgabe ({availableTerms.length}):
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-700">
                      {availableTerms.join(' · ')}
                    </p>
                  </div>
                ) : null}

                <p className="mt-4 text-[11px] text-slate-500">
                  Privat &amp; lokal: Deine Dateien bleiben ausschliesslich in deinem Browser gespeichert.
                </p>
              </div>
            </div>
          ) : (
            <div className="relative flex min-h-0 flex-1 flex-col">
              {/* Search Box & Interactive Selectable Concept Chips (only in compact window) */}
              {!isPdfFullscreen ? (
              <div
                className={`shrink-0 border-b border-slate-200 bg-white px-3.5 py-2 ${
                  isDesktop && effectiveWidth >= 860 && availableTerms.length > 0
                    ? 'flex items-start gap-3'
                    : ''
                }`}
              >
                <form
                  onSubmit={handleSearchSubmit}
                  className={`flex items-center gap-2 ${
                    isDesktop && effectiveWidth >= 860 && availableTerms.length > 0
                      ? 'w-[340px] shrink-0 pt-0.5'
                      : ''
                  }`}
                >
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder={`Eigenen Suchbegriff eingeben (in ${moduleSources.length} ${moduleSources.length === 1 ? 'Quelle' : 'Quellen'})…`}
                      className="h-9 w-full rounded-lg border border-slate-300 bg-white pr-8 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#005A9C] focus:ring-2 focus:ring-[#005A9C]/15 focus:outline-none"
                    />
                    {searchInput ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchInput('');
                          setActiveQuery('');
                        }}
                        aria-label="Suchfeld leeren"
                        className="absolute top-1/2 right-2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    ) : null}
                  </div>
                  <button
                    type="submit"
                    className="h-9 shrink-0 rounded-lg bg-[#005A9C] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#004377] cursor-pointer"
                  >
                    Suchen
                  </button>
                </form>

                {/* Selectable Concept Chips: choose exactly which terms from the current game to search */}
                {availableTerms.length > 0 ? (
                  <div
                    className={`rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 ${
                      isDesktop && effectiveWidth >= 860 ? 'min-w-0 flex-1' : 'mt-2'
                    }`}
                  >
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-slate-700">
                        Begriffe aus dieser Aufgabe auswählen{' '}
                        <span className="font-mono-num font-medium text-slate-500">
                          ({selectedTerms.length}/{availableTerms.length} aktiv)
                        </span>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={selectAllTerms}
                          disabled={selectedTerms.length === availableTerms.length}
                          className="font-semibold text-[#005A9C] hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer"
                        >
                          Alle
                        </button>
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={clearSelectedTerms}
                          disabled={selectedTerms.length === 0}
                          className="font-semibold text-slate-600 hover:text-slate-900 hover:underline disabled:text-slate-400 disabled:no-underline cursor-pointer"
                        >
                          Keine
                        </button>
                      </div>
                    </div>

                    <div className="flex max-h-24 flex-wrap gap-1.5 overflow-y-auto pr-0.5">
                      {availableTerms.map((term) => {
                        const isSelected = selectedTerms.includes(term);
                        return (
                          <button
                            key={term}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => toggleTerm(term)}
                            className={`inline-flex max-w-full items-center gap-1 rounded-lg border px-2 py-1 text-left text-[11px] font-medium transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[#005A9C] bg-[#005A9C] text-white shadow-2xs'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-[#005A9C]/50 hover:text-[#005A9C]'
                            }`}
                          >
                            {isSelected ? (
                              <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                            ) : null}
                            <span className="truncate">{term}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedTerms.length === 0 && !activeQuery.trim() ? (
                      <p className="mt-1.5 text-[11px] text-[#005A9C]">
                        Klicke einen oder mehrere Begriffe an, die du in deinen Originalquellen
                        suchen möchtest.
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>
              ) : null}

              {/* Compact Source + Hit + Page + Zoom Toolbar (only in compact window) */}
              {!isPdfFullscreen ? (
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/90 px-3.5 py-2 text-xs">
                {/* File Selector & Hit Stepper */}
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  {moduleSources.length > 1 ? (
                    <select
                      aria-label="Quelle auswählen"
                      value={activeSourceMeta?.id ?? ''}
                      onChange={(e) => {
                        setActiveSourceId(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="h-8 max-w-[190px] truncate rounded-lg border border-slate-300 bg-white px-2 text-xs font-medium text-slate-800 focus:border-[#005A9C] focus:outline-none"
                    >
                      {moduleSources.map((src) => (
                        <option key={src.id} value={src.id}>
                          {src.name}
                        </option>
                      ))}
                    </select>
                  ) : activeSourceMeta ? (
                    <span
                      title={activeSourceMeta.name}
                      className="max-w-[180px] truncate font-medium text-slate-700"
                    >
                      {activeSourceMeta.name}
                    </span>
                  ) : null}

                  {/* Hit navigation */}
                  {hasActiveSearchCriteria ? (
                    searchHits.length > 0 ? (
                      <div className="flex items-center gap-1 border-l border-slate-200 pl-2">
                        <button
                          type="button"
                          disabled={selectedHitIdx <= 0}
                          onClick={() => jumpToHit(selectedHitIdx - 1)}
                          aria-label="Vorheriger Treffer"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowHitsDrawer((v) => !v)}
                          title="Alle Trefferseiten anzeigen"
                          className="h-7 rounded-md border border-amber-300 bg-amber-50 px-2 font-mono-num text-[11px] font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap cursor-pointer"
                        >
                          Treffer {selectedHitIdx + 1}/{searchHits.length}
                        </button>
                        <button
                          type="button"
                          disabled={selectedHitIdx >= searchHits.length - 1}
                          onClick={() => jumpToHit(selectedHitIdx + 1)}
                          aria-label="Nächster Treffer"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span className="border-l border-slate-200 pl-2 text-[11px] font-medium text-slate-500">
                        Kein exakter Texttreffer – frei blättern
                      </span>
                    )
                  ) : null}
                </div>

                {/* Page Stepper & Zoom Controls */}
                <div className="flex items-center gap-1.5">
                  {isPdfActive ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={currentPage <= 1}
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        aria-label="Vorherige Seite"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[60px] text-center font-mono-num text-[11px] font-semibold text-slate-700">
                        S. {currentPage}/{pageCount}
                      </span>
                      <button
                        type="button"
                        disabled={currentPage >= pageCount}
                        onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))}
                        aria-label="Nächste Seite"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : null}

                  <div className="flex items-center gap-0.5 border-l border-slate-200 pl-1.5">
                    <button
                      type="button"
                      onClick={() => handleRotate(-90)}
                      aria-label="90° nach links drehen"
                      title="90° nach links drehen (bleibt gespeichert)"
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRotate(90)}
                      aria-label="90° nach rechts drehen"
                      title="90° nach rechts drehen (bleibt gespeichert)"
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                    </button>
                    {pageRotation !== 0 ? (
                      <button
                        type="button"
                        onClick={handleResetRotation}
                        title="Gespeicherte Drehung (klicken zum Zurücksetzen auf 0°)"
                        className="h-7 rounded-md border border-[#005A9C]/30 bg-[#005A9C]/8 px-1.5 font-mono-num text-[11px] font-semibold text-[#005A9C] hover:bg-[#005A9C]/15 cursor-pointer"
                      >
                        {pageRotation}°
                      </button>
                    ) : null}
                  </div>

                  <div className="flex items-center gap-0.5 border-l border-slate-200 pl-1.5">
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(0.6, Math.round((z - 0.15) * 100) / 100))}
                      aria-label="Verkleinern"
                      title="Verkleinern"
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom(1.0)}
                      title="Auf Fensterbreite zurücksetzen"
                      className="h-7 min-w-[42px] rounded-md px-1 font-mono-num text-[11px] font-semibold text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                    >
                      {Math.round(zoom * 100)}%
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(2.4, Math.round((z + 0.15) * 100) / 100))}
                      aria-label="Vergrössern"
                      title="Vergrössern"
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
              ) : null}

              {/* Optional Collapsible Hits List Strip (only in compact window) */}
              {!isPdfFullscreen && showHitsDrawer && hasActiveSearchCriteria && searchHits.length > 0 ? (
                <div className="max-h-40 shrink-0 overflow-y-auto border-b border-slate-200 bg-slate-50 px-3 py-2">
                  <div className="flex flex-col gap-1.5">
                    {searchHits.map((hit, idx) => {
                      const active = idx === selectedHitIdx;
                      const tierBadge =
                        hit.priorityTier === 3
                          ? 'Skript · Grafik'
                          : hit.priorityTier === 2
                            ? 'Skript'
                            : 'Lehrbuch';
                      return (
                        <button
                          key={`${hit.sourceId}-${hit.pageNumber}`}
                          type="button"
                          onClick={() => {
                            jumpToHit(idx);
                            setShowHitsDrawer(false);
                          }}
                          className={`w-full rounded-lg border px-2.5 py-1.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#005A9C] bg-[#005A9C]/8'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-900">
                            <span className="truncate">{hit.sourceName}</span>
                            <span className="flex shrink-0 items-center gap-1.5">
                              <span
                                className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                  hit.priorityTier === 3
                                    ? 'bg-[#005A9C]/12 text-[#005A9C]'
                                    : hit.priorityTier === 2
                                      ? 'bg-slate-100 text-slate-700'
                                      : 'bg-amber-50 text-amber-800'
                                }`}
                              >
                                {tierBadge}
                              </span>
                              <span className="font-mono-num text-[#005A9C]">
                                Seite {hit.pageNumber}
                              </span>
                            </span>
                          </div>
                          <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-600">
                            {hit.excerpt}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {/* Floating Top-Right & Bottom-Center Minimal Controls in Pure PDF Fullscreen */}
              {isPdfFullscreen ? (
                <>
                  <div className="fixed top-3 right-3 z-20 flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/92 p-1 shadow-lg backdrop-blur-md">
                    {!standalone ? (
                      <button
                        type="button"
                        onClick={handleDetachClick}
                        aria-label="In eigenem Fenster öffnen für zweiten Bildschirm"
                        title="In eigenem Fenster öffnen (für 2. Bildschirm)"
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#005A9C] cursor-pointer"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Externes Fenster</span>
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setIsMaximized(false)}
                      aria-label="Zurück zur normalen Ansicht (Suche & Begriffe)"
                      title="Zurück zur normalen Ansicht (Esc)"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#005A9C] cursor-pointer"
                    >
                      <Minimize2 className="h-3.5 w-3.5" />
                      <span>Verkleinern</span>
                    </button>
                    {!standalone ? (
                      <button
                        type="button"
                        onClick={closePopup}
                        aria-label="Popup schliessen"
                        title="Schliessen"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    ) : null}
                  </div>

                  <div className="fixed bottom-3 left-1/2 z-20 flex max-w-[calc(100vw-24px)] -translate-x-1/2 flex-wrap items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white/92 px-2.5 py-1.5 text-xs shadow-lg backdrop-blur-md">
                    {hasActiveSearchCriteria && searchHits.length > 0 ? (
                      <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
                        <button
                          type="button"
                          disabled={selectedHitIdx <= 0}
                          onClick={() => jumpToHit(selectedHitIdx - 1)}
                          aria-label="Vorheriger Treffer"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-1 font-mono-num text-[11px] font-semibold text-amber-900 whitespace-nowrap">
                          Treffer {selectedHitIdx + 1}/{searchHits.length}
                        </span>
                        <button
                          type="button"
                          disabled={selectedHitIdx >= searchHits.length - 1}
                          onClick={() => jumpToHit(selectedHitIdx + 1)}
                          aria-label="Nächster Treffer"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : null}

                    {isPdfActive ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={currentPage <= 1}
                          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                          aria-label="Vorherige Seite"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[60px] text-center font-mono-num text-[11px] font-semibold text-slate-700">
                          S. {currentPage}/{pageCount}
                        </span>
                        <button
                          type="button"
                          disabled={currentPage >= pageCount}
                          onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))}
                          aria-label="Nächste Seite"
                          className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : null}

                    <div className="flex items-center gap-0.5 border-l border-slate-200 pl-1.5">
                      <button
                        type="button"
                        onClick={() => handleRotate(-90)}
                        aria-label="90° nach links drehen"
                        title="90° nach links drehen"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRotate(90)}
                        aria-label="90° nach rechts drehen"
                        title="90° nach rechts drehen"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        <RotateCw className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-0.5 border-l border-slate-200 pl-1.5">
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.max(0.6, Math.round((z - 0.15) * 100) / 100))}
                        aria-label="Verkleinern"
                        title="Verkleinern"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        <ZoomOut className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setZoom(1.0)}
                        title="Auf Vollbild zurücksetzen"
                        className="h-7 min-w-[42px] rounded-md px-1 font-mono-num text-[11px] font-semibold text-slate-700 hover:bg-slate-200/70 cursor-pointer"
                      >
                        {Math.round(zoom * 100)}%
                      </button>
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.min(2.4, Math.round((z + 0.15) * 100) / 100))}
                        aria-label="Vergrössern"
                        title="Vergrössern"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </>
              ) : null}

              {/* Main Rendered PDF / Original Diagram Stage */}
              <div
                ref={stageRef}
                className={`relative flex-1 overflow-auto bg-slate-100/90 ${
                  isPdfFullscreen ? 'p-2 pb-16' : 'p-3.5'
                }`}
              >
                {!isPdfFullscreen && currentPageHasNoText ? (
                  <div className="mb-2.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-600">
                    Hinweis: Diese Seite enthält keinen maschinenlesbaren Text (z. B. reine Grafik oder Scan) – sie wird aber vollständig als Originalbild angezeigt.
                  </div>
                ) : null}

                {renderError ? (
                  <div className="mx-auto max-w-lg rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
                    {renderError}
                  </div>
                ) : null}

                <div
                  className="relative mx-auto overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
                  style={
                    canvasDims
                      ? { width: canvasDims.width, height: canvasDims.height }
                      : { minHeight: 320, minWidth: 260 }
                  }
                >
                    <canvas ref={canvasRef} className="block" />

                    {/* Crisp Highlight Overlays for matched search terms */}
                    {highlightBoxes.length > 0 ? (
                      <div className="pointer-events-none absolute inset-0">
                        {highlightBoxes.map((hb, idx) => (
                          <div
                            key={idx}
                            style={{
                              left: hb.left,
                              top: hb.top,
                              width: hb.width,
                              height: hb.height,
                            }}
                            className="absolute rounded-[3px] bg-amber-300/45 ring-1 ring-amber-500/50"
                          />
                        ))}
                      </div>
                    ) : null}

                    {isRendering ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-white/75 backdrop-blur-[1px]">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <Loader2 className="h-4 w-4 animate-spin text-[#005A9C]" />
                          <span>Seite wird geladen…</span>
                        </div>
                      </div>
                    ) : null}
                </div>
              </div>
            </div>
          )
        ) : (
          /* BODY: SOURCE MANAGER MODE (reuses ModuleSourcesPanel) */
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4">
            <ModuleSourcesPanel
              moduleId={activeModuleId}
              showModuleSwitcher
              onSelectModule={setActiveModuleId}
              onOpenSource={(sourceId) => {
                setActiveSourceId(sourceId);
                setCurrentPage(1);
                setActiveView('viewer');
              }}
            />
          </div>
        )}

        {/* Desktop bottom-right resize grip */}
        {!standalone && isDesktop && !isMaximized ? (
          <div
            onPointerDown={startResize}
            aria-label="Fenstergrösse ändern"
            title="Ziehen zum Vergrössern/Verkleinern"
            className="absolute right-0 bottom-0 z-10 flex h-5 w-5 cursor-nwse-resize items-end justify-end p-1 select-none"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" className="text-slate-400">
              <path
                d="M9 1L1 9M9 5L5 9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ) : null}
      </aside>
    </>
  );
}
