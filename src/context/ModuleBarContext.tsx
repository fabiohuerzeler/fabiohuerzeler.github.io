import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { ModuleId } from '../types/platform';

export interface ModuleSubTabItem {
  index: number;
  label: string;
  active: boolean;
}

export interface ActiveModuleTabsState {
  moduleId: ModuleId;
  activeTab: 'overview' | string;
  onSelectTab: (tabId: 'overview' | string, subIndex?: number) => void;
  subTabs: ModuleSubTabItem[];
  onSelectSubTab: (index: number) => void;
}

export type ModuleBarOpenMode = 'closed' | 'hover' | 'pinned';

interface ModuleBarContextValue {
  isOpen: boolean;
  openMode: ModuleBarOpenMode;
  openBar: (fromHover?: boolean) => void;
  markInsideInteraction: () => void;
  scheduleClose: (delayMs?: number) => void;
  closeBarImmediate: () => void;
  handleTriggerClick: () => void;
  registerHeaderEl: (el: HTMLElement | null) => void;
  setTourLock: (locked: boolean) => void;
  activeModuleTabs: ActiveModuleTabsState | null;
  setActiveModuleTabs: (state: ActiveModuleTabsState | null) => void;
}

const ModuleBarContext = createContext<ModuleBarContextValue | null>(null);

