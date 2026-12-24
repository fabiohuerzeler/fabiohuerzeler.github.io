import { useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ExamLiveGeneratorPanel } from '../components/ExamLiveGeneratorPanel';
import { useSourceViewer } from '../context/SourceViewerContext';
import { MODULE_MAP } from '../data/modules';
import type { ModuleId } from '../types/platform';
import { findModuleByPathname } from '../utils/deepLinks';

function readInitialGeneratorModuleId(queryMod: string | null): ModuleId {
  if (queryMod && queryMod in MODULE_MAP) {
    return queryMod as ModuleId;
  }
  try {
    const savedRoute = localStorage.getItem('psychdle_last_module_route_v1');
    if (savedRoute) {
      const matched = findModuleByPathname(savedRoute.split('?')[0] ?? savedRoute);
      if (matched) return matched.id;
    }
  } catch {
    // Ignore storage access issues
  }
  return 'amdpdle';
}

export function ExamGeneratorPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { requestOverviewSourcesTab } = useSourceViewer();

  const queryModule = searchParams.get('module');
  const initialModuleId = useMemo(
    () => readInitialGeneratorModuleId(queryModule),
    [queryModule],
  );

  const handleModuleChange = useCallback(
    (nextModuleId: ModuleId) => {
      if (searchParams.get('module') !== nextModuleId) {
        setSearchParams({ module: nextModuleId }, { replace: true });
      }
    },
    [searchParams, setSearchParams],
  );

  const handleOpenModuleSources = useCallback(
    (targetModuleId: ModuleId) => {
      const targetMod = MODULE_MAP[targetModuleId];
      if (!targetMod) return;
      requestOverviewSourcesTab(targetModuleId);
      navigate(`${targetMod.route}/overview?section=sources`);
    },
    [navigate, requestOverviewSourcesTab],
  );

  return (
    <div className="mx-auto w-full px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
      <ExamLiveGeneratorPanel
        moduleId={initialModuleId}
        onModuleChange={handleModuleChange}
        onOpenModuleSources={handleOpenModuleSources}
      />
    </div>
  );
}
