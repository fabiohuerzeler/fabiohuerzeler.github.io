import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, ChevronDown, LayoutGrid, MessageSquare, Trophy, User } from 'lucide-react';
import { ModuleBarProvider, useModuleBar } from '../context/ModuleBarContext';
import { usePlatform } from '../context/PlatformContext';
import {
  MODULES,
  createEmptyModuleProgress,
  readSavedModuleTab,
  readSavedSubTab,
  writeSavedModuleTab,
  writeSavedSubTab,
} from '../data/modules';
import { AuthModal } from './AuthModal';
import { BadgeUnlockModal } from './BadgeUnlockModal';
import { LevelUpModal } from './LevelUpModal';
import { ModulePreviewOverlay, type LivePreviewTarget } from './ModulePreviewOverlay';
import { PseudonymModal } from './PseudonymModal';
import { SourceViewerPopup } from './SourceViewerPopup';
import { ToastStack } from './ToastStack';

const NAV_ITEMS = [
  { to: '/', label: 'Hub', end: true, icon: LayoutGrid },
  { to: MODULES[0]?.route ?? '/amdpdle', label: 'Module', end: false, icon: BookOpen, isModuleTrigger: true },
  { to: '/leaderboard', label: 'Rangliste', end: false, icon: Trophy },
  { to: '/feedback', label: 'Feedback', end: false, icon: MessageSquare },
  { to: '/profil', label: 'Profil', end: false, icon: User },
];

const MODULE_PATHS = MODULES.map((m) => m.route);

