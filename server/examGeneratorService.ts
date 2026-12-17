import crypto from 'node:crypto';
import { GoogleGenAI } from '@google/genai';
import {
  getModuleKnowledge,
  selectRelevantKnowledgeEntries,
  type SupportedModuleId,
} from './examKnowledgeBase.ts';

export type LiveQuestionTypeId =
  | 'atyp'
  | 'kprim'
  | 'cloze'
  | 'single_tf'
  | 'open_explain'
  | 'dropdown_match';

export const VALID_QUESTION_TYPES = new Set<LiveQuestionTypeId>([
  'atyp',
  'kprim',
  'cloze',
  'single_tf',
  'open_explain',
  'dropdown_match',
]);

export type ExamDifficulty = 'leicht' | 'mittel' | 'schwer';

export const VALID_DIFFICULTIES = new Set<ExamDifficulty>(['leicht', 'mittel', 'schwer']);

export function isValidDifficulty(value: unknown): value is ExamDifficulty {
  return typeof value === 'string' && VALID_DIFFICULTIES.has(value as ExamDifficulty);
}

export function isValidQuestionType(value: unknown): value is LiveQuestionTypeId {
  return typeof value === 'string' && VALID_QUESTION_TYPES.has(value as LiveQuestionTypeId);
}

export interface GenerateQuestionInput {
  moduleId: SupportedModuleId;
  blockId: string;
  selectedConcepts: string[];
  questionType: LiveQuestionTypeId;
  difficulty?: ExamDifficulty;
  sourceExcerpts?: Array<{ sourceName: string; pageNumber?: number; text: string }>;
  recentPrompts?: string[];
}

export interface EvaluateOpenInput {
  moduleId: SupportedModuleId;
  conceptFocus: string;
  questionPrompt: string;
  modelAnswer: string;
  keyPoints: string[];
  userAnswer: string;
}

let cachedClient: GoogleGenAI | null = null;
let cachedKey = '';

function getAiClient(): GoogleGenAI {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    const err = new Error(
      'GEMINI_API_KEY ist auf dem Server nicht konfiguriert. Bitte prüfe den API-Key unter Settings > Secrets.',
    ) as Error & { statusCode?: number };
    err.statusCode = 500;
    throw err;
  }
  if (!cachedClient || cachedKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
    cachedKey = apiKey;
  }
  return cachedClient;
}

function toSwissGermanString(text: string): string {
  return text.replace(/ß/g, 'ss');
}

function toSwissGermanDeep<T>(value: T): T {
  if (typeof value === 'string') {
    return toSwissGermanString(value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => toSwissGermanDeep(item)) as T;
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = toSwissGermanDeep(v);
    }
    return out as T;
  }
  return value;
}

function cryptoShuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

const EXCLUDED_EXCERPT_PATTERN =
  /\b(vorschau\s*fs\s*2027|fs\s*2027|ausblick\s*auf\s*das\s*nächste|nicht\s+prüfungsrelevant|gruppenaufgabe|organisatorisches|raumplan|anwesenheitspflicht)\b/i;

function sanitizeSourceExcerpts(
  excerpts?: Array<{ sourceName: string; pageNumber?: number; text: string }>,
): string {
  if (!Array.isArray(excerpts) || excerpts.length === 0) return '';
  const cleanBlocks: string[] = [];
  let charBudget = 4500;

  for (const ex of excerpts.slice(0, 6)) {
    if (!ex || typeof ex.text !== 'string') continue;
    const cleaned = toSwissGermanString(ex.text.replace(/\s+/g, ' ').trim());
    if (!cleaned || cleaned.length < 30) continue;
    // Strip sentences clearly referencing excluded content
    const safeSentences = cleaned
      .split(/(?<=[.!?])\s+/)
      .filter((sentence) => !EXCLUDED_EXCERPT_PATTERN.test(sentence))
      .join(' ')
      .trim();
    if (!safeSentences) continue;
    const clipped = safeSentences.slice(0, Math.min(900, charBudget));
    if (clipped.length < 25) continue;
    const name = toSwissGermanString(String(ex.sourceName || 'Unterlage').slice(0, 80));
    const pageLabel = typeof ex.pageNumber === 'number' && ex.pageNumber > 0 ? `, S. ${ex.pageNumber}` : '';
    cleanBlocks.push(`[Quelle: ${name}${pageLabel}] ${clipped}`);
    charBudget -= clipped.length;
    if (charBudget <= 200) break;
  }

  return cleanBlocks.join('\n');
}

function buildSystemInstruction(): string {
  return [
    'Du bist ein präziser ZHAW-Prüfungsautor für Angewandte Psychologie (Schweiz).',
    'OBERSTES GEBOT (STOFF- & PRÜFUNGS-TREUE):',
    '- Generiere Fragen ausschliesslich auf Basis der bereitgestellten prüfungsrelevanten Konzepte/Mindmap-Daten sowie der relevanten Lernziele/Inhalte aus den mitgelieferten Unterlagen.',
    '- Erfinde KEINE Inhalte ausserhalb dieses Prüfungsstoffs.',
    '- Verwende NIEMALS ausgeschlossene Inhalte wie «Vorschau FS 2027», Ausblicke, reine Organisatorisches (Termine, Räume, Leistungsnachweis-Logistik) oder Gruppenaufgaben.',
    'STRIKTE ANTI-TELL-REGELN:',
    '- Formuliere falsche Optionen (Distraktoren) fachlich plausibel, grammatikalisch parallel und in ungefähr gleicher Länge wie die richtige Antwort (Abweichung maximal ±20 % Wortlänge).',
    '- Die richtige Antwort darf NICHT systematisch länger, detaillierter, stärker abgesichert («oft», «in der Regel») oder auffällig präziser formuliert sein als die falschen Optionen.',
    '- Vermeide offensichtliche Absolutwörter («immer», «nie», «ausschliesslich») als billige Falsch-Signale, ausser sie sind fachlich tatsächlich Teil des Kriteriums.',
    '- Verwende durchgängig Schweizer Orthografie mit echten Umlauten (ä, ö, ü — niemals ae/oe/ue) und immer «ss» statt «ß» (z. B. «Grössenwahn», «Schliessung», «muss», «heisst», «ausschliesslich»).',
    '- Antworte ausschliesslich im vorgegebenen JSON-Schema.',
  ].join('\n');
}

