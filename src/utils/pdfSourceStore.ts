import JSZip from 'jszip';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { ModuleId } from '../types/platform';

// Configure local bundled PDF.js worker (zero CDN dependency, works offline)
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export { pdfjsLib };

export interface LocalSourceRecord {
  id: string;
  moduleId: ModuleId;
  name: string;
  mimeType: string;
  sizeBytes: number;
  pageCount: number;
  addedAt: number;
  keywords: string;
  pagesText: string[];
  blob: Blob;
}

export type LocalSourceMeta = Omit<LocalSourceRecord, 'blob'>;

export interface SourceSearchHit {
  sourceId: string;
  sourceName: string;
  mimeType: string;
  pageNumber: number; // 1-indexed
  pageCount: number;
  score: number;
  matchedTerms: string[];
  excerpt: string;
}

const DB_NAME = 'psychdle_local_sources_v1';
const DB_VERSION = 1;
const STORE_NAME = 'sources';

let dbPromise: Promise<IDBDatabase> | null = null;

function openSourceDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB ist in diesem Browser nicht verfügbar.'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('by_module', 'moduleId', { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Konnte lokale Quellen-Datenbank nicht öffnen.'));
  });
  return dbPromise;
}

function stripBlob(rec: LocalSourceRecord): LocalSourceMeta {
  const { blob: _blob, ...meta } = rec;
  return meta;
}

export async function listAllSourcesMeta(): Promise<LocalSourceMeta[]> {
  const db = await openSourceDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => {
      const items = (req.result as LocalSourceRecord[] | undefined) ?? [];
      items.sort((a, b) => b.addedAt - a.addedAt);
      resolve(items.map(stripBlob));
    };
    req.onerror = () => reject(req.error);
  });
}

export async function listModuleSourcesMeta(moduleId: ModuleId): Promise<LocalSourceMeta[]> {
  const db = await openSourceDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const idx = tx.objectStore(STORE_NAME).index('by_module');
    const req = idx.getAll(moduleId);
    req.onsuccess = () => {
      const items = (req.result as LocalSourceRecord[] | undefined) ?? [];
      items.sort((a, b) => b.addedAt - a.addedAt);
      resolve(items.map(stripBlob));
    };
    req.onerror = () => reject(req.error);
  });
}

export async function getSourceRecord(id: string): Promise<LocalSourceRecord | null> {
  const db = await openSourceDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const req = tx.objectStore(STORE_NAME).get(id);
    req.onsuccess = () => resolve((req.result as LocalSourceRecord | undefined) ?? null);
    req.onerror = () => reject(req.error);
  });
}

