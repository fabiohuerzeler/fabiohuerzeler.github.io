import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export type SupportedModuleId =
  | 'amdpdle'
  | 'icddle'
  | 'kvtdle'
  | 'freuddle'
  | 'humandle'
  | 'systemdle';

export interface KnowledgeEntry {
  moduleId: SupportedModuleId;
  blockId: string;
  blockCode: string;
  blockTitle: string;
  title: string;
  details: string;
}

export interface ModuleKnowledgePack {
  moduleId: SupportedModuleId;
  moduleTitle: string;
  entries: KnowledgeEntry[];
}

const VALID_MODULE_IDS = new Set<SupportedModuleId>([
  'amdpdle',
  'icddle',
  'kvtdle',
  'freuddle',
  'humandle',
  'systemdle',
]);

export function isSupportedModuleId(value: unknown): value is SupportedModuleId {
  return typeof value === 'string' && VALID_MODULE_IDS.has(value as SupportedModuleId);
}

const STATIC_MODULE_PATHS: Record<SupportedModuleId, string> = {
  amdpdle: path.resolve(process.cwd(), 'public/modules/amdpdle/index.html'),
  icddle: path.resolve(process.cwd(), 'public/modules/icddle/index.html'),
  kvtdle: path.resolve(process.cwd(), 'public/modules/kvtdle/index.html'),
  freuddle: path.resolve(process.cwd(), 'public/modules/freuddle/index.html'),
  humandle: path.resolve(process.cwd(), 'public/modules/humandle/data.js'),
  systemdle: path.resolve(process.cwd(), 'public/modules/systemdle/data.js'),
};

const cache = new Map<SupportedModuleId, ModuleKnowledgePack>();

function extractLargestScript(html: string): string {
  const matches = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1] || '');
  matches.sort((a, b) => b.length - a.length);
  return matches[0] || '';
}

function evalConstLiteral<T>(script: string, constName: string): T | null {
  const regex = new RegExp(`const\\s+${constName}\\s*=\\s*([\\[\\{][\\s\\S]*?[\\]\\}]);`);
  const match = script.match(regex);
  if (!match) return null;
  const sandbox: Record<string, unknown> = {};
  return vm.runInNewContext(`(${match[1]})`, sandbox, { timeout: 1000 }) as T;
}

function cleanSnippet(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').replace(/ß/g, 'ss').trim();
}

function loadAmdpdle(): ModuleKnowledgePack {
  const html = fs.readFileSync(STATIC_MODULE_PATHS.amdpdle, 'utf8');
  const script = extractLargestScript(html);
  const domains =
    evalConstLiteral<Array<{ id: number; name?: string; label?: string }>>(script, 'DOMAINS') ?? [];
  const raw =
    evalConstLiteral<Array<[number, number, string, string, string, string[], string[], string]>>(
      script,
      'RAW_SYMPTOMS',
    ) ?? [];
  const distinctions =
    evalConstLiteral<Record<string, string>>(script, 'SYM_DISTINCTIONS') ?? {};

  const domainMap = new Map<number, string>();
  for (const d of domains) {
    domainMap.set(d.id, cleanSnippet(d.label || d.name || `Bereich ${d.id}`));
  }

  const entries: KnowledgeEntry[] = raw.map((row) => {
    const [id, domainId, name, rating, def, , , example] = row;
    const blockTitle = domainMap.get(domainId) || `Bereich ${domainId}`;
    const dist = distinctions[String(id)] ? ` Abgrenzung: ${cleanSnippet(distinctions[String(id)])}` : '';
    const ratingText =
      rating === 'F'
        ? 'Fremdbeurteilung (F)'
        : rating === 'S'
          ? 'Selbstbeurteilung (S)'
          : 'Fremd- und Selbstbeurteilung (FS)';
    const parts = [
      `Beurteilung: ${ratingText}.`,
      `Definition: ${cleanSnippet(def)}`,
      example ? `Beispiel: ${cleanSnippet(example)}` : '',
      dist,
    ].filter(Boolean);

    return {
      moduleId: 'amdpdle',
      blockId: `amdp-${domainId}`,
      blockCode: `Bereich ${domainId}`,
      blockTitle,
      title: `#${id} ${cleanSnippet(name)}`,
      details: parts.join(' '),
    };
  });

  return { moduleId: 'amdpdle', moduleTitle: 'AMDPdle', entries };
}