function getResponseSchema(questionType: LiveQuestionTypeId): Record<string, unknown> {
  switch (questionType) {
    case 'atyp':
      return {
        type: 'object',
        properties: {
          conceptFocus: { type: 'string', description: 'Prüfungsrelevantes Hauptkonzept bzw. Themenfokus.' },
          subtype: { type: 'string', enum: ['A+', 'A-'], description: 'A+ (genau 1 trifft zu) oder A- (genau 1 trifft NICHT zu).' },
          prompt: { type: 'string', description: 'Präziser Fragestamm.' },
          options: {
            type: 'array',
            items: { type: 'string' },
            minItems: 5,
            maxItems: 5,
            description: 'Genau 5 ungefähr gleich lange, grammatikalisch parallele Antwortoptionen (ohne A–E Präfix).',
          },
          correctIndex: { type: 'integer', minimum: 0, maximum: 4 },
          optionExplanations: {
            type: 'array',
            items: { type: 'string' },
            minItems: 5,
            maxItems: 5,
            description: 'Zu jeder der 5 Optionen eine knappe Begründung (1 Satz), warum sie richtig bzw. falsch ist.',
          },
          explanation: { type: 'string', description: 'Prägnante Gesamterklärung zur Lösung (2–3 Sätze).' },
          sourceHint: { type: 'string', description: 'Knapper Verweis auf Block/Konzept oder Unterlage.' },
        },
        required: [
          'conceptFocus',
          'subtype',
          'prompt',
          'options',
          'correctIndex',
          'optionExplanations',
          'explanation',
          'sourceHint',
        ],
      };

    case 'kprim':
      return {
        type: 'object',
        properties: {
          conceptFocus: { type: 'string' },
          prompt: { type: 'string', description: 'Einleitende Kprim-Fragestellung (z. B. «Welche der folgenden Aussagen zu … treffen zu?»).' },
          statements: {
            type: 'array',
            minItems: 4,
            maxItems: 4,
            items: {
              type: 'object',
              properties: {
                text: { type: 'string', description: 'Präzise fachliche Einzelaussage, ungefähr gleich lang wie die übrigen.' },
                isTrue: { type: 'boolean' },
                explanation: { type: 'string', description: 'Knappe fachliche Begründung (1–2 Sätze).' },
              },
              required: ['text', 'isTrue', 'explanation'],
            },
          },
          sourceHint: { type: 'string' },
        },
        required: ['conceptFocus', 'prompt', 'statements', 'sourceHint'],
      };

    case 'cloze':
      return {
        type: 'object',
        properties: {
          conceptFocus: { type: 'string' },
          prompt: { type: 'string', description: 'Kurze Aufgabenstellung (1 Satz).' },
          textWithPlaceholders: {
            type: 'string',
            description: 'Zusammenhängender Fachtext mit genau 3 bis 5 nummerierten Platzhaltern im exakten Format [[1]], [[2]], [[3]] (aufsteigend ab [[1]]).',
          },
          blanks: {
            type: 'array',
            minItems: 3,
            maxItems: 5,
            items: {
              type: 'object',
              properties: {
                index: { type: 'integer', minimum: 1, maximum: 5 },
                answer: { type: 'string', description: 'Präziser gesuchter Fachbegriff.' },
                acceptedSynonyms: {
                  type: 'array',
                  items: { type: 'string' },
                  description: '0–3 zulässige fachliche Synonyme oder Kurzformen.',
                },
                explanation: { type: 'string', description: 'Knappe Begründung (1 Satz).' },
              },
              required: ['index', 'answer', 'acceptedSynonyms', 'explanation'],
            },
          },
          distractorTerms: {
            type: 'array',
            items: { type: 'string' },
            minItems: 2,
            maxItems: 3,
            description: '2–3 plausible Fachbegriffe aus demselben Themenfeld als zusätzliche Wortbank-Distraktoren.',
          },
          explanation: { type: 'string', description: 'Kurze Gesamteinordnung (1–2 Sätze).' },
          sourceHint: { type: 'string' },
        },
        required: [
          'conceptFocus',
          'prompt',
          'textWithPlaceholders',
          'blanks',
          'distractorTerms',
          'explanation',
          'sourceHint',
        ],
      };

    case 'single_tf':
      return {
        type: 'object',
        properties: {
          conceptFocus: { type: 'string' },
          statement: { type: 'string', description: 'Eine einzige präzise fachliche Aussage (1–2 Sätze), eindeutig Richtig oder Falsch.' },
          isTrue: { type: 'boolean' },
          explanation: { type: 'string', description: 'Klare, präzise Erklärung (2–3 Sätze), warum die Aussage richtig oder falsch ist (inkl. Korrektur bei Falsch).' },
          sourceHint: { type: 'string' },
        },
        required: ['conceptFocus', 'statement', 'isTrue', 'explanation', 'sourceHint'],
      };

    case 'open_explain':
      return {
        type: 'object',
        properties: {
          conceptFocus: { type: 'string' },
          prompt: { type: 'string', description: 'Offene Erklär- oder Abgrenzungsfrage auf ZHAW-Prüfungsniveau.' },
          contextHint: { type: 'string', description: 'Kurzer Hinweis zum erwarteten Fokus (z. B. 2–3 Aspekte, ohne Lösung zu verraten).' },
          modelAnswer: { type: 'string', description: 'Präzise, prüfungsreife Musterlösung (3–5 Sätze).' },
          keyPoints: {
            type: 'array',
            minItems: 3,
            maxItems: 5,
            items: { type: 'string' },
            description: '3–5 konkrete Kernpunkte, die in einer vollständigen Antwort vorkommen sollten.',
          },
          sourceHint: { type: 'string' },
        },
        required: ['conceptFocus', 'prompt', 'contextHint', 'modelAnswer', 'keyPoints', 'sourceHint'],
      };

    case 'dropdown_match':
      return {
        type: 'object',
        properties: {
          conceptFocus: { type: 'string' },
          prompt: { type: 'string', description: 'Kurze Aufgabenstellung zur Dropdown-Zuordnung.' },
          options: {
            type: 'array',
            minItems: 5,
            maxItems: 8,
            items: { type: 'string' },
            description: 'Liste der eindeutigen wählbaren Zielbegriffe/Kategorien für das Dropdown-Menü.',
          },
          rows: {
            type: 'array',
            minItems: 5,
            maxItems: 8,
            items: {
              type: 'object',
              properties: {
                statement: { type: 'string', description: 'Kurze Aussage, klinisches Beispiel oder Merkmal (1–2 Sätze), ohne den Zielbegriff wörtlich zu nennen.' },
                correctOption: { type: 'string', description: 'Exakter String aus dem Feld options.' },
                explanation: { type: 'string', description: 'Knappe Begründung der Zuordnung (1 Satz).' },
              },
              required: ['statement', 'correctOption', 'explanation'],
            },
          },
          sourceHint: { type: 'string' },
        },
        required: ['conceptFocus', 'prompt', 'options', 'rows', 'sourceHint'],
      };
  }
}

