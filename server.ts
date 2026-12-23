import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response, type NextFunction } from 'express';

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

type ExamServices = {
  isSupportedModuleId: typeof import('./server/examKnowledgeBase.ts').isSupportedModuleId;
  evaluateOpenAnswer: typeof import('./server/examGeneratorService.ts').evaluateOpenAnswer;
  explainMatchedNotesForQuestion: typeof import('./server/examGeneratorService.ts').explainMatchedNotesForQuestion;
  generateLiveExamQuestion: typeof import('./server/examGeneratorService.ts').generateLiveExamQuestion;
  isValidDifficulty: typeof import('./server/examGeneratorService.ts').isValidDifficulty;
  isValidQuestionType: typeof import('./server/examGeneratorService.ts').isValidQuestionType;
};

let examServicesPromise: Promise<ExamServices> | null = null;
function getExamServices(): Promise<ExamServices> {
  if (!examServicesPromise) {
    examServicesPromise = Promise.all([
      import('./server/examKnowledgeBase.ts'),
      import('./server/examGeneratorService.ts'),
    ]).then(([kb, gen]) => ({
      isSupportedModuleId: kb.isSupportedModuleId,
      evaluateOpenAnswer: gen.evaluateOpenAnswer,
      explainMatchedNotesForQuestion: gen.explainMatchedNotesForQuestion,
      generateLiveExamQuestion: gen.generateLiveExamQuestion,
      isValidDifficulty: gen.isValidDifficulty,
      isValidQuestionType: gen.isValidQuestionType,
    }));
  }
  return examServicesPromise;
}

type AdminSourcesService = typeof import('./server/adminSourcesService.ts');
let adminSourcesPromise: Promise<AdminSourcesService> | null = null;
function getAdminSourcesService(): Promise<AdminSourcesService> {
  if (!adminSourcesPromise) {
    adminSourcesPromise = import('./server/adminSourcesService.ts');
  }
  return adminSourcesPromise;
}

function formatUpstreamError(err: unknown): { status: number; message: string } {
  const obj = typeof err === 'object' && err !== null ? (err as Record<string, unknown>) : {};
  const rawStatus = Number(obj.statusCode || obj.status || 0);
  const rawMsg = typeof obj.message === 'string' ? obj.message : String(err || '');

  if (rawStatus === 403 || rawMsg.includes('PERMISSION_DENIED') || rawMsg.includes('API_KEY_INVALID')) {
    return {
      status: rawStatus || 403,
      message:
        'Der Gemini API-Key wurde abgelehnt oder fehlt. Bitte prüfe den API-Key in Settings > Secrets.',
    };
  }
  if (rawStatus === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'Das aktuelle API-Kontingent wurde vorübergehend ausgeschöpft. Bitte versuche es kurz später erneut oder prüfe den API-Key unter Settings > Secrets.',
    };
  }
  if (rawStatus >= 400 && rawStatus < 500) {
    return {
      status: rawStatus,
      message: rawMsg.replace(/ß/g, 'ss') || 'Ungültige Anfrage an den Live-Generator.',
    };
  }
  return {
    status: 502,
    message:
      rawMsg.replace(/ß/g, 'ss') ||
      'Die Live-Aufgabe konnte aktuell nicht generiert werden. Bitte versuche es erneut.',
  };
}

