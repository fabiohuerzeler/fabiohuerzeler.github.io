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

interface ModuleBarContextValue {
  isOpen: boolean;
  openBar: (fromHover?: boolean) => void;
  scheduleClose: (delayMs?: number) => void;
  closeBarImmediate: () => void;
  handleTriggerClick: () => void;
  activeModuleTabs: ActiveModuleTabsState | null;
  setActiveModuleTabs: (state: ActiveModuleTabsState | null) => void;
}

const ModuleBarContext = createContext<ModuleBarContextValue | null>(null);

export function ModuleBarProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeModuleTabs, setActiveModuleTabs] = useState<ActiveModuleTabsState | null>(null);

  const closeTimerRef = useRef<number | null>(null);
  const openedByHoverAtRef = useRef<number>(0);
  const isPointerInsideRef = useRef<boolean>(false);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openBar = useCallback(
    (fromHover = false) => {
      clearCloseTimer();
      isPointerInsideRef.current = true;
      setIsOpen((prev) => {
        if (!prev && fromHover) {
          openedByHoverAtRef.current = Date.now();
        }
        return true;
      });
    },
    [clearCloseTimer],
  );

  const closeBarImmediate = useCallback(() => {
    clearCloseTimer();
    isPointerInsideRef.current = false;
    setIsOpen(false);
  }, [clearCloseTimer]);

  const scheduleClose = useCallback(
    (delayMs = 130) => {
      clearCloseTimer();
      isPointerInsideRef.current = false;
      closeTimerRef.current = window.setTimeout(() => {
        setIsOpen(false);
        closeTimerRef.current = null;
      }, delayMs);
    },
    [clearCloseTimer],
  );

  const handleTriggerClick = useCallback(() => {
    clearCloseTimer();
    setIsOpen((prev) => {
      if (!prev) {
        openedByHoverAtRef.current = 0;
        isPointerInsideRef.current = true;
        return true;
      }
      // If mouse just hovered to open the bar right before clicking, keep it open
      if (Date.now() - openedByHoverAtRef.current < 400) {
        isPointerInsideRef.current = true;
        return true;
      }
      isPointerInsideRef.current = false;
      return false;
    });
  }, [clearCloseTimer]);

  // Collapse on Escape or when user clicks into an iframe AFTER moving mouse off the bar
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeBarImmediate();
      }
    };
    const onBlur = () => {
      // Ignore blur caused by an iframe game auto-focusing an input while the mouse is still on the bar
      if (!isPointerInsideRef.current) {
        closeBarImmediate();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('blur', onBlur);
    };
  }, [isOpen, closeBarImmediate]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  return (
    <ModuleBarContext.Provider
      value={{
        isOpen,
        openBar,
        scheduleClose,
        closeBarImmediate,
        handleTriggerClick,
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