function buildTypeTaskPrompt(
  questionType: LiveQuestionTypeId,
  params: {
    targetTf?: boolean;
    targetKprimTrueCount?: number;
    targetDropdownRows?: number;
    targetAtypSubtype?: 'A+' | 'A-';
  },
): string {
  switch (questionType) {
    case 'atyp':
      return [
        `Erstelle eine anspruchsvolle A-Typ-Prüfungsfrage (Subtyp: ${params.targetAtypSubtype ?? 'A+'}).`,
        '- Genau 5 Optionen (ohne Präfixe wie «A)» oder «1.»), genau 1 davon ist die gesuchte Antwort.',
        '- ANTI-TELL: Alle 5 Optionen müssen ungefähr gleich lang sein (ähnliche Zeichen-/Wortzahl) und dieselbe grammatikalische Form haben. Keine Option darf auffällig länger oder differenzierter klingen.',
      ].join('\n');

    case 'kprim':
      return [
        'Erstelle eine Kprim-Prüfungsaufgabe mit genau 4 fachlichen Einzelaussagen.',
        `- Genau ${params.targetKprimTrueCount ?? 2} der 4 Aussagen sollen RICHTIG (isTrue: true) und die übrigen FALSCH (isTrue: false) sein.`,
        '- ANTI-TELL: Alle 4 Aussagen müssen ähnlich lang, präzise und ohne verräterische Signalwörter formuliert sein.',
      ].join('\n');

    case 'cloze':
      return [
        'Erstelle einen zusammenhängenden prüfungsrelevanten Lückentext mit genau 4 Lücken (Platzhalter exakt [[1]], [[2]], [[3]], [[4]]).',
        '- Jede Lücke steht für einen klaren, eindeutigen Fachbegriff (1–3 Wörter) aus dem vorgegebenen Stoff.',
        '- Liefere zusätzlich 2–3 plausible Fachbegriffe aus demselben Themenbereich in distractorTerms für die optionale Wortbank.',
      ].join('\n');

    case 'single_tf':
      return [
        'Erstelle eine präzise Einzel-Aussage für eine Richtig/Falsch-Prüfung.',
        `- Ziel-Wahrheitswert dieser Aufgabe: isTrue MUSS exakt ${params.targetTf ? 'true (RICHTIG)' : 'false (FALSCH)'} sein.`,
        params.targetTf
          ? '- Formuliere eine fachlich korrekte, nicht-triviale prüfungsrelevante Aussage.'
          : '- Baue genau einen subtilen, aber eindeutig falschen fachlichen Fehler ein (z. B. verwechseltes Konzept, falsches Zeitkriterium, falscher Autor oder verdrehte Zuordnung), ohne übertriebene Signalwörter.',
      ].join('\n');

    case 'open_explain':
      return [
        'Erstelle eine offene Erklär- oder Abgrenzungsfrage auf Hochschul-Prüfungsniveau.',
        '- Die Frage soll zum eigenständigen Erklären eines Zusammenhangs, Modells, Kriteriums oder einer Abgrenzung anregen.',
        '- Liefere 3–5 konkrete, überprüfbare Kernpunkte (keyPoints) und eine prägnante Musterlösung (modelAnswer).',
      ].join('\n');

    case 'dropdown_match':
      return [
        `Erstelle eine Dropdown-Zuordnungsaufgabe mit genau ${params.targetDropdownRows ?? 6} Aussagen untereinander (rows).`,
        '- Jede Aussage (statement) beschreibt ein typisches Beispiel, Kriterium oder Merkmal OHNE den gesuchten Zielbegriff wörtlich zu verraten.',
        '- Jedes correctOption MUSS zeichengenau einem Eintrag in options entsprechen.',
        '- Alle Aussagen sollen ähnlich lang und trennscharf sein.',
      ].join('\n');
  }
}

