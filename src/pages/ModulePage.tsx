import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, FileText, LayoutGrid, Play, Search } from 'lucide-react';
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
import { buildModuleUrl, parseModuleUrl } from '../utils/deepLinks';

interface ModulePageProps {
  moduleId: ModuleId;
  isActive?: boolean;
}

const CATEGORY_LABELS: Record<ModuleMode['category'], string> = {
  lernen: '📖 Grundlagen & Überblick',
  ueben: '🎯 Aktives Training',
  fall: '🩺 Klinische Fälle',
  pruefung: '🎓 Prüfungssimulation',
};

export function ModulePage({ moduleId, isActive = true }: ModulePageProps) {
  const { profile, iframeVersion, handleModuleStateUpdate, awardDirectXp } = usePlatform();
  const { setActiveModuleTabs } = useModuleBar();
  const {
    openSourceLookup,
    openSourcePreview,
    getModuleSourceCount,
    pendingOverviewSources,
    clearPendingOverviewSources,
  } = useSourceViewer();
  const location = useLocation();
  const navigate = useNavigate();
  const mod = MODULE_MAP[moduleId] ?? MODULES[0];
  const progress = profile.modules[mod.id] ?? createEmptyModuleProgress(mod.id);
  const sourceCount = getModuleSourceCount(mod.id);

  // Parse initial deep-link from current URL if this module is being opened directly
  const initialParsedRef = useRef(
    isActive ? parseModuleUrl(location.pathname, location.search) : null,
  );

  // Restore tab from explicit deep-link URL first, else localStorage, else 'overview'
  const [activeTab, setActiveTab] = useState<'overview' | string>(() => {
    const p = initialParsedRef.current;
    if (p && p.module?.id === moduleId && p.tabId) {
      return p.tabId;
    }
    return readSavedModuleTab(moduleId);
  });
  const [overviewSection, setOverviewSection] = useState<'modes' | 'sources'>(() => {
    const p = initialParsedRef.current;
    if (p && p.module?.id === moduleId && p.section) {
      return p.section;
    }
    return 'modes';
  });

  const [subTabs, setSubTabs] = useState<ModuleSubTabItem[]>([]);
  const [iframeBooted, setIframeBooted] = useState(false);
  const [pendingRevealFromOverview, setPendingRevealFromOverview] = useState(false);
  const activeTabRef = useRef<'overview' | string>(activeTab);
  const overviewSectionRef = useRef<'modes' | 'sources'>(overviewSection);
  const isActiveRef = useRef<boolean>(isActive);
  const currentIframeTabRef = useRef<string>('');
  const bootTargetTabRef = useRef<string>('');
  const revealTimerRef = useRef<number | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const iframeReadyRef = useRef(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const overviewScrollRef = useRef<{ winY: number; boxY: number }>({ winY: 0, boxY: 0 });
  const lastSyncedUrlRef = useRef<string>('');
  const deepStateRef = useRef<{
    subIndex: number | null;
    subLabel?: string;
    item: string | null;
    subapp: number | null;
    q: number | null;
  }>({
    subIndex:
      initialParsedRef.current?.module?.id === moduleId
        ? initialParsedRef.current.subIndex
        : null,
    item:
      initialParsedRef.current?.module?.id === moduleId
        ? initialParsedRef.current.item
        : null,
    subapp:
      initialParsedRef.current?.module?.id === moduleId
        ? initialParsedRef.current.subapp
        : null,
    q:
      initialParsedRef.current?.module?.id === moduleId
        ? initialParsedRef.current.q
        : null,
  });

  useEffect(() => {
    isActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    activeTabRef.current = activeTab;
    writeSavedModuleTab(moduleId, activeTab);
  }, [activeTab, moduleId]);

  useEffect(() => {
    overviewSectionRef.current = overviewSection;
  }, [overviewSection]);

  const syncBrowserUrl = useCallback(
    (
      override?: Partial<{
        tabId: 'overview' | string;
        subIndex: number | null;
        subLabel?: string;
        section: 'modes' | 'sources';
        item: string | null;
        subapp: number | null;
        q: number | null;
      }>,
      opts?: { replace?: boolean },
    ) => {
      if (!isActiveRef.current) return;
      const tabId = override?.tabId !== undefined ? override.tabId : activeTabRef.current;
      const section = override?.section !== undefined ? override.section : overviewSectionRef.current;
      const modeObj = mod.modes.find((m) => m.id === tabId);
      let subIndex: number | null =
        override && 'subIndex' in override ? (override.subIndex ?? null) : deepStateRef.current.subIndex;
      if (tabId !== 'overview' && subIndex === null && modeObj?.subTabs?.length) {
        subIndex = readSavedSubTab(mod.id, tabId) ?? 0;
      }
      const subLabel =
        override && 'subLabel' in override ? override.subLabel : deepStateRef.current.subLabel;
      const item = override && 'item' in override ? (override.item ?? null) : deepStateRef.current.item;
      const subapp =
        override && 'subapp' in override ? (override.subapp ?? null) : deepStateRef.current.subapp;
      const q = override && 'q' in override ? (override.q ?? null) : deepStateRef.current.q;

      const nextUrl = buildModuleUrl({
        mod,
        tabId,
        subIndex,
        subLabel,
        section,
        item,
        subapp,
        q,
      });

      const currentUrl = `${window.location.pathname}${window.location.search}`;
      lastSyncedUrlRef.current = nextUrl;
      if (currentUrl !== nextUrl) {
        navigate(nextUrl, { replace: Boolean(opts?.replace) });
      }
    },
    [mod, navigate],
  );

  // Only reset iframe boot state when moduleId or explicit iframeVersion (reset progress) changes
  const prevResetKeyRef = useRef(`${moduleId}::${iframeVersion}`);
  useEffect(() => {
    const key = `${moduleId}::${iframeVersion}`;
    const isInitialMount = prevResetKeyRef.current === key;
    prevResetKeyRef.current = key;
    if (!isInitialMount) {
      const target = readSavedModuleTab(moduleId);
      setActiveTab(target);
      activeTabRef.current = target;
      setOverviewSection('modes');
      overviewSectionRef.current = 'modes';
      deepStateRef.current = { subIndex: null, item: null, subapp: null, q: null };
      setSubTabs([]);
      setIframeBooted(false);
      setPendingRevealFromOverview(false);
      iframeReadyRef.current = false;
    }
    // Safety fallback so iframe never stays invisible even if a network glitch delays PSYCHDLE_BOOT_READY
    const fallbackTimer = window.setTimeout(() => setIframeBooted(true), 650);
    return () => {
      window.clearTimeout(fallbackTimer);
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
        revealTimerRef.current = null;
      }
    };
  }, [moduleId, iframeVersion]);

  // Jump straight to the "Originalquellen hochladen" tab in the module overview when redirected from a game
  useEffect(() => {
    if (!pendingOverviewSources || pendingOverviewSources.moduleId !== mod.id) return;
    setActiveTab('overview');
    activeTabRef.current = 'overview';
    setOverviewSection('sources');
    overviewSectionRef.current = 'sources';
    deepStateRef.current = { subIndex: null, item: null, subapp: null, q: null };
    syncBrowserUrl(
      { tabId: 'overview', section: 'sources', item: null, subapp: null, q: null },
      { replace: false },
    );
    clearPendingOverviewSources();
  }, [pendingOverviewSources, mod.id, clearPendingOverviewSources, syncBrowserUrl]);

  const sendTabToIframe = useCallback(
    (
      tabId: string,
      subIndex?: number | null,
      deep?: { item?: string | null; subapp?: number | null; q?: number | null },
    ) => {
      if (tabId === 'overview') return;
      const targetSub =
        typeof subIndex === 'number' ? subIndex : readSavedSubTab(mod.id, tabId);
      try {
        iframeRef.current?.contentWindow?.postMessage(
          {
            type: deep ? 'PSYCHDLE_DEEP_NAV' : 'PSYCHDLE_SWITCH_TAB',
            moduleId: mod.id,
            tabId,
            subIndex: targetSub,
            item: deep?.item ?? null,
            subapp: deep?.subapp ?? null,
            q: deep?.q ?? null,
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
      deepStateRef.current = { subIndex: index, item: null, subapp: null, q: null };
      setSubTabs((prev) => prev.map((item) => ({ ...item, active: item.index === index })));
      syncBrowserUrl(
        { tabId: currentTab, subIndex: index, item: null, subapp: null, q: null },
        { replace: false },
      );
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
    [mod.id, syncBrowserUrl],
  );

  const openMode = useCallback(
    (tabId: string, explicitSubIndex?: number) => {
      const wasOverview = activeTabRef.current === 'overview';
      if (wasOverview && tabId !== 'overview') {
        overviewScrollRef.current = {
          winY: window.scrollY || document.documentElement.scrollTop || 0,
          boxY: wrapperRef.current?.scrollTop ?? 0,
        };
      }
      const modeObj = mod.modes.find((m) => m.id === tabId);
      const targetSub =
        tabId === 'overview'
          ? null
          : typeof explicitSubIndex === 'number'
            ? explicitSubIndex
            : (readSavedSubTab(mod.id, tabId) ?? (modeObj?.subTabs?.length ? 0 : null));

      if (tabId !== 'overview' && typeof explicitSubIndex === 'number') {
        writeSavedSubTab(mod.id, tabId, explicitSubIndex);
      }
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
        revealTimerRef.current = null;
      }
      const needsIframeSwap =
        wasOverview &&
        tabId !== 'overview' &&
        (!iframeBooted || currentIframeTabRef.current !== tabId);

      if (needsIframeSwap) {
        setPendingRevealFromOverview(true);
        revealTimerRef.current = window.setTimeout(() => {
          setPendingRevealFromOverview(false);
          revealTimerRef.current = null;
        }, 120);
      } else {
        setPendingRevealFromOverview(false);
      }

      setActiveTab(tabId);
      activeTabRef.current = tabId;
      deepStateRef.current = { subIndex: targetSub, item: null, subapp: null, q: null };
      if (tabId === 'overview' || currentIframeTabRef.current !== tabId) {
        setSubTabs([]);
      }
      syncBrowserUrl(
        {
          tabId,
          subIndex: targetSub,
          section: tabId === 'overview' ? overviewSectionRef.current : undefined,
          item: null,
          subapp: null,
          q: null,
        },
        { replace: false },
      );
      if (tabId !== 'overview' && iframeReadyRef.current) {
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
    [sendTabToIframe, mod.id, mod.modes, iframeBooted, syncBrowserUrl],
  );

  // Sync URL -> Module state on direct deep-link visit, browser Back/Forward, or entering bare /module route
  useEffect(() => {
    if (!isActive) return;
    const fullUrl = `${location.pathname}${location.search}`;
    if (fullUrl === lastSyncedUrlRef.current) return;

    const parsed = parseModuleUrl(location.pathname, location.search);
    if (!parsed.module || parsed.module.id !== mod.id) return;

    if (!parsed.hasExplicitDeepPath) {
      // Bare module URL like /icddle -> immediately show canonical deep URL for current state
      syncBrowserUrl(undefined, { replace: true });
      return;
    }

    const nextTab = parsed.tabId ?? activeTabRef.current;
    const nextSection = parsed.section ?? (nextTab === 'overview' ? 'modes' : overviewSectionRef.current);
    const modeObj = mod.modes.find((m) => m.id === nextTab);
    const nextSub =
      nextTab === 'overview'
        ? null
        : parsed.subIndex !== null
          ? parsed.subIndex
          : (readSavedSubTab(mod.id, nextTab) ?? (modeObj?.subTabs?.length ? 0 : null));

    setActiveTab(nextTab);
    activeTabRef.current = nextTab;
    if (nextTab === 'overview') {
      setOverviewSection(nextSection);
      overviewSectionRef.current = nextSection;
    } else if (nextSub !== null) {
      writeSavedSubTab(mod.id, nextTab, nextSub);
    }

    deepStateRef.current = {
      subIndex: nextSub,
      item: parsed.item,
      subapp: parsed.subapp,
      q: parsed.q,
    };
    lastSyncedUrlRef.current = fullUrl;

    if (nextTab !== 'overview' && iframeReadyRef.current) {
      sendTabToIframe(nextTab, nextSub, {
        item: parsed.item,
        subapp: parsed.subapp,
        q: parsed.q,
      });
    }
  }, [isActive, location.pathname, location.search, mod.id, mod.modes, sendTabToIframe, syncBrowserUrl]);

  // Register active module tabs & Level-3 sub-games with Layout's hover/click collapsible Module Bar only when active
  useEffect(() => {
    if (!isActive) return;
    setActiveModuleTabs({
      moduleId: mod.id,
      activeTab,
      onSelectTab: openMode,
      subTabs: activeTab === 'overview' ? [] : subTabs,
      onSelectSubTab: selectSubTab,
    });
  }, [
    isActive,
    mod.id,
    activeTab,
    openMode,
    subTabs,
    selectSubTab,
    setActiveModuleTabs,
  ]);

  // Request fresh sub-tabs if returning to an active module whose sub-tab bar hasn't synced yet
  useEffect(() => {
    if (!isActive || activeTab === 'overview' || !iframeReadyRef.current) return;
    try {
      iframeRef.current?.contentWindow?.postMessage(
        {
          type: 'PSYCHDLE_REQUEST_SUBTABS',
          moduleId: mod.id,
        },
        window.location.origin,
      );
    } catch {}
  }, [isActive, activeTab, mod.id]);

  const handleIframeLoad = useCallback(() => {
    iframeReadyRef.current = true;
    const target = activeTabRef.current;
    // Only send an explicit switch if the user changed tabs while the iframe was still loading;
    // otherwise the iframe's own query-string boot (?tab=...&sub=...) handles it cleanly with zero double-switch flash.
    if (target !== 'overview' && target !== bootTargetTabRef.current) {
      const savedSub = readSavedSubTab(mod.id, target);
      window.setTimeout(() => {
        sendTabToIframe(target, savedSub);
      }, 40);
    }
  }, [sendTabToIframe, mod.id]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'PSYCHDLE_BOOT_READY' && data.moduleId === moduleId) {
        iframeReadyRef.current = true;
        currentIframeTabRef.current = bootTargetTabRef.current;
        setIframeBooted(true);
        if (activeTabRef.current !== 'overview' && activeTabRef.current !== bootTargetTabRef.current) {
          sendTabToIframe(activeTabRef.current, readSavedSubTab(mod.id, activeTabRef.current));
        } else {
          setPendingRevealFromOverview(false);
        }
      }

      if (
        data.type === 'PSYCHDLE_AWARD_XP' &&
        data.moduleId === moduleId &&
        typeof data.xp === 'number' &&
        data.xp >= 0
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
        typeof data.tabId === 'string'
      ) {
        currentIframeTabRef.current = data.tabId;
        if (data.tabId === activeTabRef.current) {
          if (revealTimerRef.current !== null) {
            window.clearTimeout(revealTimerRef.current);
            revealTimerRef.current = null;
          }
          setPendingRevealFromOverview(false);
        }
        if (activeTabRef.current !== 'overview') {
          const known = mod.modes.some((m) => m.id === data.tabId);
          if (known) {
            const changedTab = activeTabRef.current !== data.tabId;
            setActiveTab(data.tabId);
            activeTabRef.current = data.tabId;
            if (changedTab) {
              deepStateRef.current = {
                subIndex: readSavedSubTab(mod.id, data.tabId),
                item: null,
                subapp: null,
                q: null,
              };
              syncBrowserUrl(
                { tabId: data.tabId, subIndex: deepStateRef.current.subIndex, item: null, subapp: null, q: null },
                { replace: false },
              );
            }
          }
        }
      }

      // Sync Level-3 sub-games within the active category into the collapsible Module Bar & browser URL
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
        const activeSub = clean.find((item) => item.active);
        if (activeSub && activeTabRef.current !== 'overview') {
          const prevSub = deepStateRef.current.subIndex;
          writeSavedSubTab(mod.id, activeTabRef.current, activeSub.index);
          deepStateRef.current = {
            ...deepStateRef.current,
            subIndex: activeSub.index,
            subLabel: activeSub.label,
          };
          syncBrowserUrl(
            {
              tabId: activeTabRef.current,
              subIndex: activeSub.index,
              subLabel: activeSub.label,
            },
            { replace: prevSub === null || prevSub === activeSub.index },
          );
        }
      }

      // Sync live inner state (Detailansicht item, KVTdle subapp, game/quiz/case question number) into the browser URL
      if (
        data.type === 'PSYCHDLE_DEEP_STATE' &&
        data.moduleId === moduleId &&
        activeTabRef.current !== 'overview'
      ) {
        const nextItem =
          typeof data.item === 'string' && data.item.trim() ? data.item.trim() : null;
        const nextSubapp =
          typeof data.subapp === 'number' && data.subapp >= 1 ? Math.floor(data.subapp) : null;
        const nextQ =
          typeof data.q === 'number' && data.q >= 1 ? Math.floor(data.q) : null;

        const prev = deepStateRef.current;
        const itemChanged = prev.item !== nextItem || prev.subapp !== nextSubapp;
        const qChanged = prev.q !== nextQ;
        if (itemChanged || qChanged) {
          deepStateRef.current = {
            ...prev,
            item: nextItem,
            subapp: nextSubapp,
            q: nextQ,
          };
          syncBrowserUrl(
            {
              tabId: activeTabRef.current,
              item: nextItem,
              subapp: nextSubapp,
              q: nextQ,
            },
            // Push history entry when opening/closing/switching a concept/item so browser Back works cleanly;
            // replace when stepping question numbers so Back returns to the previous view without 20 clicks.
            { replace: !itemChanged },
          );
        }
      }

      // Open floating Original Source PDF/diagram popup directly from any quiz/solution card
      if (data.type === 'PSYCHDLE_OPEN_SOURCE' && data.moduleId === moduleId && isActiveRef.current) {
        const terms = Array.isArray(data.terms)
          ? data.terms.filter((t: unknown): t is string => typeof t === 'string' && t.trim().length > 0)
          : [];
        const preferred =
          typeof data.preferModuleId === 'string' && data.preferModuleId === 'icddle'
            ? ('icddle' as ModuleId)
            : null;
        const targetSourceModule: ModuleId =
          preferred && getModuleSourceCount(moduleId) === 0 && getModuleSourceCount(preferred) > 0
            ? preferred
            : moduleId;

        const targetSkriptNum =
          typeof data.targetSkriptNum === 'number' && Number.isFinite(data.targetSkriptNum) && data.targetSkriptNum > 0
            ? Math.floor(data.targetSkriptNum)
            : null;
        const targetPage =
          typeof data.targetPage === 'number' && Number.isFinite(data.targetPage) && data.targetPage > 0
            ? Math.floor(data.targetPage)
            : null;
        const targetPageEnd =
          typeof data.targetPageEnd === 'number' && Number.isFinite(data.targetPageEnd) && data.targetPageEnd > 0
            ? Math.floor(data.targetPageEnd)
            : null;
        const targetFileHint =
          typeof data.targetFileHint === 'string' && data.targetFileHint.trim()
            ? data.targetFileHint.trim()
            : null;
        const targetPageCount =
          typeof data.targetPageCount === 'number' && Number.isFinite(data.targetPageCount) && data.targetPageCount > 0
            ? Math.floor(data.targetPageCount)
            : null;
        const pageTarget =
          targetSkriptNum || targetPage || targetFileHint
            ? {
                skriptNum: targetSkriptNum,
                pageStart: targetPage,
                pageEnd: targetPageEnd,
                fileHint: targetFileHint,
                expectedPageCount: targetPageCount,
              }
            : null;

        openSourceLookup({
          moduleId: targetSourceModule,
          query: typeof data.query === 'string' ? data.query : terms[0] ?? '',
          terms,
          title: typeof data.title === 'string' ? data.title : undefined,
          pageTarget,
        });
      }
    };

    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [
    moduleId,
    mod.id,
    mod.modes,
    handleModuleStateUpdate,
    awardDirectXp,
    openSourceLookup,
    getModuleSourceCount,
    sendTabToIframe,
    syncBrowserUrl,
  ]);

  const firstModeId = mod.modes[0]?.id ?? 'mindmap';
  const reviewCount = progress.uncertainCount + progress.repeatCount;

  // Compute initial iframe URL once per module mount / reset so deep-linked tab, subtab, item & question boot immediately
  const initialIframeSrc = useMemo(() => {
    const p = initialParsedRef.current;
    const isThisMod = p && p.module?.id === mod.id;
    const savedTab = isThisMod && p.tabId ? p.tabId : readSavedModuleTab(mod.id);
    const bootTab = savedTab !== 'overview' ? savedTab : firstModeId;
    bootTargetTabRef.current = bootTab;
    const savedSub =
      isThisMod && p.subIndex !== null ? p.subIndex : readSavedSubTab(mod.id, bootTab);

    const qs = new URLSearchParams();
    qs.set('tab', bootTab);
    if (savedSub !== null) qs.set('sub', String(savedSub));
    if (isThisMod && p.item) qs.set('item', p.item);
    if (isThisMod && p.subapp !== null) qs.set('subapp', String(p.subapp));
    if (isThisMod && p.q !== null) qs.set('q', String(p.q));
    qs.set('v', '109');
    return `${mod.iframeSrc}?${qs.toString()}`;
  }, [mod.id, mod.iframeSrc, firstModeId, iframeVersion]);

  const showOverviewLayer = activeTab === 'overview' || pendingRevealFromOverview;

  // Track overview scroll position while visible and restore it immediately when returning to overview
  useEffect(() => {
    if (!isActive || !showOverviewLayer) return;
    const target = { ...overviewScrollRef.current };
    let restoring = target.winY > 0 || target.boxY > 0;
    const apply = () => {
      const el = wrapperRef.current;
      if (el && target.boxY > 0 && el.scrollHeight > el.clientHeight) {
        el.scrollTop = target.boxY;
      }
      if (target.winY > 0) {
        try {
          window.scrollTo({ top: target.winY, behavior: 'instant' as ScrollBehavior });
        } catch {
          window.scrollTo(0, target.winY);
        }
      }
    };
    let raf2 = 0;
    let restoreTimer = 0;
    if (restoring) {
      apply();
    }
    const raf1 = window.requestAnimationFrame(() => {
      if (restoring) apply();
      raf2 = window.requestAnimationFrame(() => {
        if (restoring) apply();
        restoreTimer = window.setTimeout(() => {
          restoring = false;
        }, 80);
      });
    });
    const el = wrapperRef.current;
    const onWinScroll = () => {
      if (restoring) return;
      overviewScrollRef.current.winY = window.scrollY || document.documentElement.scrollTop || 0;
    };
    const onBoxScroll = () => {
      if (restoring) return;
      if (wrapperRef.current) {
        overviewScrollRef.current.boxY = wrapperRef.current.scrollTop;
      }
    };
    window.addEventListener('scroll', onWinScroll, { passive: true });
    el?.addEventListener('scroll', onBoxScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (restoreTimer) window.clearTimeout(restoreTimer);
      window.removeEventListener('scroll', onWinScroll);
      el?.removeEventListener('scroll', onBoxScroll);
    };
  }, [isActive, showOverviewLayer]);

  // On mobile (<768px), lock outer document scroll while a full-screen module iframe is active so only the iframe scrolls (zero parent/iframe fighting or bottom gray gap)
  useEffect(() => {
    if (!isActive || showOverviewLayer) return;
    document.documentElement.classList.add('psychdle-mobile-iframe-lock');
    return () => {
      document.documentElement.classList.remove('psychdle-mobile-iframe-lock');
    };
  }, [isActive, showOverviewLayer]);

  // If keyboard focus sits on the parent window (e.g. after closing a popup or switching tabs),
  // forward plain Enter to the active module iframe so Enter still triggers «Weiter →».
  useEffect(() => {
    if (!isActive || showOverviewLayer) return;
    const onParentKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing || e.repeat) {
        return;
      }
      // Do not hijack Enter if any React dialog/modal is open
      if (document.querySelector('[role="dialog"], [aria-modal="true"]')) return;
      const activeEl = document.activeElement;
      const iframeEl = iframeRef.current;
      // Only forward when focus is on body/html or the iframe itself (never hijack links/buttons/inputs in header)
      if (
        activeEl &&
        activeEl !== document.body &&
        activeEl !== document.documentElement &&
        activeEl !== iframeEl
      ) {
        return;
      }
      try {
        iframeEl?.contentWindow?.postMessage(
          { type: 'PSYCHDLE_TRIGGER_NEXT_ON_ENTER', moduleId: mod.id },
          window.location.origin,
        );
      } catch {
        // Ignore cross-frame timing issues
      }
    };
    window.addEventListener('keydown', onParentKeyDown);
    return () => window.removeEventListener('keydown', onParentKeyDown);
  }, [isActive, showOverviewLayer, mod.id]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden={!isActive}
      className={
        !isActive
          ? 'pointer-events-none invisible fixed inset-x-0 top-13 bottom-0 -z-10 flex w-full max-w-full min-w-0 flex-col overflow-hidden bg-[#F8FAFC]'
          : showOverviewLayer
            ? 'relative flex w-full max-w-full min-w-0 flex-1 flex-col overflow-x-clip bg-[#F8FAFC] md:h-full md:min-h-0 md:flex-1 md:overflow-y-auto'
            : 'fixed inset-x-0 top-0 bottom-[calc(3.5rem+env(safe-area-inset-bottom,0px))] z-10 flex w-full max-w-full min-w-0 flex-col overflow-hidden bg-[#F8FAFC] md:static md:inset-auto md:z-auto md:h-full md:min-h-0 md:flex-1'
      }
    >
      {/* Unified ZHAW Subject Overview ("Was möchtest du heute trainieren?") */}
      {showOverviewLayer ? (
        <div className="relative z-10 mx-auto w-full flex-1 bg-[#F8FAFC] px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
          {/* Editorial Subject Header */}
          <section className="flex flex-col gap-3 border-b border-slate-200 pb-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-5xl">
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
                onClick={() =>
                  openSourceLookup({
                    moduleId: mod.id,
                    query: '',
                    terms: [],
                    title: mod.title,
                  })
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#BFDBFE] bg-white px-4 py-2 text-sm font-semibold text-[#005A9C] transition-colors hover:border-[#005A9C] hover:bg-[#EBF4FB] whitespace-nowrap cursor-pointer"
              >
                <Search className="h-4 w-4" />
                <span>Originalquellen durchsuchen</span>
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
              data-tour="module-modes-tab"
              aria-selected={overviewSection === 'modes'}
              onClick={() => {
                setOverviewSection('modes');
                overviewSectionRef.current = 'modes';
                syncBrowserUrl({ tabId: 'overview', section: 'modes', item: null, subapp: null, q: null }, { replace: false });
              }}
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
              data-tour="module-sources-tab"
              aria-selected={overviewSection === 'sources'}
              onClick={() => {
                setOverviewSection('sources');
                overviewSectionRef.current = 'sources';
                syncBrowserUrl({ tabId: 'overview', section: 'sources', item: null, subapp: null, q: null }, { replace: false });
              }}
              className={`relative inline-flex min-h-[42px] items-center gap-2 px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                overviewSection === 'sources'
                  ? 'text-[#005A9C] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#005A9C]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="h-4 w-4" />
              <span>Originalquellen hochladen</span>
              <span className="font-mono-num text-xs font-medium text-slate-500">
                ({sourceCount})
              </span>
            </button>
          </div>

          {overviewSection === 'sources' ? (
            <section
              aria-label="Originalquellen hochladen"
              data-tour="module-sources-panel"
              className="mt-5 w-full"
            >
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
                      className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all duration-150 hover:border-[#005A9C]/50 hover:shadow-sm cursor-pointer"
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

      {/* Always-Mounted Zero-Loss Module Host Iframe (uses visibility instead of display:none so compositor surface never drops or flashes white) */}
      <iframe
        ref={iframeRef}
        key={`${moduleId}-${iframeVersion}`}
        src={initialIframeSrc}
        onLoad={handleIframeLoad}
        title={`${mod.title} – ${mod.subtitle}`}
        style={{ width: '1px', minWidth: '100%', maxWidth: '100%' }}
        className={
          showOverviewLayer
            ? 'pointer-events-none invisible absolute inset-0 -z-10 h-full w-full border-0 bg-[#F8FAFC]'
            : `h-full min-h-0 w-full flex-1 border-0 bg-[#F8FAFC] ${iframeBooted ? 'opacity-100' : 'opacity-0'}`
        }
      />
    </div>
  );
}
