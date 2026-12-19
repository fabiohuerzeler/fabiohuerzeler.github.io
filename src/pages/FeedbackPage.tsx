import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bug,
  CheckCircle2,
  Clock,
  FileWarning,
  Lightbulb,
  Mail,
  RefreshCw,
  Send,
} from 'lucide-react';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { MODULES } from '../data/modules';
import { usePlatform } from '../context/PlatformContext';
import { OperationType, auth, db, handleFirestoreError } from '../firebase';

type FeedbackCategory = 'content_error' | 'technical_error' | 'suggestion';
type FeedbackStatus = 'open' | 'resolved';

interface FeedbackRecord {
  id: string;
  uid: string;
  displayName: string;
  contactEmail: string;
  category: FeedbackCategory;
  moduleId: string;
  subject: string;
  message: string;
  status: FeedbackStatus;
  createdAtMs: number;
}

const ADMIN_EMAIL = 'fabio.huerzeler@gmail.com';

const CATEGORIES: Array<{
  id: FeedbackCategory;
  label: string;
  shortLabel: string;
  description: string;
  placeholder: string;
  icon: typeof FileWarning;
}> = [
  {
    id: 'content_error',
    label: 'Inhaltlicher Fehler',
    shortLabel: 'Inhalt',
    description: 'Falsche Definition, ICD-Code, Fallvignette oder Musterlösung',
    placeholder: 'z. B. ICDdle · F32 Zeitkriterium oder Frage im Diagnose-Labor',
    icon: FileWarning,
  },
  {
    id: 'technical_error',
    label: 'Technischer Fehler',
    shortLabel: 'Technik',
    description: 'Darstellungsfehler, defekter Button, Fortschritt oder Sync',
    placeholder: 'z. B. Button reagiert auf iPhone nicht oder Tab lädt nicht',
    icon: Bug,
  },
  {
    id: 'suggestion',
    label: 'Feedback & Vorschläge',
    shortLabel: 'Vorschlag',
    description: 'Verbesserungsideen, neue Funktionen oder allgemeine Rückmeldung',
    placeholder: 'z. B. Wunsch für neues Fachmodul oder Filterfunktion',
    icon: Lightbulb,
  },
];

const MODULE_OPTIONS = [
  { id: 'general', label: 'Allgemein / Plattform (Hub)' },
  ...MODULES.map((m) => ({ id: m.id, label: `${m.title} – ${m.subtitle}` })),
];

function getCategoryLabel(cat: FeedbackCategory): string {
  return CATEGORIES.find((c) => c.id === cat)?.label ?? cat;
}

function getModuleLabel(moduleId: string): string {
  if (moduleId === 'general') return 'Allgemein / Hub';
  return MODULES.find((m) => m.id === moduleId)?.title ?? moduleId;
}

function formatDateCh(ms: number): string {
  if (!ms) return 'Gerade eben';
  return new Intl.DateTimeFormat('de-CH', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(ms));
}

function generateFeedbackId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `fb_${Date.now().toString(36)}_${rand}`;
}