function buildDifficultyDirective(
  difficulty: ExamDifficulty,
  questionType: LiveQuestionTypeId,
): string {
  if (difficulty === 'leicht') {
    return [
      'SCHWIERIGKEITSSTUFE: LEICHT (Grundlagen & sicheres Basisverständnis)',
      '- Prüfe zentrale Definitionen, klare Kernmerkmale oder eindeutig erkennbare klinische Beispiele.',
      '- Formuliere verständlich und direkt, ohne unnötige Mehrfachverneinungen oder versteckte Fangfragen.',
      '- Halte die Anti-Tell-Regeln trotzdem sauber ein (alle Optionen ähnlich lang und fachlich seriös).',
    ].join('\n');
  }

  if (difficulty === 'mittel') {
    const typeHint =
      questionType === 'atyp'
        ? '- Nutze eine konkrete klinische Mini-Fallvignette oder ein Transferbeispiel (ohne den Fachbegriff im Stamm zu verraten) und wähle alle 4 Distraktoren aus ENG VERWANDTEN Nachbarkonzepten desselben Themenblocks.'
        : questionType === 'kprim'
          ? '- Formuliere 4 anspruchsvolle Aussagen zu Abgrenzungen, Kriterien oder klinischer Anwendung; falsche Aussagen enthalten plausible Verwechslungen mit Nachbarkonzepten (keine offensichtlich absurden Fehler).'
          : questionType === 'cloze'
            ? '- Verlange präzise Fachtermini aus einem klinischen oder theoretischen Anwendungszusammenhang; die Wortbank-Distraktoren müssen aus demselben engen Themenfeld stammen.'
            : questionType === 'single_tf'
              ? '- Prüfe eine konkrete Abgrenzung, ein Kriterium oder eine Anwendungsaussage (bei FALSCH: ein realistischer, fachlich subtiler Fehler wie verwechseltes Nachbarkonzept oder falsches Kriterium).'
              : questionType === 'open_explain'
                ? '- Verlange eine strukturierte Erklärung inklusive konkreter Abgrenzung zu einem verwandten Konzept oder Anwendung auf ein Beispiel.'
                : '- Beschreibe konkrete klinische Kurzbeispiele oder diagnostische Kriterien aus eng benachbarten Kategorien, die leicht verwechselt werden.';

    return [
      'SCHWIERIGKEITSSTUFE: MITTEL (Anwendung, Transfer & enge Abgrenzung)',
      '- KEINE simplen Lehrbuch-Definitionsabfragen mit offensichtlichen Signalwörtern im Fragestamm!',
      '- Die richtige Lösung darf erst durch echtes Verständnis und saubere Abgrenzung von verwandten Konzepten erschliessbar sein.',
      typeHint,
    ].join('\n');
  }

  // difficulty === 'schwer'
  const hardTypeHint =
    questionType === 'atyp'
      ? '- Konstruiere eine anspruchsvolle, mehrschichtige klinische Fallvignette (3–5 Sätze) oder theoretische Synthesefrage mit 1–2 realistischen Begleitmerkmalen/Störfaktoren. Nenne KEINE verräterischen Lehrbuch-Schlagwörter im Stamm! Alle 5 Optionen müssen engste Differenzialdiagnosen bzw. Nachbarkonzepte aus demselben klinischen Feld sein, die nur über exakte Zeit-, Schwellen-, Ausschluss- oder Abgrenzungskriterien unterscheidbar sind.'
      : questionType === 'kprim'
        ? '- Jede der 4 Aussagen prüft anspruchsvolle Detailkriterien, Differenzialabgrenzungen, Wirkmechanismen oder Ausnahmeregeln. Falsche Aussagen müssen als täuschend echte «Prüfungsfallen» (z. B. korrekte erste Hälfte + subtil falsche Richtung, falsches Zeitkriterium, verwechselter Mechanismus oder verwechselter Subtyp) formuliert sein.'
        : questionType === 'cloze'
          ? '- Verfasse einen dichten, fachsprachlichen Analysetext (z. B. differenzialdiagnostische oder theoretische Herleitung), in dem 4 präzise Fachtermini fehlen, ohne dass der umgebende Satz den Begriff trivial verschenkt. Wähle 3 hochplausible Verwechslungsbegriffe als distractorTerms.'
          : questionType === 'single_tf'
            ? '- Prüfe eine sehr feine differenzialdiagnostische, kriterienbezogene oder theoretische Nuance (z. B. Ausschlusskriterium, Mindestdauer, hierarchische Regel, exakter Wirkmechanismus). Bei FALSCH muss die Aussage auf den ersten Blick überzeugend klingen und genau an einem kritischen fachlichen Detail scheitern.'
            : questionType === 'open_explain'
              ? '- Stelle eine anspruchsvolle Differenzial-, Fall- oder Synthesefrage auf ZHAW-Endprüfungsniveau, die eine präzise Gegenüberstellung zweier leicht verwechselbarer Konzepte inkl. Kriterien/Mechanismen verlangt (4–5 anspruchsvolle, scharf prüfbare keyPoints).'
              : '- Nutze 6–8 eng beieinanderliegende, leicht verwechselbare Kategorien/Konzepte und formuliere subtile klinische Kurzbeispiele oder Grenzfälle (ohne Schlagwörter), die nur durch exakte Abgrenzungskenntnis eindeutig zuzuordnen sind.';

  return [
    'SCHWIERIGKEITSSTUFE: SCHWER (ZHAW-Endprüfungsniveau · Differenzialdiagnostik & Fallstricke)',
    '- Dies ist die höchste Schwierigkeitsstufe: Die Frage MUSS deutlich anspruchsvoller sein als Standard-Wissensfragen und auch gut vorbereitete Psychologiestudierende fordern.',
    '- VERBOTEN: Direkte Definitionsabfragen («Wie nennt man ...?» mit offensichtlichem Stichwort) oder offensichtlich themenfremde Distraktoren.',
    '- PFLICHT: Beschreibe beobachtbares Verhalten, klinische Konstellationen, exakte Kriterien (Dauer, Ausschluss, Verlauf, Subtyp) oder theoretische Mechanismen statt verräterischer Etiketten.',
    '- Alle Distraktoren müssen hochplausibel aus dem engsten Differenzialfeld stammen und dieselbe fachsprachliche Tiefe aufweisen.',
    hardTypeHint,
  ].join('\n');
}

