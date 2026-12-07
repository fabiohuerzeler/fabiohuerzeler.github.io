import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { MODULES, MODULE_MAP, createEmptyModuleProgress } from '../data/modules';
import { usePlatform } from '../context/PlatformContext';
import type { ModuleId } from '../types/platform';

interface ModulePageProps {
  moduleId: ModuleId;
}

export function ModulePage({ moduleId }: ModulePageProps) {
  const { profile, iframeVersion, handleModuleStateUpdate } = usePlatform();
  const navigate = useNavigate();
  const mod = MODULE_MAP[moduleId] ?? MODULES[0];
  const progress = profile.modules[mod.id] ?? createEmptyModuleProgress(mod.id);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || typeof data !== 'object') return;
      if (data.type === 'PSYCHDLE_MODULE_STATE' && data.moduleId === moduleId && typeof data.rawJson === 'string') {
        handleModuleStateUpdate(moduleId, data.rawJson, Boolean(data.isInitial));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [moduleId, handleModuleStateUpdate]);

  return (
    <div className="flex h-[calc(100vh-3.5rem-3.5rem)] flex-col md:h-[calc(100vh-3.5rem)]">
      {/* Compact Unified Module Sub-Bar */}
      <div className="border-b border-slate-200 bg-white px-3 py-2 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Hub</span>
            </Link>

            <span className="h-4 w-px bg-slate-200" aria-hidden="true" />

            <div className="flex min-w-0 items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-xs shrink-0"
                style={{ backgroundColor: mod.accentColor }}
                aria-hidden="true"
              />
              <h1 className="truncate text-sm font-bold text-slate-900">{mod.title}</h1>
              <span className="hidden text-xs text-slate-500 sm:inline">
                · {mod.subtitle}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick Desktop Module Switcher */}
            <div className="hidden items-center gap-1 rounded-lg bg-slate-100 p-0.5 lg:flex">
              {MODULES.map((m) => {
                const active = m.id === moduleId;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => navigate(m.route)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#005A9C] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m.shortTitle}
                  </button>
                );
              })}
            </div>

            {/* Mobile Module Switcher */}
            <select
              aria-label="Modul wechseln"
              value={moduleId}
              onChange={(e) => navigate(MODULE_MAP[e.target.value as ModuleId].route)}
              className="min-h-[36px] rounded-lg border border-slate-300 bg-white px-2 text-xs font-semibold text-slate-800 lg:hidden"
            >
              {MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.title}
                </option>
              ))}
            </select>

            {/* Live Progress & XP Indicator */}
            <div className="flex items-center gap-2 text-xs text-slate-600 whitespace-nowrap shrink-0">
              <div className="hidden w-20 sm:block">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${progress.progressPct}%`,
                      backgroundColor: mod.accentColor,
                    }}
                  />
                </div>
              </div>
              <span className="font-mono-num font-semibold text-slate-800">
                {progress.progressPct}%
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="font-mono-num font-semibold text-[#005A9C]">
                {profile.xp.toLocaleString('de-CH')} XP
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Zero-Loss Module Host Iframe */}
      <iframe
        key={`${moduleId}-${iframeVersion}`}
        src={mod.iframeSrc}
        title={`${mod.title} – ${mod.subtitle}`}
        className="w-full flex-1 border-0 bg-[#F8FAFC]"
      />
    </div>
  );
}