export async function saveSourceRecord(record: LocalSourceRecord): Promise<void> {
  const db = await openSourceDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteSourceRecord(id: string): Promise<void> {
  const db = await openSourceDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function updateSourceKeywordsRecord(id: string, keywords: string): Promise<LocalSourceMeta | null> {
  const existing = await getSourceRecord(id);
  if (!existing) return null;
  const updated: LocalSourceRecord = { ...existing, keywords: keywords.trim() };
  await saveSourceRecord(updated);
  return stripBlob(updated);
}

/**
 * Normalize text for German/Swiss-German matching (ß <-> ss, hyphenated breaks, whitespace)
 */
export function normalizeForSearch(input: string): string {
  return input
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/[\u00AD\u200B]/g, '')
    .replace(/([a-zäöü])-\s+([a-zäöü])/g, '$1$2')
    .replace(/[„“”«»‚‘’"'`]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const GERMAN_STOPWORDS = new Set([
  'aber', 'alle', 'allem', 'allen', 'aller', 'alles', 'also', 'andere', 'anderem', 'anderen',
  'anderer', 'anderes', 'auch', 'auf', 'aus', 'bei', 'beim', 'bereits', 'besonders', 'besser',
  'bin', 'bis', 'bist', 'bitte', 'dabei', 'dadurch', 'dafür', 'dagegen', 'daher', 'damit', 'danach',
  'dann', 'darauf', 'daraus', 'darin', 'darüber', 'darum', 'dass', 'dazu', 'dein', 'deine', 'deinem',
  'deinen', 'deiner', 'dem', 'den', 'denn', 'der', 'deren', 'des', 'dessen', 'dich', 'die', 'dies',
  'diese', 'diesem', 'diesen', 'dieser', 'dieses', 'doch', 'dort', 'durch', 'ein', 'eine', 'einem',
  'einen', 'einer', 'eines', 'einige', 'einigen', 'einiger', 'erkläre', 'erklärung', 'erste', 'etwa',
  'etwas', 'falsch', 'frage', 'fragen', 'für', 'ganz', 'gegen', 'gehen', 'genau', 'gibt', 'gut',
  'haben', 'hat', 'hatte', 'hatten', 'hier', 'hinweis', 'ihm', 'ihn', 'ihnen', 'ihr', 'ihre',
  'ihrem', 'ihren', 'ihrer', 'immer', 'indem', 'ins', 'ist', 'jede', 'jedem', 'jeden', 'jeder',
  'jedes', 'jedoch', 'jetzt', 'kann', 'kannst', 'kein', 'keine', 'keinem', 'keinen', 'keiner',
  'konzept', 'korrekt', 'können', 'könnte', 'lösung', 'machen', 'man', 'mehr', 'mein', 'meine',
  'meist', 'mich', 'mir', 'mit', 'muss', 'müssen', 'nach', 'nächste', 'nächster', 'nächstes',
  'nein', 'nicht', 'nichts', 'noch', 'nun', 'nur', 'oder', 'ohne', 'punkt', 'punkte', 'richtig',
  'runde', 'schon', 'sehr', 'sein', 'seine', 'seinem', 'seinen', 'seiner', 'seit', 'selbst', 'sich',
  'sie', 'sind', 'sobald', 'sogar', 'solche', 'solchen', 'soll', 'sollen', 'sollte', 'sondern',
  'sonst', 'sowie', 'statt', 'symptom', 'thema', 'trotz', 'über', 'übung', 'und', 'uns', 'unser',
  'unsere', 'unter', 'viel', 'viele', 'vielen', 'vom', 'von', 'vor', 'während', 'wann', 'war',
  'waren', 'warum', 'was', 'weder', 'wegen', 'weil', 'weiter', 'welche', 'welchem', 'welchen',
  'welcher', 'welches', 'wenn', 'wer', 'werden', 'wie', 'wieder', 'will', 'wird', 'wirklich',
  'wobei', 'wohl', 'wurde', 'wurden', 'würde', 'zeigt', 'zum', 'zur', 'zurück', 'zusammen',
  'zwischen', 'antwort', 'aufgabe', 'beispiel', 'bereich', 'definition', 'diagnose', 'duell',
  'fall', 'falsch', 'frage', 'gruppe', 'karte', 'kriterium', 'kriterien', 'merkmal', 'merkmale',
  'modul', 'prüfen', 'prüfung', 'richtige', 'störung', 'typisch', 'vignette', 'wählen', 'zitat',
]);

/**
 * Extract clean PDF text per page using PDF.js.
 */
export async function parsePdfFile(
  file: File,
  onProgress?: (page: number, total: number) => void,
): Promise<{ pageCount: number; pagesText: string[] }> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  const pageCount = pdf.numPages;
  const pagesText: string[] = [];

  try {
    for (let p = 1; p <= pageCount; p++) {
      onProgress?.(p, pageCount);
      const page = await pdf.getPage(p);
      const content = await page.getTextContent();
      let pageStr = '';
      let lastY: number | null = null;

      for (const rawItem of content.items) {
        if (!('str' in rawItem)) continue;
        const text = rawItem.str;
        const y = Array.isArray(rawItem.transform) ? rawItem.transform[5] : null;
        if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
          pageStr += '\n';
        } else if (pageStr.length > 0 && !pageStr.endsWith(' ') && !pageStr.endsWith('\n') && !text.startsWith(' ')) {
          pageStr += ' ';
        }
        pageStr += text;
        if (y !== null) lastY = y;
      }

      pagesText.push(pageStr.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim());
    }
  } finally {
    await loadingTask.destroy();
  }

  return { pageCount, pagesText };
}

export interface IncomingSourceFile {
  file: File;
  folderPath?: string;
}

const IMAGE_EXT_MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
};

function isIgnoredSystemFile(pathOrName: string): boolean {
  const normalized = pathOrName.replace(/\\/g, '/');
  if (normalized.includes('__MACOSX/')) return true;
  const segments = normalized.split('/').filter(Boolean);
  const base = segments[segments.length - 1] || '';
  if (!base || base.startsWith('.') || base.toLowerCase() === 'thumbs.db') return true;
  return false;
}

export function isZipFile(file: File): boolean {
  const lower = file.name.toLowerCase();
  return (
    lower.endsWith('.zip') ||
    file.type === 'application/zip' ||
    file.type === 'application/x-zip-compressed'
  );
}

function guessMimeType(fileName: string, providedMime?: string): string | null {
  const lower = fileName.toLowerCase();
  if (providedMime === 'application/pdf' || lower.endsWith('.pdf')) {
    return 'application/pdf';
  }
  const ext = lower.split('.').pop() || '';
  if (ext in IMAGE_EXT_MIME) {
    return IMAGE_EXT_MIME[ext];
  }
  if (providedMime && providedMime.startsWith('image/')) {
    return providedMime;
  }
  return null;
}

