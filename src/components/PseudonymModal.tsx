import React, { useEffect, useState } from 'react';
import { ShieldCheck, User } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export function PseudonymModal() {
  const { profile, updateDisplayName } = usePlatform();
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (profile.needsOnboarding) {
      setName(profile.displayName === 'Gast' ? '' : profile.displayName);
      setError(null);
    }
  }, [profile.needsOnboarding, profile.displayName]);

  if (!profile.needsOnboarding || profile.isGuest) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    const res = await updateDisplayName(name);
    setSaving(false);
    if (!res.ok && res.error) {
      setError(res.error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pseudonym-title"
    >
      <div className="animate-psychdle-pop w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF4FB] text-[#005A9C]">
          <User className="h-5 w-5" />
        </div>

        <h2 id="pseudonym-title" className="mt-4 text-xl font-bold text-slate-900">
          Wähle dein Pseudonym
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          Unter diesem Anzeigenamen erscheinst du im ZHAW-Leaderboard. Du kannst ihn später jederzeit im Profil ändern.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="onboarding-name" className="mb-1 block text-xs font-semibold text-slate-700">
              Anzeigename (2–24 Zeichen)
            </label>
            <input
              id="onboarding-name"
              type="text"
              required
              minLength={2}
              maxLength={24}
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="z. B. KVT_Profi25"
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#005A9C] focus:outline-none focus:ring-2 focus:ring-[#005A9C]/20"
            />
          </div>

          {error ? (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={saving}
            className="min-h-[44px] w-full rounded-xl bg-[#005A9C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377] disabled:opacity-50"
          >
            {saving ? 'Wird gespeichert …' : 'Pseudonym bestätigen'}
          </button>
        </form>

        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
          <span>Deine E-Mail-Adresse bleibt privat und wird nie im Leaderboard angezeigt.</span>
        </div>
      </div>
    </div>
  );
}