const GEMINI_REQUEST_TIMEOUT_MS = 22_000;

async function callGeminiJson<T>(
  systemInstruction: string,
  userPrompt: string,
  schema: Record<string, unknown>,
): Promise<T> {
  const ai = getAiClient();
  let lastError: unknown;

  for (let attempt = 0; attempt < 2; attempt++) {
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;
    try {
      const interaction = await Promise.race([
        ai.interactions.create({
          model: 'gemini-3.5-flash-lite',
          system_instruction: systemInstruction,
          input: userPrompt,
          store: false,
          generation_config: {
            thinking_level: 'minimal',
          },
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema,
          },
        }),
        new Promise<never>((_, reject) => {
          timeoutHandle = setTimeout(() => {
            const err = new Error(
              'Die Anfrage an das Sprachmodell hat zu lange gedauert. Bitte versuche es noch einmal.',
            ) as Error & { statusCode?: number };
            err.statusCode = 504;
            reject(err);
          }, GEMINI_REQUEST_TIMEOUT_MS);
        }),
      ]);

      const raw = interaction.output_text?.trim();
      if (!raw) {
        throw new Error('Leere Antwort vom Sprachmodell erhalten.');
      }
      return JSON.parse(raw) as T;
    } catch (err: unknown) {
      lastError = err;
      const status =
        typeof err === 'object' && err !== null
          ? Number(
              (err as { statusCode?: number; status?: number }).statusCode ||
                (err as { status?: number }).status ||
                0,
            )
          : 0;
      // Do not retry client/auth/quota/timeout errors
      if (
        status === 400 ||
        status === 401 ||
        status === 403 ||
        status === 404 ||
        status === 429 ||
        status === 504
      ) {
        throw err;
      }
      if (attempt === 0) {
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
    } finally {
      if (timeoutHandle) clearTimeout(timeoutHandle);
    }
  }

  throw lastError;
}

