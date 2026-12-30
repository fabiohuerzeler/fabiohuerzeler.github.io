import { useMemo } from 'react';
import { MODULES, MODULE_MAP } from '../data/modules';
import type { DuelGameSelection } from '../services/duelService';
import type { ModuleId } from '../types/platform';

interface DuelGamePickerProps {
  value: DuelGameSelection;
  onChange: (next: DuelGameSelection) => void;
}

export function buildDuelGameTitle(
  moduleId: ModuleId,
  tabId: string,
  subIndex: number,
): string {
  const mod = MODULE_MAP[moduleId] ?? MODULES[0];
  const mode = mod.modes.find((m) => m.id === tabId) ?? mod.modes[0];
  const subLabel =
    subIndex >= 0 && mode?.subTabs?.[subIndex] ? mode.subTabs[subIndex] : '';
  const baseTitle = mode?.label || tabId;
  return (subLabel ? `${mod.title} · ${baseTitle} – ${subLabel}` : `${mod.title} · ${baseTitle}`).slice(
    0,
    120,
  );
}

export function getDefaultDuelSelection(preferredModuleId?: ModuleId | null): DuelGameSelection {
  const mod = (preferredModuleId ? MODULE_MAP[preferredModuleId] : null) ?? MODULES[0];
  // Prefer an active training/quiz mode over pure overview/mindmap if available
  const preferredMode =
    mod.modes.find((m) => m.category === 'ueben') ??
    mod.modes.find((m) => m.category === 'pruefung') ??
    mod.modes[0];
  const subIndex = preferredMode?.subTabs && preferredMode.subTabs.length > 0 ? 0 : -1;
  return {
    moduleId: mod.id,
    tabId: preferredMode.id,
    subIndex,
    gameTitle: buildDuelGameTitle(mod.id, preferredMode.id, subIndex),
  };
}

export function DuelGamePicker({ value, onChange }: DuelGamePickerProps) {
  const selectedModule = useMemo(
    () => MODULE_MAP[value.moduleId] ?? MODULES[0],
    [value.moduleId],
  );

  const selectedMode = useMemo(
    () => selectedModule.modes.find((m) => m.id === value.tabId) ?? selectedModule.modes[0],
    [selectedModule, value.tabId],
  );

  const handleSelectModule = (moduleId: ModuleId) => {
    const mod = MODULE_MAP[moduleId] ?? MODULES[0];
    const mode = mod.modes.find((m) => m.category === 'ueben') ?? mod.modes[0];
    const subIndex = mode?.subTabs && mode.subTabs.length > 0 ? 0 : -1;
    onChange({
      moduleId: mod.id,
      tabId: mode.id,
      subIndex,
      gameTitle: buildDuelGameTitle(mod.id, mode.id, subIndex),
    });
  };

  const handleSelectMode = (tabId: string) => {
    const mode = selectedModule.modes.find((m) => m.id === tabId) ?? selectedModule.modes[0];
    const subIndex = mode?.subTabs && mode.subTabs.length > 0 ? 0 : -1;
    onChange({
      moduleId: selectedModule.id,
      tabId: mode.id,
      subIndex,
      gameTitle: buildDuelGameTitle(selectedModule.id, mode.id, subIndex),
    });
  };

  const handleSelectSubTab = (subIndex: number) => {
    onChange({
      moduleId: selectedModule.id,
      tabId: selectedMode.id,
      subIndex,
      gameTitle: buildDuelGameTitle(selectedModule.id, selectedMode.id, subIndex),
    });
  };

  return (
    <div className="space-y-3.5">
      {/* Step 1: Fach / Modul */}
      <div>
        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          1. Modul wählen
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {MODULES.map((mod) => {
            const active = mod.id === selectedModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectModule(mod.id)}
                className={`flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#005A9C] bg-[#005A9C] text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#005A9C]/50 hover:bg-slate-50'
                }`}
              >
                <span aria-hidden="true">{mod.emoji}</span>
                <span className="truncate">{mod.shortTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Spiel / Trainingsbereich */}
      <div>
        <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          2. Spielbereich
        </div>
        <div className="grid max-h-[180px] grid-cols-1 gap-1.5 overflow-y-auto pr-0.5 sm:grid-cols-2">
          {selectedModule.modes.map((mode) => {
            const active = mode.id === selectedMode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => handleSelectMode(mode.id)}
                className={`flex min-h-[38px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'border-[#005A9C] bg-[#EBF4FB] text-[#005A9C]'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className="shrink-0 text-sm leading-none" aria-hidden="true">
                  {mode.emoji}
                </span>
                <span className="truncate">{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Unterspiel (optional) */}
      {selectedMode?.subTabs && selectedMode.subTabs.length > 0 ? (
        <div>
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            3. Spielmodus
          </div>
          <div className="flex flex-wrap gap-1.5">
            {selectedMode.subTabs.map((label, idx) => {
              const active = value.subIndex === idx;
              return (
                <button
                  key={`${selectedMode.id}-sub-${idx}`}
                  type="button"
                  onClick={() => handleSelectSubTab(idx)}
                  className={`inline-flex min-h-[34px] items-center rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#005A9C] bg-[#005A9C] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#005A9C]/50 hover:text-[#005A9C]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
