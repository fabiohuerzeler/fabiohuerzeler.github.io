import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  HardDrive,
  MailX,
  SkipForward,
  Trash2,
  X,
} from 'lucide-react';
import { useGuidedTour } from '../context/GuidedTourContext';
import { useModuleBar } from '../context/ModuleBarContext';
import { useSourceViewer } from '../context/SourceViewerContext';

interface TourStep {
  id:
    | 'welcome'
    | 'hub-modules'
    | 'nav-module-menu'
    | 'module-sources'
    | 'exam-generator'
    | 'leaderboard'
    | 'feedback'
    | 'account-create'
    | 'profile-delete'
    | 'done';
  route: string;
  title: string;
  body: string;
  showIntroHighlights?: boolean;
  showAccountSteps?: boolean;
  /** Preferred card dock area so the card stays out of the way of the live demo */
  cardDock?: 'center' | 'top-right' | 'bottom-center' | 'auto';
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    route: '/',
    title: 'Willkommen bei Psychdle · Kurz erklärt',
    body: 'Das Wichtigste vorab in Kürze:',
    showIntroHighlights: true,
    cardDock: 'center',
  },
  {
    id: 'hub-modules',
    route: '/',
    title: 'Deine 6 Lernmodule auf einen Blick',
    body: 'Im Hub findest du alle sechs Fächer. Jedes Modul hat eigene Lernspiele, klinische Fälle und seinen eigenen Fortschrittsbalken.',
    cardDock: 'top-right',
  },
  {
    id: 'nav-module-menu',
    route: '/',
    title: 'Schnellnavigation über «Module»',
    body: 'Über «Module» öffnet sich jederzeit die Übersicht aller sechs Fächer. Innerhalb eines Moduls wechselst du hier direkt zwischen Trainingsbereichen und Unterspielen.',
    cardDock: 'bottom-center',
  },
  {
    id: 'module-sources',
    route: '/amdpdle',
    title: 'Eigene Skripts & Originalquellen',
    body: 'In jedem Modul kannst du deine eigenen Skripts oder Lehrbuch-PDFs ablegen. Sie bleiben streng lokal in deinem Browser und lassen sich direkt beim Üben anzeigen, durchsuchen und drehen.',
    cardDock: 'bottom-center',
  },
  {
    id: 'exam-generator',
    route: '/pruefungsfragen-generator',
    title: 'Prüfungsfragen-Generator für NotebookLM',
    body: 'Hier stellst du dir Schritt-für-Schritt-Prompts für NotebookLM zusammen – nach Fach, Themen, Fragetyp und Schwierigkeit. Unten zählt der Themen-Überblick automatisch mit, was du schon geübt hast.',
    cardDock: 'bottom-center',
  },
  {
    id: 'leaderboard',
    route: '/leaderboard',
    title: 'Rangliste (Gesamt & Woche)',
    body: 'Vergleiche deinen Lernfortschritt freiwillig mit anderen Studierenden. Angezeigt werden ausschliesslich dein selbst gewähltes Pseudonym, Level, Streak und XP – niemals deine E-Mail.',
    cardDock: 'bottom-center',
  },
  {
    id: 'feedback',
    route: '/feedback',
    title: 'Fehler melden & Feedback geben',
    body: 'Hast du einen inhaltlichen Fehler in einem Modul entdeckt, einen technischen Bug gefunden oder eine Idee? Wähle Kategorie und Fach und schicke die Rückmeldung direkt hier ab.',
    cardDock: 'bottom-center',
  },
  {
    id: 'account-create',
    route: '/',
    title: 'Account erstellen (optional)',
    body: 'Du kannst alles im Gast-Modus nutzen. Wenn du deinen Lernstand auf Handy & Laptop synchronisieren oder in die Rangliste möchtest, erstellst du in Sekunden ein Konto:',
    showAccountSteps: true,
    cardDock: 'auto',
  },
  {
    id: 'profile-delete',
    route: '/profil',
    title: 'Profil, Backup & Account löschen',
    body: 'Im Profil änderst du dein Pseudonym für die Rangliste, speicherst bei Bedarf ein JSON-Backup – und falls du einen Account nutzt, kannst du ihn genau hier jederzeit vollständig löschen.',
    cardDock: 'auto',
  },
  {
    id: 'done',
    route: '/',
    title: 'Alles bereit zum Loslegen',
    body: 'Du kennst jetzt alle Bereiche der App. Starte direkt im Gast-Modus oder melde dich an. Den Rundgang kannst du jederzeit hier oben wieder starten.',
    cardDock: 'auto',
  },
];

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function isElementVisible(el: HTMLElement | null): el is HTMLElement {
  if (!el || !el.isConnected) return false;
  const rect = el.getBoundingClientRect();
  const style = window.getComputedStyle(el);
  return (
    rect.width > 0 &&
    rect.height > 0 &&
    style.display !== 'none' &&
    style.visibility !== 'hidden' &&
    parseFloat(style.opacity || '1') > 0
  );
}

