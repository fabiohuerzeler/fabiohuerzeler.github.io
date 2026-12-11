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

  const scheduleClose = useCallback(
    (delayMs = HOVER_CLOSE_DELAY_MS) => {
      clearCloseTimer();
      isPointerInsideRef.current = false;
      if (openModeRef.current === 'closed') {
        return;
      }
      closeTimerRef.current = window.setTimeout(() => {
        if (openModeRef.current !== 'closed' && !isPointerInsideRef.current) {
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

  // Global dismissal: Escape, click outside header, iframe focus (blur), or hovering away for >= 1.5 seconds
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeBarImmediate();
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const headerEl = headerElRef.current;
      const target = e.target as Node | null;
      if (!target) return;
      if (headerEl && headerEl.contains(target)) {
        lastInteractionAtRef.current = Date.now();
        isPointerInsideRef.current = true;
        clearCloseTimer();
        return;
      }
      // On mobile (< 768px), clicks inside the mobile bottom sheet / mobile nav are handled by Layout
      if (typeof window !== 'undefined' && window.innerWidth < 768) {
        return;
      }
      closeBarImmediate();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (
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
      // Ignore synthetic blur caused by an iframe game auto-focusing an input right after clicking a tab
      if (Date.now() - lastInteractionAtRef.current < 350) {
        return;
      }
      if (!isPointerInsideRef.current) {
        closeBarImmediate();
      }
    };

    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const data = e.data;
      if (!data || typeof data !== 'object' || data.type !== 'PSYCHDLE_IFRAME_POINTER') return;
      if (data.kind === 'down') {
        closeBarImmediate();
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
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', onBlur);
    window.addEventListener('message', onMessage);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown, true);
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
