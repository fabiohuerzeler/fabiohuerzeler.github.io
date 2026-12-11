import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ModuleId } from '../types/platform';
import {
  deleteSourceRecord,
  expandIncomingSourceFiles,
  indexUploadedFile,
  listAllSourcesMeta,
  updateSourceKeywordsRecord,
  type IncomingSourceFile,
  type LocalSourceMeta,
} from '../utils/pdfSourceStore';

export interface SourceLookupRequest {
  moduleId: ModuleId;
  query: string;
  terms: string[];
  title?: string;
}

export interface IndexingProgress {
  fileName: string;
  currentPage: number;
  totalPages: number;
  fileIndex: number;
  totalFiles: number;
  phase?: 'unpacking' | 'indexing';
}

interface SourceViewerContextValue {
  isOpen: boolean;
  activeModuleId: ModuleId;
  activeView: 'viewer' | 'manage';
  lookupQuery: string;
  lookupTerms: string[];
  lookupTitle: string;
  lookupNonce: number;
  sourcesByModule: Record<string, LocalSourceMeta[]>;
  isLoadingStore: boolean;
  indexing: IndexingProgress | null;
  uploadError: string | null;
  uploadNote: string | null;
  clearUploadError: () => void;
  setActiveView: (view: 'viewer' | 'manage') => void;
  setActiveModuleId: (moduleId: ModuleId) => void;
  openSourceLookup: (req: SourceLookupRequest) => void;
  openSourceManager: (moduleId: ModuleId) => void;
  closePopup: () => void;
  uploadFiles: (
    moduleId: ModuleId,
    files: FileList | File[] | IncomingSourceFile[],
  ) => Promise<LocalSourceMeta[]>;
  removeSource: (id: string, moduleId: ModuleId) => Promise<void>;
  updateKeywords: (id: string, moduleId: ModuleId, keywords: string) => Promise<void>;
  getModuleSourceCount: (moduleId: ModuleId) => number;
}

const SourceViewerContext = createContext<SourceViewerContextValue | null>(null);

