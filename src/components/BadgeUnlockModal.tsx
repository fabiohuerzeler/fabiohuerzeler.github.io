import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { BadgeIcon, TIER_STYLES } from './BadgeIcon';

export function BadgeUnlockModal() {
  const { levelUpEvent, badgeUnlockQueue, dismissBadgeUnlock } = usePlatform();

  // Wait until any active Level-Up modal is closed so modals never stack on top of each other
  if (levelUpEvent || badgeUnlockQueue.length === 0) return null;

  const current = badgeUnlockQueue[0];
  const remaining = badgeUnlockQueue.length - 1;
  const tierStyle = current.tier ? TIER_STYLES[current.tier] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-unlock-heading"
    >
      <div className="animate-psychdle-levelup relative w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl">
        <button
          type="button"
          onClick={dismissBadgeUnlock}
          aria-label="Schliessen"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <div
          className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border ${
            tierStyle
              ? `${tierStyle.iconBg} ${tierStyle.cardBorder} ${tierStyle.iconText}`
              : 'border-[#005A9C]/25 bg-[#EBF4FB] text-[#005A9C]'
          }`}
        >
          <BadgeIcon icon={current.icon} className="h-8 w-8" />
        </div>

        <p
          className={`text-xs font-semibold tracking-wide ${
            tierStyle ? tierStyle.accentText : 'text-[#005A9C]'
          }`}
        >
          {current.tierLabel
            ? `Abzeichen freigeschaltet · Stufe ${current.tierLabel}`
            : 'Meilenstein freigeschaltet'}
        </p>

        <h2 id="badge-unlock-heading" className="mt-1.5 text-xl font-bold text-slate-900">
          {current.title}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">{current.description}</p>

        <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
          Erreicht: {current.criteriaText}
        </p>

        {current.nextTierHint ? (
          <p className="mt-2 text-xs text-slate-500">{current.nextTierHint}</p>
        ) : null}

        <div className="mt-6 flex flex-col gap-2">
          <button
            type="button"
            onClick={dismissBadgeUnlock}
            className="min-h-[44px] w-full rounded-xl bg-[#005A9C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377]"
          >
            {remaining > 0 ? `Nächstes Abzeichen (${remaining} weitere)` : 'Weiterlernen'}
          </button>

          <Link
            to="/profil"
            onClick={dismissBadgeUnlock}
            className="inline-flex min-h-[40px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            Alle Abzeichen im Profil ansehen
          </Link>
        </div>
      </div>
    </div>
  );
}
