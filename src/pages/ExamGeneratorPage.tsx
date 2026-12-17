import { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExamLiveGeneratorPanel } from '../components/ExamLiveGeneratorPanel';
import { useSourceViewer } from '../context/SourceViewerContext';
import { MODULES, MODULE_MAP } from '../data/modules';
import type { ModuleId } from '../types/platform';

function readInitialGeneratorModuleId(): ModuleId {
  try {
    const savedRoute = localStorage.getItem('psychdle_last_module_route_v1');
    if (savedRoute) {
      const matched = MODULES.find((m) => m.route === savedRoute);
      if (matched) return matched.id;
    }
  } catch {
    // Ignore storage access issues
  }
  return 'amdpdle';
}

export function ExamGeneratorPage() {
  const navigate = useNavigate();
  const { requestOverviewSourcesTab } = useSourceViewer();

  const initialModuleId = useMemo(() => readInitialGeneratorModuleId(), []);

  const handleOpenModuleSources = useCallback(
    (targetModuleId: ModuleId) => {
      const targetMod = MODULE_MAP[targetModuleId];
      if (!targetMod) return;
      requestOverviewSourcesTab(targetModuleId);
      navigate(targetMod.route);
    },
    [navigate, requestOverviewSourcesTab],
  );

  return (
    <div className="mx-auto w-full max-w-[1920px] px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
      <ExamLiveGeneratorPanel
        moduleId={initialModuleId}
        onOpenModuleSources={handleOpenModuleSources}
      />
    </div>
  );
}
