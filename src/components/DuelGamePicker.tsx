import { useMemo } from 'react';
import {
  getDefaultDuelSubMode,
  getDuelVariantGroup,
  getDuelVariantShortLabel,
  resolveDuelSubMode,
} from '../data/duelVariants';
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
  subMode?: string,
): string {
  const mod = MODULE_MAP[moduleId] ?? MODULES[0];
  const mode = mod.modes.find((m) => m.id === tabId) ?? mod.modes[0];
  const subLabel =
    subIndex >= 0 && mode?.subTabs?.[subIndex] ? mode.subTabs[subIndex] : '';
  const resolvedSubMode = resolveDuelSubMode(moduleId, tabId, subIndex, subMode);
  const variantLabel = getDuelVariantShortLabel(moduleId, tabId, subIndex, resolvedSubMode);
  const baseTitle = mode?.label || tabId;

  let title = subLabel ? `${mod.title} · ${subLabel}` : `${mod.title} · ${baseTitle}`;
  if (variantLabel) {
    title = `${title} · ${variantLabel}`;
  }
  return title.slice(0, 120);
}

export function getDefaultDuelSelection(preferredModuleId?: ModuleId | null): DuelGameSelection {
  const mod = (preferredModuleId ? MODULE_MAP[preferredModuleId] : null) ?? MODULES[0];
  // Prefer an active training/quiz mode over pure overview/mindmap if available
  const preferredMode =
    mod.modes.find((m) => m.category === 'ueben') ??
    mod.modes.find((m) => m.category === 'pruefung') ??
    mod.modes[0];
  const subIndex = preferredMode?.subTabs && preferredMode.subTabs.length > 0 ? 0 : -1;
  const subMode = getDefaultDuelSubMode(mod.id, preferredMode.id, subIndex);
  return {
    moduleId: mod.id,
    tabId: preferredMode.id,
    subIndex,
    subMode,
    gameTitle: buildDuelGameTitle(mod.id, preferredMode.id, subIndex, subMode),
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

  const hasSubTabs = Boolean(selectedMode?.subTabs && selectedMode.subTabs.length > 0);
  const effectiveSubIndex = hasSubTabs ? Math.max(0, value.subIndex) : -1;

  const variantGroup = useMemo(
    () => getDuelVariantGroup(selectedModule.id, selectedMode.id, effectiveSubIndex),
    [selectedModule.id, selectedMode.id, effectiveSubIndex],
  );

  const activeSubMode = useMemo(
    () => resolveDuelSubMode(selectedModule.id, selectedMode.id, effectiveSubIndex, value.subMode),
    [selectedModule.id, selectedMode.id, effectiveSubIndex, value.subMode],
  );

  const handleSelectModule = (moduleId: ModuleId) => {
    const mod = MODULE_MAP[moduleId] ?? MODULES[0];
    const mode = mod.modes.find((m) => m.category === 'ueben') ?? mod.modes[0];
    const subIndex = mode?.subTabs && mode.subTabs.length > 0 ? 0 : -1;
    const subMode = getDefaultDuelSubMode(mod.id, mode.id, subIndex);
    onChange({
      moduleId: mod.id,
      tabId: mode.id,
      subIndex,
      subMode,
      gameTitle: buildDuelGameTitle(mod.id, mode.id, subIndex, subMode),
    });
  };

  const handleSelectMode = (tabId: string) => {
    const mode = selectedModule.modes.find((m) => m.id === tabId) ?? selectedModule.modes[0];
    // For Mindmap & Selbstcheck, default directly to Definitions-/Kriterien-/Konzept-Check (subIndex 1) so duel players start in an actual quiz!
    const isMindmapCheck =
      Boolean(mode?.subTabs && mode.subTabs.length >= 2) &&
      (mode.id === 'mindmap' || mode.id === 'board' || mode.id === 'tab1');
    const subIndex =
      mode?.subTabs && mode.subTabs.length > 0 ? (isMindmapCheck ? 1 : 0) : -1;
    const subMode = getDefaultDuelSubMode(selectedModule.id, mode.id, subIndex);
    onChange({
      moduleId: selectedModule.id,
      tabId: mode.id,
      subIndex,
      subMode,
      gameTitle: buildDuelGameTitle(selectedModule.id, mode.id, subIndex, subMode),
    });
  };

  const handleSelectSubTab = (subIndex: number) => {
    const subMode = getDefaultDuelSubMode(selectedModule.id, selectedMode.id, subIndex);
    onChange({
      moduleId: selectedModule.id,
      tabId: selectedMode.id,
      subIndex,
      subMode,
      gameTitle: buildDuelGameTitle(selectedModule.id, selectedMode.id, subIndex, subMode),
    });
  };

  const handleSelectSubMode = (subMode: string) => {
    onChange({
      moduleId: selectedModule.id,
      tabId: selectedMode.id,
      subIndex: effectiveSubIndex,
      subMode,
      gameTitle: buildDuelGameTitle(selectedModule.id, selectedMode.id, effectiveSubIndex, subMode),
    });
  };

  const variantStepNumber = hasSubTabs ? 4 : 3;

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
        <div className="grid max-h-[168px] grid-cols-1 gap-1.5 overflow-y-auto pr-0.5 sm:grid-cols-2">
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
      {hasSubTabs && selectedMode.subTabs ? (
        <div>
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            3. Spielmodus
          </div>
          <div className="flex flex-wrap gap-1.5">
            {selectedMode.subTabs.map((label, idx) => {
              const active = effectiveSubIndex === idx;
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

      {/* Step 4 (or 3): Spezifische Abfragerichtung / Stufe / Deck / Lernziele-Modus */}
      {variantGroup && variantGroup.options.length > 0 ? (
        <div className="rounded-xl border border-[#BFDBFE] bg-[#EBF4FB]/45 p-2.5">
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#005A9C]">
            {variantStepNumber}. {variantGroup.stepLabel}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {variantGroup.options.map((opt) => {
              const active = activeSubMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectSubMode(opt.id)}
                  className={`inline-flex min-h-[34px] items-center rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#005A9C] bg-[#005A9C] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#005A9C]/60 hover:text-[#005A9C]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