export async function generateLiveExamQuestion(input: GenerateQuestionInput) {
  const pack = getModuleKnowledge(input.moduleId);
  const { focusEntries, distractorPool } = selectRelevantKnowledgeEntries(
    input.moduleId,
    input.blockId,
    input.selectedConcepts,
    input.questionType === 'dropdown_match' ? 20 : 14,
  );

  const focusContext = focusEntries
    .map((e) => `- [${e.blockCode}: ${e.blockTitle}] ${e.title}: ${e.details}`)
    .join('\n');

  const distractorContext = distractorPool
    .map((e) => `- [${e.blockCode}] ${e.title}: ${e.details.slice(0, 180)}`)
    .join('\n');

  const safeExcerpts = sanitizeSourceExcerpts(input.sourceExcerpts);
  const recentList = (input.recentPrompts || [])
    .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
    .slice(0, 6)
    .map((p) => `- ${toSwissGermanString(p.slice(0, 140))}`)
    .join('\n');

  const targetTf = crypto.randomInt(0, 2) === 1;
  const targetKprimTrueCount = crypto.randomInt(1, 4); // 1, 2, or 3
  const targetDropdownRows = crypto.randomInt(5, 9); // 5, 6, 7, or 8
  const targetAtypSubtype: 'A+' | 'A-' = crypto.randomInt(0, 4) === 0 ? 'A-' : 'A+';

  const difficulty: ExamDifficulty = isValidDifficulty(input.difficulty)
    ? input.difficulty
    : 'mittel';

  const userPrompt = [
    `MODUL: ${pack.moduleTitle}`,
    `PRÜFUNGSRELEVANTER FOKUSSTOFF (${focusEntries.length} Konzepte):`,
    focusContext,
    distractorContext
      ? `\nWEITERE KONZEPTE AUS DEMSELBEN MODUL (für plausible Distraktoren / Abgrenzung):\n${distractorContext}`
      : '',
    safeExcerpts
      ? `\nRELEVANTE AUSZÜGE AUS HOCHGELADENEN UNTERLAGEN (nur prüfungsrelevante Inhalte/Lernziele verwenden):\n${safeExcerpts}`
      : '',
    recentList
      ? `\nBEREITS GESTELLTE FRAGEN IN DIESER SITZUNG (bitte NICHT wiederholen, sondern neuen Aspekt prüfen):\n${recentList}`
      : '',
    `\n${buildDifficultyDirective(difficulty, input.questionType)}`,
    `\nAUFGABENAUFTRAG:\n${buildTypeTaskPrompt(input.questionType, {
      targetTf,
      targetKprimTrueCount,
      targetDropdownRows,
      targetAtypSubtype,
    })}`,
  ]
    .filter(Boolean)
    .join('\n');

  const schema = getResponseSchema(input.questionType);
  const rawResult = await callGeminiJson<Record<string, unknown>>(
    buildSystemInstruction(),
    userPrompt,
    schema,
  );
  const clean = toSwissGermanDeep(rawResult);
  const id = `lq_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;

  // Resolve exact exam-relevant blockId & concept from focusEntries for accurate mastery tracking
  const resolveMatch = () => {
    const focusRaw = String(clean.conceptFocus || '').toLowerCase().replace(/ß/g, 'ss');
    const promptRaw = String(clean.prompt || clean.statement || '').toLowerCase().replace(/ß/g, 'ss');
    const combined = `${focusRaw} ${promptRaw}`;
    let bestEntry = focusEntries[0] ?? pack.entries[0] ?? null;
    let bestScore = -1;

    for (const entry of focusEntries) {
      const normTitle = entry.title.toLowerCase().replace(/ß/g, 'ss');
      let score = 0;
      if (focusRaw && normTitle === focusRaw) score += 100;
      else if (focusRaw && (normTitle.includes(focusRaw) || focusRaw.includes(normTitle))) score += 40;
      const tokens = normTitle
        .replace(/[^a-zäöü0-9\s-]/g, ' ')
        .split(/\s+/)
        .filter((t) => t.length >= 4);
      for (const tok of tokens) {
        if (focusRaw.includes(tok)) score += 6;
        else if (combined.includes(tok)) score += 2;
      }
      if (score > bestScore) {
        bestScore = score;
        bestEntry = entry;
      }
    }

    return {
      matchedBlockId:
        input.blockId && input.blockId !== 'all'
          ? input.blockId
          : (bestEntry?.blockId ?? input.blockId),
      matchedConcept: bestEntry?.title,
    };
  };

  const { matchedBlockId, matchedConcept } = resolveMatch();

  if (input.questionType === 'atyp') {
    const rawOptions = Array.isArray(clean.options) ? (clean.options as string[]).slice(0, 5) : [];
    const rawExpls = Array.isArray(clean.optionExplanations)
      ? (clean.optionExplanations as string[]).slice(0, 5)
      : [];
    const origCorrect =
      typeof clean.correctIndex === 'number' &&
      clean.correctIndex >= 0 &&
      clean.correctIndex < rawOptions.length
        ? clean.correctIndex
        : 0;

    // Deterministic cryptographically uniform shuffle across all 5 positions (0..4)
    const paired = rawOptions.map((text, idx) => ({
      text: text.replace(/^[A-E][).:\s]+/i, '').trim(),
      explanation: rawExpls[idx] || '',
      isCorrect: idx === origCorrect,
    }));
    const shuffled = cryptoShuffle(paired);
    const newCorrectIndex = Math.max(
      0,
      shuffled.findIndex((item) => item.isCorrect),
    );

    return {
      id,
      moduleId: input.moduleId,
      blockId: input.blockId,
      matchedBlockId,
      matchedConcept,
      difficulty,
      questionType: 'atyp' as const,
      conceptFocus: String(clean.conceptFocus || pack.moduleTitle),
      subtype: clean.subtype === 'A-' ? ('A-' as const) : ('A+' as const),
      prompt: String(clean.prompt || ''),
      options: shuffled.map((item) => item.text),
      correctIndex: newCorrectIndex,
      optionExplanations: shuffled.map((item) => item.explanation),
      explanation: String(clean.explanation || ''),
      sourceHint: String(clean.sourceHint || ''),
    };
  }

  if (input.questionType === 'kprim') {
    const rawStatements = Array.isArray(clean.statements)
      ? (clean.statements as Array<{ text: string; isTrue: boolean; explanation: string }>).slice(
          0,
          4,
        )
      : [];
    const shuffledStatements = cryptoShuffle(
      rawStatements.map((st) => ({
        text: String(st.text || '').trim(),
        isTrue: Boolean(st.isTrue),
        explanation: String(st.explanation || '').trim(),
      })),
    );

    return {
      id,
      moduleId: input.moduleId,
      blockId: input.blockId,
      matchedBlockId,
      matchedConcept,
      difficulty,
      questionType: 'kprim' as const,
      conceptFocus: String(clean.conceptFocus || pack.moduleTitle),
      prompt: String(clean.prompt || ''),
      statements: shuffledStatements,
      sourceHint: String(clean.sourceHint || ''),
    };
  }

  if (input.questionType === 'cloze') {
    const blanks = Array.isArray(clean.blanks)
      ? (
          clean.blanks as Array<{
            index: number;
            answer: string;
            acceptedSynonyms?: string[];
            explanation?: string;
          }>
        )
          .sort((a, b) => a.index - b.index)
          .map((b, idx) => ({
            index: idx + 1,
            answer: String(b.answer || '').trim(),
            acceptedSynonyms: Array.isArray(b.acceptedSynonyms)
              ? b.acceptedSynonyms.map((s) => String(s).trim()).filter(Boolean)
              : [],
            explanation: String(b.explanation || '').trim(),
          }))
      : [];

    const distractors = Array.isArray(clean.distractorTerms)
      ? (clean.distractorTerms as string[]).map((d) => String(d).trim()).filter(Boolean)
      : [];

    const uniqueBank = Array.from(
      new Set([...blanks.map((b) => b.answer), ...distractors].filter(Boolean)),
    );

    return {
      id,
      moduleId: input.moduleId,
      blockId: input.blockId,
      matchedBlockId,
      matchedConcept,
      difficulty,
      questionType: 'cloze' as const,
      conceptFocus: String(clean.conceptFocus || pack.moduleTitle),
      prompt: String(clean.prompt || 'Ergänze die fehlenden Fachbegriffe im Text.'),
      textWithPlaceholders: String(clean.textWithPlaceholders || ''),
      blanks,
      wordBank: cryptoShuffle(uniqueBank),
      explanation: String(clean.explanation || ''),
      sourceHint: String(clean.sourceHint || ''),
    };
  }

  if (input.questionType === 'single_tf') {
    return {
      id,
      moduleId: input.moduleId,
      blockId: input.blockId,
      matchedBlockId,
      matchedConcept,
      difficulty,
      questionType: 'single_tf' as const,
      conceptFocus: String(clean.conceptFocus || pack.moduleTitle),
      statement: String(clean.statement || ''),
      isTrue: Boolean(clean.isTrue),
      explanation: String(clean.explanation || ''),
      sourceHint: String(clean.sourceHint || ''),
    };
  }

  if (input.questionType === 'open_explain') {
    return {
      id,
      moduleId: input.moduleId,
      blockId: input.blockId,
      matchedBlockId,
      matchedConcept,
      difficulty,
      questionType: 'open_explain' as const,
      conceptFocus: String(clean.conceptFocus || pack.moduleTitle),
      prompt: String(clean.prompt || ''),
      contextHint: String(clean.contextHint || ''),
      modelAnswer: String(clean.modelAnswer || ''),
      keyPoints: Array.isArray(clean.keyPoints)
        ? (clean.keyPoints as string[]).map((k) => String(k).trim()).filter(Boolean)
        : [],
      sourceHint: String(clean.sourceHint || ''),
    };
  }

  // dropdown_match
  const rawRows = Array.isArray(clean.rows)
    ? (
        clean.rows as Array<{
          statement: string;
          correctOption: string;
          explanation?: string;
        }>
      )
        .slice(0, 8)
        .map((r) => ({
          statement: String(r.statement || '').trim(),
          correctOption: String(r.correctOption || '').trim(),
          explanation: String(r.explanation || '').trim(),
        }))
        .filter((r) => r.statement && r.correctOption)
    : [];

  const rawOptions = Array.isArray(clean.options)
    ? (clean.options as string[]).map((o) => String(o).trim()).filter(Boolean)
    : [];

  // Guarantee every row's correctOption is present in options, and shuffle both rows & dropdown options
  const mergedOptions = Array.from(
    new Set([...rawOptions, ...rawRows.map((r) => r.correctOption)]),
  );

  return {
    id,
    moduleId: input.moduleId,
    blockId: input.blockId,
    matchedBlockId,
    matchedConcept,
    difficulty,
    questionType: 'dropdown_match' as const,
    conceptFocus: String(clean.conceptFocus || pack.moduleTitle),
    prompt: String(
      clean.prompt || 'Ordne jede Aussage über das Dropdown-Menü dem passenden Fachbegriff zu.',
    ),
    options: cryptoShuffle(mergedOptions),
    rows: cryptoShuffle(rawRows),
    sourceHint: String(clean.sourceHint || ''),
  };
}

export async function evaluateOpenAnswer(input: EvaluateOpenInput) {
  const systemInstruction = [
    'Du bist ein wohlwollender, fachlich präziser ZHAW-Psychologie-Prüfer.',
    'Bewerte die freie studentische Antwort sachlich, konkret und anhand der vorgegebenen Kernpunkte und Musterlösung.',
    'Unterscheide klar zwischen:',
    '- wasSits: welche fachlichen Aspekte bereits korrekt erfasst sind',
    '- whatIsMissing: welche prüfungsrelevanten Kernpunkte, Abgrenzungen oder Präzisierungen noch fehlen oder korrigiert werden sollten',
    'Verwende Schweizer Orthografie (immer «ss» statt «ß»).',
    'Antworte ausschliesslich im vorgegebenen JSON-Schema.',
  ].join('\n');

  const userPrompt = [
    `KONZEPT-FOKUS: ${toSwissGermanString(input.conceptFocus)}`,
    `PRÜFUNGSFRAGE: ${toSwissGermanString(input.questionPrompt)}`,
    `MUSTERLÖSUNG: ${toSwissGermanString(input.modelAnswer)}`,
    `ERWARTETE KERNPUNKTE:\n${input.keyPoints.map((k, i) => `${i + 1}. ${toSwissGermanString(k)}`).join('\n')}`,
    `\nANTWORT DER STUDIERENDEN PERSON:\n${toSwissGermanString(input.userAnswer)}`,
  ].join('\n');

  const schema: Record<string, unknown> = {
    type: 'object',
    properties: {
      scorePct: {
        type: 'integer',
        minimum: 0,
        maximum: 100,
        description: 'Gesamteinschätzung in Prozent (0–100) gemäss abgedeckten Kernpunkten.',
      },
      verdict: {
        type: 'string',
        enum: ['sitzt', 'teilweise', 'luecke'],
        description: 'sitzt (>= 75%), teilweise (40–74%), luecke (< 40%).',
      },
      whatSits: {
        type: 'array',
        items: { type: 'string' },
        description: 'Konkrete Punkte, die in der Antwort bereits gut sitzen (leer, falls gar nichts getroffen wurde).',
      },
      whatIsMissing: {
        type: 'array',
        items: { type: 'string' },
        description: 'Konkrete Kernpunkte, Begriffe oder Korrekturen, die noch fehlen.',
      },
      summaryFeedback: {
        type: 'string',
        description: 'Knappes, konstruktives Gesamtfeedback (1–2 Sätze).',
      },
    },
    required: ['scorePct', 'verdict', 'whatSits', 'whatIsMissing', 'summaryFeedback'],
  };

  const raw = await callGeminiJson<{
    scorePct: number;
    verdict: 'sitzt' | 'teilweise' | 'luecke';
    whatSits: string[];
    whatIsMissing: string[];
    summaryFeedback: string;
  }>(systemInstruction, userPrompt, schema);

  return toSwissGermanDeep(raw);
}

export interface ExplainMatchedNotesInput {
  moduleId: SupportedModuleId;
  conceptFocus: string;
  questionPrompt: string;
  candidates: Array<{
    sectionId: string;
    sourceName: string;
    pageNumber: number;
    heading: string;
    bodyText: string;
  }>;
}

export interface GroundedNoteExplanationItem {
  sectionId: string;
  gist: string;
  matchReason: string;
  isRelevant: boolean;
}

export async function explainMatchedNotesForQuestion(
  input: ExplainMatchedNotesInput,
): Promise<GroundedNoteExplanationItem[]> {
  if (!input.candidates.length) return [];

  const systemInstruction = [
    'Du bist ein streng quellengetreuer Lernassistent für ZHAW-Psychologiestudierende.',
    'OBERSTES GEBOT (KEINERLEI ERFINDUNGEN & STOFF-TREUE):',
    '- Stütze dich AUSSCHLIESSLICH auf die bereitgestellten Textabschnitte aus den hochgeladenen Unterlagen.',
    '- Erfinde KEINE Inhalte, Definitionen, Seitenzahlen oder Fachbegriffe, die nicht tatsächlich im jeweiligen Textabschnitt stehen.',
    '- Bewerte Abschnitte mit Vorschau FS 2027, Ausblicken, reinem Organisatorischen oder Gruppenaufgaben IMMER mit isRelevant: false.',
    '- Erstelle pro Abschnitt:',
    '  1) gist: 1–2 knappe Sätze, worum es in diesem hochgeladenen Abschnitt inhaltlich geht (rein quellenbasiert).',
    '  2) matchReason: 1–2 knappe, konkrete Sätze, warum genau dieser Abschnitt zum beantworteten Konzept passt (oder ehrlich benennen, falls er das Konzept nur am Rande berührt).',
    '  3) isRelevant: true nur dann, wenn der Abschnitt das Konzept/Thema tatsächlich inhaltlich erklärt oder sinnvoll abgrenzt.',
    '- Verwende konsequent Schweizer Orthografie (immer «ss» statt «ß»).',
    '- Antworte ausschliesslich im vorgegebenen JSON-Schema.',
  ].join('\n');

  const candidateBlocks = input.candidates
    .slice(0, 4)
    .map(
      (c, idx) =>
        `[ABSCHNITT ${idx + 1}] sectionId=${c.sectionId} | Dokument: ${toSwissGermanString(c.sourceName)} (S. ${c.pageNumber})\nÜbertitel: ${toSwissGermanString(c.heading)}\nText:\n${toSwissGermanString(c.bodyText.slice(0, 1200))}`,
    )
    .join('\n\n---\n\n');

  const userPrompt = [
    `BEANTWORTETES KONZEPT: ${toSwissGermanString(input.conceptFocus)}`,
    `FRAGESTELLUNG: ${toSwissGermanString(input.questionPrompt.slice(0, 500))}`,
    `\nHOCHGELADENE ABSCHNITTE AUS DEN NOTIZEN:\n${candidateBlocks}`,
  ].join('\n');

  const schema: Record<string, unknown> = {
    type: 'object',
    properties: {
      items: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            sectionId: { type: 'string' },
            gist: {
              type: 'string',
              description: '1–2 knappe Sätze zum Kerninhalt dieses Abschnitts, streng quellenbasiert.',
            },
            matchReason: {
              type: 'string',
              description: '1–2 knappe Sätze, warum dieser Abschnitt zum beantworteten Konzept passt.',
            },
            isRelevant: {
              type: 'boolean',
              description: 'true wenn inhaltlich erklärend/passend, false bei blosser Randnennung oder Ausgeschlossenem.',
            },
          },
          required: ['sectionId', 'gist', 'matchReason', 'isRelevant'],
        },
      },
    },
    required: ['items'],
  };

  const raw = await callGeminiJson<{ items: GroundedNoteExplanationItem[] }>(
    systemInstruction,
    userPrompt,
    schema,
  );

  const validIds = new Set(input.candidates.map((c) => c.sectionId));
  const clean = toSwissGermanDeep(raw);
  const items = Array.isArray(clean.items) ? clean.items : [];
  return items
    .filter((item) => item && typeof item.sectionId === 'string' && validIds.has(item.sectionId))
    .map((item) => ({
      sectionId: item.sectionId,
      gist: String(item.gist || '').trim().slice(0, 360),
      matchReason: String(item.matchReason || '').trim().slice(0, 360),
      isRelevant: Boolean(item.isRelevant),
    }));
}