export function SourceViewerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('amdpdle');
  const [activeView, setActiveView] = useState<'viewer' | 'manage'>('viewer');
  const [lookupQuery, setLookupQuery] = useState('');
  const [lookupTerms, setLookupTerms] = useState<string[]>([]);
  const [lookupTitle, setLookupTitle] = useState('');
  const [lookupNonce, setLookupNonce] = useState(0);

  const [sourcesByModule, setSourcesByModule] = useState<Record<string, LocalSourceMeta[]>>({});
  const [isLoadingStore, setIsLoadingStore] = useState(true);
  const [indexing, setIndexing] = useState<IndexingProgress | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadNote, setUploadNote] = useState<string | null>(null);

  const refreshAllSources = useCallback(async () => {
    try {
      const all = await listAllSourcesMeta();
      const grouped: Record<string, LocalSourceMeta[]> = {};
      for (const item of all) {
        if (!grouped[item.moduleId]) grouped[item.moduleId] = [];
        grouped[item.moduleId].push(item);
      }
      setSourcesByModule(grouped);
    } catch {
      // IndexedDB unavailable (e.g. strict private mode)
    } finally {
      setIsLoadingStore(false);
    }
  }, []);

  useEffect(() => {
    void refreshAllSources();
  }, [refreshAllSources]);

  const openSourceLookup = useCallback(
    (req: SourceLookupRequest) => {
      setUploadError(null);
      setUploadNote(null);
      setActiveModuleId(req.moduleId);
      setLookupQuery(req.query.trim());
      setLookupTerms(req.terms.filter(Boolean));
      setLookupTitle(req.title?.trim() || '');
      setLookupNonce((n) => n + 1);
      const count = (sourcesByModule[req.moduleId] ?? []).length;
      setActiveView(count > 0 ? 'viewer' : 'manage');
      setIsOpen(true);
    },
    [sourcesByModule],
  );

  const openSourceManager = useCallback((moduleId: ModuleId) => {
    setUploadError(null);
    setUploadNote(null);
    setActiveModuleId(moduleId);
    setActiveView('manage');
    setIsOpen(true);
  }, []);

  const closePopup = useCallback(() => {
    setIsOpen(false);
  }, []);

  const uploadFiles = useCallback(
    async (
      moduleId: ModuleId,
      fileList: FileList | File[] | IncomingSourceFile[],
    ): Promise<LocalSourceMeta[]> => {
      setUploadError(null);
      setUploadNote(null);

      setIndexing({
        fileName: 'Ordner / ZIP-Archiv wird vorbereitet…',
        currentPage: 1,
        totalPages: 1,
        fileIndex: 0,
        totalFiles: 0,
        phase: 'unpacking',
      });

      let expanded: Array<{ file: File; folderPath: string }> = [];
      let skippedCount = 0;

      try {
        const result = await expandIncomingSourceFiles(fileList);
        expanded = result.files;
        skippedCount = result.skippedCount;
      } catch (err) {
        setIndexing(null);
        setUploadError(
          err instanceof Error
            ? `Konnte Archiv/Ordner nicht lesen: ${err.message}`
            : 'Konnte Archiv/Ordner nicht lesen.',
        );
        return [];
      }

      if (!expanded.length) {
        setIndexing(null);
        setUploadError(
          skippedCount > 0
            ? 'Keine unterstützten PDF- oder Bilddateien gefunden (andere Formate wurden übersprungen).'
            : 'Keine Dateien ausgewählt.',
        );
        return [];
      }

      const added: LocalSourceMeta[] = [];
      const errors: string[] = [];

      for (let idx = 0; idx < expanded.length; idx++) {
        const { file, folderPath } = expanded[idx];
        try {
          setIndexing({
            fileName: file.name,
            currentPage: 1,
            totalPages: 1,
            fileIndex: idx + 1,
            totalFiles: expanded.length,
            phase: 'indexing',
          });
          const saved = await indexUploadedFile(
            moduleId,
            file,
            (page, total) => {
              setIndexing({
                fileName: file.name,
                currentPage: page,
                totalPages: total,
                fileIndex: idx + 1,
                totalFiles: expanded.length,
                phase: 'indexing',
              });
            },
            folderPath,
          );
          const { blob: _blob, ...meta } = saved;
          added.push(meta);
        } catch (err) {
          const msg = err instanceof Error ? err.message : `Fehler beim Lesen von ${file.name}`;
          errors.push(msg);
        }
      }

      setIndexing(null);
      if (errors.length) {
        setUploadError(errors.slice(0, 3).join(' · '));
      }
      if (skippedCount > 0 && added.length > 0) {
        setUploadNote(
          `${added.length} ${added.length === 1 ? 'Datei' : 'Dateien'} importiert (${skippedCount} andere ${skippedCount === 1 ? 'Datei' : 'Dateien'} übersprungen).`,
        );
      }

      if (added.length > 0) {
        setSourcesByModule((prev) => ({
          ...prev,
          [moduleId]: [...added, ...(prev[moduleId] ?? [])],
        }));
        setLookupNonce((n) => n + 1);
        setActiveView('viewer');
      }

      return added;
    },
    [],
  );

  const removeSource = useCallback(async (id: string, moduleId: ModuleId) => {
    await deleteSourceRecord(id);
    setSourcesByModule((prev) => ({
      ...prev,
      [moduleId]: (prev[moduleId] ?? []).filter((s) => s.id !== id),
    }));
    setLookupNonce((n) => n + 1);
  }, []);

  const updateKeywords = useCallback(async (id: string, moduleId: ModuleId, keywords: string) => {
    const updated = await updateSourceKeywordsRecord(id, keywords);
    if (!updated) return;
    setSourcesByModule((prev) => ({
      ...prev,
      [moduleId]: (prev[moduleId] ?? []).map((s) => (s.id === id ? updated : s)),
    }));
    setLookupNonce((n) => n + 1);
  }, []);

  const getModuleSourceCount = useCallback(
    (moduleId: ModuleId) => (sourcesByModule[moduleId] ?? []).length,
    [sourcesByModule],
  );

  const clearUploadError = useCallback(() => {
    setUploadError(null);
    setUploadNote(null);
  }, []);

  const value = useMemo<SourceViewerContextValue>(
    () => ({
      isOpen,
      activeModuleId,
      activeView,
      lookupQuery,
      lookupTerms,
      lookupTitle,
      lookupNonce,
      sourcesByModule,
      isLoadingStore,
      indexing,
      uploadError,
      uploadNote,
      clearUploadError,
      setActiveView,
      setActiveModuleId,
      openSourceLookup,
      openSourceManager,
      closePopup,
      uploadFiles,
      removeSource,
      updateKeywords,
      getModuleSourceCount,
    }),
    [
      isOpen,
      activeModuleId,
      activeView,
      lookupQuery,
      lookupTerms,
      lookupTitle,
      lookupNonce,
      sourcesByModule,
      isLoadingStore,
      indexing,
      uploadError,
      uploadNote,
      clearUploadError,
      openSourceLookup,
      openSourceManager,
      closePopup,
      uploadFiles,
      removeSource,
      updateKeywords,
      getModuleSourceCount,
    ],
  );

  return <SourceViewerContext.Provider value={value}>{children}</SourceViewerContext.Provider>;
}

export function useSourceViewer(): SourceViewerContextValue {
  const ctx = useContext(SourceViewerContext);
  if (!ctx) {
    throw new Error('useSourceViewer must be used within SourceViewerProvider');
  }
  return ctx;
}
