import React, { useState } from 'react';
import { Lock, Mail, User, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    firebaseEnabled,
    signInWithGoogle,
    signInWithEmail,
    registerWithEmail,
  } = usePlatform();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!authModalOpen) return null;

  const handleGoogle = async () => {
    setError(null);
    setBusy(true);
    const res = await signInWithGoogle();
    setBusy(false);
    if (res.ok) {
      setAuthModalOpen(false);
    } else if (res.error) {
      setError(res.error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);

    const res =
      mode === 'login'
        ? await signInWithEmail(email.trim(), password)
        : await registerWithEmail(email.trim(), password, displayName.trim());

    setBusy(false);
    if (res.ok) {
      setAuthModalOpen(false);
      setEmail('');
      setPassword('');
      setDisplayName('');
    } else if (res.error) {
      setError(res.error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="animate-psychdle-pop relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={() => setAuthModalOpen(false)}
          aria-label="Dialog schliessen"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 id="auth-modal-title" className="text-xl font-bold text-slate-900">
          {mode === 'login' ? 'Anmelden' : 'Konto erstellen'}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Synchronisiere deinen Lernstand geräteübergreifend und sichere dir deinen Platz im Leaderboard. Lokaler Gast-Fortschritt wird automatisch übernommen.
        </p>

        {!firebaseEnabled ? (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600">
            Hinweis: Cloud-Anmeldung (Google &amp; E-Mail/Passwort) wird im Schritt 4 mit Firebase verbunden. Dein Fortschritt wird bereits jetzt lokal gespeichert und später nahtlos übertragen.
          </div>
        ) : null}

        <div className="mt-5">
          <button
            type="button"
            disabled={busy}
            onClick={handleGoogle}
            className="flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 disabled:opacity-50"
          >
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.64z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.76-2.11-6.71-4.95H1.3v3.09A12 12 0 0 0 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.29 14.29A7.18 7.18 0 0 1 4.91 12c0-.79.14-1.56.38-2.29V6.62H1.3A12 12 0 0 0 0 12c0 1.94.46 3.77 1.3 5.38l3.99-3.09z"
              />
              <path
                fill="#EA4335"
                d="M12 4.76c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.3 6.62l3.99 3.09C6.24 6.87 8.88 4.76 12 4.76z"
              />
            </svg>
            Mit Google anmelden
          </button>
        </div>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
          <div className="h-px flex-1 bg-slate-200" />
          <span>oder per E-Mail</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="mb-4 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors ${
              mode === 'login' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Anmelden
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors ${
              mode === 'register' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Registrieren
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {mode === 'register' ? (
            <div>
              <label htmlFor="auth-name" className="mb-1 block text-xs font-semibold text-slate-700">
                Pseudonym für das Leaderboard (2–24 Zeichen)
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="auth-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={24}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="z. B. PsychFuchs25"
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#005A9C] focus:outline-none focus:ring-2 focus:ring-[#005A9C]/20"
                />
              </div>
            </div>
          ) : null}

          <div>
            <label htmlFor="auth-email" className="mb-1 block text-xs font-semibold text-slate-700">
              E-Mail-Adresse (bleibt privat)
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@students.zhaw.ch"
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#005A9C] focus:outline-none focus:ring-2 focus:ring-[#005A9C]/20"
              />
            </div>
          </div>

          <div>
            <label htmlFor="auth-password" className="mb-1 block text-xs font-semibold text-slate-700">
              Passwort (mind. 6 Zeichen)
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="auth-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#005A9C] focus:outline-none focus:ring-2 focus:ring-[#005A9C]/20"
              />
            </div>
          </div>

          {error ? (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="min-h-[44px] w-full rounded-xl bg-[#005A9C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377] disabled:opacity-50"
          >
            {busy ? 'Bitte warten …' : mode === 'login' ? 'Mit E-Mail anmelden' : 'Konto erstellen'}
          </button>
        </form>
      </div>
    </div>
  );
}
