import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { PlatformProvider } from './context/PlatformContext';
import { SourceViewerProvider } from './context/SourceViewerContext';
import { MODULES } from './data/modules';
import { ExamGeneratorPage } from './pages/ExamGeneratorPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { HubPage } from './pages/HubPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ModulePage } from './pages/ModulePage';
import { ProfilePage } from './pages/ProfilePage';
import type { ModuleId } from './types/platform';
import { findModuleByPathname } from './utils/deepLinks';

function readLastVisitedModuleId(): ModuleId | null {
  try {
    const savedRoute = localStorage.getItem('psychdle_last_module_route_v1');
    if (savedRoute) {
      const pathOnly = savedRoute.split('?')[0] ?? savedRoute;
      const found = findModuleByPathname(pathOnly);
      if (found) return found.id;
    }
  } catch {}
  return null;
}

function AppRoutes() {
  const location = useLocation();
  const activeModule = findModuleByPathname(location.pathname);

  // Keep visited ModulePage iframes persistently mounted so switching to Rangliste/Hub/Profil
  // and returning via «Module» is 0ms instant with zero reload and zero white blank-space flash.
  const [mountedModules, setMountedModules] = useState<ModuleId[]>(() =>
    activeModule ? [activeModule.id] : [],
  );

  useEffect(() => {
    if (!activeModule) return;
    setMountedModules((prev) => (prev.includes(activeModule.id) ? prev : [...prev, activeModule.id]));
  }, [activeModule]);

  // Silently pre-warm the single last-visited module when landing on Hub/Rangliste after a refresh
  // so the first click on «Module» is also instant with zero white blank-space flash.
  useEffect(() => {
    if (activeModule) return;
    const lastId = readLastVisitedModuleId();
    if (!lastId) return;
    const timer = window.setTimeout(() => {
      setMountedModules((prev) => (prev.includes(lastId) ? prev : [...prev, lastId]));
    }, 300);
    return () => window.clearTimeout(timer);
  }, [activeModule]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HubPage />} />
        {MODULES.map((mod) => (
          <Route key={mod.id} path={`${mod.route}/*`} element={null} />
        ))}
        <Route path="/pruefungsfragen-generator" element={<ExamGeneratorPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/feedback" element={<FeedbackPage />} />
        <Route path="/profil" element={<ProfilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {mountedModules.map((modId) => (
        <ModulePage key={modId} moduleId={modId} isActive={activeModule?.id === modId} />
      ))}
    </Layout>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <PlatformProvider>
        <SourceViewerProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </SourceViewerProvider>
      </PlatformProvider>
    </ErrorBoundary>
  );
}

export default App;