function findFirstVisible(selectors: string[]): HTMLElement | null {
  for (const sel of selectors) {
    const el = document.querySelector<HTMLElement>(sel);
    if (isElementVisible(el)) return el;
  }
  return null;
}

function findAllVisible(selector: string): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(isElementVisible);
}

function rectFromElements(els: HTMLElement[], pad = 8, maxHFraction = 0.72): TargetRect | null {
  const visible = els.filter(isElementVisible);
  if (visible.length === 0) return null;

  let minTop = Infinity;
  let minLeft = Infinity;
  let maxBottom = -Infinity;
  let maxRight = -Infinity;

  for (const el of visible) {
    const r = el.getBoundingClientRect();
    minTop = Math.min(minTop, r.top);
    minLeft = Math.min(minLeft, r.left);
    maxBottom = Math.max(maxBottom, r.bottom);
    maxRight = Math.max(maxRight, r.right);
  }

  const rawW = maxRight - minLeft;
  const rawH = Math.min(maxBottom - minTop, Math.round(window.innerHeight * maxHFraction));
  const top = Math.max(4, minTop - pad);
  const left = Math.max(4, minLeft - pad);

  return {
    top,
    left,
    width: Math.min(window.innerWidth - left - 4, rawW + pad * 2),
    height: Math.min(window.innerHeight - top - 4, rawH + pad * 2),
  };
}