function loadIcddle(): ModuleKnowledgePack {
  const html = fs.readFileSync(STATIC_MODULE_PATHS.icddle, 'utf8');
  const script = extractLargestScript(html);
  const groups =
    evalConstLiteral<Array<{ id: string; name: string; code: string }>>(script, 'GROUPS') ?? [];
  const raw =
    evalConstLiteral<
      Array<[string, string, string, string, string, string, string, string, string, string[], string[], string, string]>
    >(script, 'RAW') ?? [];

  const groupMap = new Map(groups.map((g) => [g.id, g]));

  const entries: KnowledgeEntry[] = raw.map((row) => {
    const [code, , , , name, groupId, depth, duration, criteria, , , icd11, example] = row;
    const grp = groupMap.get(groupId);
    const parts = [
      depth === 'kriterien' ? 'Prüfungstiefe: Volle Kriterien.' : 'Prüfungstiefe: Überblick/Klassifikationslogik.',
      duration ? `Zeitkriterium: ${cleanSnippet(duration)}.` : '',
      `Kriterien: ${cleanSnippet(criteria)}`,
      icd11 ? `ICD-11-Hinweis: ${cleanSnippet(icd11)}` : '',
      example ? `Fallbeispiel: ${cleanSnippet(example)}` : '',
    ].filter(Boolean);

    return {
      moduleId: 'icddle',
      blockId: `icd-${groupId}`,
      blockCode: grp?.code || code,
      blockTitle: cleanSnippet(grp?.name || groupId),
      title: `${cleanSnippet(code)} ${cleanSnippet(name)}`,
      details: parts.join(' '),
    };
  });

  return { moduleId: 'icddle', moduleTitle: 'ICDdle', entries };
}

function loadKvtdle(): ModuleKnowledgePack {
  const html = fs.readFileSync(STATIC_MODULE_PATHS.kvtdle, 'utf8');
  const script = extractLargestScript(html);
  const kacheln =
    evalConstLiteral<Array<{ id: string; title: string; block: string }>>(script, 'KACHELN') ?? [];
  const defs =
    evalConstLiteral<Array<{ id: string; k: string; term: string; hint?: string; model?: string }>>(
      script,
      'DEFINITIONS',
    ) ?? [];

  const kachelMap = new Map(kacheln.map((k, idx) => [k.id, { ...k, idx: idx + 1 }]));

  const entries: KnowledgeEntry[] = defs.map((d) => {
    const k = kachelMap.get(d.k);
    const blockCode = k ? `Kachel ${k.idx}` : d.k;
    const parts = [
      d.model ? `Kerndefinition: ${cleanSnippet(d.model)}` : '',
      d.hint ? `Merkhilfe: ${cleanSnippet(d.hint)}` : '',
    ].filter(Boolean);

    return {
      moduleId: 'kvtdle',
      blockId: `kvt-${d.k}`,
      blockCode,
      blockTitle: cleanSnippet(k?.title || d.k),
      title: cleanSnippet(d.term),
      details: parts.join(' '),
    };
  });

  return { moduleId: 'kvtdle', moduleTitle: 'KVTdle', entries };
}

