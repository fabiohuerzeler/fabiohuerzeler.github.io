import { Award, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export function LevelUpModal() {
  const { levelUpEvent, dismissLevelUp } = usePlatform();
  if (!levelUpEvent) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="levelup-heading"
    >
      <div className="animate-psychdle-levelup relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl">
        <button
          type="button"
          onClick={dismissLevelUp}
          aria-label="Schliessen"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF4FB] text-[#005A9C]">
          <Award className="h-7 w-7" />
        </div>

        <p className="text-xs font-semibold tracking-wide text-[#005A9C]">Level-Aufstieg</p>
        <h2 id="levelup-heading" className="mt-1 text-2xl font-bold text-slate-900">
          Level {levelUpEvent.newLevel} erreicht
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Stark drangeblieben! Du hast insgesamt{' '}
          <span className="font-mono-num font-semibold text-slate-900">
            {levelUpEvent.totalXp.toLocaleString('de-CH')} XP
          </span>{' '}
          gesammelt.
        </p>

        <button
          type="button"
          onClick={dismissLevelUp}
          className="mt-6 w-full rounded-xl bg-[#005A9C] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#004377]"
        >
          Weiterlernen
        </button>
      </div>
    </div>
  );
}
