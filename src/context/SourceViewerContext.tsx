import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { auth } from '../firebase';
import { usePlatform } from './PlatformContext';
import type { ModuleId } from '../types/platform';
import {
  classifySourceOrigin,
  deleteSourceRecord,
  expandIncomingSourceFiles,
  findMatchingScriptSource,
  indexUploadedFile,
  listAllSourcesMeta,
  updateSourceKeywordsRecord,
  updateSourceRoleRecord,
  type IncomingSourceFile,
  type LocalSourceMeta,
  type SourceOriginType,
  type SourcePageTarget,
} from '../utils/pdfSourceStore';
import {
  clearExternalSourceHeartbeat,
  getLiveExternalSourceHandle,
  hasFreshRemoteExternalHeartbeat,
  isExternalSourceHandleAlive,
  openExternalSourcePopupWindow,
  setLiveExternalSourceHandle,
  SOURCE_WINDOW_CHANNEL,
  writeExternalSourceHeartbeat,
  type SourceWindowLiveState,
} from '../utils/sourceWindowSync';

const ADMIN_EMAIL = 'fabio.huerzeler@gmail.com';

export interface SourceLookupRequest {
  moduleId: ModuleId;
  query: string;
  terms: string[];
  title?: string;
  pageTarget?: SourcePageTarget | null;
}

export interface IndexingProgress {
  fileName: string;
  currentPage: number;
  totalPages: number;
  fileIndex: number;
  totalFiles: number;
  phase?: 'unpacking' | 'indexing';
}

export interface PendingOverviewSources {
  moduleId: ModuleId;
  nonce: number;
}

export interface RestoredViewerLiveState {
  nonce: number;
  state: SourceWindowLiveState;
}

export interface ExternalWindowHandle {
  win: Window;
  container: HTMLDivElement;
}

export interface SourceViewerContextValue {
  isOpen: boolean;
  isDetachedWindowOpen: boolean;
  externalWindowHandle: ExternalWindowHandle | null;
  activeModuleId: ModuleId;
  activeView: 'viewer' | 'manage';
  lookupQuery: string;
  lookupTerms: string[];
  lookupTitle: string;
  lookupSourceId: string | null;
  lookupPageTarget: SourcePageTarget | null;
  lookupNonce: number;
  restoredLiveState: RestoredViewerLiveState | null;
  pendingOverviewSources: PendingOverviewSources | null;
  sourcesByModule: Record<string, LocalSourceMeta[]>;
  isLoadingStore: boolean;
  indexing: IndexingProgress | null;
  uploadError: string | null;
  uploadNote: string | null;
  clearUploadError: () => void;
  setActiveView: (view: 'viewer' | 'manage') => void;
  setActiveModuleId: (moduleId: ModuleId) => void;
  openSourceLookup: (req: SourceLookupRequest) => void;
  openSourcePreview: (moduleId: ModuleId, sourceId: string) => void;
  openSourceManager: (moduleId: ModuleId) => void;
  openExternalWindow: (liveState?: SourceWindowLiveState | null) => boolean;
  redockExternalWindow: (liveState?: SourceWindowLiveState | null) => void;
  requestOverviewSourcesTab: (moduleId: ModuleId) => void;
  clearPendingOverviewSources: () => void;
  closePopup: () => void;
  uploadFiles: (
    moduleId: ModuleId,
    files: FileList | File[] | IncomingSourceFile[],
    options?: { autoSwitchToViewer?: boolean },
  ) => Promise<LocalSourceMeta[]>;
  removeSource: (id: string, moduleId: ModuleId) => Promise<void>;
  updateKeywords: (id: string, moduleId: ModuleId, keywords: string) => Promise<void>;
  updateSourceRole: (id: string, moduleId: ModuleId, role: SourceOriginType) => Promise<void>;
  getModuleSourceCount: (moduleId: ModuleId) => number;
  isAdminSourcesSyncAvailable: boolean;
  adminSyncState: 'idle' | 'syncing' | 'synced' | 'error';
  adminSyncedCount: number;
  adminSyncError: string | null;
  syncAdminSourcesNow: () => Promise<void>;
}