function loadFreuddle(): ModuleKnowledgePack {
  const html = fs.readFileSync(STATIC_MODULE_PATHS.freuddle, 'utf8');
  const script = extractLargestScript(html);
  const blocks =
    evalConstLiteral<Array<{ id: number; title: string }>>(script, 'BLOCKS') ?? [];
  const concepts =
    evalConstLiteral<
      Array<{
        id: string;
        block: number;
        title: string;
        year?: string;
        author?: string;
        summary?: string;
        psycheModel?: string;
        illnessModel?: string;
        technique?: string;
        hint?: string;
      }>
    >(script, 'CONCEPTS') ?? [];

  const blockMap = new Map(blocks.map((b) => [b.id, cleanSnippet(b.title)]));

  const entries: KnowledgeEntry[] = concepts.map((c) => {
    const parts = [
      c.author ? `Autor/Kontext: ${cleanSnippet(c.author)}${c.year ? ` (${cleanSnippet(c.year)})` : ''}.` : '',
      c.summary ? `Kerninhalt: ${cleanSnippet(c.summary)}` : '',
      c.psycheModel ? `Psyche-Modell: ${cleanSnippet(c.psycheModel)}` : '',
      c.illnessModel ? `Störungsmodell: ${cleanSnippet(c.illnessModel)}` : '',
      c.technique ? `Technik: ${cleanSnippet(c.technique)}` : '',
      c.hint ? `Hinweis: ${cleanSnippet(c.hint)}` : '',
    ].filter(Boolean);

    return {
      moduleId: 'freuddle',
      blockId: `freud-${c.block}`,
      blockCode: `Block ${c.block}`,
      blockTitle: blockMap.get(c.block) || `Block ${c.block}`,
      title: cleanSnippet(c.title),
      details: parts.join(' '),
    };
  });

  return { moduleId: 'freuddle', moduleTitle: 'FREUDdle', entries };
}

function loadExternalDataModule(moduleId: 'humandle' | 'systemdle'): ModuleKnowledgePack {
  const code = fs.readFileSync(STATIC_MODULE_PATHS[moduleId], 'utf8');
  const sandbox: { window: Record<string, unknown> } = { window: {} };
  vm.runInNewContext(code, sandbox, { timeout: 1500 });
  const key = moduleId === 'humandle' ? 'HUMANDLE_DATA' : 'SYSTEMDLE_DATA';
  const prefix = moduleId === 'humandle' ? 'hum-' : 'sys-';
  const data = (sandbox.window[key] || {}) as {
    blocks?: Array<{ id: string; title: string }>;
    items?: Array<{
      id: string;
      blockId: string;
      name: string;
      shortDef?: string;
      details?: string;
      hint?: string;
      example?: string;
    }>;
  };

  const blockMap = new Map((data.blocks || []).map((b, i) => [b.id, { title: cleanSnippet(b.title), num: i + 1 }]));

  const entries: KnowledgeEntry[] = (data.items || []).map((item) => {
    const b = blockMap.get(item.blockId);
    const parts = [
      item.shortDef ? `Kurzdefinition: ${cleanSnippet(item.shortDef)}` : '',
      item.details ? `Details: ${cleanSnippet(item.details)}` : '',
      item.example ? `Beispiel: ${cleanSnippet(item.example)}` : '',
      item.hint ? `Merkhilfe: ${cleanSnippet(item.hint)}` : '',
    ].filter(Boolean);

    return {
      moduleId,
      blockId: `${prefix}${item.blockId}`,
      blockCode: b ? `Block ${b.num}` : item.blockId,
      blockTitle: b?.title || item.blockId,
      title: cleanSnippet(item.name),
      details: parts.join(' '),
    };
  });

  if (moduleId === 'systemdle') {
    const catalogPath = path.resolve(process.cwd(), 'public/modules/ps12-lernziele/catalog.js');
    if (fs.existsSync(catalogPath)) {
      const catSandbox: { window: Record<string, unknown> } = { window: {} };
      vm.runInNewContext(fs.readFileSync(catalogPath, 'utf8'), catSandbox, { timeout: 1500 });
      const cat = catSandbox.window.PS12_LZ_CATALOG as {
        units?: Array<{ id: string; short?: string; title?: string }>;
        goals?: Array<{
          id: string;
          code: string;
          unitId: string;
          pageLabel?: string;
          title: string;
          detail?: string;
        }>;
      } | undefined;
      const unitToBlockId: Record<string, string> = {
        'hr-grundlagen': 'sys-b4',
        'hr-pioniere': 'sys-b5',
        'hr-schulen2': 'sys-b6',
        'hr-haltung-erstgespraech': 'sys-b7',
        'hr-methoden-settings': 'sys-b8',
        'rey-systemtheorie': 'sys-b1',
        'rey-kommunikation-kopplung': 'sys-b2',
        'rey-konstruktivismus': 'sys-b3',
      };
      const unitMap = new Map((cat?.units || []).map((u) => [u.id, u]));
      for (const g of cat?.goals || []) {
        const mappedBlock = unitToBlockId[g.unitId] || 'sys-b4';
        const u = unitMap.get(g.unitId);
        entries.push({
          moduleId: 'systemdle',
          blockId: mappedBlock,
          blockCode: g.code,
          blockTitle: cleanSnippet(u?.title || g.unitId),
          title: cleanSnippet(`${g.code}: ${g.title}`),
          details: cleanSnippet(
            [g.detail || '', g.pageLabel ? `Originalfolien: ${g.pageLabel}.` : '']
              .filter(Boolean)
              .join(' '),
          ),
        });
      }
    }
  }

  return {
    moduleId,
    moduleTitle: moduleId === 'humandle' ? 'HUMANdle' : 'SYSTEMdle',
    entries,
  };
}