function extractFolderPathFromRelative(relPath: string): string {
  const parts = relPath.replace(/\\/g, '/').split('/').filter(Boolean);
  if (parts.length <= 1) return '';
  return parts.slice(0, -1).join(' / ');
}

function buildDisplayName(fileName: string, folderPath?: string): string {
  const cleanFolder = (folderPath || '').trim();
  if (!cleanFolder) return fileName;
  const folderParts = cleanFolder.split('/').map((s) => s.trim()).filter(Boolean);
  const lastFolder = folderParts[folderParts.length - 1];
  if (!lastFolder) return fileName;
  return `${lastFolder} / ${fileName}`;
}

async function unpackZipEntries(
  zipBlob: Blob,
  zipLabel: string,
  parentFolder: string,
  depth = 0,
): Promise<{ files: Array<{ file: File; folderPath: string }>; skippedCount: number }> {
  const zip = await JSZip.loadAsync(zipBlob);
  const files: Array<{ file: File; folderPath: string }> = [];
  let skippedCount = 0;

  const entries = Object.values(zip.files);
  for (const entry of entries) {
    if (entry.dir) continue;
    if (isIgnoredSystemFile(entry.name)) continue;

    const pathParts = entry.name.replace(/\\/g, '/').split('/').filter(Boolean);
    const baseName = pathParts[pathParts.length - 1] || '';
    const innerFolder = pathParts.slice(0, -1).join(' / ');
    const combinedFolder = [parentFolder, innerFolder || zipLabel].filter(Boolean).join(' / ');

    // Support one level of nested ZIPs (common in Moodle/ILIAS course downloads)
    if (baseName.toLowerCase().endsWith('.zip') && depth < 1) {
      try {
        const nestedBlob = await entry.async('blob');
        const nested = await unpackZipEntries(
          nestedBlob,
          baseName.replace(/\.zip$/i, ''),
          combinedFolder,
          depth + 1,
        );
        files.push(...nested.files);
        skippedCount += nested.skippedCount;
      } catch {
        skippedCount += 1;
      }
      continue;
    }

    const mime = guessMimeType(baseName);
    if (!mime) {
      skippedCount += 1;
      continue;
    }

    const rawBlob = await entry.async('blob');
    const typedFile = new File([rawBlob], baseName, { type: mime });
    files.push({ file: typedFile, folderPath: combinedFolder });
  }

  return { files, skippedCount };
}

/**
 * Recursively collect files from a Drag & Drop DataTransfer (supports dropped folders + files + ZIPs).
 */
export async function collectFilesFromDataTransfer(
  dataTransfer: DataTransfer,
): Promise<IncomingSourceFile[]> {
  const items = dataTransfer.items ? Array.from(dataTransfer.items) : [];
  const entries = items
    .map((item) => {
      const withEntry = item as DataTransferItem & {
        webkitGetAsEntry?: () => FileSystemEntry | null;
      };
      return typeof withEntry.webkitGetAsEntry === 'function' ? withEntry.webkitGetAsEntry() : null;
    })
    .filter((entry): entry is FileSystemEntry => entry !== null);

  if (!entries.length) {
    return Array.from(dataTransfer.files || []).map((file) => {
      const rel = (file as File & { webkitRelativePath?: string }).webkitRelativePath || '';
      return { file, folderPath: extractFolderPathFromRelative(rel) };
    });
  }

  const collected: IncomingSourceFile[] = [];

  async function readEntry(entry: FileSystemEntry, parentPath: string): Promise<void> {
    if (isIgnoredSystemFile(entry.fullPath || entry.name)) return;

    if (entry.isFile) {
      const fileEntry = entry as FileSystemFileEntry;
      await new Promise<void>((resolve) => {
        fileEntry.file(
          (file) => {
            collected.push({ file, folderPath: parentPath });
            resolve();
          },
          () => resolve(),
        );
      });
    } else if (entry.isDirectory) {
      const dirEntry = entry as FileSystemDirectoryEntry;
      const reader = dirEntry.createReader();
      const nextPath = parentPath ? `${parentPath} / ${entry.name}` : entry.name;

      // Chromium returns at most 100 entries per readEntries() call; loop until empty
      while (true) {
        const batch = await new Promise<FileSystemEntry[]>((resolve) => {
          reader.readEntries(
            (res) => resolve(res),
            () => resolve([]),
          );
        });
        if (!batch.length) break;
        for (const child of batch) {
          await readEntry(child, nextPath);
        }
      }
    }
  }

  for (const entry of entries) {
    await readEntry(entry, '');
  }

  return collected;
}

