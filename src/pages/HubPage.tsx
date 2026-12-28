import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Cloud, Compass, Flame, TrendingUp } from 'lucide-react';
import { BADGES, MODULES, createEmptyModuleProgress } from '../data/modules';
import { useGuidedTour } from '../context/GuidedTourContext';
import { usePlatform } from '../context/PlatformContext';
import { computeLevelProgress, computeOverallProgress } from '../utils/gamification';

let savedHubScrollY = 0;

export function HubPage() {
  const { profile, setAuthModalOpen } = usePlatform();
  const { startTour } = useGuidedTour();
  const overall = computeOverallProgress(profile.modules);
  const levelInfo = computeLevelProgress(profile.xp);

  useEffect(() => {
    const targetY = savedHubScrollY;
    let restoring = targetY > 0;
    const apply = () => {
      try {
        window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
      } catch {
        window.scrollTo(0, targetY);
      }
    };
    let raf1 = 0;
    let raf2 = 0;
    let timer = 0;
    if (restoring) {
      apply();
      raf1 = window.requestAnimationFrame(() => {
        apply();
        raf2 = window.requestAnimationFrame(() => {
          apply();
          timer = window.setTimeout(() => {
            restoring = false;
          }, 80);
        });
      });
    }
    const onScroll = () => {
      if (restoring) return;
      savedHubScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (timer) window.clearTimeout(timer);
      if (!restoring) {
        savedHubScrollY = window.scrollY || document.documentElement.scrollTop || savedHubScrollY;
      }
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="mx-auto w-full px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
      {/* Editorial Academic Hero Header */}
      <section className="flex flex-col gap-3 border-b border-slate-200 pb-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-5xl">
          <p className="text-xs font-medium text-slate-500">
            Angewandte Psychologie · <span className="font-semibold text-[#005A9C]">ZHAW VZ25</span>
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Prüfungsvorbereitung
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            Fächer werden laufend hinzugefügt und aktualisiert. Mit Account wird dein Fortschritt automatisch gespeichert.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            data-tour="start-tour-btn"
            onClick={startTour}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#004377] whitespace-nowrap cursor-pointer"
          >
            <Compass className="h-4 w-4" />
            <span>Rundgang starten</span>
          </button>

          {profile.isGuest ? (
            <button
              type="button"
              data-tour="hub-save-progress"
              onClick={() => setAuthModalOpen(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] whitespace-nowrap cursor-pointer"
            >
              <Cloud className="h-4 w-4 text-[#005A9C]" />
              <span>Fortschritt sichern</span>
            </button>
          ) : null}
        </div>
      </section>

      {/* 4-Column KPI Strip (Tabular Numerals, Zero-Pill Discipline) */}
      <section aria-label="Lernübersicht" className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Gesamtfortschritt</span>
            <TrendingUp className="h-4 w-4 text-[#005A9C]" />
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <p className="font-mono-num text-2xl font-semibold text-slate-900">
              {overall.pct}%
            </p>
            <p className="text-xs text-slate-500">
              <span className="font-mono-num font-medium text-slate-700">
                {overall.totalMastered} / {overall.totalItems}
              </span>{' '}
              Themen
            </p>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#005A9C] transition-all duration-300"
              style={{ width: `${overall.pct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Level &amp; Erfahrung</span>
            <span className="font-mono-num font-semibold text-[#005A9C]">
              Lv.{levelInfo.level}
            </span>
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <p className="font-mono-num text-2xl font-semibold text-slate-900">
              {profile.xp.toLocaleString('de-CH')}{' '}
              <span className="text-sm font-medium text-slate-500">XP</span>
            </p>
            <p className="truncate text-xs text-slate-500">
              <span className="font-mono-num font-medium text-slate-700">
                {levelInfo.currentLevelXp}/{levelInfo.nextLevelXp}
              </span>{' '}
              bis Lv.{levelInfo.level + 1}
            </p>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#005A9C] transition-all duration-300"
              style={{ width: `${levelInfo.pct}%` }}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Tages-Streak</span>
            <Flame className="h-4 w-4 text-amber-600" />
          </div>
          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <p className="font-mono-num text-2xl font-semibold text-slate-900">
              {profile.streak}{' '}
              <span className="text-sm font-medium text-slate-500">
                {profile.streak === 1 ? 'Tag' : 'Tage'}
              </span>
            </p>
            <p className="truncate text-xs text-slate-500">
              Bestmarke:{' '}
              <span className="font-mono-num font-medium text-slate-700">
                {profile.longestStreak}d
              </span>
            </p>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">
            Diese Woche:{' '}
            <span className="font-mono-num font-medium text-slate-700">
              {profile.weeklyXp.toLocaleString('de-CH')} XP
            </span>
          </p>
        </div>

        <Link
          to="/profil"
          className="group rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition-colors hover:border-slate-300"
        >
          <div className="flex items-center justify-between text-xs font-medium text-slate-500">
            <span>Abzeichen</span>
            <Award className="h-4 w-4 text-emerald-700" />
          </div>
          <p className="font-mono-num mt-1.5 text-2xl font-semibold text-slate-900">
            {profile.badges.length}{' '}
            <span className="text-sm font-medium text-slate-500">/ {BADGES.length}</span>
          </p>
          <p className="mt-1.5 text-xs text-slate-600 group-hover:text-[#005A9C]">
            Alle Meilensteine &amp; Profil ansehen →
          </p>
        </Link>
      </section>

      {/* Module Cards Grid (3 Columns on Desktop so all 6 modules sit cleanly in 2 rows) */}
      <section aria-label="Lernmodule" data-tour="hub-modules" className="mt-6">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 sm:text-lg">Lernmodule</h2>
          <p className="text-xs text-slate-500">
            Wähle ein Fach für die Übersicht und alle Trainingsbereiche
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {MODULES.map((mod, modIdx) => {
            const prog = profile.modules[mod.id] ?? createEmptyModuleProgress(mod.id);
            const hasStarted = prog.progressPct > 0 || prog.masteredCount > 0 || prog.correctCount > 0;

            return (
              <Link
                key={mod.id}
                to={mod.route}
                data-tour={modIdx === 0 ? 'hub-first-module' : undefined}
                data-tour-module-card={mod.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-150 hover:border-slate-300 hover:shadow-md"
              >
                {/* Clean 3px top module identity stripe */}
                <div
                  className="absolute inset-x-0 top-0 h-[3px]"
                  style={{ backgroundColor: mod.accentColor }}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span className="font-medium">{mod.courseCode}</span>
                    <span className="font-mono-num font-semibold text-slate-700">
                      {prog.progressPct}%
                    </span>
                  </div>

                  <h3 className="mt-1.5 flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 group-hover:text-[#005A9C]">
                    <span className="text-lg leading-none" aria-hidden="true">
                      {mod.emoji}
                    </span>
                    <span>{mod.title}</span>
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-slate-700">{mod.subtitle}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{mod.description}</p>

                  {/* Clean unboxed metadata highlights */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    {mod.highlights.map((item, idx) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        {idx > 0 ? <span aria-hidden="true">·</span> : null}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3.5">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${prog.progressPct}%`,
                        backgroundColor: mod.accentColor,
                      }}
                    />
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-3">
                    <div className="text-xs text-slate-500">
                      <span className="font-mono-num font-semibold text-slate-800">
                        {prog.masteredCount}/{prog.totalCount}
                      </span>{' '}
                      {mod.itemLabel} sicher
                      {prog.casesCompleted > 0 ? (
                        <>
                          {' · '}
                          <span className="font-mono-num font-semibold text-slate-800">
                            {prog.casesCompleted}/{mod.totalCases}
                          </span>{' '}
                          {mod.caseLabel}
                        </>
                      ) : null}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#005A9C] whitespace-nowrap shrink-0">
                      <span>{hasStarted ? 'Weiterlernen' : 'Starten'}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Subtle Guest Info Strip */}
      {profile.isGuest ? (
        <section className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:px-5">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Du übst aktuell im Gast-Modus
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Alle sechs Module funktionieren ohne Anmeldung. Melde dich an, um deinen Spielstand auf Handy &amp; Laptop zu synchronisieren und an der ZHAW-Rangliste teilzunehmen.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="min-h-[42px] rounded-xl bg-[#005A9C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#004377] whitespace-nowrap shrink-0"
          >
            Jetzt anmelden
          </button>
        </section>
      ) : null}
    </div>
  );
}