export function getModuleKnowledge(moduleId: SupportedModuleId): ModuleKnowledgePack {
  const cached = cache.get(moduleId);
  if (cached) return cached;

  let pack: ModuleKnowledgePack;
  switch (moduleId) {
    case 'amdpdle':
      pack = loadAmdpdle();
      break;
    case 'icddle':
      pack = loadIcddle();
      break;
    case 'kvtdle':
      pack = loadKvtdle();
      break;
    case 'freuddle':
      pack = loadFreuddle();
      break;
    case 'humandle':
      pack = loadExternalDataModule('humandle');
      break;
    case 'systemdle':
      pack = loadExternalDataModule('systemdle');
      break;
  }

  cache.set(moduleId, pack);
  return pack;
}

function normalizeTitle(s: string): string {
  return s.toLowerCase().replace(/ß/g, 'ss').replace(/\s+/g, ' ').trim();
}

export function selectRelevantKnowledgeEntries(
  moduleId: SupportedModuleId,
  blockId: string,
  selectedConcepts: string[],
  maxEntries = 18,
): { focusEntries: KnowledgeEntry[]; distractorPool: KnowledgeEntry[] } {
  const pack = getModuleKnowledge(moduleId);
  const blockEntries =
    blockId && blockId !== 'all'
      ? pack.entries.filter((e) => e.blockId === blockId)
      : pack.entries;

  const baseEntries = blockEntries.length > 0 ? blockEntries : pack.entries;

  let focusEntries = baseEntries;
  if (selectedConcepts.length > 0) {
    const wanted = new Set(selectedConcepts.map(normalizeTitle));
    const matched = pack.entries.filter((e) => wanted.has(normalizeTitle(e.title)));
    if (matched.length > 0) {
      focusEntries = matched;
    }
  }

  // Shuffle deterministically-safe via random sample when larger than maxEntries so repeated questions cover the full block
  const sampledFocus =
    focusEntries.length > maxEntries
      ? [...focusEntries].sort(() => Math.random() - 0.5).slice(0, maxEntries)
      : focusEntries;

  // Build distractor pool from same module (excluding focus items) for plausible anti-tell distractors
  const focusTitles = new Set(sampledFocus.map((e) => e.title));
  const sameBlockOthers = baseEntries.filter((e) => !focusTitles.has(e.title));
  const moduleOthers = pack.entries.filter((e) => !focusTitles.has(e.title));
  const poolSource = sameBlockOthers.length >= 6 ? sameBlockOthers : moduleOthers;
  const distractorPool = [...poolSource].sort(() => Math.random() - 0.5).slice(0, 10);

  return { focusEntries: sampledFocus, distractorPool };
}
