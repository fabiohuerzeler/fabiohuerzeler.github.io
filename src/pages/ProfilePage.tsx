import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Download, LogOut, Upload } from 'lucide-react';
import { BadgeIcon, TIER_STYLES } from '../components/BadgeIcon';
import {
  BADGES,
  MILESTONE_BADGES,
  MODULES,
  TIERED_BADGE_SERIES,
  createEmptyModuleProgress,
} from '../data/modules';
import { usePlatform } from '../context/PlatformContext';
import { computeLevelProgress, getBadgeMetricValue } from '../utils/gamification';

export function ProfilePage() {
  const {
    profile,
    syncStatus,
    updateDisplayName,
    setAuthModalOpen,
    signOutUser,
    exportBackupJson,
    importBackupJson,
  } = usePlatform();
  const [nameInput, setNameInput] = useState(profile.displayName);
  const [saving, setSaving] = useState(false);
  const [nameError, setNameError] = useState<string | null>(null);
  const [backupError, setBackupError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setNameInput(profile.displayName);
  }, [profile.displayName]);

  const levelInfo = computeLevelProgress(profile.xp);

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    setNameError(null);
    setSaving(true);
    const res = await updateDisplayName(nameInput);
    setSaving(false);
    if (!res.ok && res.error) {
      setNameError(res.error);
    }
  };

  const handleExport = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `psychdle-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setBackupError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importBackupJson(text);
      if (!res.ok && res.error) {
        setBackupError(res.error);
      }
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1920px] px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {profile.isGuest
              ? 'Gast-Modus · Lokal im Browser gespeichert'
              : `Angemeldet · ${syncStatus === 'syncing' ? 'Wird synchronisiert …' : 'Automatisch in der Cloud gespeichert'}`}
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900">
            Profil &amp; Abzeichen
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {profile.isGuest ? (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="min-h-[44px] rounded-xl bg-[#005A9C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377]"
            >
              Anmelden &amp; synchronisieren
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" />
              <span>Abmelden</span>
            </button>
          )}
        </div>
      </div>

      {/* Top Row: Identity + Level Summary */}
      <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Pseudonym / Account Form */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-base font-bold text-slate-900">Anzeigename (Pseudonym)</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Dieser Name erscheint im Leaderboard. Deine E-Mail-Adresse bleibt privat und wird nie öffentlich angezeigt.
          </p>

          <form onSubmit={handleSaveName} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              minLength={2}
              maxLength={24}
              required
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Dein Pseudonym"
              aria-label="Anzeigename"
              className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#005A9C] focus:outline-none focus:ring-2 focus:ring-[#005A9C]/20"
            />
            <button
              type="submit"
              disabled={saving || nameInput.trim() === profile.displayName}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#005A9C] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#004377] disabled:opacity-45"
            >
              <Check className="h-4 w-4" />
              <span>{saving ? 'Speichert …' : 'Speichern'}</span>
            </button>
          </form>

          {nameError ? (
            <p className="mt-2.5 text-xs font-medium text-rose-700">{nameError}</p>
          ) : null}

          {profile.email ? (
            <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
              Konto-E-Mail (nur für dich sichtbar):{' '}
              <span className="font-medium text-slate-700">{profile.email}</span>
            </p>
          ) : null}
        </section>

        {/* Level & Streak Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base font-bold text-slate-900">Lernstand &amp; Level</h2>
            <span className="font-mono-num text-sm font-semibold text-[#005A9C]">
              Level {levelInfo.level}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div>
              <p className="text-xs text-slate-500">Gesamt-XP</p>
              <p className="font-mono-num mt-1 text-lg font-semibold text-slate-900">
                {profile.xp.toLocaleString('de-CH')}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Diese Woche</p>
              <p className="font-mono-num mt-1 text-lg font-semibold text-slate-900">
                {profile.weeklyXp.toLocaleString('de-CH')}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Streak</p>
              <p className="font-mono-num mt-1 text-lg font-semibold text-slate-900">
                {profile.streak} {profile.streak === 1 ? 'Tag' : 'Tage'}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Fortschritt zu Level {levelInfo.level + 1}</span>
              <span className="font-mono-num font-medium text-slate-700">
                {levelInfo.currentLevelXp} / {levelInfo.nextLevelXp} XP
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#005A9C] transition-all duration-300"
                style={{ width: `${levelInfo.pct}%` }}
              />
            </div>
          </div>
        </section>
      </div>

      {/* Multi-Tier Badges & Milestones */}
      <section className="mt-8">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Mehrstufige Abzeichen</h2>
            <p className="text-xs text-slate-500">
              Steige in 7 Serien von Bronze über Silber und Gold bis Platin auf.
            </p>
          </div>
          <p className="font-mono-num text-xs font-semibold text-slate-600">
            {profile.badges.length} / {BADGES.length} insgesamt freigeschaltet
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {TIERED_BADGE_SERIES.map((series) => {
            const currentValue = getBadgeMetricValue(profile, series.metricKey);
            const unlockedTiers = series.tiers.filter((step) => profile.badges.includes(step.id));
            const highestTier = unlockedTiers[unlockedTiers.length - 1] ?? null;
            const nextTier = series.tiers.find((step) => !profile.badges.includes(step.id)) ?? null;
            const tierStyle = highestTier ? TIER_STYLES[highestTier.tier] : null;
            const targetValue = nextTier
              ? nextTier.threshold
              : series.tiers[series.tiers.length - 1].threshold;
            const progressPct = nextTier
              ? Math.min(100, Math.round((currentValue / nextTier.threshold) * 100))
              : 100;

            return (
              <div
                key={series.seriesId}
                className={`rounded-2xl border bg-white p-5 transition-colors ${
                  tierStyle ? tierStyle.cardBorder : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        tierStyle
                          ? `${tierStyle.iconBg} ${tierStyle.iconText}`
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      <BadgeIcon icon={series.icon} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{series.title}</h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {series.description}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 text-xs font-semibold ${
                      tierStyle ? tierStyle.accentText : 'text-slate-400'
                    }`}
                  >
                    {highestTier ? highestTier.tierLabel : 'Offen'}
                  </span>
                </div>

                {/* 4-Step Tier Strip (Bronze · Silber · Gold · Platin) */}
                <div className="mt-4 grid grid-cols-4 gap-1.5">
                  {series.tiers.map((step) => {
                    const isStepUnlocked = profile.badges.includes(step.id);
                    const stepStyle = TIER_STYLES[step.tier];
                    return (
                      <div
                        key={step.id}
                        className={`rounded-lg border px-2 py-1.5 text-center text-[11px] font-semibold transition-colors ${
                          isStepUnlocked
                            ? stepStyle.stepActive
                            : 'border-slate-200 bg-slate-50 text-slate-400'
                        }`}
                      >
                        <div>{step.tierLabel}</div>
                        <div className="font-mono-num text-[10px] opacity-90">
                          {step.threshold.toLocaleString('de-CH')}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Live Progress Toward Next Tier */}
                <div className="mt-3.5">
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="text-slate-500">
                      {nextTier
                        ? `Nächste Stufe: ${nextTier.tierLabel}`
                        : 'Alle 4 Stufen gemeistert'}
                    </span>
                    <span className="font-mono-num font-semibold text-slate-700">
                      {Math.min(currentValue, targetValue).toLocaleString('de-CH')} /{' '}
                      {targetValue.toLocaleString('de-CH')} {series.unitLabel}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor: tierStyle ? tierStyle.barColor : '#005A9C',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Standalone Milestone Badges */}
        <div className="mt-7">
          <div className="mb-3.5 flex items-baseline justify-between">
            <h3 className="text-base font-bold text-slate-900">Spezial-Meilensteine</h3>
            <p className="font-mono-num text-xs font-medium text-slate-500">
              {MILESTONE_BADGES.filter((b) => profile.badges.includes(b.id)).length} /{' '}
              {MILESTONE_BADGES.length} freigeschaltet
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONE_BADGES.map((badge) => {
              const unlocked = profile.badges.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`rounded-2xl border p-4 transition-colors ${
                    unlocked
                      ? 'border-[#005A9C]/30 bg-white'
                      : 'border-slate-200 bg-slate-50/70 opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        unlocked ? 'bg-[#EBF4FB] text-[#005A9C]' : 'bg-slate-200/70 text-slate-400'
                      }`}
                    >
                      <BadgeIcon icon={badge.icon} className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        unlocked ? 'text-emerald-700' : 'text-slate-400'
                      }`}
                    >
                      {unlocked ? 'Freigeschaltet' : 'Offen'}
                    </span>
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-slate-900">{badge.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{badge.description}</p>
                  <p className="mt-2 text-[11px] font-medium text-slate-500">
                    {badge.criteriaText}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Module Breakdown */}
      <section className="mt-8">
        <h2 className="mb-4 text-lg font-bold text-slate-900">Fortschritt pro Modul</h2>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                  <th className="px-4 py-3">Modul</th>
                  <th className="px-4 py-3 text-right">Sicher</th>
                  <th className="hidden px-4 py-3 text-right sm:table-cell">Unsicher</th>
                  <th className="hidden px-4 py-3 text-right sm:table-cell">Wiederholen</th>
                  <th className="px-4 py-3 text-right">Fortschritt</th>
                  <th className="px-4 py-3 text-right">Aktion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MODULES.map((mod) => {
                  const prog = profile.modules[mod.id] ?? createEmptyModuleProgress(mod.id);
                  return (
                    <tr key={mod.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-slate-900">{mod.title}</p>
                        <p className="text-xs text-slate-500">{mod.subtitle}</p>
                      </td>
                      <td className="font-mono-num px-4 py-3.5 text-right font-medium text-emerald-700">
                        {prog.masteredCount}/{prog.totalCount}
                      </td>
                      <td className="font-mono-num hidden px-4 py-3.5 text-right text-amber-700 sm:table-cell">
                        {prog.uncertainCount}
                      </td>
                      <td className="font-mono-num hidden px-4 py-3.5 text-right text-rose-700 sm:table-cell">
                        {prog.repeatCount}
                      </td>
                      <td className="font-mono-num px-4 py-3.5 text-right font-semibold text-slate-900">
                        {prog.progressPct}%
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Link
                          to={mod.route}
                          className="text-xs font-semibold text-[#005A9C] hover:underline whitespace-nowrap"
                        >
                          Öffnen →
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Update-Safe Local Backup & Restore */}
      <section className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Spielstand-Sicherung (JSON-Backup)</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Dein Fortschritt bleibt bei Plattform- und Modul-Updates automatisch erhalten. Zusätzlich kannst du hier jederzeit eine lokale Sicherung aller Module exportieren oder wiederherstellen.
          </p>
          {backupError ? (
            <p className="mt-2 text-xs font-medium text-rose-700">{backupError}</p>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            <Download className="h-4 w-4 text-[#005A9C]" />
            <span>Backup exportieren</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50"
          >
            <Upload className="h-4 w-4 text-[#005A9C]" />
            <span>Backup importieren</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </section>
    </div>
  );
}