async function startServer() {
  const app = express();

  // Defense-in-depth: never serve private admin source storage over any static or Vite route
  app.use((req: Request, res: Response, next: NextFunction) => {
    let decoded = req.path;
    try {
      decoded = decodeURIComponent(req.path);
    } catch {
      // Keep raw path
    }
    if (decoded.toLowerCase().includes('.private-admin-sources')) {
      res.status(404).end();
      return;
    }
    next();
  });

  // Strictly Admin-only Originalquellen text-index sync routes (verified via Firebase ID token)
  const adminJsonParser = express.json({ limit: '6mb' });

  app.get('/api/admin/sources', async (req: Request, res: Response) => {
    try {
      const svc = await getAdminSourcesService();
      const authResult = await svc.verifyAdminFirebaseToken(req.headers.authorization);
      if (!authResult.ok) {
        res.status(authResult.status).json({ error: authResult.error });
        return;
      }
      const items = svc.listAdminSources();
      res.json({ items });
    } catch {
      res.status(500).json({ error: 'Admin-Quellenstatus konnte nicht geladen werden.' });
    }
  });

  app.post('/api/admin/sources/upsert', adminJsonParser, async (req: Request, res: Response) => {
    try {
      const svc = await getAdminSourcesService();
      const authResult = await svc.verifyAdminFirebaseToken(req.headers.authorization);
      if (!authResult.ok) {
        res.status(authResult.status).json({ error: authResult.error });
        return;
      }
      const meta = svc.upsertAdminSource(req.body);
      res.json({ ok: true, item: meta });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Quelle konnte nicht synchronisiert werden.';
      res.status(400).json({ error: msg });
    }
  });

  app.delete('/api/admin/sources/:moduleId/:sourceId', async (req: Request, res: Response) => {
    try {
      const svc = await getAdminSourcesService();
      const authResult = await svc.verifyAdminFirebaseToken(req.headers.authorization);
      if (!authResult.ok) {
        res.status(authResult.status).json({ error: authResult.error });
        return;
      }
      const deleted = svc.deleteAdminSource(req.params.moduleId, req.params.sourceId);
      res.json({ ok: true, deleted });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Quelle konnte nicht entfernt werden.';
      res.status(400).json({ error: msg });
    }
  });

  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/exam-generator/generate', async (req: Request, res: Response) => {
    try {
      const {
        isSupportedModuleId,
        isValidQuestionType,
        isValidDifficulty,
        generateLiveExamQuestion,
      } = await getExamServices();
      const body = req.body && typeof req.body === 'object' ? req.body : {};
      const {
        moduleId,
        blockId,
        selectedConcepts,
        questionType,
        difficulty,
        sourceExcerpts,
        recentPrompts,
      } = body as Record<string, unknown>;

      if (!isSupportedModuleId(moduleId)) {
        res.status(400).json({ error: 'Ungültiges Modul für den Live-Generator.' });
        return;
      }
      if (!isValidQuestionType(questionType)) {
        res.status(400).json({ error: 'Ungültiger Fragetyp ausgewählt.' });
        return;
      }

      const safeDifficulty = isValidDifficulty(difficulty) ? difficulty : 'mittel';

      const safeBlockId =
        typeof blockId === 'string' && blockId.trim().length > 0 ? blockId.trim().slice(0, 60) : 'all';

      const safeConcepts = Array.isArray(selectedConcepts)
        ? selectedConcepts
            .filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
            .map((c) => c.trim().slice(0, 140))
            .slice(0, 25)
        : [];

      const safeExcerpts = Array.isArray(sourceExcerpts)
        ? sourceExcerpts
            .filter(
              (e): e is { sourceName: string; pageNumber?: number; text: string } =>
                Boolean(e) &&
                typeof e === 'object' &&
                typeof (e as Record<string, unknown>).text === 'string',
            )
            .slice(0, 6)
        : [];

      const safeRecentPrompts = Array.isArray(recentPrompts)
        ? recentPrompts
            .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
            .slice(0, 6)
        : [];

      const question = await generateLiveExamQuestion({
        moduleId,
        blockId: safeBlockId,
        selectedConcepts: safeConcepts,
        questionType,
        difficulty: safeDifficulty,
        sourceExcerpts: safeExcerpts,
        recentPrompts: safeRecentPrompts,
      });

      res.json({ question });
    } catch (err) {
      const mapped = formatUpstreamError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post('/api/exam-generator/evaluate-open', async (req: Request, res: Response) => {
    try {
      const { isSupportedModuleId, evaluateOpenAnswer } = await getExamServices();
      const body = req.body && typeof req.body === 'object' ? req.body : {};
      const { moduleId, conceptFocus, questionPrompt, modelAnswer, keyPoints, userAnswer } =
        body as Record<string, unknown>;

      if (!isSupportedModuleId(moduleId)) {
        res.status(400).json({ error: 'Ungültiges Modul.' });
        return;
      }
      if (typeof questionPrompt !== 'string' || !questionPrompt.trim()) {
        res.status(400).json({ error: 'Fragestellung fehlt.' });
        return;
      }
      if (typeof modelAnswer !== 'string' || !modelAnswer.trim()) {
        res.status(400).json({ error: 'Musterlösung fehlt.' });
        return;
      }
      if (typeof userAnswer !== 'string' || userAnswer.trim().length < 5) {
        res.status(400).json({ error: 'Bitte gib zuerst eine kurze Antwort ein (mindestens 5 Zeichen).' });
        return;
      }

      const safeKeyPoints = Array.isArray(keyPoints)
        ? keyPoints
            .filter((k): k is string => typeof k === 'string' && k.trim().length > 0)
            .map((k) => k.trim().slice(0, 260))
            .slice(0, 8)
        : [];

      const feedback = await evaluateOpenAnswer({
        moduleId,
        conceptFocus: typeof conceptFocus === 'string' ? conceptFocus.slice(0, 140) : '',
        questionPrompt: questionPrompt.trim().slice(0, 1000),
        modelAnswer: modelAnswer.trim().slice(0, 2000),
        keyPoints: safeKeyPoints,
        userAnswer: userAnswer.trim().slice(0, 4000),
      });

      res.json({ feedback });
    } catch (err) {
      const mapped = formatUpstreamError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post('/api/exam-generator/explain-notes', async (req: Request, res: Response) => {
    try {
      const { isSupportedModuleId, explainMatchedNotesForQuestion } = await getExamServices();
      const body = req.body && typeof req.body === 'object' ? req.body : {};
      const { moduleId, conceptFocus, questionPrompt, candidates } = body as Record<
        string,
        unknown
      >;

      if (!isSupportedModuleId(moduleId)) {
        res.status(400).json({ error: 'Ungültiges Modul.' });
        return;
      }
      if (!Array.isArray(candidates) || candidates.length === 0) {
        res.json({ items: [] });
        return;
      }

      const safeCandidates = candidates
        .filter(
          (
            c,
          ): c is {
            sectionId: string;
            sourceName: string;
            pageNumber: number;
            heading: string;
            bodyText: string;
          } =>
            Boolean(c) &&
            typeof c === 'object' &&
            typeof (c as Record<string, unknown>).sectionId === 'string' &&
            typeof (c as Record<string, unknown>).bodyText === 'string',
        )
        .slice(0, 4)
        .map((c) => ({
          sectionId: String(c.sectionId).slice(0, 120),
          sourceName: String(c.sourceName || 'Unterlage').slice(0, 140),
          pageNumber:
            typeof c.pageNumber === 'number' && Number.isFinite(c.pageNumber)
              ? Math.max(1, Math.floor(c.pageNumber))
              : 1,
          heading: String(c.heading || '').slice(0, 180),
          bodyText: String(c.bodyText || '').slice(0, 1400),
        }));

      if (safeCandidates.length === 0) {
        res.json({ items: [] });
        return;
      }

      const items = await explainMatchedNotesForQuestion({
        moduleId,
        conceptFocus: typeof conceptFocus === 'string' ? conceptFocus.slice(0, 180) : '',
        questionPrompt: typeof questionPrompt === 'string' ? questionPrompt.slice(0, 600) : '',
        candidates: safeCandidates,
      });

      res.json({ items });
    } catch (err) {
      const mapped = formatUpstreamError(err);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  // Mount Vite middleware in development (initialized asynchronously so port 3000 binds immediately),
  // or serve built dist/ in production.
  const distDir = path.resolve(process.cwd(), 'dist');
  if (!isProd) {
    const viteReady = import('vite').then(({ createServer: createViteServer }) =>
      createViteServer({
        server: { middlewareMode: true, hmr: false },
        appType: 'spa',
      }),
    );
    viteReady.catch((err) => {
      console.error('Failed to initialize Vite middleware:', err);
    });
    app.use((req: Request, res: Response, next: NextFunction) => {
      viteReady
        .then((vite) => vite.middlewares(req, res, next))
        .catch(next);
    });
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Psychdle Hub server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