function LayoutShell({ children }: { children: React.ReactNode }) {
  const { profile, setAuthModalOpen } = usePlatform();
  const {
    isOpen,
    openBar,
    scheduleClose,
    closeBarImmediate,
    handleTriggerClick,
    activeModuleTabs,
  } = useModuleBar();
  const location = useLocation();
  const navigate = useNavigate();

  const activeModule = MODULES.find((m) => m.route === location.pathname) ?? null;
  const isModuleRoute = activeModule !== null || MODULE_PATHS.includes(location.pathname);

  // Remember last active module route so returning to «Module» from Hub/Rangliste/Feedback/Profil lands at the exact same module
  useEffect(() => {
    if (activeModule) {
      try {
        localStorage.setItem('psychdle_last_module_route_v1', activeModule.route);
      } catch {}
    }
  }, [activeModule]);

  // Only collapse drawer automatically when navigating away to a non-module route (Hub, Profil, etc.)
  useEffect(() => {
    if (!MODULE_PATHS.includes(location.pathname)) {
      closeBarImmediate();
    }
  }, [location.pathname, closeBarImmediate]);

  const handleModuleNavClick = () => {
    if (!isModuleRoute) {
      let lastRoute: string | null = null;
      try {
        const stored = localStorage.getItem('psychdle_last_module_route_v1');
        if (stored && MODULE_PATHS.includes(stored)) {
          lastRoute = stored;
        }
      } catch {}
      if (lastRoute) {
        closeBarImmediate();
        navigate(lastRoute);
        return;
      }
    }
    handleTriggerClick();
  };

  const collapseIfTouchOnly = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: none) and (pointer: coarse)').matches
    ) {
      closeBarImmediate();
    } else {
      openBar(false);
    }
  };

  const activeProgress = activeModule
    ? (profile.modules[activeModule.id] ?? createEmptyModuleProgress(activeModule.id))
    : null;

  const syncedTabs =
    activeModule && activeModuleTabs?.moduleId === activeModule.id ? activeModuleTabs : null;

  // Desktop hover-preview state across all 3 levels (hover previews child games; only clicks select/navigate)
  const [hoveredModuleId, setHoveredModuleId] = useState<string | null>(null);
  const [hoveredModeId, setHoveredModeId] = useState<'overview' | string | null>(null);
  const [hoveredSubIndex, setHoveredSubIndex] = useState<number | null>(null);

  const clearHoverPreview = () => {
    setHoveredModuleId(null);
    setHoveredModeId(null);
    setHoveredSubIndex(null);
  };

  useEffect(() => {
    if (!isOpen) {
      clearHoverPreview();
    }
  }, [isOpen]);

  const previewModule =
    (hoveredModuleId ? MODULES.find((m) => m.id === hoveredModuleId) : null) ?? activeModule;
  const isPreviewingActiveModule =
    previewModule !== null && previewModule.id === activeModule?.id;
  const previewProgress = previewModule
    ? (profile.modules[previewModule.id] ?? createEmptyModuleProgress(previewModule.id))
    : null;

  const previewModeId: 'overview' | string | null = previewModule
    ? hoveredModeId !== null
      ? hoveredModeId
      : isPreviewingActiveModule
        ? (syncedTabs?.activeTab ?? 'overview')
        : readSavedModuleTab(previewModule.id)
    : null;

  const previewModeObj =
    previewModule && previewModeId && previewModeId !== 'overview'
      ? (previewModule.modes.find((m) => m.id === previewModeId) ?? null)
      : null;

  const isPreviewingExactActiveMode =
    isPreviewingActiveModule &&
    previewModeId !== null &&
    previewModeId === (syncedTabs?.activeTab ?? 'overview');

  const hasAnyHoverPreview =
    hoveredModuleId !== null || hoveredModeId !== null || hoveredSubIndex !== null;

  const displaySubTabs: Array<{
    index: number;
    label: string;
    active: boolean;
    isSavedLast?: boolean;
  }> = (() => {
    if (!previewModule || !previewModeId || previewModeId === 'overview') return [];
    if (isPreviewingExactActiveMode && syncedTabs && syncedTabs.subTabs.length > 0) {
      return syncedTabs.subTabs;
    }
    if (previewModeObj?.subTabs && previewModeObj.subTabs.length > 0) {
      const savedSub = readSavedSubTab(previewModule.id, previewModeObj.id);
      return previewModeObj.subTabs.map((label, index) => ({
        index,
        label,
        active: false,
        isSavedLast: savedSub === index,
      }));
    }
    return [];
  })();

  const showRow3SubTabs = displaySubTabs.length > 0;

  // Compute live viewport preview target whenever the user hovers any Level 1 / 2 / 3 item that differs from the currently active game
  const activeSubIndex = syncedTabs?.subTabs.find((s) => s.active)?.index ?? null;
  const livePreviewTarget: LivePreviewTarget | null = (() => {
    if (!isOpen || !hasAnyHoverPreview || !previewModule || !previewModeId) return null;
    const targetSubIndex =
      previewModeId === 'overview'
        ? null
        : hoveredSubIndex !== null
          ? hoveredSubIndex
          : isPreviewingExactActiveMode
            ? activeSubIndex
            : (readSavedSubTab(previewModule.id, previewModeId) ??
              (previewModeObj?.subTabs && previewModeObj.subTabs.length > 0 ? 0 : null));

    const isSameAsCurrentScreen =
      activeModule !== null &&
      previewModule.id === activeModule.id &&
      previewModeId === (syncedTabs?.activeTab ?? 'overview') &&
      (previewModeId === 'overview' ||
        targetSubIndex === null ||
        activeSubIndex === null ||
        targetSubIndex === activeSubIndex);

    if (isSameAsCurrentScreen) return null;

    return {
      moduleId: previewModule.id,
      tabId: previewModeId,
      subIndex: targetSubIndex,
    };
  })();

  const handleDesktopSelectMode = (targetModuleId: string, targetRoute: string, tabId: 'overview' | string) => {
    clearHoverPreview();
    if (activeModule?.id === targetModuleId) {
      syncedTabs?.onSelectTab(tabId);
      collapseIfTouchOnly();
    } else {
      writeSavedModuleTab(targetModuleId, tabId);
      openBar(false);
      navigate(targetRoute);
    }
  };

  const handleDesktopSelectSubTab = (
    targetModuleId: string,
    targetRoute: string,
    tabId: string,
    subIndex: number,
  ) => {
    clearHoverPreview();
    if (activeModule?.id === targetModuleId) {
      if (syncedTabs?.activeTab === tabId) {
        syncedTabs.onSelectSubTab(subIndex);
      } else {
        syncedTabs?.onSelectTab(tabId, subIndex);
      }
      collapseIfTouchOnly();
    } else {
      writeSavedModuleTab(targetModuleId, tabId);
      writeSavedSubTab(targetModuleId, tabId, subIndex);
      openBar(false);
      navigate(targetRoute);
    }
  };

  // Track live desktop header height so the live preview overlay always aligns flush below the expanded header
  const headerRef = useRef<HTMLElement | null>(null);
  const [desktopHeaderHeight, setDesktopHeaderHeight] = useState(52);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const updateHeight = () => {
      const h = Math.round(el.getBoundingClientRect().height);
      if (h > 0) setDesktopHeaderHeight(h);
    };
    updateHeight();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Mobile bottom-sheet drag/swipe-down dismissal state
  const mobileSheetRef = useRef<HTMLDivElement | null>(null);
  const dragStartYRef = useRef<number | null>(null);
  const dragModeRef = useRef<'pointer' | 'touch' | null>(null);
  const [sheetDragY, setSheetDragY] = useState(0);
  const [isDraggingSheet, setIsDraggingSheet] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      dragStartYRef.current = null;
      dragModeRef.current = null;
      setSheetDragY(0);
      setIsDraggingSheet(false);
    }
  }, [isOpen]);

  const finishSheetDrag = (finalDeltaY: number) => {
    dragStartYRef.current = null;
    dragModeRef.current = null;
    setIsDraggingSheet(false);
    setSheetDragY(0);
    if (finalDeltaY >= 48) {
      closeBarImmediate();
    }
  };

  const handleGrabberPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragStartYRef.current = e.clientY;
    dragModeRef.current = 'pointer';
    setIsDraggingSheet(true);
    setSheetDragY(0);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handleGrabberPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragModeRef.current !== 'pointer' || dragStartYRef.current === null) return;
    const delta = Math.max(0, e.clientY - dragStartYRef.current);
    setSheetDragY(delta);
  };

  const handleGrabberPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragModeRef.current !== 'pointer' || dragStartYRef.current === null) return;
    const delta = Math.max(0, e.clientY - dragStartYRef.current);
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {}
    finishSheetDrag(delta);
  };

  const handleSheetTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (dragModeRef.current === 'pointer') return;
    if (e.touches.length !== 1) return;
    const el = mobileSheetRef.current;
    if (el && el.scrollTop > 2) return;
    dragStartYRef.current = e.touches[0].clientY;
    dragModeRef.current = 'touch';
    setSheetDragY(0);
  };

  const handleSheetTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (dragModeRef.current !== 'touch' || dragStartYRef.current === null) return;
    if (e.touches.length !== 1) return;
    const delta = e.touches[0].clientY - dragStartYRef.current;
    if (delta > 6) {
      setIsDraggingSheet(true);
      setSheetDragY(delta);
    } else {
      setSheetDragY(0);
    }
  };

  const handleSheetTouchEnd = () => {
    if (dragModeRef.current !== 'touch') return;
    finishSheetDrag(sheetDragY);
  };

  return (
    <div
      className={`flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] ${
        isModuleRoute ? 'md:h-dvh md:overflow-hidden' : ''
      }`}
    >
      {/* Strict 3-Zone Top Bar + In-Flow Collapsible Desktop Module Bar */}
      <header
        ref={headerRef}
        onMouseEnter={() => {
          if (isOpen) openBar(false);
        }}
        onMouseLeave={() => {
          if (
            isOpen &&
            typeof window !== 'undefined' &&
            window.matchMedia('(hover: hover)').matches
          ) {
            scheduleClose(280);
          }
        }}
        className={`z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md transition-[transform,opacity,box-shadow] duration-200 ease-out md:sticky md:top-0 md:shrink-0 md:translate-y-0 md:opacity-100 md:pointer-events-auto ${
          isOpen ? 'md:shadow-sm' : ''
        } ${
          isModuleRoute
            ? isOpen
              ? 'fixed inset-x-0 top-0 translate-y-0 opacity-100 pointer-events-auto shadow-sm'
              : 'fixed inset-x-0 top-0 -translate-y-full opacity-0 pointer-events-none'
            : 'sticky top-0'
        }`}
      >
        <div className="mx-auto flex h-13 w-full max-w-[1920px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
          {/* Zone 1: Contextual Brand Lockup (Active Module Emoji + Title -> Module Overview; Psychdle Psi-Tile -> Hub) */}
          {activeModule ? (
            <button
              type="button"
              onClick={() => {
                syncedTabs?.onSelectTab('overview');
                closeBarImmediate();
              }}
              className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 cursor-pointer"
            >
              <span
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-base leading-none"
                aria-hidden="true"
              >
                {activeModule.emoji}
              </span>
              <span>{activeModule.title}</span>
            </button>
          ) : (
            <Link
              to="/"
              onClick={closeBarImmediate}
              className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
            >
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="h-7 w-7 shrink-0"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="30" height="30" rx="8" fill="#004377" />
                <rect x="1" y="1" width="30" height="28" rx="8" fill="#005A9C" />
                <path
                  d="M16 7.5V22.5M9.5 10C9.5 15.6 12.1 18 16 18C19.9 18 22.5 15.6 22.5 10"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Psychdle</span>
            </Link>
          )}

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Hauptnavigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {NAV_ITEMS.map((item) => {
              if (item.isModuleTrigger) {
                const active = isModuleRoute || isOpen;
                return (
                  <button
                    key={item.label}
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onMouseEnter={() => openBar(true)}
                    onClick={handleModuleNavClick}
                    className={`relative inline-flex h-13 items-center gap-1 px-3 -mx-3 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'font-semibold text-[#005A9C] after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-[#005A9C]'
                        : 'hover:text-slate-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#005A9C]' : 'opacity-70'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              }

              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.end}
                  onClick={closeBarImmediate}
                  className={({ isActive }) =>
                    `relative inline-flex h-13 items-center whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'font-semibold text-[#005A9C] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#005A9C]'
                        : 'hover:text-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            {profile.isGuest ? (
              <button
                type="button"
                onClick={() => {
                  closeBarImmediate();
                  setAuthModalOpen(true);
                }}
                className="min-h-[38px] rounded-lg bg-[#005A9C] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#004377] whitespace-nowrap shrink-0"
              >
                Anmelden
              </button>
            ) : (
              <Link
                to="/profil"
                onClick={closeBarImmediate}
                className="flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                <span className="max-w-[140px] truncate">{profile.displayName}</span>
                <span className="font-mono-num text-[#005A9C]">Lv.{profile.level}</span>
              </Link>
            )}
          </div>
        </div>

        {/* Desktop Collapsible Module Switcher & Training Tab Bar (In-flow accordion pushing content down cleanly) */}
        <div
          onMouseEnter={() => openBar(false)}
          aria-hidden={!isOpen}
          className={`hidden md:grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out ${
            isOpen
              ? 'grid-rows-[1fr] opacity-100 visible'
              : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
          }`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-slate-100 bg-white/98">
            {/* Row 1: Balanced 3-Zone Bar (Subtle subtitle/spacer left · All 6 Modules centered directly under «Module» · Progress/XP right) */}
            <div className="mx-auto flex w-full max-w-[1920px] flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6 lg:px-8 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:gap-4">
              <div className="hidden min-w-0 items-center gap-2 xl:flex xl:justify-self-start">
                {previewModule ? (
                  <>
                    {!isPreviewingActiveModule ? (
                      <span className="shrink-0 rounded bg-[#005A9C]/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#005A9C]">
                        Vorschau
                      </span>
                    ) : null}
                    <span className="hidden text-xs font-medium text-slate-500 2xl:inline truncate">
                      {previewModule.subtitle}
                    </span>
                  </>
                ) : (
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                    Fach wählen oder hovern
                  </span>
                )}
              </div>

              {/* Centered 6-Module Switcher directly below the centered «Module» nav trigger */}
              <div className="flex max-w-full items-center overflow-x-auto xl:justify-self-center">
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5">
                  {MODULES.map((m) => {
                    const isActiveMod = activeModule?.id === m.id;
                    const isHoveredMod = hoveredModuleId === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'touch') return;
                          setHoveredModuleId(m.id);
                          setHoveredModeId(null);
                          setHoveredSubIndex(null);
                        }}
                        onClick={() => {
                          clearHoverPreview();
                          openBar(false);
                          navigate(m.route);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActiveMod
                            ? 'bg-white text-[#005A9C] shadow-xs'
                            : isHoveredMod
                              ? 'bg-white/85 text-[#005A9C] ring-1 ring-[#005A9C]/35'
                              : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span aria-hidden="true">{m.emoji}</span>
                        <span>{m.shortTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact Tabular Progress & XP (right-aligned balance cell) */}
              <div className="hidden items-center justify-end gap-2 text-xs text-slate-600 whitespace-nowrap shrink-0 sm:flex xl:justify-self-end">
                {previewModule && previewProgress ? (
                  <>
                    <div className="w-20">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${previewProgress.progressPct}%`,
                            backgroundColor: previewModule.accentColor,
                          }}
                        />
                      </div>
                    </div>
                    <span className="font-mono-num font-semibold text-slate-800">
                      {previewProgress.progressPct}%
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono-num font-semibold text-[#005A9C]">
                      {profile.xp.toLocaleString('de-CH')} XP
                    </span>
                  </>
                ) : (
                  <span className="font-mono-num font-semibold text-[#005A9C]">
                    {profile.xp.toLocaleString('de-CH')} XP
                  </span>
                )}
              </div>
            </div>

          {/* Row 2: Training Tabs for the Active or Hover-Previewed Module */}
          {previewModule ? (
            <div className="border-t border-slate-100">
              <div className="mx-auto w-full max-w-[1920px] overflow-x-auto px-4 py-1 sm:px-6 lg:px-8">
                <nav
                  aria-label={`Trainingsbereiche in ${previewModule.title}`}
                  className="mx-auto flex w-fit min-w-max items-center gap-1"
                >
                  {(() => {
                    const isOverviewActive =
                      isPreviewingActiveModule && (syncedTabs?.activeTab ?? 'overview') === 'overview';
                    const isOverviewPreviewed =
                      !isOverviewActive && previewModeId === 'overview' && hasAnyHoverPreview;
                    return (
                      <button
                        type="button"
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'touch') return;
                          setHoveredModeId('overview');
                          setHoveredSubIndex(null);
                        }}
                        onClick={() =>
                          handleDesktopSelectMode(previewModule.id, previewModule.route, 'overview')
                        }
                        className={`relative inline-flex min-h-[42px] items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-[13px] cursor-pointer ${
                          isOverviewActive
                            ? 'text-[#005A9C] after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-[#005A9C]'
                            : isOverviewPreviewed
                              ? 'bg-[#005A9C]/6 text-[#005A9C] after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-[#005A9C]/35'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <span aria-hidden="true">🏠</span>
                        <span>Übersicht</span>
                      </button>
                    );
                  })()}

                  <span
                    className="mx-1.5 h-5 w-[1.5px] shrink-0 rounded-full bg-slate-300/80"
                    aria-hidden="true"
                  />

                  {previewModule.modes.map((mode) => {
                    const isModeActive =
                      isPreviewingActiveModule && syncedTabs?.activeTab === mode.id;
                    const isModePreviewed =
                      !isModeActive && previewModeId === mode.id && hasAnyHoverPreview;
                    return (
                      <button
                        key={`${previewModule.id}-${mode.id}`}
                        type="button"
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'touch') return;
                          setHoveredModeId(mode.id);
                          setHoveredSubIndex(null);
                        }}
                        onClick={() =>
                          handleDesktopSelectMode(previewModule.id, previewModule.route, mode.id)
                        }
                        className={`relative inline-flex min-h-[42px] items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-[13px] cursor-pointer ${
                          isModeActive
                            ? 'text-[#005A9C] after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-[#005A9C]'
                            : isModePreviewed
                              ? 'bg-[#005A9C]/6 text-[#005A9C] after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:bg-[#005A9C]/35'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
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
          ) : null}

          {/* Row 3: Level-3 Sub-Games (Active or Hover-Previewed) */}
          {previewModule && previewModeId && showRow3SubTabs ? (
            <div className="border-t border-slate-100 bg-slate-50/90">
              <div className="mx-auto w-full max-w-[1920px] overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
                <div
                  role="tablist"
                  aria-label="Spiele & Modi im ausgewählten Bereich"
                  className="mx-auto flex w-fit min-w-max items-center gap-2"
                >
                  {displaySubTabs.map((sub) => {
                    const isSubHovered = hoveredSubIndex === sub.index;
                    return (
                      <button
                        key={`${previewModule.id}-${previewModeId}-${sub.index}-${sub.label}`}
                        type="button"
                        role="tab"
                        aria-selected={sub.active}
                        onPointerEnter={(e) => {
                          if (e.pointerType === 'touch') return;
                          setHoveredSubIndex(sub.index);
                        }}
                        onClick={() =>
                          handleDesktopSelectSubTab(
                            previewModule.id,
                            previewModule.route,
                            previewModeId,
                            sub.index,
                          )
                        }
                        className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                          sub.active
                            ? 'bg-[#005A9C] text-white shadow-xs'
                            : isSubHovered
                              ? 'border border-[#005A9C] bg-[#005A9C]/8 text-[#005A9C] shadow-2xs'
                              : sub.isSavedLast
                                ? 'border border-[#005A9C]/35 bg-white text-[#005A9C] hover:border-[#005A9C]'
                                : 'border border-slate-200 bg-white text-slate-600 hover:border-[#005A9C]/50 hover:text-[#005A9C]'
                        }`}
                      >
                        <span>{sub.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile tap-outside dismiss layer (blurred zone) when bottom module sheet is open */}
      {isOpen ? (
        <div
          aria-hidden="true"
          onClick={closeBarImmediate}
          className="fixed inset-0 bottom-14 z-30 bg-slate-900/20 backdrop-blur-[2px] md:hidden"
        />
      ) : null}

      {/* Mobile Full-Width Bottom Sheet (stays open on item selection; closes only on swipe-down, blurred-zone tap, or Module toggle) */}
      <div
        aria-hidden={!isOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            closeBarImmediate();
          }
        }}
        className={`fixed inset-x-0 top-13 bottom-14 z-40 flex flex-col justify-end transition-all duration-200 ease-out md:hidden ${
          isOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <div
          ref={mobileSheetRef}
          onTouchStart={handleSheetTouchStart}
          onTouchMove={handleSheetTouchMove}
          onTouchEnd={handleSheetTouchEnd}
          onTouchCancel={handleSheetTouchEnd}
          style={
            sheetDragY > 0
              ? { transform: `translateY(${sheetDragY}px)` }
              : undefined
          }
          className={`max-h-full overflow-y-auto rounded-t-2xl border-t border-slate-200 bg-white/98 shadow-[0_-12px_36px_rgba(15,23,42,0.14)] backdrop-blur-md ${
            isDraggingSheet ? 'transition-none' : 'transition-transform duration-200 ease-out'
          }`}
        >
          {/* Draggable top grabber handle (pull down to close) */}
          <div
            onPointerDown={handleGrabberPointerDown}
            onPointerMove={handleGrabberPointerMove}
            onPointerUp={handleGrabberPointerUp}
            onPointerCancel={handleGrabberPointerUp}
            aria-label="Nach unten ziehen zum Schliessen"
            className="flex cursor-grab touch-none select-none justify-center pt-3 pb-2 active:cursor-grabbing"
          >
            <span className="h-1.5 w-11 rounded-full bg-slate-300" aria-hidden="true" />
          </div>

          {/* Top Level (3): Unterspiel — sub-games inside active category */}
          {activeModule &&
          syncedTabs &&
          syncedTabs.activeTab !== 'overview' &&
          syncedTabs.subTabs.length > 0 ? (
            <div className="border-b border-slate-100 bg-slate-50/90 px-4 py-3">
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Unterspiel
              </div>
              <div
                role="tablist"
                aria-label="Unterspiele im aktiven Bereich"
                className="flex flex-wrap gap-2"
              >
                {syncedTabs.subTabs.map((sub) => (
                  <button
                    key={`mobile-${syncedTabs.activeTab}-${sub.index}-${sub.label}`}
                    type="button"
                    role="tab"
                    aria-selected={sub.active}
                    onClick={() => {
                      syncedTabs.onSelectSubTab(sub.index);
                      openBar(false);
                    }}
                    className={`inline-flex min-h-[40px] flex-1 basis-[44%] items-center justify-center rounded-xl px-3 py-2 text-center text-xs font-semibold leading-snug transition-colors cursor-pointer ${
                      sub.active
                        ? 'bg-[#005A9C] text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-700 active:bg-slate-100'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Middle Level (2): Spielbereich — training categories of the active module */}
          {activeModule ? (
            <div className="border-b border-slate-100 px-4 py-3">
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Spielbereich
              </div>
              <nav
                aria-label={`Trainingsbereiche in ${activeModule.title}`}
                className="flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => {
                    syncedTabs?.onSelectTab('overview');
                    openBar(false);
                  }}
                  className={`flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold leading-snug transition-colors cursor-pointer ${
                    (syncedTabs?.activeTab ?? 'overview') === 'overview'
                      ? 'border border-[#005A9C]/25 bg-[#005A9C]/10 text-[#005A9C]'
                      : 'border border-slate-100 bg-slate-50 text-slate-700 active:bg-slate-100'
                  }`}
                >
                  <span className="shrink-0 text-sm leading-none" aria-hidden="true">
                    🏠
                  </span>
                  <span>Übersicht</span>
                </button>

                <div className="my-2.5 h-px w-full bg-slate-200" aria-hidden="true" />

                <div className="grid grid-cols-2 gap-2">
                  {activeModule.modes.map((mode) => {
                  const isSelected = syncedTabs?.activeTab === mode.id;
                  return (
                    <button
                      key={`mobile-mode-${mode.id}`}
                      type="button"
                      onClick={() => {
                        syncedTabs?.onSelectTab(mode.id);
                        openBar(false);
                      }}
                      className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold leading-snug transition-colors cursor-pointer ${
                        isSelected
                          ? 'border border-[#005A9C]/25 bg-[#005A9C]/10 text-[#005A9C]'
                          : 'border border-slate-100 bg-slate-50 text-slate-700 active:bg-slate-100'
                      }`}
                    >
                      <span className="shrink-0 text-sm leading-none" aria-hidden="true">
                        {mode.emoji}
                      </span>
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
                </div>
              </nav>
            </div>
          ) : null}

          {/* Bottom Level (1, directly above «Module» tab): Fach / Modul — 3x2 grid, zero scroll */}
          <div className="px-4 pt-3 pb-3.5">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Fach
              </span>
              {activeModule && activeProgress ? (
                <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                  <span className="font-mono-num font-semibold text-slate-700">
                    {activeProgress.progressPct}%
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono-num font-semibold text-[#005A9C]">
                    {profile.xp.toLocaleString('de-CH')} XP
                  </span>
                </div>
              ) : null}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {MODULES.map((m) => {
                const active = activeModule?.id === m.id;
                return (
                  <button
                    key={`mobile-mod-${m.id}`}
                    type="button"
                    onClick={() => {
                      openBar(false);
                      navigate(m.route);
                    }}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#005A9C] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 active:bg-slate-200'
                    }`}
                  >
                    <span className="shrink-0" aria-hidden="true">
                      {m.emoji}
                    </span>
                    <span className="truncate">{m.shortTitle}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main
        className={
          isModuleRoute
            ? 'relative flex min-h-0 flex-1 flex-col pb-14 md:pb-0'
            : 'flex-1 pb-20 md:pb-10'
        }
      >
        {children}
      </main>

      {/* Desktop Live Game Preview Overlay when hovering any Module / Spielbereich / Unterspiel */}
      <ModulePreviewOverlay target={livePreviewTarget} topOffset={desktopHeaderHeight} />

      {/* Quiet Footer (hidden on full-screen module iframe routes to maximize viewport) */}
      {!isModuleRoute ? (
        <footer className="hidden border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500 md:block">
          Psychdle Hub · Prüfungsvorbereitung Angewandte Psychologie (ZHAW VZ25) · AMDPdle · ICDdle · KVTdle · FREUDdle · HUMANdle · SYSTEMdle
        </footer>
      ) : null}

      {/* Mobile Bottom Tab Bar (Thumb Zone, >= 44px hitboxes, compact 56px height) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-14 grid-cols-5 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            if (item.isModuleTrigger) {
              const active = isModuleRoute || isOpen;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={handleModuleNavClick}
                  className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                    active ? 'font-semibold text-[#005A9C]' : 'text-slate-500'
                  }`}
                >
                  {activeModule ? (
                    <span
                      className="flex h-5 w-5 items-center justify-center text-[18px] leading-none"
                      aria-hidden="true"
                    >
                      {activeModule.emoji}
                    </span>
                  ) : (
                    <Icon className="h-5 w-5" />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                onClick={closeBarImmediate}
                className={({ isActive }) =>
                  `flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                    isActive ? 'font-semibold text-[#005A9C]' : 'text-slate-500'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <AuthModal />
      <PseudonymModal />
      <LevelUpModal />
      <BadgeUnlockModal />
      <SourceViewerPopup />
      <ToastStack />
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ModuleBarProvider>
      <LayoutShell>{children}</LayoutShell>
    </ModuleBarProvider>
  );
}
