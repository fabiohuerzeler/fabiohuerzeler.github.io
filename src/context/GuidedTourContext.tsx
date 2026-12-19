import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

interface GuidedTourContextValue {
  isTourOpen: boolean;
  startTour: () => void;
  closeTour: () => void;
}

const GuidedTourContext = createContext<GuidedTourContextValue | null>(null);

export function GuidedTourProvider({ children }: { children: React.ReactNode }) {
  const [isTourOpen, setIsTourOpen] = useState(false);

  const startTour = useCallback(() => {
    setIsTourOpen(true);
  }, []);

  const closeTour = useCallback(() => {
    setIsTourOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      isTourOpen,
      startTour,
      closeTour,
    }),
    [isTourOpen, startTour, closeTour],
  );

  return <GuidedTourContext.Provider value={value}>{children}</GuidedTourContext.Provider>;
}

export function useGuidedTour(): GuidedTourContextValue {
  const ctx = useContext(GuidedTourContext);
  if (!ctx) {
    throw new Error('useGuidedTour must be used within GuidedTourProvider');
  }
  return ctx;
}