export function GuidedTourOverlay() {
  const { isTourOpen, closeTour } = useGuidedTour();
  const { openBar, closeBarImmediate, setTourLock } = useModuleBar();
  const { requestOverviewSourcesTab } = useSourceViewer();
  const navigate = useNavigate();

  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [clickPulseId, setClickPulseId] = useState(0);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  const hoveredElRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [measuredCardH, setMeasuredCardH] = useState(240);

  // Keep router/context callbacks in refs so route transitions inside Step 3 never restart or cancel the active choreography
  const navigateRef = useRef(navigate);
  navigateRef.current = navigate;
  const openBarRef = useRef(openBar);
  openBarRef.current = openBar;
  const closeBarImmediateRef = useRef(closeBarImmediate);
  closeBarImmediateRef.current = closeBarImmediate;
  const setTourLockRef = useRef(setTourLock);
  setTourLockRef.current = setTourLock;
  const requestOverviewSourcesTabRef = useRef(requestOverviewSourcesTab);
  requestOverviewSourcesTabRef.current = requestOverviewSourcesTab;

  const step = TOUR_STEPS[stepIndex] ?? TOUR_STEPS[0];
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === TOUR_STEPS.length - 1;

  const clearHoverHighlight = useCallback(() => {
    if (hoveredElRef.current) {
      hoveredElRef.current.classList.remove('tour-ghost-hover');
      hoveredElRef.current = null;
    }
  }, []);

  const setHoverHighlight = useCallback(
    (el: HTMLElement | null) => {
      if (hoveredElRef.current && hoveredElRef.current !== el) {
        hoveredElRef.current.classList.remove('tour-ghost-hover');
      }
      if (el && el.isConnected) {
        el.classList.add('tour-ghost-hover');
        hoveredElRef.current = el;
      } else {
        hoveredElRef.current = null;
      }
    },
    [],
  );

  const handleFinishTour = useCallback(() => {
    clearHoverHighlight();
    setTourLock(false);
    closeBarImmediate();
    setCursorPos((prev) => ({ ...prev, visible: false }));
    setCursorLabel(null);
    setTargetRect(null);
    closeTour();
  }, [clearHoverHighlight, setTourLock, closeBarImmediate, closeTour]);

  const handleNext = useCallback(() => {
    if (isLastStep) {
      handleFinishTour();
      return;
    }
    setStepIndex((i) => Math.min(TOUR_STEPS.length - 1, i + 1));
  }, [handleFinishTour, isLastStep]);

  const handlePrev = useCallback(() => {
    setStepIndex((i) => Math.max(0, i - 1));
  }, []);

  // Reset to step 0 when freshly opened
  useEffect(() => {
    if (isTourOpen) {
      setStepIndex(0);
      setCursorPos({
        x: Math.round(window.innerWidth * 0.5),
        y: Math.round(window.innerHeight * 0.5),
        visible: false,
      });
      setCursorLabel(null);
    } else {
      clearHoverHighlight();
    }
  }, [isTourOpen, clearHoverHighlight]);

  // Keyboard shortcuts
  useEffect(() => {
    if (!isTourOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleFinishTour();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' && !isFirstStep) {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTourOpen, isFirstStep, handleFinishTour, handleNext, handlePrev]);

  // Viewport resize listener
  useEffect(() => {
    if (!isTourOpen) return;
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isTourOpen]);

  // Master live choreography effect — runs one self-contained, cancellable animation script per stepIndex
  useEffect(() => {
    if (!isTourOpen) return;

    let cancelled = false;
    const activeTimers = new Set<number>();

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => {
          activeTimers.delete(id);
          resolve();
        }, ms);
        activeTimers.add(id);
      });

    const waitForElement = async (selectors: string[], timeoutMs = 2600) => {
      const start = Date.now();
      while (!cancelled && Date.now() - start < timeoutMs) {
        const found = findFirstVisible(selectors);
        if (found) return found;
        await sleep(90);
      }
      return null;
    };

    const glideToElement = async (
      el: HTMLElement | null,
      opts?: {
        label?: string | null;
        click?: boolean;
        onClick?: () => void;
        dwellMs?: number;
        xRatio?: number;
        yRatio?: number;
      },
    ) => {
      if (cancelled || !isElementVisible(el)) return;
      const rect = el.getBoundingClientRect();
      const x = Math.min(
        window.innerWidth - 36,
        Math.max(20, rect.left + rect.width * (opts?.xRatio ?? 0.55)),
      );
      const y = Math.min(
        window.innerHeight - 36,
        Math.max(20, rect.top + Math.min(rect.height * (opts?.yRatio ?? 0.5), 48)),
      );

      setCursorPos({ x, y, visible: true });
      await sleep(560);
      if (cancelled || !isElementVisible(el)) return;

      setHoverHighlight(el);
      if (opts?.label !== undefined) {
        setCursorLabel(opts.label);
      }

      if (opts?.click) {
        setClickPulseId((c) => c + 1);
        await sleep(140);
        if (cancelled) return;
        opts.onClick?.();
      }

      await sleep(opts?.dwellMs ?? 820);
    };

    clearHoverHighlight();
    setCursorLabel(null);

    const runStepChoreography = async () => {
      const go = (path: string) => navigateRef.current(path);
      const lockBar = (locked: boolean) => setTourLockRef.current(locked);
      const showBar = (fromHover?: boolean) => openBarRef.current(fromHover);
      const hideBar = () => closeBarImmediateRef.current();
      const openSources = (modId: 'amdpdle') => requestOverviewSourcesTabRef.current(modId);

      if (step.id === 'welcome') {
        lockBar(false);
        hideBar();
        go('/');
        setTargetRect(null);
        setCursorPos((prev) => ({ ...prev, visible: false }));
        return;
      }

      if (step.id === 'hub-modules') {
        lockBar(false);
        hideBar();
        go('/');
        const grid = await waitForElement(['[data-tour="hub-modules"]']);
        if (cancelled || !grid) return;

        const r = grid.getBoundingClientRect();
        if (r.top < 64 || r.bottom > window.innerHeight - 24) {
          grid.scrollIntoView({ behavior: 'smooth', block: 'center' });
          await sleep(420);
          if (cancelled) return;
        }

        setTargetRect(rectFromElements([grid], 10, 0.78));

        // Calmly hover once over the first 3 module cards so the user sees the selection pattern, then rest
        const cards = findAllVisible('[data-tour-module-card]').slice(0, 3);
        for (let i = 0; i < cards.length; i++) {
          if (cancelled) return;
          const card = cards[i];
          const title = card.getAttribute('data-tour-module-card') || 'Modul';
          await glideToElement(card, {
            label: title,
            dwellMs: i === cards.length - 1 ? 400 : 720,
            xRatio: 0.62,
            yRatio: 0.48,
          });
        }
        return;
      }

      if (step.id === 'nav-module-menu') {
        lockBar(true);
        hideBar();
        go('/');
        const trigger = await waitForElement([
          '[data-tour="nav-module-trigger"]',
          '[data-tour="nav-module-trigger-mobile"]',
        ]);
        if (cancelled || !trigger) return;

        window.scrollTo({ top: 0, behavior: 'auto' });
        await sleep(160);
        if (cancelled) return;

        setTargetRect(rectFromElements([trigger], 8));

        // 1. Open the Module dropdown and keep it locked open across route switches
        await glideToElement(trigger, {
          label: 'Menü öffnen',
          click: true,
          onClick: () => {
            lockBar(true);
            showBar(true);
          },
          dwellMs: 480,
          xRatio: 0.5,
          yRatio: 0.6,
        });
        if (cancelled) return;

        const updateNavSpotlight = () => {
          const headerEl = document.querySelector<HTMLElement>('header');
          const dropdownEl = findFirstVisible([
            '[data-module-dropdown="true"]',
            '[data-mobile-module-sheet="true"]',
          ]);
          const targets = [headerEl, dropdownEl].filter(isElementVisible);
          if (targets.length > 0) {
            setTargetRect(rectFromElements(targets, 4, 0.72));
          }
        };

        // 2. Select AMDPdle so Row 2 (Trainingsbereiche) slides open while dropdown stays open
        const modBtn = await waitForElement(['[data-tour-dropdown-mod="amdpdle"]'], 1800);
        if (cancelled) return;
        updateNavSpotlight();

        if (modBtn) {
          await glideToElement(modBtn, {
            label: '1. Fach wählen',
            click: true,
            onClick: () => {
              lockBar(true);
              modBtn.click();
              showBar(false);
            },
            dwellMs: 480,
            xRatio: 0.5,
            yRatio: 0.6,
          });
          if (cancelled) return;
        }

        // 3. Wait for Row 2 (Trainingsbereiche), click a mode so Row 3 (Unterspiele) slides open
        const firstMode = await waitForElement(['[data-tour-dropdown-mode]'], 2200);
        if (cancelled) return;
        await sleep(240);
        if (cancelled) return;
        updateNavSpotlight();

        const modeBtns = findAllVisible('[data-tour-dropdown-mode]');
        const demoModeBtn = modeBtns[1] ?? firstMode;
        if (demoModeBtn) {
          await glideToElement(demoModeBtn, {
            label: '2. Bereich wählen',
            click: true,
            onClick: () => {
              lockBar(true);
              demoModeBtn.click();
              showBar(false);
            },
            dwellMs: 480,
            xRatio: 0.5,
            yRatio: 0.6,
          });
          if (cancelled) return;
        }

        // 4. Wait for Row 3 (Unterspiele) and glide cleanly to the first sub-game tab
        const firstSub = await waitForElement(['[data-tour-dropdown-sub]'], 2200);
        if (cancelled) return;
        await sleep(240);
        if (cancelled) return;
        updateNavSpotlight();

        if (firstSub) {
          await glideToElement(firstSub, {
            label: '3. Unterspiel',
            dwellMs: 400,
            xRatio: 0.5,
            yRatio: 0.6,
          });
        }
        return;
      }

      if (step.id === 'module-sources') {
        lockBar(false);
        hideBar();
        openSources('amdpdle');
        go('/amdpdle');

        const srcTab = await waitForElement(['[data-tour="module-sources-tab"]']);
        if (cancelled || !srcTab) return;

        await sleep(220);
        if (cancelled) return;

        const modesTab = findFirstVisible(['[data-tour="module-modes-tab"]']);
        const panel = findFirstVisible(['[data-tour="module-sources-panel"]']);
        setTargetRect(
          rectFromElements([modesTab, srcTab, panel].filter(isElementVisible), 10, 0.62),
        );

        // Single calm flow: show the «Originalquellen hochladen» tab -> point to the local upload area and rest
        await glideToElement(srcTab, {
          label: 'Originalquellen',
          dwellMs: 650,
          xRatio: 0.5,
          yRatio: 0.55,
        });
        if (cancelled) return;

        const freshPanel = await waitForElement(['[data-tour="module-sources-panel"]'], 800);
        if (cancelled || !freshPanel) return;

        setTargetRect(
          rectFromElements([modesTab, srcTab, freshPanel].filter(isElementVisible), 10, 0.62),
        );
        const uploadTarget =
          freshPanel.querySelector<HTMLElement>('button, label') ?? freshPanel;
        await glideToElement(uploadTarget, {
          label: 'PDF lokal ablegen',
          dwellMs: 400,
          xRatio: 0.5,
          yRatio: 0.5,
        });
        return;
      }

      if (step.id === 'exam-generator') {
        lockBar(false);
        hideBar();
        go('/pruefungsfragen-generator');

        const stage = await waitForElement([
          '[data-tour="generator-stage"]',
          '[data-tour="generator-types"]',
        ]);
        if (cancelled || !stage) return;

        stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
        await sleep(360);
        if (cancelled) return;

        setTargetRect(rectFromElements([stage], 10, 0.72));

        // Single calm pass: Fragetyp -> Schwierigkeit -> Prompt-Button (pure hover, no fake clicks)
        const qtypeBtns = findAllVisible('[data-tour-qtype]');
        if (qtypeBtns[0]) {
          await glideToElement(qtypeBtns[0], {
            label: '1. Fragetypen wählen',
            dwellMs: 750,
            xRatio: 0.55,
            yRatio: 0.5,
          });
          if (cancelled) return;
        }

        const diffBtn = findFirstVisible(['[data-tour-difficulty="Mittel"]', '[data-tour-difficulty]']);
        if (diffBtn) {
          await glideToElement(diffBtn, {
            label: '2. Schwierigkeit wählen',
            dwellMs: 700,
            xRatio: 0.5,
            yRatio: 0.55,
          });
          if (cancelled) return;
        }

        const buildBtn = findFirstVisible(['[data-tour="generator-build-btn"]']);
        if (buildBtn) {
          await glideToElement(buildBtn, {
            label: '3. Prompt kopieren',
            dwellMs: 400,
            xRatio: 0.5,
            yRatio: 0.55,
          });
        }
        return;
      }

      if (step.id === 'leaderboard') {
        lockBar(false);
        hideBar();
        go('/leaderboard');

        const weekBtn = await waitForElement(['[data-tour="leaderboard-scope-week"]']);
        if (cancelled || !weekBtn) return;

        window.scrollTo({ top: 0, behavior: 'auto' });
        await sleep(180);
        if (cancelled) return;

        const allBtn = findFirstVisible(['[data-tour="leaderboard-scope-all"]']);
        const standing = findFirstVisible(['[data-tour="leaderboard-standing"]']);
        const table = findFirstVisible(['[data-tour="leaderboard-table"]']);

        setTargetRect(
          rectFromElements(
            [allBtn, weekBtn, standing, table].filter(isElementVisible),
            10,
            0.68,
          ),
        );

        // Single clear pass: switch once to Wochen-Rangliste, then rest on «Deine Platzierung»
        await glideToElement(weekBtn, {
          label: 'Woche / Gesamt wechseln',
          click: true,
          onClick: () => weekBtn.click(),
          dwellMs: 700,
          xRatio: 0.5,
          yRatio: 0.55,
        });
        if (cancelled) return;

        if (standing) {
          await glideToElement(standing, {
            label: 'Nur Pseudonym & Punkte',
            dwellMs: 400,
            xRatio: 0.5,
            yRatio: 0.45,
          });
        }
        return;
      }

      if (step.id === 'feedback') {
        lockBar(false);
        hideBar();
        go('/feedback');

        const form = await waitForElement(['[data-tour="feedback-form"]']);
        if (cancelled || !form) return;

        window.scrollTo({ top: 0, behavior: 'auto' });
        await sleep(180);
        if (cancelled) return;

        setTargetRect(rectFromElements([form], 10, 0.72));

        // Single calm hover pass: show categories -> rest on Fach-Auswahl
        const catBtns = findAllVisible('[data-tour-feedback-cat]');
        if (catBtns[0]) {
          await glideToElement(catBtns[0], {
            label: '1. Kategorie wählen',
            dwellMs: 750,
            xRatio: 0.5,
            yRatio: 0.5,
          });
          if (cancelled) return;
        }

        const modSelect = findFirstVisible(['[data-tour="feedback-module"]']);
        if (modSelect) {
          await glideToElement(modSelect, {
            label: '2. Fach auswählen',
            dwellMs: 400,
            xRatio: 0.5,
            yRatio: 0.55,
          });
        }
        return;
      }

      if (step.id === 'account-create') {
        lockBar(false);
        hideBar();
        window.scrollTo({ top: 0, behavior: 'auto' });
        go('/');

        const authBtn = await waitForElement(['[data-tour="nav-auth-btn"]']);
        if (cancelled || !authBtn) return;

        window.scrollTo({ top: 0, behavior: 'auto' });
        await sleep(160);
        if (cancelled) return;

        const saveBtn = findFirstVisible(['[data-tour="hub-save-progress"]']);
        setTargetRect(
          rectFromElements([authBtn, saveBtn].filter(isElementVisible), 10, 0.45),
        );

        await glideToElement(authBtn, {
          label: 'Hier anmelden / registrieren',
          dwellMs: 400,
          xRatio: 0.5,
          yRatio: 0.55,
        });
        return;
      }

      if (step.id === 'profile-delete') {
        lockBar(false);
        hideBar();
        go('/profil');

        const deleteSection = await waitForElement(['[data-tour="profile-delete-account"]']);
        if (cancelled || !deleteSection) return;

        deleteSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        await sleep(450);
        if (cancelled) return;

        const backupBtn = findFirstVisible(['[data-tour="profile-backup-btn"]']);
        const deleteBtn = findFirstVisible([
          '[data-tour="profile-delete-btn"]',
          '[data-tour="profile-delete-account"]',
        ]);
        const targets = [backupBtn?.closest('section') ?? null, deleteSection].filter(
          isElementVisible,
        );
        setTargetRect(rectFromElements(targets, 8, 0.58));

        if (backupBtn) {
          await glideToElement(backupBtn, {
            label: 'Backup sichern',
            dwellMs: 750,
            xRatio: 0.5,
            yRatio: 0.55,
          });
          if (cancelled) return;
        }

        if (deleteBtn) {
          await glideToElement(deleteBtn, {
            label: 'Account jederzeit löschbar',
            dwellMs: 400,
            xRatio: 0.5,
            yRatio: 0.5,
          });
        }
        return;
      }

      if (step.id === 'done') {
        lockBar(false);
        hideBar();
        window.scrollTo({ top: 0, behavior: 'auto' });
        go('/');

        const startBtn = await waitForElement(['[data-tour="start-tour-btn"]']);
        if (cancelled || !startBtn) return;

        window.scrollTo({ top: 0, behavior: 'auto' });
        await sleep(160);
        if (cancelled) return;

        // Re-fetch fresh DOM rect after scroll reset so spotlight & fingertip land dead-center on «Rundgang starten»
        const freshBtn = findFirstVisible(['[data-tour="start-tour-btn"]']) ?? startBtn;
        setTargetRect(rectFromElements([freshBtn], 8));
        await glideToElement(freshBtn, {
          label: 'Jederzeit erneut starten',
          dwellMs: 400,
          xRatio: 0.5,
          yRatio: 0.62,
        });
      }
    };

    void runStepChoreography();

    return () => {
      cancelled = true;
      for (const id of activeTimers) {
        window.clearTimeout(id);
      }
      activeTimers.clear();
      setTourLockRef.current(false);
      clearHoverHighlight();
    };
  }, [isTourOpen, step.id, setHoverHighlight, clearHoverHighlight]);

  const isCenteredCard = !targetRect || Boolean(step.showIntroHighlights);

  // Measure rendered card height so anchored cards always clamp strictly inside the viewport
  useLayoutEffect(() => {
    if (!isTourOpen || isCenteredCard) return;
    const el = cardRef.current;
    if (!el) return;
    const h = Math.ceil(el.getBoundingClientRect().height);
    if (h > 0 && Math.abs(h - measuredCardH) > 2) {
      setMeasuredCardH(h);
    }
  }, [isTourOpen, isCenteredCard, stepIndex, viewport.w, viewport.h, measuredCardH]);

  // Smart card placement that keeps the live demo unobstructed and never clips offscreen
  const cardStyle = useMemo<React.CSSProperties>(() => {
    const isNarrow = viewport.w < 640;
    const cardW = Math.min(420, viewport.w - 24);
    const estCardH = Math.min(measuredCardH, viewport.h - 32);

    if (isCenteredCard || !targetRect) {
      return {
        width: `${step.showIntroHighlights ? Math.min(560, viewport.w - 24) : cardW}px`,
      };
    }

    if (isNarrow) {
      const targetIsInLowerHalf = targetRect.top + targetRect.height / 2 > viewport.h * 0.52;
      return {
        width: `${cardW}px`,
        left: `${Math.round((viewport.w - cardW) / 2)}px`,
        ...(targetIsInLowerHalf ? { top: '16px' } : { bottom: '72px' }),
      };
    }

    if (step.cardDock === 'top-right') {
      return {
        width: `${cardW}px`,
        top: '68px',
        right: '20px',
      };
    }

    if (step.cardDock === 'bottom-center') {
      return {
        width: `${Math.min(460, viewport.w - 32)}px`,
        bottom: '20px',
        left: `${Math.round((viewport.w - Math.min(460, viewport.w - 32)) / 2)}px`,
      };
    }

    const gap = 16;
    const spaceBelow = viewport.h - (targetRect.top + targetRect.height);
    const spaceAbove = targetRect.top;

    let top: number;
    if (spaceBelow >= estCardH + gap) {
      top = targetRect.top + targetRect.height + gap;
    } else if (spaceAbove >= estCardH + gap) {
      top = targetRect.top - estCardH - gap;
    } else {
      top = viewport.h - estCardH - 16;
    }
    top = Math.max(16, Math.min(viewport.h - estCardH - 16, top));

    let left = targetRect.left + targetRect.width / 2 - cardW / 2;
    left = Math.max(16, Math.min(viewport.w - cardW - 16, left));

    return {
      width: `${cardW}px`,
      top: `${Math.round(top)}px`,
      left: `${Math.round(left)}px`,
    };
  }, [
    isCenteredCard,
    measuredCardH,
    step.cardDock,
    step.showIntroHighlights,
    targetRect,
    viewport.h,
    viewport.w,
  ]);

  if (!isTourOpen) return null;

  const cardInner = (
    <>
      {/* Top Row: Step Progress & Always-Visible Close Button */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-mono-num text-xs font-semibold text-[#005A9C]">
            Schritt {stepIndex + 1} / {TOUR_STEPS.length}
          </span>
          <div className="flex items-center gap-1" aria-hidden="true">
            {TOUR_STEPS.map((s, idx) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === stepIndex
                    ? 'w-5 bg-[#005A9C]'
                    : idx < stepIndex
                      ? 'w-2 bg-[#005A9C]/45'
                      : 'w-2 bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleFinishTour}
          aria-label="Rundgang beenden"
          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
        >
          <span>Beenden</span>
          <X className="h-4 w-4" />
        </button>
      </div>

      <h2 className="mt-3 text-base font-bold tracking-tight text-slate-900 sm:text-lg">
        {step.title}
      </h2>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.body}</p>

      {/* Step 1: Plain-language local, zero-AI, zero-email & account-control cards */}
      {step.showIntroHighlights ? (
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <Cpu className="h-4 w-4 shrink-0 text-[#005A9C]" />
              <span>Lokal &amp; ohne KI</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Die App läuft direkt bei dir im Browser und komplett ohne KI – schnell, werbefrei und ohne Kosten.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <MailX className="h-4 w-4 shrink-0 text-[#005A9C]" />
              <span>Keine E-Mails</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Du bekommst nie Newsletter oder Mails von dieser App. Gast-Modus geht sogar ganz ohne Anmeldung.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <HardDrive className="h-4 w-4 shrink-0 text-[#005A9C]" />
              <span>So laufen deine Daten</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Hochgeladene PDFs bleiben immer nur auf deinem Gerät. Ein optionaler Account synct nur Lernstand &amp; Rangliste.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <Trash2 className="h-4 w-4 shrink-0 text-[#005A9C]" />
              <span>Account jederzeit löschbar</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Wenn du ein Konto erstellst, kannst du es jederzeit im Profil mit einem Klick vollständig löschen.
            </p>
          </div>
        </div>
      ) : null}

      {/* Account Creation Mini-Steps */}
      {step.showAccountSteps ? (
        <ol className="mt-3.5 space-y-2 text-xs leading-relaxed text-slate-700">
          <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2">
            <span className="font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#005A9C] text-[11px] font-bold text-white">
              1
            </span>
            <span>
              Oben rechts auf <strong className="text-slate-900">«Anmelden»</strong> klicken (oder im Hub auf «Fortschritt sichern»).
            </span>
          </li>
          <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2">
            <span className="font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#005A9C] text-[11px] font-bold text-white">
              2
            </span>
            <span>
              Direkt mit <strong className="text-slate-900">Google</strong> anmelden oder unter <strong className="text-slate-900">«Registrieren»</strong> E-Mail &amp; Passwort wählen.
            </span>
          </li>
          <li className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2">
            <span className="font-mono-num mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#005A9C] text-[11px] font-bold text-white">
              3
            </span>
            <span>
              Freies <strong className="text-slate-900">Pseudonym</strong> für die Rangliste festlegen – dein bestehender Fortschritt wird automatisch übernommen.
            </span>
          </li>
        </ol>
      ) : null}

      {/* Action Footer: Back · Skip · Next/Finish */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
        <div className="flex items-center gap-2">
          {!isFirstStep ? (
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Zurück</span>
            </button>
          ) : null}

          {!isLastStep ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
            >
              <SkipForward className="h-3.5 w-3.5" />
              <span>Überspringen</span>
            </button>
          ) : null}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#005A9C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004377] whitespace-nowrap cursor-pointer"
        >
          <span>
            {isFirstStep ? 'Rundgang starten' : isLastStep ? 'Rundgang beenden' : 'Weiter'}
          </span>
          {!isLastStep ? <ArrowRight className="h-3.5 w-3.5" /> : null}
        </button>
      </div>
    </>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interaktiver Rundgang durch Psychdle"
      className="fixed inset-0 z-[70]"
    >
      {/* Dimmed backdrop when no target spotlight is active */}
      {!targetRect ? (
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] transition-opacity duration-200"
        />
      ) : (
        <>
          {/* Click-blocking transparent layer so accidental clicks don't interrupt the demo */}
          <div aria-hidden="true" className="fixed inset-0 bg-transparent" />

          {/* Spotlight cutout ring that illuminates the real UI element underneath */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed rounded-2xl border-2 border-[#005A9C] transition-all duration-500 ease-out"
            style={{
              top: `${targetRect.top}px`,
              left: `${targetRect.left}px`,
              width: `${targetRect.width}px`,
              height: `${targetRect.height}px`,
              boxShadow: '0 0 0 9999px rgba(15, 23, 42, 0.44), 0 0 0 4px rgba(0, 90, 156, 0.18)',
            }}
          />
        </>
      )}

      {/* Animated Pointer Cursor + Click Ripple */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[80] transition-[transform,opacity] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          cursorPos.visible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translate3d(${Math.round(cursorPos.x)}px, ${Math.round(cursorPos.y)}px, 0)`,
        }}
      >
        {/* Soft Click Ripple centered at the fingertip */}
        {clickPulseId > 0 ? (
          <span
            key={clickPulseId}
            className="animate-ghost-ripple pointer-events-none absolute -top-3.5 -left-3.5 h-8 w-8 rounded-full border-2 border-[#005A9C] bg-[#005A9C]/20"
          />
        ) : null}

        {/* Sleek Pointer Hand SVG (index fingertip anchored at exact 0,0) */}
        <svg
          width="38"
          height="42"
          viewBox="0 0 38 42"
          fill="none"
          className={`-translate-x-[14px] -translate-y-[2px] drop-shadow-[0_6px_14px_rgba(15,23,42,0.34)] ${
            clickPulseId > 0 ? 'animate-ghost-tap' : ''
          }`}
          key={`hand-${clickPulseId}`}
        >
          <path
            d="M11.5 3.5C11.5 2.12 12.62 1 14 1C15.38 1 16.5 2.12 16.5 3.5V15.5H18.2C19.52 15.5 20.6 16.57 20.6 17.9V18.3H22.2C23.52 18.3 24.6 19.37 24.6 20.7V21.1H26.1C27.42 21.1 28.5 22.17 28.5 23.5V27.4C28.5 34.05 23.62 39 17.1 39H14.6C10.5 39 7.82 36.75 5.95 33.42L2.35 27C1.68 25.81 2.09 24.3 3.27 23.62C4.43 22.95 5.9 23.33 6.62 24.45L9.5 28.95V3.5H11.5Z"
            fill="#FFFFFF"
            stroke="#005A9C"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {cursorLabel ? (
          <div
            className={`mt-1 inline-flex items-center rounded-lg bg-[#005A9C] px-2.5 py-1 text-[11px] font-semibold text-white shadow-md whitespace-nowrap ${
              cursorPos.x > viewport.w - 230 ? '-translate-x-full -ml-2' : 'ml-4'
            }`}
          >
            {cursorLabel}
          </div>
        ) : null}
      </div>

      {/* Floating Tour Explanation Card (Flex-centered when unanchored, strictly clamped when anchored) */}
      {isCenteredCard ? (
        <div className="pointer-events-none fixed inset-0 z-[75] flex items-center justify-center p-4">
          <div
            ref={cardRef}
            className="animate-psychdle-pop pointer-events-auto max-h-[calc(100dvh-32px)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
            style={cardStyle}
          >
            {cardInner}
          </div>
        </div>
      ) : (
        <div
          ref={cardRef}
          className="animate-psychdle-pop fixed z-[75] max-h-[calc(100dvh-32px)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
          style={cardStyle}
        >
          {cardInner}
        </div>
      )}
    </div>
  );
}