export function ModuleBarProvider({ children }: { children: React.ReactNode }) {
  const [openMode, setOpenMode] = useState<ModuleBarOpenMode>('closed');
  const [activeModuleTabs, setActiveModuleTabs] = useState<ActiveModuleTabsState | null>(null);

  const openModeRef = useRef<ModuleBarOpenMode>('closed');
  const closeTimerRef = useRef<number | null>(null);
  const isPointerInsideRef = useRef<boolean>(false);
  const lastInteractionAtRef = useRef<number>(0);
  const headerElRef = useRef<HTMLElement | null>(null);
  const tourLockedRef = useRef<boolean>(false);

  const isOpen = openMode !== 'closed';

  const setModeSync = useCallback((next: ModuleBarOpenMode) => {
    openModeRef.current = next;
    setOpenMode(next);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const registerHeaderEl = useCallback((el: HTMLElement | null) => {
    headerElRef.current = el;
  }, []);

  const markInsideInteraction = useCallback(() => {
    clearCloseTimer();
    lastInteractionAtRef.current = Date.now();
    isPointerInsideRef.current = true;
  }, [clearCloseTimer]);

  const openBar = useCallback(
    (fromHover = false) => {
      clearCloseTimer();
      isPointerInsideRef.current = true;
      if (fromHover) {
        // Never downgrade a click-pinned bar back to hover mode
        if (openModeRef.current === 'closed') {
          setModeSync('hover');
        }
      } else {
        // Keep pinned if already pinned; otherwise keep open in current open mode (or hover)
        if (openModeRef.current === 'closed') {
          setModeSync('hover');
        }
      }
    },
    [clearCloseTimer, setModeSync],
  );

  const closeBarImmediate = useCallback(() => {
    clearCloseTimer();
    isPointerInsideRef.current = false;
    setModeSync('closed');
  }, [clearCloseTimer, setModeSync]);

  const HOVER_CLOSE_DELAY_MS = 1500;

  const setTourLock = useCallback(
    (locked: boolean) => {
      tourLockedRef.current = locked;
      if (locked) {
        clearCloseTimer();
      }
    },
    [clearCloseTimer],
  );

  const scheduleClose = useCallback(
    (delayMs = HOVER_CLOSE_DELAY_MS) => {
      if (tourLockedRef.current) {
        clearCloseTimer();
        return;
      }
      clearCloseTimer();
      isPointerInsideRef.current = false;
      if (openModeRef.current === 'closed') {
        return;
      }
      closeTimerRef.current = window.setTimeout(() => {
        if (!tourLockedRef.current && openModeRef.current !== 'closed' && !isPointerInsideRef.current) {
          setModeSync('closed');
        }
        closeTimerRef.current = null;
      }, delayMs);
    },
    [clearCloseTimer, setModeSync],
  );

  const handleTriggerClick = useCallback(() => {
    clearCloseTimer();
    lastInteractionAtRef.current = Date.now();
    isPointerInsideRef.current = true;
    const current = openModeRef.current;
    if (current === 'closed' || current === 'hover') {
      // Clicking when closed OR when previewed via hover pins the dropdown open (never pops up!)
      setModeSync('pinned');
    } else {
      // Second explicit click on a pinned trigger cleanly closes the dropdown
      isPointerInsideRef.current = false;
      setModeSync('closed');
    }
  }, [clearCloseTimer, setModeSync]);

  // Global dismissal: Escape, click/tap outside dropdown, scroll/wheel, iframe focus/interaction, or hovering away for >= 1.5 seconds
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeBarImmediate();
      }
    };

    const isInsideInteractiveHeader = (target: Node | null): boolean => {
      const headerEl = headerElRef.current;
      if (!headerEl || !target || !headerEl.contains(target)) return false;
      const el = target instanceof Element ? target : target.parentElement;
      if (!el) return true;
      // Inside the dropdown panel or on a top-bar button/link (e.g. Module trigger) counts as inside
      if (el.closest('[data-module-dropdown]') || el.closest('button, a')) {
        return true;
      }
      // Clicking/tapping empty whitespace inside the top header bar counts as tapping beside it -> close immediately
      return false;
    };

    const isInsideMobileSheet = (target: Node | null): boolean => {
      const el = target instanceof Element ? target : target?.parentElement;
      return Boolean(el && el.closest('[data-mobile-module-sheet]'));
    };

    const isMobileViewport = () =>
      typeof window !== 'undefined' && window.innerWidth < 768;

    const onPointerDown = (e: PointerEvent) => {
      if (tourLockedRef.current) return;
      const target = e.target as Node | null;
      if (!target) return;
      if (isInsideInteractiveHeader(target)) {
        lastInteractionAtRef.current = Date.now();
        isPointerInsideRef.current = true;
        clearCloseTimer();
        return;
      }
      // On mobile (< 768px), keep open when tapping inside the mobile bottom sheet or mobile nav bar
      if (isMobileViewport()) {
        const el = target instanceof Element ? target : target.parentElement;
        if (isInsideMobileSheet(target) || el?.closest('nav[aria-label="Mobile Navigation"]')) {
          lastInteractionAtRef.current = Date.now();
          isPointerInsideRef.current = true;
          clearCloseTimer();
          return;
        }
      }
      closeBarImmediate();
    };

    const onWheel = (e: WheelEvent) => {
      if (tourLockedRef.current) return;
      // On mobile (< 768px), the bottom sheet is closed only by dragging down, tapping outside, or toggling Module
      if (isMobileViewport()) return;
      const target = e.target as Node | null;
      const headerEl = headerElRef.current;
      // Allow horizontal scrolling of overflowing tab strips inside the dropdown without closing
      if (
        headerEl &&
        target &&
        headerEl.contains(target) &&
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
      ) {
        return;
      }
      closeBarImmediate();
    };

    const onScroll = (e: Event) => {
      if (tourLockedRef.current) return;
      // On mobile (< 768px), never collapse from background layout/iframe scroll while selecting items in the sheet
      if (isMobileViewport()) return;
      // Ignore synthetic programmatic scroll right after clicking a tab inside the dropdown
      if (Date.now() - lastInteractionAtRef.current < 350) {
        return;
      }
      const target = e.target as Node | null;
      const headerEl = headerElRef.current;
      // Ignore horizontal scrolling inside the dropdown bar itself
      if (headerEl && target && headerEl.contains(target)) {
        return;
      }
      closeBarImmediate();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (tourLockedRef.current) return;
      if (
        isMobileViewport() ||
        typeof window === 'undefined' ||
        !window.matchMedia('(hover: hover) and (pointer: fine)').matches
      ) {
        return;
      }
      const headerEl = headerElRef.current;
      const target = e.target as Node | null;
      if (!headerEl || !target) return;
      const inside = headerEl.contains(target);
      if (inside) {
        isPointerInsideRef.current = true;
        clearCloseTimer();
      } else if (closeTimerRef.current === null) {
        scheduleClose(HOVER_CLOSE_DELAY_MS);
      }
    };

    const onBlur = () => {
      if (tourLockedRef.current) return;
      // On mobile (< 768px), iframe focus changes when selecting a module/tab must never collapse the bottom sheet
      if (isMobileViewport()) return;
      // Ignore synthetic blur caused by an iframe game auto-focusing an input right after clicking a tab
      if (Date.now() - lastInteractionAtRef.current < 350) {
        return;
      }
      if (!isPointerInsideRef.current) {
        closeBarImmediate();
      }
    };

    const onMessage = (e: MessageEvent) => {
      if (tourLockedRef.current) return;
      if (e.origin !== window.location.origin) return;
      const data = e.data;
      if (!data || typeof data !== 'object' || data.type !== 'PSYCHDLE_IFRAME_POINTER') return;
      // On mobile (< 768px), the blurred backdrop covers the iframe — synthetic iframe scroll/focus must never collapse the sheet
      if (isMobileViewport()) return;
      if (data.kind === 'down' || data.kind === 'wheel' || data.kind === 'touchmove') {
        closeBarImmediate();
      } else if (data.kind === 'scroll') {
        if (Date.now() - lastInteractionAtRef.current >= 350) {
          closeBarImmediate();
        }
      } else if (
        data.kind === 'move' &&
        typeof window !== 'undefined' &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches
      ) {
        isPointerInsideRef.current = false;
        if (closeTimerRef.current === null) {
          scheduleClose(HOVER_CLOSE_DELAY_MS);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('wheel', onWheel, { passive: true, capture: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', onBlur);
    window.addEventListener('message', onMessage);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('wheel', onWheel, true);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('message', onMessage);
    };
  }, [isOpen, clearCloseTimer, closeBarImmediate, scheduleClose]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  return (
    <ModuleBarContext.Provider
      value={{
        isOpen,
        openMode,
        openBar,
        markInsideInteraction,
        scheduleClose,
        closeBarImmediate,
        handleTriggerClick,
        registerHeaderEl,
        setTourLock,
        activeModuleTabs,
        setActiveModuleTabs,
      }}
    >
      {children}
    </ModuleBarContext.Provider>
  );
}

export function useModuleBar() {
  const ctx = useContext(ModuleBarContext);
  if (!ctx) {
    throw new Error('useModuleBar must be used inside ModuleBarProvider');
  }
  return ctx;
}
