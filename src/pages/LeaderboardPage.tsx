import { useCallback, useEffect, useState } from 'react';
import { collection, getDocs, limit, query } from 'firebase/firestore';
import { Eye, EyeOff, Flame, Mail, RefreshCw, ShieldCheck, Trophy } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { OperationType, auth, db, handleFirestoreError } from '../firebase';
import { getIsoWeekId } from '../utils/gamification';

const ADMIN_EMAIL = 'fabio.huerzeler@gmail.com';

export function LeaderboardPage() {
  const {
    profile,
    authReady,
    firebaseEnabled,
    setAuthModalOpen,
    leaderboardAllTime,
    leaderboardWeekly,
    myAllTimeRank,
    myWeeklyRank,
    leaderboardLoading,
    refreshLeaderboard,
  } = usePlatform();

  const [scope, setScope] = useState<'all' | 'week'>('all');
  const [showAdminEmails, setShowAdminEmails] = useState(true);
  const [adminEmailsByUid, setAdminEmailsByUid] = useState<Record<string, string>>({});
  const [adminEmailsLoading, setAdminEmailsLoading] = useState(false);
  const currentWeek = getIsoWeekId();

  const currentUser = auth?.currentUser ?? null;
  const isAdmin =
    !profile.isGuest &&
    currentUser?.email === ADMIN_EMAIL &&
    currentUser?.emailVerified === true;

  const loadAdminEmails = useCallback(async () => {
    if (!firebaseEnabled || !authReady || !isAdmin) {
      setAdminEmailsByUid({});
      return;
    }
    setAdminEmailsLoading(true);
    try {
      const snap = await getDocs(query(collection(db, 'users'), limit(200)));
      const map: Record<string, string> = {};
      snap.forEach((docSnap) => {
        const data = docSnap.data();
        const email = typeof data.email === 'string' ? data.email.trim() : '';
        if (email) {
          map[docSnap.id] = email;
        }
      });
      setAdminEmailsByUid(map);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'users');
    } finally {
      setAdminEmailsLoading(false);
    }
  }, [firebaseEnabled, authReady, isAdmin]);

  useEffect(() => {
    if (firebaseEnabled && !profile.isGuest) {
      void refreshLeaderboard();
    }
  }, [firebaseEnabled, profile.isGuest, refreshLeaderboard]);

  useEffect(() => {
    if (firebaseEnabled && authReady && isAdmin) {
      void loadAdminEmails();
    } else {
      setAdminEmailsByUid({});
    }
  }, [firebaseEnabled, authReady, isAdmin, loadAdminEmails]);

  const handleRefresh = () => {
    void refreshLeaderboard();
    if (isAdmin) {
      void loadAdminEmails();
    }
  };

  const entries = scope === 'all' ? leaderboardAllTime : leaderboardWeekly;
  const myRank = scope === 'all' ? myAllTimeRank : myWeeklyRank;
  const myScore = scope === 'all' ? profile.xp : profile.weeklyXp;

  return (
    <div className="mx-auto w-full px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            ZHAW VZ25 · {!profile.isGuest && entries.length > 0 ? `${entries.length} Teilnehmende` : 'Alle Teilnehmenden'} · Nur Pseudonym &amp; Punkte (keine E-Mail-Adressen)
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Rangliste
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              data-tour="leaderboard-scope-all"
              onClick={() => setScope('all')}
              className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                scope === 'all'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Gesamt-XP
            </button>
            <button
              type="button"
              data-tour="leaderboard-scope-week"
              onClick={() => setScope('week')}
              className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                scope === 'week'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Woche ({currentWeek})
            </button>
          </div>

          {firebaseEnabled && isAdmin ? (
            <button
              type="button"
              onClick={() => setShowAdminEmails((prev) => !prev)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                showAdminEmails
                  ? 'border-[#005A9C]/30 bg-[#EBF4FB] text-[#005A9C] hover:bg-[#dcecf9]'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {showAdminEmails ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showAdminEmails ? 'E-Mails ausblenden' : 'E-Mails zeigen'}
            </button>
          ) : null}

          {firebaseEnabled && !profile.isGuest ? (
            <button
              type="button"
              onClick={handleRefresh}
              disabled={leaderboardLoading || adminEmailsLoading}
              aria-label="Rangliste aktualisieren"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${leaderboardLoading || adminEmailsLoading ? 'animate-spin' : ''}`}
              />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
        {/* Own Standing Sidebar (Top on mobile, sticky right column on desktop) */}
        <div className="space-y-4 xl:order-2 xl:col-span-4 xl:sticky xl:top-20">
          <section
            aria-label="Deine Platzierung"
            data-tour="leaderboard-standing"
            className="rounded-2xl border border-[#005A9C]/25 bg-[#EBF4FB]/60 p-5"
          >
            <div className="flex items-center gap-3.5">
              <div className="font-mono-num flex h-11 min-w-[44px] items-center justify-center rounded-xl bg-[#005A9C] px-2.5 text-sm font-semibold text-white">
                {myRank ? `#${myRank}` : '–'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#005A9C]">Deine Platzierung</p>
                <p className="truncate text-base font-bold text-slate-900">
                  {profile.displayName}{' '}
                  <span className="font-mono-num text-xs font-medium text-slate-600">
                    · Level {profile.level}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#005A9C]/15 pt-4">
              <div>
                <p className="text-xs text-slate-500">Streak</p>
                <p className="font-mono-num mt-0.5 inline-flex items-center gap-1 text-base font-semibold text-slate-900">
                  <Flame className="h-4 w-4 text-amber-600" />
                  {profile.streak}d
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">
                  {scope === 'all' ? 'Gesamt-XP' : 'Wochen-XP'}
                </p>
                <p className="font-mono-num mt-0.5 text-base font-semibold text-[#005A9C]">
                  {myScore.toLocaleString('de-CH')} XP
                </p>
              </div>
            </div>
          </section>

          <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              {isAdmin
                ? 'Admin-Ansicht aktiv: Nur für dich als verifizierten Admin werden die hinterlegten E-Mail-Adressen aus den Nutzerprofilen eingeblendet. Reguläre Studierende sehen weiterhin ausschliesslich Pseudonyme.'
                : 'Privatsphäre: Es werden ausschliesslich dein selbst gewähltes Pseudonym, Level, Streak und XP angezeigt.'}
            </span>
          </div>
        </div>

        {/* Leaderboard Table or Guest Gate */}
        <section
          data-tour="leaderboard-table"
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white xl:order-1 xl:col-span-8"
        >
          {profile.isGuest ? (
            <div className="p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-[#005A9C]">
                <Trophy className="h-6 w-6" />
              </div>
              <h2 className="mt-3 text-base font-bold text-slate-900">
                Anmelden für die gemeinsame ZHAW-Rangliste
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
                Aus Datenschutzgründen sehen nur angemeldete Studierende die gemeinsame Rangliste. Beim Login wählst du ein freies Pseudonym – deine E-Mail bleibt vollständig verborgen.
              </p>
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="mt-5 min-h-[44px] rounded-xl bg-[#005A9C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377]"
              >
                Anmelden &amp; beitreten
              </button>
            </div>
          ) : leaderboardLoading && entries.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              Rangliste wird geladen …
            </div>
          ) : entries.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-600">
              Für diesen Zeitraum sind noch keine Einträge vorhanden. Sammle deine ersten XP in einem Modul, um den Anfang zu machen!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                    <th className="w-16 px-4 py-3">Rang</th>
                    <th className="px-4 py-3">
                      {isAdmin && showAdminEmails ? 'Anzeigename & E-Mail (Admin)' : 'Anzeigename'}
                    </th>
                    <th className="w-24 px-4 py-3 text-right">Level</th>
                    <th className="hidden w-24 px-4 py-3 text-right sm:table-cell">Streak</th>
                    <th className="w-32 px-4 py-3 text-right">
                      {scope === 'all' ? 'Gesamt-XP' : 'Wochen-XP'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {entries.map((entry, idx) => {
                    const isMe = profile.uid && entry.uid === profile.uid;
                    const score = scope === 'all' ? entry.xp : entry.weeklyXp;
                    const adminEmail = isAdmin && showAdminEmails ? adminEmailsByUid[entry.uid] : undefined;
                    return (
                      <tr
                        key={entry.uid}
                        className={isMe ? 'bg-[#EBF4FB]/50 font-semibold' : 'hover:bg-slate-50/70'}
                      >
                        <td className="font-mono-num px-4 py-3 text-slate-600">
                          {idx + 1}.
                        </td>
                        <td className="px-4 py-3 text-slate-900">
                          <div className="min-w-0">
                            <span className="truncate">{entry.displayName}</span>
                            {isMe ? (
                              <span className="ml-2 text-xs font-semibold text-[#005A9C]">(Du)</span>
                            ) : null}
                            {isAdmin && showAdminEmails ? (
                              <div className="mt-0.5 flex items-center gap-1 text-xs font-normal text-slate-500">
                                <Mail className="h-3 w-3 shrink-0 text-slate-400" />
                                <span className="truncate">
                                  {adminEmail || (adminEmailsLoading ? 'Lade E-Mail …' : 'Keine E-Mail hinterlegt')}
                                </span>
                              </div>
                            ) : null}
                          </div>
                        </td>
                        <td className="font-mono-num px-4 py-3 text-right text-slate-700">
                          Lv.{entry.level}
                        </td>
                        <td className="font-mono-num hidden px-4 py-3 text-right text-slate-600 sm:table-cell">
                          {entry.streak}d
                        </td>
                        <td className="font-mono-num px-4 py-3 text-right font-semibold text-slate-900">
                          {score.toLocaleString('de-CH')} XP
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