export const SourceViewerContext = createContext<SourceViewerContextValue | null>(null);

export function SourceViewerProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [externalWindowHandle, setExternalWindowHandle] = useState<ExternalWindowHandle | null>(
    () => getLiveExternalSourceHandle(),
  );
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('amdpdle');
  const [activeView, setActiveView] = useState<'viewer' | 'manage'>('viewer');
  const [lookupQuery, setLookupQuery] = useState('');
  const [lookupTerms, setLookupTerms] = useState<string[]>([]);
  const [lookupTitle, setLookupTitle] = useState('');
  const [lookupSourceId, setLookupSourceId] = useState<string | null>(null);
  const [lookupPageTarget, setLookupPageTarget] = useState<SourcePageTarget | null>(null);
  const [lookupNonce, setLookupNonce] = useState(0);
  const [restoredLiveState, setRestoredLiveState] = useState<RestoredViewerLiveState | null>(null);
  const [pendingOverviewSources, setPendingOverviewSources] =
    useState<PendingOverviewSources | null>(null);

  const ownerIdRef = useRef<string>(
    `tab-${Math.random().toString(36).slice(2, 10)}-${Date.now().toString(36)}`,
  );
  const channelRef = useRef<BroadcastChannel | null>(null);
  const pendingRemoteAcksRef = useRef<Map<string, () => void>>(new Map());

  const externalWindowRef = useRef<ExternalWindowHandle | null>(getLiveExternalSourceHandle());
  useEffect(() => {
    externalWindowRef.current = externalWindowHandle;
  }, [externalWindowHandle]);

  const lookupNonceRef = useRef<number>(lookupNonce);
  useEffect(() => {
    lookupNonceRef.current = lookupNonce;
  }, [lookupNonce]);

  const { profile, authReady } = usePlatform();
  const currentUser = auth?.currentUser ?? null;
  const isAdmin = Boolean(
    authReady &&
      !profile.isGuest &&
      currentUser &&
      currentUser.email?.trim().toLowerCase() === ADMIN_EMAIL &&
      currentUser.emailVerified === true,
  );

  const [sourcesByModule, setSourcesByModule] = useState<Record<string, LocalSourceMeta[]>>({});
  const sourcesByModuleRef = useRef<Record<string, LocalSourceMeta[]>>({});
  useEffect(() => {
    sourcesByModuleRef.current = sourcesByModule;
  }, [sourcesByModule]);
  const [isLoadingStore, setIsLoadingStore] = useState(true);
  const [indexing, setIndexing] = useState<IndexingProgress | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadNote, setUploadNote] = useState<string | null>(null);

  const [adminSyncState, setAdminSyncState] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle');
  const [adminSyncedCount, setAdminSyncedCount] = useState(0);
  const [adminSyncError, setAdminSyncError] = useState<string | null>(null);
  const autoSyncedUidRef = useRef<string | null>(null);

  // Monitor external OS window close events (strictly verified against win.closed so spurious
  // pagehide/beforeunload events on about:blank or display moves never drop a live window)
  useEffect(() => {
    if (!externalWindowHandle) return;
    const handle = externalWindowHandle;
    const { win } = handle;
    const ownerId = ownerIdRef.current;
    const pendingCheckTimers: number[] = [];

    const verifyClosed = () => {
      if (isExternalSourceHandleAlive(handle)) return;
      if (externalWindowRef.current?.win === win) {
        externalWindowRef.current = null;
      }
      setLiveExternalSourceHandle(null);
      clearExternalSourceHeartbeat(ownerId);
      setExternalWindowHandle((prev) => (prev?.win === win ? null : prev));
    };

    const scheduleVerifyClosed = () => {
      // Wait briefly for the browser to finalize window teardown before testing win.closed
      verifyClosed();
      pendingCheckTimers.push(window.setTimeout(verifyClosed, 60));
      pendingCheckTimers.push(window.setTimeout(verifyClosed, 250));
    };

    const handleMainUnload = () => {
      clearExternalSourceHeartbeat(ownerId);
      try {
        if (!win.closed) win.close();
      } catch {
        // Ignore
      }
    };

    writeExternalSourceHeartbeat(ownerId);

    try {
      win.addEventListener('beforeunload', scheduleVerifyClosed);
      win.addEventListener('pagehide', scheduleVerifyClosed);
      win.addEventListener('unload', scheduleVerifyClosed);
    } catch {
      // Ignore if window already closing
    }
    window.addEventListener('beforeunload', handleMainUnload);

    const pollTimer = window.setInterval(() => {
      if (!isExternalSourceHandleAlive(handle)) {
        verifyClosed();
      }
    }, 350);

    const heartbeatTimer = window.setInterval(() => {
      if (isExternalSourceHandleAlive(handle)) {
        writeExternalSourceHeartbeat(ownerId);
      } else {
        verifyClosed();
      }
    }, 1500);

    return () => {
      window.clearInterval(pollTimer);
      window.clearInterval(heartbeatTimer);
      for (const t of pendingCheckTimers) window.clearTimeout(t);
      window.removeEventListener('beforeunload', handleMainUnload);
      try {
        win.removeEventListener('beforeunload', scheduleVerifyClosed);
        win.removeEventListener('pagehide', scheduleVerifyClosed);
        win.removeEventListener('unload', scheduleVerifyClosed);
      } catch {
        // Ignore
      }
    };
  }, [externalWindowHandle]);

  const hasLiveExternalWindow = useCallback(() => {
    const candidate = externalWindowRef.current ?? getLiveExternalSourceHandle();
    if (!candidate) return false;
    if (!isExternalSourceHandleAlive(candidate)) {
      externalWindowRef.current = null;
      setLiveExternalSourceHandle(null);
      clearExternalSourceHeartbeat(ownerIdRef.current);
      setExternalWindowHandle(null);
      return false;
    }
    if (externalWindowRef.current !== candidate) {
      externalWindowRef.current = candidate;
      setExternalWindowHandle(candidate);
    }
    try {
      candidate.win.focus();
    } catch {
      // Ignore focus restrictions
    }
    return true;
  }, []);

  const getAdminIdToken = useCallback(async (): Promise<string | null> => {
    const user = auth?.currentUser ?? null;
    if (!isAdmin || !user) return null;
    try {
      return await user.getIdToken();
    } catch {
      return null;
    }
  }, [isAdmin]);

  const upsertSingleAdminSource = useCallback(
    async (src: LocalSourceMeta, tokenOverride?: string): Promise<boolean> => {
      const token = tokenOverride ?? (await getAdminIdToken());
      if (!token) return false;
      const res = await fetch('/api/admin/sources/upsert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          id: src.id,
          moduleId: src.moduleId,
          name: src.name,
          mimeType: src.mimeType,
          sizeBytes: src.sizeBytes,
          pageCount: src.pageCount,
          addedAt: src.addedAt,
          keywords: src.keywords,
          sourceRole: classifySourceOrigin(src),
          pagesText: src.pagesText,
        }),
      });
      return res.ok;
    },
    [getAdminIdToken],
  );

  const deleteSingleAdminSource = useCallback(
    async (moduleId: ModuleId, sourceId: string): Promise<void> => {
      const token = await getAdminIdToken();
      if (!token) return;
      await fetch(`/api/admin/sources/${encodeURIComponent(moduleId)}/${encodeURIComponent(sourceId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
    },
    [getAdminIdToken],
  );

  const syncAdminSourcesNow = useCallback(async () => {
    if (!isAdmin) return;
    const token = await getAdminIdToken();
    if (!token) return;

    setAdminSyncState('syncing');
    setAdminSyncError(null);
    try {
      const allLocal = await listAllSourcesMeta();
      const listRes = await fetch('/api/admin/sources', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!listRes.ok) {
        throw new Error('Admin-Synchronisation nicht autorisiert.');
      }
      const data = (await listRes.json()) as {
        items?: Array<{ id: string; moduleId: string; keywords: string; sourceRole: string }>;
      };
      const remoteMap = new Map<string, { keywords: string; sourceRole: string }>();
      for (const item of data.items ?? []) {
        remoteMap.set(`${item.moduleId}::${item.id}`, {
          keywords: item.keywords || '',
          sourceRole: item.sourceRole || 'skript',
        });
      }

      let synced = 0;
      for (const src of allLocal) {
        const key = `${src.moduleId}::${src.id}`;
        const existing = remoteMap.get(key);
        const desiredRole = classifySourceOrigin(src);
        if (existing && existing.keywords === (src.keywords || '') && existing.sourceRole === desiredRole) {
          synced += 1;
          continue;
        }
        const ok = await upsertSingleAdminSource(src, token);
        if (ok) synced += 1;
      }

      setAdminSyncedCount(synced);
      setAdminSyncState('synced');
    } catch (err) {
      setAdminSyncState('error');
      setAdminSyncError(
        err instanceof Error ? err.message : 'Admin-Sync fehlgeschlagen.',
      );
    }
  }, [getAdminIdToken, isAdmin, upsertSingleAdminSource]);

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

  useEffect(() => {
    if (!isAdmin || isLoadingStore || !currentUser?.uid) {
      if (!isAdmin) {
        autoSyncedUidRef.current = null;
        setAdminSyncState('idle');
        setAdminSyncedCount(0);
        setAdminSyncError(null);
      }
      return;
    }
    if (autoSyncedUidRef.current === currentUser.uid) return;
    autoSyncedUidRef.current = currentUser.uid;
    void syncAdminSourcesNow();
  }, [currentUser?.uid, isAdmin, isLoadingStore, syncAdminSourcesNow]);

  const applyLookupState = useCallback((req: SourceLookupRequest) => {
    setUploadError(null);
    setUploadNote(null);

    let resolvedModuleId: ModuleId = req.moduleId;
    if (req.pageTarget) {
      const store = sourcesByModuleRef.current;
      const currentSources = store[req.moduleId] ?? [];
      if (!findMatchingScriptSource(currentSources, req.pageTarget, req.terms)) {
        const sibling: ModuleId | null =
          req.moduleId === 'amdpdle' ? 'icddle' : req.moduleId === 'icddle' ? 'amdpdle' : null;
        const candidates: ModuleId[] = [
          ...(sibling ? [sibling] : []),
          ...(Object.keys(store) as ModuleId[]).filter(
            (m) => m !== req.moduleId && m !== sibling,
          ),
        ];
        for (const candMod of candidates) {
          if (findMatchingScriptSource(store[candMod] ?? [], req.pageTarget, req.terms)) {
            resolvedModuleId = candMod;
            break;
          }
        }
      }
    }

    const nextNonce = lookupNonceRef.current + 1;
    lookupNonceRef.current = nextNonce;
    setActiveModuleId(resolvedModuleId);
    setLookupQuery(req.query.trim());
    setLookupTerms(req.terms.filter(Boolean));
    setLookupTitle(req.title?.trim() || '');
    setLookupSourceId(null);
    setLookupPageTarget(req.pageTarget ?? null);
    setRestoredLiveState(null);
    setLookupNonce(nextNonce);
    setActiveView('viewer');
  }, []);

  const applyPreviewState = useCallback((moduleId: ModuleId, sourceId: string) => {
    setUploadError(null);
    setUploadNote(null);
    const nextNonce = lookupNonceRef.current + 1;
    lookupNonceRef.current = nextNonce;
    setActiveModuleId(moduleId);
    setLookupQuery('');
    setLookupTerms([]);
    setLookupTitle('');
    setLookupSourceId(sourceId);
    setLookupPageTarget(null);
    setRestoredLiveState(null);
    setLookupNonce(nextNonce);
    setActiveView('viewer');
  }, []);

  const applyManagerState = useCallback((moduleId: ModuleId) => {
    setUploadError(null);
    setUploadNote(null);
    const nextNonce = lookupNonceRef.current + 1;
    lookupNonceRef.current = nextNonce;
    setActiveModuleId(moduleId);
    setActiveView('manage');
    setRestoredLiveState(null);
    setLookupNonce(nextNonce);
  }, []);

  // Cross-tab BroadcastChannel bridge so an external window opened from another same-origin tab
  // still intercepts lookups from any game/question until closed on Screen 2
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const ch = new BroadcastChannel(SOURCE_WINDOW_CHANNEL);
    channelRef.current = ch;

    const onMessage = (ev: MessageEvent) => {
      const msg = ev.data as Record<string, unknown> | null;
      if (!msg || typeof msg !== 'object') return;
      if (msg.senderId === ownerIdRef.current) return;

      if (msg.type === 'ACK' && typeof msg.requestId === 'string') {
        const resolver = pendingRemoteAcksRef.current.get(msg.requestId);
        if (resolver) {
          pendingRemoteAcksRef.current.delete(msg.requestId);
          resolver();
        }
        return;
      }

      if (!hasLiveExternalWindow()) return;

      if (msg.type === 'OPEN_LOOKUP' && msg.payload && typeof msg.requestId === 'string') {
        applyLookupState(msg.payload as SourceLookupRequest);
        setIsOpen(false);
        ch.postMessage({ type: 'ACK', requestId: msg.requestId, senderId: ownerIdRef.current });
      } else if (
        msg.type === 'OPEN_PREVIEW' &&
        typeof msg.moduleId === 'string' &&
        typeof msg.sourceId === 'string' &&
        typeof msg.requestId === 'string'
      ) {
        applyPreviewState(msg.moduleId as ModuleId, msg.sourceId);
        setIsOpen(false);
        ch.postMessage({ type: 'ACK', requestId: msg.requestId, senderId: ownerIdRef.current });
      } else if (
        msg.type === 'OPEN_MANAGER' &&
        typeof msg.moduleId === 'string' &&
        typeof msg.requestId === 'string'
      ) {
        applyManagerState(msg.moduleId as ModuleId);
        setIsOpen(false);
        ch.postMessage({ type: 'ACK', requestId: msg.requestId, senderId: ownerIdRef.current });
      }
    };

    ch.addEventListener('message', onMessage);
    return () => {
      ch.removeEventListener('message', onMessage);
      if (channelRef.current === ch) channelRef.current = null;
      ch.close();
    };
  }, [applyLookupState, applyManagerState, applyPreviewState, hasLiveExternalWindow]);

  const dispatchToRemoteExternalOrInline = useCallback(
    (
      message: Record<string, unknown>,
      openInlineFallback: () => void,
    ) => {
      const ch = channelRef.current;
      if (!ch || !hasFreshRemoteExternalHeartbeat(ownerIdRef.current)) {
        openInlineFallback();
        return;
      }

      const requestId = `req-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      let settled = false;
      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        pendingRemoteAcksRef.current.delete(requestId);
        clearExternalSourceHeartbeat();
        openInlineFallback();
      }, 160);

      pendingRemoteAcksRef.current.set(requestId, () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        setIsOpen(false);
      });

      ch.postMessage({
        ...message,
        requestId,
        senderId: ownerIdRef.current,
      });
    },
    [],
  );

  const openSourceLookup = useCallback(
    (req: SourceLookupRequest) => {
      if (hasLiveExternalWindow()) {
        applyLookupState(req);
        setIsOpen(false);
        return;
      }
      dispatchToRemoteExternalOrInline(
        { type: 'OPEN_LOOKUP', payload: req },
        () => {
          applyLookupState(req);
          setIsOpen(true);
        },
      );
    },
    [applyLookupState, dispatchToRemoteExternalOrInline, hasLiveExternalWindow],
  );

  const openSourcePreview = useCallback(
    (moduleId: ModuleId, sourceId: string) => {
      if (hasLiveExternalWindow()) {
        applyPreviewState(moduleId, sourceId);
        setIsOpen(false);
        return;
      }
      dispatchToRemoteExternalOrInline(
        { type: 'OPEN_PREVIEW', moduleId, sourceId },
        () => {
          applyPreviewState(moduleId, sourceId);
          setIsOpen(true);
        },
      );
    },
    [applyPreviewState, dispatchToRemoteExternalOrInline, hasLiveExternalWindow],
  );

  const openSourceManager = useCallback(
    (moduleId: ModuleId) => {
      if (hasLiveExternalWindow()) {
        applyManagerState(moduleId);
        setIsOpen(false);
        return;
      }
      dispatchToRemoteExternalOrInline(
        { type: 'OPEN_MANAGER', moduleId },
        () => {
          applyManagerState(moduleId);
          setIsOpen(true);
        },
      );
    },
    [applyManagerState, dispatchToRemoteExternalOrInline, hasLiveExternalWindow],
  );

  const openExternalWindow = useCallback((liveState?: SourceWindowLiveState | null): boolean => {
    const existing = externalWindowRef.current ?? getLiveExternalSourceHandle();
    if (isExternalSourceHandleAlive(existing)) {
      externalWindowRef.current = existing;
      setLiveExternalSourceHandle(existing);
      setExternalWindowHandle(existing);
      writeExternalSourceHeartbeat(ownerIdRef.current);
      try {
        existing.win.focus();
      } catch {
        // Ignore
      }
      setIsOpen(false);
      return true;
    }

    const opened = openExternalSourcePopupWindow();
    if (!opened) return false;

    const nextNonce = lookupNonceRef.current + 1;
    lookupNonceRef.current = nextNonce;
    externalWindowRef.current = opened;
    setLiveExternalSourceHandle(opened);
    writeExternalSourceHeartbeat(ownerIdRef.current);
    setRestoredLiveState(liveState ? { nonce: nextNonce, state: liveState } : null);
    setLookupNonce(nextNonce);
    setExternalWindowHandle(opened);
    setIsOpen(false);
    return true;
  }, []);

  const redockExternalWindow = useCallback((liveState?: SourceWindowLiveState | null) => {
    const current = externalWindowRef.current ?? getLiveExternalSourceHandle();
    const nextNonce = lookupNonceRef.current + 1;
    lookupNonceRef.current = nextNonce;
    externalWindowRef.current = null;
    setLiveExternalSourceHandle(null);
    clearExternalSourceHeartbeat(ownerIdRef.current);
    setRestoredLiveState(liveState ? { nonce: nextNonce, state: liveState } : null);
    setLookupNonce(nextNonce);
    setExternalWindowHandle(null);
    setIsOpen(true);
    if (current && !current.win.closed) {
      try {
        current.win.close();
      } catch {
        // Ignore
      }
    }
  }, []);

  const requestOverviewSourcesTab = useCallback((moduleId: ModuleId) => {
    setIsOpen(false);
    setPendingOverviewSources((prev) => ({
      moduleId,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
  }, []);

  const clearPendingOverviewSources = useCallback(() => {
    setPendingOverviewSources(null);
  }, []);

  const closePopup = useCallback(() => {
    setIsOpen(false);
  }, []);

  const uploadFiles = useCallback(
    async (
      moduleId: ModuleId,
      fileList: FileList | File[] | IncomingSourceFile[],
      options?: { autoSwitchToViewer?: boolean },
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
        if (options?.autoSwitchToViewer) {
          setActiveView('viewer');
        }
        if (isAdmin) {
          void syncAdminSourcesNow();
        }
      }

      return added;
    },
    [isAdmin, syncAdminSourcesNow],
  );

  const removeSource = useCallback(
    async (id: string, moduleId: ModuleId) => {
      await deleteSourceRecord(id);
      setSourcesByModule((prev) => ({
        ...prev,
        [moduleId]: (prev[moduleId] ?? []).filter((s) => s.id !== id),
      }));
      setLookupNonce((n) => n + 1);
      if (isAdmin) {
        void deleteSingleAdminSource(moduleId, id).then(() => syncAdminSourcesNow());
      }
    },
    [deleteSingleAdminSource, isAdmin, syncAdminSourcesNow],
  );

  const updateKeywords = useCallback(
    async (id: string, moduleId: ModuleId, keywords: string) => {
      const updated = await updateSourceKeywordsRecord(id, keywords);
      if (!updated) return;
      setSourcesByModule((prev) => ({
        ...prev,
        [moduleId]: (prev[moduleId] ?? []).map((s) => (s.id === id ? updated : s)),
      }));
      setLookupNonce((n) => n + 1);
      if (isAdmin) {
        void upsertSingleAdminSource(updated);
      }
    },
    [isAdmin, upsertSingleAdminSource],
  );

  const updateSourceRole = useCallback(
    async (id: string, moduleId: ModuleId, role: SourceOriginType) => {
      const updated = await updateSourceRoleRecord(id, role);
      if (!updated) return;
      setSourcesByModule((prev) => ({
        ...prev,
        [moduleId]: (prev[moduleId] ?? []).map((s) => (s.id === id ? updated : s)),
      }));
      setLookupNonce((n) => n + 1);
      if (isAdmin) {
        void upsertSingleAdminSource(updated);
      }
    },
    [isAdmin, upsertSingleAdminSource],
  );

  const getModuleSourceCount = useCallback(
    (moduleId: ModuleId) => (sourcesByModule[moduleId] ?? []).length,
    [sourcesByModule],
  );

  const clearUploadError = useCallback(() => {
    setUploadError(null);
    setUploadNote(null);
  }, []);

  const isDetachedWindowOpen = Boolean(externalWindowHandle);

  const value = useMemo<SourceViewerContextValue>(
    () => ({
      isOpen,
      isDetachedWindowOpen,
      externalWindowHandle,
      activeModuleId,
      activeView,
      lookupQuery,
      lookupTerms,
      lookupTitle,
      lookupSourceId,
      lookupPageTarget,
      lookupNonce,
      restoredLiveState,
      pendingOverviewSources,
      sourcesByModule,
      isLoadingStore,
      indexing,
      uploadError,
      uploadNote,
      clearUploadError,
      setActiveView,
      setActiveModuleId,
      openSourceLookup,
      openSourcePreview,
      openSourceManager,
      openExternalWindow,
      redockExternalWindow,
      requestOverviewSourcesTab,
      clearPendingOverviewSources,
      closePopup,
      uploadFiles,
      removeSource,
      updateKeywords,
      updateSourceRole,
      getModuleSourceCount,
      isAdminSourcesSyncAvailable: isAdmin,
      adminSyncState,
      adminSyncedCount,
      adminSyncError,
      syncAdminSourcesNow,
    }),
    [
      isOpen,
      isDetachedWindowOpen,
      externalWindowHandle,
      activeModuleId,
      activeView,
      lookupQuery,
      lookupTerms,
      lookupTitle,
      lookupSourceId,
      lookupPageTarget,
      lookupNonce,
      restoredLiveState,
      pendingOverviewSources,
      sourcesByModule,
      isLoadingStore,
      indexing,
      uploadError,
      uploadNote,
      clearUploadError,
      openSourceLookup,
      openSourcePreview,
      openSourceManager,
      openExternalWindow,
      redockExternalWindow,
      requestOverviewSourcesTab,
      clearPendingOverviewSources,
      closePopup,
      uploadFiles,
      removeSource,
      updateKeywords,
      updateSourceRole,
      getModuleSourceCount,
      isAdmin,
      adminSyncState,
      adminSyncedCount,
      adminSyncError,
      syncAdminSourcesNow,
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
