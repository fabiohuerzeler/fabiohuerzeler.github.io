import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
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

export function App() {
  return (
    <ErrorBoundary>
      <PlatformProvider>
        <SourceViewerProvider>
          <BrowserRouter>
            <Layout>
              <Routes>
                <Route path="/" element={<HubPage />} />
                {MODULES.map((mod) => (
                  <Route
                    key={mod.id}
                    path={mod.route}
                    element={<ModulePage moduleId={mod.id} />}
                  />
                ))}
                <Route path="/pruefungsfragen-generator" element={<ExamGeneratorPage />} />
                <Route path="/leaderboard" element={<LeaderboardPage />} />
                <Route path="/feedback" element={<FeedbackPage />} />
                <Route path="/profil" element={<ProfilePage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </BrowserRouter>
        </SourceViewerProvider>
      </PlatformProvider>
    </ErrorBoundary>
  );
}

export default App;
