import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  FileImage,
  FileText,
  FolderOpen,
  GripHorizontal,
  Loader2,
  Maximize2,
  Minimize2,
  Search,
  Trash2,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { PDFDocumentLoadingTask, PDFDocumentProxy } from 'pdfjs-dist/types/src/display/api';
import { MODULES, MODULE_MAP } from '../data/modules';
import { useSourceViewer } from '../context/SourceViewerContext';
import {
  collectFilesFromDataTransfer,
  formatBytes,
  getSourceRecord,
  normalizeForSearch,
  pdfjsLib,
  searchModuleSources,
  type LocalSourceMeta,
  type SourceSearchHit,
} from '../utils/pdfSourceStore';

interface HighlightBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

const MIN_WIDTH = 420;
const MIN_HEIGHT = 380;

export function SourceViewerPopup() {
  const {
    isOpen,
    activeModuleId,
    activeView,
    lookupQuery,
    lookupTerms,
    lookupTitle,
    lookupNonce,
    sourcesByModule,
    indexing,
    uploadError,
    uploadNote,
    clearUploadError,
    setActiveView,
    setActiveModuleId,
    closePopup,
    uploadFiles,
    removeSource,
    updateKeywords,
  } = useSourceViewer();

  const mod = MODULE_MAP[activeModuleId] ?? MODULES[0];
  const moduleSources: LocalSourceMeta[] = sourcesByModule[activeModuleId] ?? [];

  // Search & navigation state
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [activeSuggestedTerms, setActiveSuggestedTerms] = useState<string[]>([]);
  const [selectedHitIdx, setSelectedHitIdx] = useState(0);
  const [activeSourceId, setActiveSourceId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1.0);
  const [showHitsDrawer, setShowHitsDrawer] = useState(false);

  // Rendered content state
  const [isRendering, setIsRendering] = useState(false);
  const [renderError, setRenderError] = useState<string | null>(null);
  const [canvasDims, setCanvasDims] = useState<{ width: number; height: number } | null>(null);
  const [highlightBoxes, setHighlightBoxes] = useState<HighlightBox[]>([]);
  const [imageObjectUrl, setImageObjectUrl] = useState<string | null>(null);

  // Drag-and-drop upload state
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [editingKeywordsId, setEditingKeywordsId] = useState<string | null>(null);
  const [keywordsDraft, setKeywordsDraft] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);

  // Set non-standard folder selection attributes cleanly on the hidden folder input
  useEffect(() => {
    const el = folderInputRef.current;
    if (!el) return;
    el.setAttribute('webkitdirectory', '');
    el.setAttribute('directory', '');
  }, [isOpen]);

  // Floating window position & size state (desktop)
  const [isMaximized, setIsMaximized] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true,
  );
  const [box, setBox] = useState(() => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
    const w = Math.min(680, Math.max(460, Math.round(vw * 0.48)));
    const h = Math.min(760, Math.max(480, Math.round(vh * 0.8)));
    return {
      x: Math.max(16, vw - w - 24),
      y: Math.max(64, Math.round((vh - h) / 2)),
      w,
      h,
    };
  });
  const [interactionMode, setInteractionMode] = useState<'none' | 'drag' | 'resize'>('none');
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

  // Track desktop vs mobile breakpoint cleanly
  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setIsDesktop(vw >= 768);
      setBox((prev) => {
        const w = Math.min(prev.w, vw - 24);
        const h = Math.min(prev.h, vh - 24);
        const x = Math.min(Math.max(12, prev.x), Math.max(12, vw - w - 12));
        const y = Math.min(Math.max(12, prev.y), Math.max(12, vh - h - 12));
        return { x, y, w, h };
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, closePopup]);

  // Sync incoming lookup query from quiz/game trigger
  useEffect(() => {
    if (!isOpen) return;
    setSearchInput(lookupQuery);
    setActiveQuery(lookupQuery);
    setActiveSuggestedTerms(lookupTerms);
    setSelectedHitIdx(0);
  }, [lookupNonce, lookupQuery, lookupTerms, isOpen]);

  // Compute ranked search hits across all PDFs/images of the active module
  const searchHits: SourceSearchHit[] = useMemo(
    () => searchModuleSources(moduleSources, activeQuery, activeSuggestedTerms, 35),
    [moduleSources, activeQuery, activeSuggestedTerms],
  );

  // Auto-jump to top matching source & page whenever search hits or module sources update
  useEffect(() => {
    if (!isOpen || activeView !== 'viewer') return;
    if (searchHits.length > 0) {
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
  }, [searchHits, activeModuleId, activeView, isOpen]);

  const activeSourceMeta = useMemo(
    () => moduleSources.find((s) => s.id === activeSourceId) ?? moduleSources[0] ?? null,
    [moduleSources, activeSourceId],
  );

  const activeHit = searchHits[selectedHitIdx] ?? null;

  // Cleanup cached PDF document & object URL on unmount
  useEffect(() => {
    return () => {
      if (pdfCacheRef.current) {
        void pdfCacheRef.current.loadingTask.destroy();
        pdfCacheRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (imageObjectUrl) {
        URL.revokeObjectURL(imageObjectUrl);
      }
    };
  }, [imageObjectUrl]);

  // Render active PDF page (with crisp Retina DPI + amber highlight boxes) or standalone image
  const renderCurrentPage = useCallback(async () => {
    if (!isOpen || activeView !== 'viewer' || !activeSourceMeta) return;
    const seq = ++renderSeqRef.current;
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

      // Standalone diagram image source
      if (!record.mimeType.includes('pdf')) {
        const url = URL.createObjectURL(record.blob);
        if (seq !== renderSeqRef.current) {
          URL.revokeObjectURL(url);
          return;
        }
        setImageObjectUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        setCanvasDims(null);
        setHighlightBoxes([]);
        setIsRendering(false);
        return;
      }

      // Clear any previous image URL
      setImageObjectUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });

      // Reuse cached PDFDocumentProxy for fast page flipping inside same PDF
      let pdfDoc: PDFDocumentProxy;
      if (pdfCacheRef.current && pdfCacheRef.current.sourceId === record.id) {
        pdfDoc = pdfCacheRef.current.doc;
      } else {
        if (pdfCacheRef.current) {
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

      const stageWidth = Math.max(300, (stageRef.current?.clientWidth ?? 580) - 28);
      const baseViewport = page.getViewport({ scale: 1 });
      const fitScale = stageWidth / baseViewport.width;
      const finalScale = Math.max(0.45, Math.min(3.0, fitScale * zoom));
      const viewport = page.getViewport({ scale: finalScale });

      const canvas = canvasRef.current;
      if (!canvas) {
        setIsRendering(false);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2.25);
      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;
      setCanvasDims({ width: Math.floor(viewport.width), height: Math.floor(viewport.height) });

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setIsRendering(false);
        return;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewport.width, viewport.height);

      await page.render({ canvasContext: ctx, viewport, canvas }).promise;
      if (seq !== renderSeqRef.current) return;

      // Compute exact highlight boxes on this rendered PDF page for matched terms
      const termsToHighlight = Array.from(
        new Set(
          [
            ...(activeHit &&
            activeHit.sourceId === record.id &&
            activeHit.pageNumber === clampedPage
              ? activeHit.matchedTerms
              : []),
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
      if (seq === renderSeqRef.current) {
        setRenderError(
          err instanceof Error ? err.message : 'PDF-Seite konnte nicht gerendert werden.',
        );
      }
    } finally {
      if (seq === renderSeqRef.current) {
        setIsRendering(false);
      }
    }
  }, [isOpen, activeView, activeSourceMeta, currentPage, zoom, activeHit, activeQuery]);

  useEffect(() => {
    void renderCurrentPage();
  }, [renderCurrentPage, box.w, isMaximized]);

  // Pointer drag & resize handlers
  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || isMaximized) return;
    if ((e.target as HTMLElement).closest('button, input, select')) return;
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
    if (!isDesktop || isMaximized) return;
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
        const nextX = Math.min(Math.max(8, origin.startX + dx), Math.max(8, vw - origin.startW - 8));
        const nextY = Math.min(Math.max(8, origin.startY + dy), Math.max(8, vh - 56));
        setBox((prev) => ({ ...prev, x: nextX, y: nextY }));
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

  const jumpToHit = (index: number) => {
    const hit = searchHits[index];
    if (!hit) return;
    setSelectedHitIdx(index);
    setActiveSourceId(hit.sourceId);
    setCurrentPage(hit.pageNumber);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveQuery(searchInput.trim());
    setActiveSuggestedTerms([]);
  };

  const handlePickSuggestedTerm = (term: string) => {
    setSearchInput(term);
    setActiveQuery(term);
    setActiveSuggestedTerms([]);
  };

  const handleFileChange = async (files: FileList | null) => {
    if (!files || !files.length) return;
    await uploadFiles(activeModuleId, files);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (folderInputRef.current) folderInputRef.current.value = '';
  };

  const handleDropFiles = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingFiles(false);
    const collected = await collectFilesFromDataTransfer(e.dataTransfer);
    if (collected.length) {
      await uploadFiles(activeModuleId, collected);
    }
  };

  if (!isOpen) return null;

  const isPdfActive = activeSourceMeta?.mimeType.includes('pdf') ?? false;
  const pageCount = activeSourceMeta?.pageCount ?? 1;
  const currentPageHasNoText =
    isPdfActive &&
    activeSourceMeta &&
    !(activeSourceMeta.pagesText[currentPage - 1] || '').trim();

  const windowStyle: React.CSSProperties = !isDesktop
    ? { inset: '8px 8px 64px 8px' }
    : isMaximized
      ? { top: 16, left: 16, right: 16, bottom: 16 }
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

      {/* Mobile backdrop */}
      {!isDesktop ? (
        <div
          aria-hidden="true"
          onClick={closePopup}
          className="fixed inset-0 z-[54] bg-slate-900/35 backdrop-blur-[2px]"
        />
      ) : null}

      <aside
        role="dialog"
        aria-label={`Originalquellen – ${mod.title}`}
        style={windowStyle}
        className="fixed z-[60] flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.22)]"
      >
        {/* Draggable Top Bar */}
        <div
          onPointerDown={startDrag}
          className={`flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/95 px-3.5 py-2.5 select-none ${
            isDesktop && !isMaximized ? 'cursor-grab active:cursor-grabbing' : ''
          }`}
        >
          <div className="flex min-w-0 items-center gap-2">
            {isDesktop && !isMaximized ? (
              <GripHorizontal className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
            ) : null}
            <span className="text-base leading-none shrink-0" aria-hidden="true">
              {mod.emoji}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900">
                <span className="truncate">{mod.title}</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="truncate font-semibold text-[#005A9C]">Originalquelle</span>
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
                Ansicht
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

            {isDesktop ? (
              <button
                type="button"
                onClick={() => setIsMaximized((v) => !v)}
                aria-label={isMaximized ? 'Normale Fenstergrösse' : 'Fenster vergrössern'}
                title={isMaximized ? 'Normale Fenstergrösse' : 'Vergrössern'}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
              >
                {isMaximized ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              </button>
            ) : null}

            <button
              type="button"
              onClick={closePopup}
              aria-label="Popup schliessen"
              title="Schliessen (Esc)"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* BODY: VIEWER MODE */}
        {activeView === 'viewer' ? (
          moduleSources.length === 0 ? (
            /* Friendly Empty State with Immediate Dropzone */
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <div className="mx-auto max-w-md">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#005A9C]/10 text-[#005A9C]">
                  <FolderOpen className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  Noch keine Originalquellen für {mod.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Lade deine Vorlesungs-PDFs, Bilder, ganze Ordner oder ZIP-Archive für {mod.title} hoch.
                  Danach springt dieses Fenster nach jeder Aufgabe automatisch zur passenden Originalseite inkl. Grafiken.
                </p>

                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingFiles(true);
                  }}
                  onDragLeave={() => setIsDraggingFiles(false)}
                  onDrop={handleDropFiles}
                  className={`mt-5 flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 py-6 transition-colors ${
                    isDraggingFiles
                      ? 'border-[#005A9C] bg-[#005A9C]/6'
                      : 'border-slate-300 bg-slate-50 hover:border-[#005A9C]/60'
                  }`}
                >
                  <Upload className="h-6 w-6 text-[#005A9C]" />
                  <span className="mt-2 text-sm font-semibold text-slate-800">
                    PDFs, Ordner oder ZIP-Dateien hier ablegen
                  </span>
                  <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#005A9C] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#004377] cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Dateien / ZIP wählen</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => folderInputRef.current?.click()}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] cursor-pointer"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[#005A9C]" />
                      <span>Ordner wählen</span>
                    </button>
                  </div>
                </div>

                {indexing ? (
                  <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left text-xs text-slate-700">
                    <div className="flex items-center justify-between gap-2 font-semibold">
                      <span className="truncate">
                        {indexing.phase === 'unpacking'
                          ? indexing.fileName
                          : `Datei ${indexing.fileIndex}/${indexing.totalFiles}: ${indexing.fileName}`}
                      </span>
                      {indexing.phase !== 'unpacking' ? (
                        <span className="font-mono-num shrink-0 text-[#005A9C]">
                          S. {indexing.currentPage}/{indexing.totalPages}
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className="h-full bg-[#005A9C] transition-all duration-150"
                        style={{
                          width:
                            indexing.phase === 'unpacking'
                              ? '45%'
                              : `${Math.round((indexing.currentPage / Math.max(1, indexing.totalPages)) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                ) : null}

                {uploadError ? (
                  <p className="mt-3 text-xs font-medium text-rose-700">{uploadError}</p>
                ) : null}

                <p className="mt-4 text-[11px] text-slate-500">
                  Privat &amp; lokal: Alle Dateien werden ausschliesslich in deinem eigenen Browser gespeichert.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col">
              {/* Search & Suggested Terms Bar */}
              <div className="shrink-0 border-b border-slate-200 bg-white px-3.5 py-2.5">
                <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder={`In ${moduleSources.length} ${moduleSources.length === 1 ? 'Quelle' : 'Quellen'} suchen (Begriff, Code, Autor)…`}
                      className="h-9 w-full rounded-lg border border-slate-300 bg-white pr-8 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#005A9C] focus:ring-2 focus:ring-[#005A9C]/15 focus:outline-none"
                    />
                    {searchInput ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchInput('');
                          setActiveQuery('');
                          setActiveSuggestedTerms([]);
                        }}
                        aria-label="Suche leeren"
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

                {/* Quick-click extracted concepts from the current solution */}
                {lookupTerms.length > 1 ? (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="font-medium text-slate-500">Begriffe aus Aufgabe:</span>
                    {lookupTerms.slice(0, 5).map((term) => {
                      const isCurrent = normalizeForSearch(activeQuery) === normalizeForSearch(term);
                      return (
                        <button
                          key={term}
                          type="button"
                          onClick={() => handlePickSuggestedTerm(term)}
                          className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                            isCurrent
                              ? 'border-[#005A9C] bg-[#005A9C]/10 text-[#005A9C]'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {term}
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>

              {/* Compact Source + Hit + Page + Zoom Toolbar */}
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
                  {activeQuery || activeSuggestedTerms.length > 0 ? (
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

              {/* Optional Collapsible Hits List Strip (jump straight to slides with diagrams/tables) */}
              {showHitsDrawer && searchHits.length > 0 ? (
                <div className="max-h-40 shrink-0 overflow-y-auto border-b border-slate-200 bg-slate-50 px-3 py-2">
                  <div className="flex flex-col gap-1.5">
                    {searchHits.map((hit, idx) => {
                      const active = idx === selectedHitIdx;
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
                            <span className="font-mono-num shrink-0 text-[#005A9C]">
                              Seite {hit.pageNumber}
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

              {/* Main Rendered PDF / Original Diagram Stage */}
              <div
                ref={stageRef}
                className="relative flex-1 overflow-auto bg-slate-100/90 p-3.5"
              >
                {currentPageHasNoText ? (
                  <div className="mb-2.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-600">
                    Hinweis: Diese Seite enthält keinen maschinenlesbaren Text (z. B. reine Grafik oder Scan) – sie wird aber vollständig als Originalbild angezeigt.
                  </div>
                ) : null}

                {renderError ? (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800">
                    {renderError}
                  </div>
                ) : null}

                {imageObjectUrl ? (
                  <div className="flex justify-center">
                    <img
                      src={imageObjectUrl}
                      alt={activeSourceMeta?.name ?? 'Originalgrafik'}
                      referrerPolicy="no-referrer"
                      style={{ width: `${Math.round(zoom * 100)}%` }}
                      className="max-w-none rounded-lg border border-slate-200 bg-white shadow-sm"
                    />
                  </div>
                ) : (
                  <div className="flex justify-center">
                    <div
                      className="relative inline-block overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm"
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
                )}
              </div>
            </div>
          )
        ) : (
          /* BODY: SOURCE MANAGER MODE */
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-4">
            {/* Module Switcher inside Manager so user can upload PDFs for any subject cleanly */}
            <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 pb-3">
              {MODULES.map((m) => {
                const count = (sourcesByModule[m.id] ?? []).length;
                const active = m.id === activeModuleId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      clearUploadError();
                      setActiveModuleId(m.id);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#005A9C] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    <span aria-hidden="true">{m.emoji}</span>
                    <span>{m.shortTitle}</span>
                    {count > 0 ? (
                      <span className="font-mono-num text-[11px] opacity-85">({count})</span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Drag & Drop Upload Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingFiles(true);
              }}
              onDragLeave={() => setIsDraggingFiles(false)}
              onDrop={handleDropFiles}
              className={`mt-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-5 text-center transition-colors ${
                isDraggingFiles
                  ? 'border-[#005A9C] bg-[#005A9C]/6'
                  : 'border-slate-300 bg-slate-50 hover:border-[#005A9C]/60'
              }`}
            >
              <Upload className="h-5 w-5 text-[#005A9C]" />
              <p className="mt-2 text-sm font-semibold text-slate-900">
                PDFs, Bilder, Ordner oder ZIP-Archive für {mod.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Hier ablegen oder unten auswählen – alles bleibt 100 % lokal im Browser
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#005A9C] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#004377] cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Dateien / ZIP wählen</span>
                </button>
                <button
                  type="button"
                  onClick={() => folderInputRef.current?.click()}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] cursor-pointer"
                >
                  <FolderOpen className="h-3.5 w-3.5 text-[#005A9C]" />
                  <span>Ordner wählen</span>
                </button>
              </div>
            </div>

            {indexing ? (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
                <div className="flex items-center justify-between gap-2 font-semibold">
                  <span className="truncate">
                    {indexing.phase === 'unpacking'
                      ? indexing.fileName
                      : `Datei ${indexing.fileIndex}/${indexing.totalFiles}: ${indexing.fileName}`}
                  </span>
                  {indexing.phase !== 'unpacking' ? (
                    <span className="font-mono-num shrink-0 text-[#005A9C]">
                      S. {indexing.currentPage}/{indexing.totalPages}
                    </span>
                  ) : null}
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-[#005A9C] transition-all duration-150"
                    style={{
                      width:
                        indexing.phase === 'unpacking'
                          ? '45%'
                          : `${Math.round((indexing.currentPage / Math.max(1, indexing.totalPages)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ) : null}

            {uploadNote ? (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                <span>{uploadNote}</span>
                <button
                  type="button"
                  onClick={clearUploadError}
                  className="shrink-0 font-semibold underline cursor-pointer"
                >
                  OK
                </button>
              </div>
            ) : null}

            {uploadError ? (
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
                <span>{uploadError}</span>
                <button
                  type="button"
                  onClick={clearUploadError}
                  className="shrink-0 font-semibold underline cursor-pointer"
                >
                  OK
                </button>
              </div>
            ) : null}

            {/* Uploaded Files List */}
            <div className="mt-4">
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <h4 className="text-xs font-bold text-slate-800">
                  Hinterlegte Quellen für {mod.title}
                </h4>
                <span className="font-mono-num text-[11px] text-slate-500">
                  {moduleSources.length} {moduleSources.length === 1 ? 'Datei' : 'Dateien'} ·{' '}
                  {formatBytes(moduleSources.reduce((acc, s) => acc + s.sizeBytes, 0))}
                </span>
              </div>

              {moduleSources.length === 0 ? (
                <p className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-5 text-center text-xs text-slate-500">
                  Für {mod.title} wurden noch keine Dateien hochgeladen.
                </p>
              ) : (
                <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                  {moduleSources.map((src) => {
                    const isPdf = src.mimeType.includes('pdf');
                    const isEditing = editingKeywordsId === src.id;
                    return (
                      <div key={src.id} className="p-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-start gap-2.5">
                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[#005A9C]">
                              {isPdf ? (
                                <FileText className="h-4 w-4" />
                              ) : (
                                <FileImage className="h-4 w-4" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-slate-900">
                                {src.name}
                              </p>
                              <p className="mt-0.5 font-mono-num text-[11px] text-slate-500">
                                {isPdf
                                  ? `${src.pageCount} ${src.pageCount === 1 ? 'Seite' : 'Seiten'}`
                                  : 'Bild / Grafik'}{' '}
                                · {formatBytes(src.sizeBytes)}
                              </p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveSourceId(src.id);
                                setCurrentPage(1);
                                setActiveView('viewer');
                              }}
                              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#005A9C] hover:border-[#005A9C] hover:bg-[#005A9C]/5 cursor-pointer"
                            >
                              Öffnen
                            </button>
                            <button
                              type="button"
                              onClick={() => void removeSource(src.id, activeModuleId)}
                              aria-label={`${src.name} entfernen`}
                              title="Entfernen"
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Optional keywords for scanned slides / diagram screenshots */}
                        <div className="mt-2 pl-10">
                          {isEditing ? (
                            <form
                              onSubmit={(e) => {
                                e.preventDefault();
                                void updateKeywords(src.id, activeModuleId, keywordsDraft);
                                setEditingKeywordsId(null);
                              }}
                              className="flex items-center gap-1.5"
                            >
                              <input
                                type="text"
                                value={keywordsDraft}
                                onChange={(e) => setKeywordsDraft(e.target.value)}
                                placeholder="Stichwörter (z. B. SORCK, Ideenflucht, F32)…"
                                className="h-7 flex-1 rounded-md border border-slate-300 px-2 text-[11px] text-slate-900 focus:border-[#005A9C] focus:outline-none"
                              />
                              <button
                                type="submit"
                                className="h-7 rounded-md bg-[#005A9C] px-2 text-[11px] font-semibold text-white cursor-pointer"
                              >
                                Speichern
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingKeywordsId(null)}
                                className="h-7 rounded-md px-1.5 text-[11px] text-slate-500 hover:text-slate-800 cursor-pointer"
                              >
                                Abbrechen
                              </button>
                            </form>
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingKeywordsId(src.id);
                                setKeywordsDraft(src.keywords || '');
                              }}
                              className="text-[11px] text-slate-500 hover:text-[#005A9C] cursor-pointer"
                            >
                              {src.keywords
                                ? `Stichwörter: ${src.keywords} (bearbeiten)`
                                : '+ Stichwörter für Suche hinzufügen'}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Hidden shared file & folder inputs */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.zip,application/pdf,application/zip,application/x-zip-compressed,image/png,image/jpeg,image/webp"
          onChange={(e) => void handleFileChange(e.target.files)}
          className="hidden"
        />
        <input
          ref={folderInputRef}
          type="file"
          multiple
          onChange={(e) => void handleFileChange(e.target.files)}
          className="hidden"
        />

        {/* Desktop bottom-right resize grip */}
        {isDesktop && !isMaximized ? (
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