/**
 * Expand a mix of regular files, folder uploads, and ZIP archives into indexable PDF/image files.
 */
export async function expandIncomingSourceFiles(
  inputs: FileList | File[] | IncomingSourceFile[],
): Promise<{ files: Array<{ file: File; folderPath: string }>; skippedCount: number }> {
  const normalized: IncomingSourceFile[] =
    inputs instanceof FileList
      ? Array.from(inputs).map((file) => ({
          file,
          folderPath: extractFolderPathFromRelative(
            (file as File & { webkitRelativePath?: string }).webkitRelativePath || '',
          ),
        }))
      : Array.from<File | IncomingSourceFile>(inputs).map((item) => {
          if (item instanceof File) {
            return {
              file: item,
              folderPath: extractFolderPathFromRelative(
                (item as File & { webkitRelativePath?: string }).webkitRelativePath || '',
              ),
            };
          }
          return item;
        });

  const expanded: Array<{ file: File; folderPath: string }> = [];
  let skippedCount = 0;

  for (const item of normalized) {
    const { file } = item;
    const folderPath = item.folderPath || '';
    if (isIgnoredSystemFile(file.name)) continue;

    if (isZipFile(file)) {
      const zipLabel = file.name.replace(/\.zip$/i, '');
      const unpacked = await unpackZipEntries(file, zipLabel, folderPath, 0);
      expanded.push(...unpacked.files);
      skippedCount += unpacked.skippedCount;
      continue;
    }

    const mime = guessMimeType(file.name, file.type);
    if (!mime) {
      skippedCount += 1;
      continue;
    }

    const typedFile =
      file.type === mime ? file : new File([file], file.name, { type: mime, lastModified: file.lastModified });
    expanded.push({ file: typedFile, folderPath });
  }

  return { files: expanded, skippedCount };
}