export function FeedbackPage() {
  const { profile, authReady, firebaseEnabled, setAuthModalOpen, pushToast } = usePlatform();

  const [category, setCategory] = useState<FeedbackCategory>('content_error');
  const [moduleId, setModuleId] = useState<string>('general');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [contactEmail, setContactEmail] = useState(profile.email || '');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [entries, setEntries] = useState<FeedbackRecord[]>([]);
  const [loadingEntries, setLoadingEntries] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'resolved'>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const currentUser = auth?.currentUser ?? null;
  const isAdmin =
    !profile.isGuest &&
    currentUser?.email === ADMIN_EMAIL &&
    currentUser?.emailVerified === true;

  useEffect(() => {
    if (profile.email && !contactEmail) {
      setContactEmail(profile.email);
    }
  }, [profile.email, contactEmail]);

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === category) ?? CATEGORIES[0],
    [category],
  );

  const loadEntries = useCallback(async () => {
    if (!db || !authReady || profile.isGuest || !profile.uid) {
      setEntries([]);
      return;
    }
    setLoadingEntries(true);
    try {
      const colRef = collection(db, 'feedback');
      const q = isAdmin
        ? query(colRef, limit(50))
        : query(colRef, where('uid', '==', profile.uid), limit(25));

      const snap = await getDocs(q);
      const list: FeedbackRecord[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        const ts = d.createdAt as Timestamp | undefined;
        list.push({
          id: docSnap.id,
          uid: typeof d.uid === 'string' ? d.uid : '',
          displayName: typeof d.displayName === 'string' ? d.displayName : 'Studierende',
          contactEmail: typeof d.contactEmail === 'string' ? d.contactEmail : '',
          category:
            d.category === 'content_error' ||
            d.category === 'technical_error' ||
            d.category === 'suggestion'
              ? d.category
              : 'suggestion',
          moduleId: typeof d.moduleId === 'string' ? d.moduleId : 'general',
          subject: typeof d.subject === 'string' ? d.subject : '',
          message: typeof d.message === 'string' ? d.message : '',
          status: d.status === 'resolved' ? 'resolved' : 'open',
          createdAtMs: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : 0,
        });
      });

      list.sort((a, b) => b.createdAtMs - a.createdAtMs);
      setEntries(list);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'feedback');
    } finally {
      setLoadingEntries(false);
    }
  }, [authReady, profile.isGuest, profile.uid, isAdmin]);

  useEffect(() => {
    void loadEntries();
  }, [loadEntries]);

  const mailtoHref = useMemo(() => {
    const mailSubject = `[Psychdle · ${activeCategory.label}] ${subject.trim() || 'Rückmeldung'}`;
    const bodyLines = [
      `Kategorie: ${activeCategory.label}`,
      `Fach / Bereich: ${getModuleLabel(moduleId)}`,
      '',
      message.trim() || '(Bitte hier dein Anliegen beschreiben)',
    ];
    return `mailto:${ADMIN_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  }, [activeCategory.label, moduleId, subject, message]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmittedOk(false);

    const cleanSubject = subject.trim().slice(0, 120);
    const cleanMessage = message.trim().slice(0, 2000);
    const cleanEmail = contactEmail.trim().slice(0, 160);

    if (cleanSubject.length < 3) {
      setFormError('Bitte gib einen kurzen Betreff mit mindestens 3 Zeichen ein.');
      return;
    }
    if (cleanMessage.length < 10) {
      setFormError('Bitte beschreibe dein Anliegen etwas genauer (mindestens 10 Zeichen).');
      return;
    }

    if (profile.isGuest || !profile.uid || !db || !firebaseEnabled) {
      setAuthModalOpen(true);
      return;
    }

    const safeModuleId = /^[a-z0-9_-]{2,40}$/.test(moduleId) ? moduleId : 'general';
    const safeDisplayName =
      profile.displayName.trim().length >= 2
        ? profile.displayName.trim().slice(0, 24)
        : 'Studierende';

    const feedbackId = generateFeedbackId();
    setSubmitting(true);
    try {
      await setDoc(doc(db, 'feedback', feedbackId), {
        uid: profile.uid,
        displayName: safeDisplayName,
        contactEmail: cleanEmail,
        category,
        moduleId: safeModuleId,
        subject: cleanSubject,
        message: cleanMessage,
        status: 'open',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setSubject('');
      setMessage('');
      setSubmittedOk(true);
      pushToast({
        title: 'Rückmeldung gesendet',
        detail: 'Danke für deinen Hinweis – er wurde erfolgreich gespeichert.',
        tone: 'success',
      });
      await loadEntries();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `feedback/${feedbackId}`);
      setFormError('Die Rückmeldung konnte nicht gespeichert werden. Bitte versuche es erneut.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (entry: FeedbackRecord) => {
    if (!db || !isAdmin) return;
    const nextStatus: FeedbackStatus = entry.status === 'open' ? 'resolved' : 'open';
    setUpdatingId(entry.id);
    try {
      await updateDoc(doc(db, 'feedback', entry.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setEntries((prev) =>
        prev.map((item) => (item.id === entry.id ? { ...item, status: nextStatus } : item)),
      );
      pushToast({
        title: nextStatus === 'resolved' ? 'Als erledigt markiert' : 'Wieder geöffnet',
        detail: entry.subject,
        tone: 'info',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `feedback/${entry.id}`);
    } finally {
      setUpdatingId(null);
    }
  };

  const visibleEntries = useMemo(() => {
    if (statusFilter === 'all') return entries;
    return entries.filter((e) => e.status === statusFilter);
  }, [entries, statusFilter]);

  const openCount = useMemo(
    () => entries.filter((e) => e.status === 'open').length,
    [entries],
  );

  return (
    <div className="mx-auto w-full max-w-[1920px] px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      {/* Header */}
      <header className="border-b border-slate-200 pb-5">
        <p className="text-xs font-medium text-slate-500">
          Kontakt &amp; Qualitätssicherung · Psychdle Hub
        </p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
          Fehler melden &amp; Feedback geben
        </h1>
        <p className="mt-1.5 max-w-4xl text-sm leading-relaxed text-slate-600">
          Hast du einen inhaltlichen Fehler in einem Prüfungsfach entdeckt, ein technisches Problem bemerkt oder einen Verbesserungsvorschlag? Melde es direkt hier.
        </p>
      </header>

      <div className="mt-5 grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
      {/* Main Feedback Form Card */}
      <section
        data-tour="feedback-form"
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 xl:col-span-7"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Art der Rückmeldung *
            </label>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-tour-feedback-cat={cat.label}
                    onClick={() => setCategory(cat.id)}
                    aria-pressed={active}
                    className={`flex min-h-[44px] flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                      active
                        ? 'border-[#005A9C] bg-[#EBF4FB]/60 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-[#005A9C]' : 'text-slate-500'
                        }`}
                      />
                      <span className="text-sm font-bold text-slate-900">{cat.label}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {cat.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Affected Subject / Area */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="feedback-module"
                className="block text-xs font-semibold text-slate-700"
              >
                Betroffenes Fach / Bereich
              </label>
              <select
                id="feedback-module"
                data-tour="feedback-module"
                value={moduleId}
                onChange={(e) => setModuleId(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#005A9C] focus:outline-none focus:ring-2 focus:ring-[#005A9C]/20"
              >
                {MODULE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="feedback-email"
                className="block text-xs font-semibold text-slate-700"
              >
                E-Mail für Rückmeldung (optional)
              </label>
              <input
                id="feedback-email"
                type="email"
                maxLength={160}
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="name@students.zhaw.ch"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#005A9C] focus:outline-none focus:ring-2 focus:ring-[#005A9C]/20"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="feedback-subject"
                className="block text-xs font-semibold text-slate-700"
              >
                Kurzer Betreff *
              </label>
              <span className="font-mono-num text-[11px] text-slate-400">
                {subject.length}/120
              </span>
            </div>
            <input
              id="feedback-subject"
              type="text"
              required
              minLength={3}
              maxLength={120}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={activeCategory.placeholder}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 focus:border-[#005A9C] focus:outline-none focus:ring-2 focus:ring-[#005A9C]/20"
            />
          </div>

          {/* Detailed Message */}
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="feedback-message"
                className="block text-xs font-semibold text-slate-700"
              >
                Beschreibung *
              </label>
              <span className="font-mono-num text-[11px] text-slate-400">
                {message.length}/2000
              </span>
            </div>
            <textarea
              id="feedback-message"
              required
              minLength={10}
              maxLength={2000}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                category === 'content_error'
                  ? 'Welches Symptom, welche Diagnose oder welcher Fall ist betroffen? Was sollte stattdessen dort stehen?'
                  : category === 'technical_error'
                    ? 'Was ist passiert, auf welchem Gerät (z. B. iPhone / Laptop) und in welchem Trainingsbereich?'
                    : 'Was würde dir bei der Prüfungsvorbereitung am meisten helfen?'
              }
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 focus:border-[#005A9C] focus:outline-none focus:ring-2 focus:ring-[#005A9C]/20"
            />
          </div>

          {formError ? (
            <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
              {formError}
            </p>
          ) : null}

          {submittedOk ? (
            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold">Vielen Dank! Deine Rückmeldung wurde gespeichert.</p>
                <p className="mt-0.5 text-emerald-800">
                  Du findest den aktuellen Status jederzeit unten in deiner Übersicht.
                </p>
              </div>
            </div>
          ) : null}

          {/* Action Bar (Consistent ZHAW Control Positions: Reset/Email left, Submit right) */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <a
              href={mailtoHref}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
            >
              <Mail className="h-4 w-4 text-[#005A9C]" />
              <span>Alternativ per E-Mail</span>
            </a>

            <div className="flex flex-wrap items-center gap-2.5">
              {profile.isGuest ? (
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#005A9C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377] whitespace-nowrap"
                >
                  <Send className="h-4 w-4" />
                  <span>Anmelden &amp; senden</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#005A9C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004377] disabled:opacity-50 whitespace-nowrap"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Wird gesendet …' : 'Rückmeldung senden'}</span>
                </button>
              )}
            </div>
          </div>

          {profile.isGuest ? (
            <p className="text-xs text-slate-500">
              Hinweis: Zum direkten Speichern in der Plattform ist eine kurze Anmeldung nötig (dein Text bleibt dabei erhalten). Alternativ kannst du dein Anliegen direkt per E-Mail senden.
            </p>
          ) : null}
        </form>
      </section>

      {/* Submitted Feedback List (Own entries for learners, full inbox with resolve toggle for verified Admin) */}
      {!profile.isGuest ? (
        <section className="xl:col-span-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {isAdmin ? 'Eingegangene Rückmeldungen (Admin)' : 'Deine gesendeten Rückmeldungen'}
              </h2>
              <p className="text-xs text-slate-500">
                {isAdmin
                  ? `${openCount} offen · ${entries.length} insgesamt`
                  : 'Hier siehst du deine bisherigen Meldungen und deren Bearbeitungsstatus.'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {isAdmin ? (
                <div className="inline-flex rounded-xl border border-slate-200 bg-white p-0.5 text-xs font-semibold">
                  {(
                    [
                      ['all', 'Alle'],
                      ['open', 'Offen'],
                      ['resolved', 'Erledigt'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setStatusFilter(key)}
                      className={`min-h-[34px] rounded-lg px-3 py-1 transition-colors whitespace-nowrap ${
                        statusFilter === key
                          ? 'bg-[#005A9C] text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              ) : null}

              <button
                type="button"
                onClick={() => void loadEntries()}
                disabled={loadingEntries}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${loadingEntries ? 'animate-spin' : ''}`} />
                <span>Aktualisieren</span>
              </button>
            </div>
          </div>

          {loadingEntries && entries.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              Rückmeldungen werden geladen …
            </div>
          ) : visibleEntries.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
              {isAdmin
                ? 'Keine Rückmeldungen in dieser Ansicht.'
                : 'Du hast bisher noch keine Rückmeldungen gesendet.'}
            </div>
          ) : (
            <div className="space-y-3">
              {visibleEntries.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">
                          {getCategoryLabel(item.category)}
                        </span>
                        {' · '}
                        <span>{getModuleLabel(item.moduleId)}</span>
                        {' · '}
                        <span className="font-mono-num">{formatDateCh(item.createdAtMs)}</span>
                      </p>
                      <h3 className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                        {item.subject}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          item.status === 'resolved' ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {item.status === 'resolved' ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : (
                          <Clock className="h-3.5 w-3.5" />
                        )}
                        <span>{item.status === 'resolved' ? 'Erledigt' : 'Offen'}</span>
                      </span>

                      {isAdmin ? (
                        <button
                          type="button"
                          disabled={updatingId === item.id}
                          onClick={() => void handleToggleStatus(item)}
                          className="min-h-[36px] rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-[#005A9C] hover:text-[#005A9C] disabled:opacity-50 whitespace-nowrap"
                        >
                          {item.status === 'resolved' ? 'Wieder öffnen' : 'Als erledigt markieren'}
                        </button>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                    {item.message}
                  </p>

                  {isAdmin ? (
                    <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
                      Von <span className="font-semibold text-slate-700">{item.displayName}</span>
                      {item.contactEmail ? (
                        <>
                          {' · '}
                          <a
                            href={`mailto:${item.contactEmail}?subject=${encodeURIComponent(`Re: ${item.subject}`)}`}
                            className="font-medium text-[#005A9C] hover:underline"
                          >
                            {item.contactEmail}
                          </a>
                        </>
                      ) : null}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </section>
      ) : (
        <aside className="space-y-4 xl:col-span-5 xl:sticky xl:top-20">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-bold text-slate-900">
              So können wir am schnellsten helfen
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Je konkreter dein Hinweis, desto schneller wird er direkt im Fachmodul korrigiert.
            </p>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-slate-600">
              <li className="flex items-start gap-2.5">
                <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-[#005A9C]" />
                <div>
                  <p className="font-semibold text-slate-900">Inhaltliche Korrekturen</p>
                  <p>Nenne kurz das Modul, den Begriff oder ICD-Code sowie die gewünschte Korrektur bzw. Folienstelle.</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Bug className="mt-0.5 h-4 w-4 shrink-0 text-[#005A9C]" />
                <div>
                  <p className="font-semibold text-slate-900">Technische Probleme</p>
                  <p>Gib kurz Gerät (z. B. iPhone, MacBook) und Trainingsbereich an, damit wir den Fehler sofort nachstellen können.</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#005A9C]" />
                <div>
                  <p className="font-semibold text-slate-900">Neue Ideen &amp; Module</p>
                  <p>Schreib uns gerne, welche Prüfungsfächer, Spielmodi oder Filter dir beim Lernen noch fehlen.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#005A9C]/25 bg-[#EBF4FB]/60 p-5 sm:p-6">
            <h3 className="text-sm font-bold text-slate-900">
              Bearbeitungsstatus direkt verfolgen
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Wenn du angemeldet bist, werden deine Meldungen direkt hier rechts gespeichert und du siehst jederzeit, ob ein Hinweis noch offen oder bereits erledigt ist.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004377]"
              >
                <span>Jetzt anmelden</span>
              </button>
              <a
                href={mailtoHref}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <Mail className="h-3.5 w-3.5 text-[#005A9C]" />
                <span>Direkt per E-Mail</span>
              </a>
            </div>
          </div>
        </aside>
      )}
      </div>
    </div>
  );
}