export async function indexUploadedFile(
  moduleId: ModuleId,
  file: File,
  onProgress?: (page: number, total: number) => void,
  folderPath?: string,
): Promise<LocalSourceRecord> {
  const mime = guessMimeType(file.name, file.type);
  if (!mime) {
    throw new Error(`Dateityp nicht unterstützt: ${file.name} (bitte PDF, Bild, Ordner oder ZIP wählen).`);
  }
  const isPdf = mime === 'application/pdf';

  let pageCount = 1;
  let pagesText: string[] = [];

  if (isPdf) {
    const parsed = await parsePdfFile(file, onProgress);
    pageCount = parsed.pageCount;
    pagesText = parsed.pagesText;
  } else {
    // For uploaded diagram images, index filename + folder words as searchable text
    const baseName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
    pagesText = [[folderPath, baseName].filter(Boolean).join(' ')];
    onProgress?.(1, 1);
  }

  const cleanKeywords = (folderPath || '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s*\/\s*/g, ', ')
    .trim();

  const record: LocalSourceRecord = {
    id: `src_${moduleId}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    moduleId,
    name: buildDisplayName(file.name, folderPath),
    mimeType: mime,
    sizeBytes: file.size,
    pageCount,
    addedAt: Date.now(),
    keywords: cleanKeywords,
    pagesText,
    blob: file,
  };

  await saveSourceRecord(record);
  return record;
}

function extractQueryUnits(query: string, suggestedTerms: string[]): {
  codes: string[];
  phrases: string[];
  words: string[];
} {
  const combinedInput = [query, ...suggestedTerms].filter(Boolean).join(' · ');
  const codeSet = new Set<string>();
  const codeMatches = combinedInput.match(/\bF\d{2}(?:\.\d{1,2})?\b/gi) ?? [];
  for (const c of codeMatches) {
    codeSet.add(c.toLowerCase());
    if (c.includes('.')) {
      codeSet.add(c.split('.')[0].toLowerCase());
    }
  }

  const phraseSet = new Set<string>();
  const candidates = [query, ...suggestedTerms];
  for (const raw of candidates) {
    const clean = normalizeForSearch(raw);
    if (clean.length >= 4 && clean.length <= 64) {
      phraseSet.add(clean);
    }
  }

  const wordSet = new Set<string>();
  const normAll = normalizeForSearch(combinedInput);
  const rawTokens = normAll.split(/[^a-z0-9äöü]+/i);
  for (const tok of rawTokens) {
    if (tok.length < 3) continue;
    if (GERMAN_STOPWORDS.has(tok)) continue;
    if (/^\d+$/.test(tok)) continue;
    wordSet.add(tok);
  }

  return {
    codes: Array.from(codeSet),
    phrases: Array.from(phraseSet),
    words: Array.from(wordSet).slice(0, 18),
  };
}

function buildExcerpt(rawPageText: string, matchedTerms: string[]): string {
  const clean = rawPageText.replace(/\s+/g, ' ').trim();
  if (!clean) return 'Grafik- oder Scan-Seite (kein durchsuchbarer Text erkannt).';
  const lower = normalizeForSearch(clean);

  let hitIdx = -1;
  for (const term of matchedTerms) {
    const idx = lower.indexOf(normalizeForSearch(term));
    if (idx !== -1) {
      hitIdx = idx;
      break;
    }
  }

  if (hitIdx === -1) {
    return clean.length > 165 ? `${clean.slice(0, 162)}…` : clean;
  }

  const start = Math.max(0, hitIdx - 55);
  const end = Math.min(clean.length, hitIdx + 120);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return `${prefix}${clean.slice(start, end).trim()}${suffix}`;
}

export function searchModuleSources(
  sources: LocalSourceMeta[],
  query: string,
  suggestedTerms: string[] = [],
  maxHits = 30,
): SourceSearchHit[] {
  if (!sources.length) return [];

  const trimmedQuery = query.trim();
  const { codes, phrases, words } = extractQueryUnits(trimmedQuery, suggestedTerms);

  // If no search query at all, return page 1 of each source so user can immediately browse
  if (!codes.length && !phrases.length && !words.length) {
    return sources.map((src) => ({
      sourceId: src.id,
      sourceName: src.name,
      mimeType: src.mimeType,
      pageNumber: 1,
      pageCount: src.pageCount,
      score: 1,
      matchedTerms: [],
      excerpt: buildExcerpt(src.pagesText[0] || src.keywords || src.name, []),
    }));
  }

  const hits: SourceSearchHit[] = [];

  for (const src of sources) {
    const fileMetaNorm = normalizeForSearch(`${src.name.replace(/\.[^.]+$/, '')} ${src.keywords}`);

    for (let i = 0; i < src.pagesText.length; i++) {
      const rawPage = src.pagesText[i] || '';
      const pageNorm = normalizeForSearch(rawPage);
      const searchable = i === 0 || src.pageCount === 1 ? `${pageNorm} ${fileMetaNorm}` : pageNorm;
      if (!searchable) continue;

      let score = 0;
      const matched = new Set<string>();

      // 1. Exact ICD-10 / clinical codes
      for (const code of codes) {
        if (searchable.includes(code)) {
          score += code.includes('.') ? 70 : 42;
          matched.add(code.toUpperCase());
        }
      }

      // 2. Full phrase hits (user's exact typed query gets highest priority)
      for (const phrase of phrases) {
        if (phrase.length < 4) continue;
        if (searchable.includes(phrase)) {
          const isDirectQuery = normalizeForSearch(trimmedQuery) === phrase;
          score += isDirectQuery ? 65 : 38;
          matched.add(phrase);
        }
      }

      // 3. Individual specific domain words
      let wordHits = 0;
      for (const w of words) {
        if (searchable.includes(w)) {
          const weight = w.length >= 10 ? 18 : w.length >= 6 ? 12 : 7;
          score += weight;
          wordHits += 1;
          matched.add(w);
        } else if (w.length >= 8) {
          // Mild German compound/stem prefix match (e.g. "ideenflüchtig" <-> "ideenflucht")
          const stem = w.slice(0, Math.max(6, w.length - 3));
          if (searchable.includes(stem)) {
            score += 6;
            wordHits += 1;
            matched.add(stem);
          }
        }
      }

      // Bonus for multiple distinct keywords co-occurring on the same slide/page
      if (wordHits >= 2) {
        score += Math.min(25, (wordHits - 1) * 7);
      }

      // Subtle boost if filename/keywords also match
      if (fileMetaNorm && score > 0) {
        for (const w of words) {
          if (fileMetaNorm.includes(w)) {
            score += 4;
            break;
          }
        }
      }

      if (score > 0) {
        const matchedList = Array.from(matched).slice(0, 8);
        hits.push({
          sourceId: src.id,
          sourceName: src.name,
          mimeType: src.mimeType,
          pageNumber: i + 1,
          pageCount: src.pageCount,
          score,
          matchedTerms: matchedList,
          excerpt: buildExcerpt(rawPage || src.keywords || src.name, matchedList),
        });
      }
    }
  }

  hits.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.pageNumber - b.pageNumber;
  });

  return hits.slice(0, maxHits);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(kb < 10 ? 1 : 0)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}
