import JSZip from 'jszip';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { ModuleId } from '../types/platform';

// Configure local bundled PDF.js worker (zero CDN dependency, works offline)
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export { pdfjsLib };

export type SourceOriginType = 'skript' | 'lehrbuch';
export type SourceRotation = 0 | 90 | 180 | 270;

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
  pagesHasGraphic?: boolean[];
  sourceRole?: SourceOriginType;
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
  sourceOrigin: SourceOriginType;
  isGraphic: boolean;
  priorityTier: 1 | 2 | 3; // 3 = Skript Grafik, 2 = Skript Text, 1 = Lehrbuch
  matchedTerms: string[];
  excerpt: string;
}

const ROTATION_STORAGE_KEY = 'psychdle_source_rotations_v1';

function normalizeRotation(deg: number): SourceRotation {
  const mod = ((Math.round(deg / 90) * 90) % 360 + 360) % 360;
  if (mod === 90 || mod === 180 || mod === 270) return mod;
  return 0;
}

function makeRotationKey(sourceId: string, pageNumber: number): string {
  return `${sourceId}::p${Math.max(1, Math.floor(pageNumber))}`;
}

export function loadAllSourceRotations(): Record<string, SourceRotation> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(ROTATION_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, SourceRotation> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number') {
        const norm = normalizeRotation(v);
        if (norm !== 0) out[k] = norm;
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function getPageRotation(sourceId: string, pageNumber: number): SourceRotation {
  const all = loadAllSourceRotations();
  return all[makeRotationKey(sourceId, pageNumber)] ?? 0;
}

export function setPageRotation(
  sourceId: string,
  pageNumber: number,
  rotation: number,
): SourceRotation {
  const norm = normalizeRotation(rotation);
  if (typeof window === 'undefined') return norm;
  try {
    const all = loadAllSourceRotations();
    const key = makeRotationKey(sourceId, pageNumber);
    if (norm === 0) {
      delete all[key];
    } else {
      all[key] = norm;
    }
    window.localStorage.setItem(ROTATION_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota errors
  }
  return norm;
}

export function clearSourceRotations(sourceId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const all = loadAllSourceRotations();
    const prefix = `${sourceId}::`;
    let changed = false;
    for (const k of Object.keys(all)) {
      if (k.startsWith(prefix)) {
        delete all[k];
        changed = true;
      }
    }
    if (changed) {
      window.localStorage.setItem(ROTATION_STORAGE_KEY, JSON.stringify(all));
    }
  } catch {
    // Ignore storage errors
  }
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
  clearSourceRotations(id);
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

export async function updateSourceRoleRecord(
  id: string,
  sourceRole: SourceOriginType,
): Promise<LocalSourceMeta | null> {
  const existing = await getSourceRecord(id);
  if (!existing) return null;
  const updated: LocalSourceRecord = { ...existing, sourceRole };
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
 * Extract clean PDF text and embedded-graphic flags per page using PDF.js.
 */
export async function parsePdfFile(
  file: File,
  onProgress?: (page: number, total: number) => void,
): Promise<{ pageCount: number; pagesText: string[]; pagesHasGraphic: boolean[] }> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  const pageCount = pdf.numPages;
  const pagesText: string[] = [];
  const pagesHasGraphic: boolean[] = [];

  const IMAGE_OPS = new Set<number>(
    [
      pdfjsLib.OPS?.paintImageXObject,
      pdfjsLib.OPS?.paintInlineImageXObject,
      pdfjsLib.OPS?.paintImageMaskXObject,
      pdfjsLib.OPS?.paintImageXObjectRepeat,
    ].filter((op): op is number => typeof op === 'number'),
  );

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

      const cleanedText = pageStr.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
      pagesText.push(cleanedText);

      // Detect embedded images/diagrams on this page (ignoring pure small header logos via count/context)
      let hasGraphic = false;
      try {
        const opList = await page.getOperatorList();
        let imgCount = 0;
        for (let idx = 0; idx < opList.fnArray.length; idx++) {
          if (IMAGE_OPS.has(opList.fnArray[idx])) {
            imgCount += 1;
            if (imgCount >= 2) break;
          }
        }
        // Single tiny ZHAW logo on every slide shouldn't turn text-heavy slides into graphics;
        // 2+ images OR 1 image on a compact/visual slide (< 85 words) strongly signals a real graphic/diagram.
        const wordCount = cleanedText.split(/\s+/).filter(Boolean).length;
        hasGraphic = imgCount >= 2 || (imgCount === 1 && wordCount < 85);
      } catch {
        hasGraphic = false;
      }
      pagesHasGraphic.push(hasGraphic);
    }
  } finally {
    await loadingTask.destroy();
  }

  return { pageCount, pagesText, pagesHasGraphic };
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
  const isFileListLike = (value: unknown): value is FileList =>
    Boolean(
      value &&
        typeof value === 'object' &&
        typeof (value as FileList).item === 'function' &&
        typeof (value as FileList).length === 'number',
    );

  const isFileLike = (value: unknown): value is File =>
    Boolean(
      value &&
        typeof value === 'object' &&
        typeof (value as File).name === 'string' &&
        typeof (value as File).arrayBuffer === 'function' &&
        !('file' in value),
    );

  const normalized: IncomingSourceFile[] = isFileListLike(inputs)
    ? Array.from(inputs).map((file) => ({
        file,
        folderPath: extractFolderPathFromRelative(
          (file as File & { webkitRelativePath?: string }).webkitRelativePath || '',
        ),
      }))
    : Array.from<File | IncomingSourceFile>(inputs).map((item) => {
        if (isFileLike(item)) {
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
  let pagesHasGraphic: boolean[] = [];

  if (isPdf) {
    const parsed = await parsePdfFile(file, onProgress);
    pageCount = parsed.pageCount;
    pagesText = parsed.pagesText;
    pagesHasGraphic = parsed.pagesHasGraphic;
  } else {
    // For uploaded diagram images, index filename + folder words as searchable text
    const baseName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
    pagesText = [[folderPath, baseName].filter(Boolean).join(' ')];
    pagesHasGraphic = [true];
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
    pagesHasGraphic,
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
    if (tok === 'ps') {
      wordSet.add('persönlichkeitsstörung');
      continue;
    }
    if (tok === 'bps') {
      wordSet.add('borderline');
      wordSet.add('persönlichkeitsstörung');
      continue;
    }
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

const EXPLICIT_SKRIPT_PATTERN =
  /\b(skript|script|vorlesung|vl\d*|folien|slides?|handout|zusammenfassung|summary|zhaw|seminar|kursunterlagen|pruefung|prüfung|mindmap|grafik|abbildung|diagramm|schema|kachel|uebung|übung)\b/i;

const EXPLICIT_LEHRBUCH_PATTERN =
  /\b(lehrbuch|fachbuch|handbuch|kompendium|manual|buch|book|textbook|reader|auflage|isbn|springer|hogrefe|beltz|kohlhammer|thieme|elsevier|utb|verlag|wittchen|hoyer|comer|myers|zimbardo|gerrig|dilling|mombour|amdp[-\s]*manual|icd[-\s]*10[-\s]*gm|dsm[-\s]*5|margraf|schneider|linden|hautzinger|berking|rief|perrez|baumann|kriz|schlippe|schweitzer)\b/i;

const GRAPHIC_TEXT_CUE_PATTERN =
  /\b(abbildung|abb\.?\s*\d+|grafik|schaubild|diagramm|schema|übersichtsgrafik|flussdiagramm|kreislauf|teufelskreis|strukturmodell|organigramm|tafel\s*\d+|modell\s+(?:nach|von))\b/i;

const NON_GRAPHIC_INDEX_PAGE_PATTERN =
  /^\s*(inhaltsverzeichnis|inhalt|gliederung|agenda|literatur|literaturverzeichnis|quellen|quellenverzeichnis|referenzen|bibliografie|abbildungsverzeichnis|videoverzeichnis)\b/i;

/**
 * Classifies whether a source is course script/slides ('skript') or textbook ('lehrbuch').
 * Respects an explicit user override (sourceRole) first.
 */
export function classifySourceOrigin(src: LocalSourceMeta): SourceOriginType {
  if (src.sourceRole === 'skript' || src.sourceRole === 'lehrbuch') {
    return src.sourceRole;
  }

  const metaText = normalizeForSearch(`${src.name.replace(/\.[^.]+$/, '')} ${src.keywords}`);
  const hasExplicitSkript = EXPLICIT_SKRIPT_PATTERN.test(metaText);
  const hasExplicitLehrbuch = EXPLICIT_LEHRBUCH_PATTERN.test(metaText);

  // Explicit Skript/Vorlesung/Folien always wins unless it is clearly a textbook manual
  if (hasExplicitLehrbuch && !hasExplicitSkript) {
    return 'lehrbuch';
  }
  if (hasExplicitSkript) {
    return 'skript';
  }

  // Standalone images are treated as course/script visual diagrams
  if (!src.mimeType.includes('pdf')) {
    return 'skript';
  }

  // Check front-matter pages (1–3) for publisher / ISBN / textbook signals
  const frontMatter = normalizeForSearch((src.pagesText || []).slice(0, 3).join(' '));
  const frontHasZhawOrVl = /\b(zhaw|vorlesung|skript|folien|frühlingssemester|herbstsemester|departement\s+angewandte\s+psychologie)\b/i.test(
    frontMatter,
  );
  if (frontHasZhawOrVl) {
    return 'skript';
  }

  const frontHasBookSignals =
    /\b(isbn|auflage|springer[-\s]*verlag|hogrefe|beltz|kohlhammer|thieme|elsevier|lehrbuch|bibliografische\s+information)\b/i.test(
      frontMatter,
    );
  if (frontHasBookSignals && src.pageCount >= 25) {
    return 'lehrbuch';
  }

  // Very long PDFs (>= 160 pages) without script cues are typically textbooks
  if (src.pageCount >= 160) {
    return 'lehrbuch';
  }

  return 'skript';
}

/**
 * Detects whether a given page is a graphic/diagram page (standalone image, PDF with embedded diagram,
 * figure-labeled slide, or visual scan page). Cover, TOC, and bibliography pages are never prioritized as graphics.
 */
export function isGraphicPage(src: LocalSourceMeta, pageIndex: number): boolean {
  if (!src.mimeType.includes('pdf')) {
    return true;
  }

  const rawPage = (src.pagesText[pageIndex] || '').trim();
  const normPage = normalizeForSearch(rawPage);
  const wordCount = normPage ? normPage.split(/\s+/).filter(Boolean).length : 0;

  if (NON_GRAPHIC_INDEX_PAGE_PATTERN.test(normPage)) {
    return false;
  }

  // Skip title/cover slide on page 1 unless it explicitly contains a figure/diagram cue
  if (pageIndex === 0 && src.pageCount > 1 && !GRAPHIC_TEXT_CUE_PATTERN.test(normPage)) {
    return false;
  }

  // Pure image/scan slide inside a PDF (0 words)
  if (wordCount === 0) {
    return true;
  }

  // Indexed PDF operator list flagged embedded graphic/image on this page
  if (src.pagesHasGraphic?.[pageIndex]) {
    return true;
  }

  // Explicit figure / diagram cue on page
  if (GRAPHIC_TEXT_CUE_PATTERN.test(normPage)) {
    return true;
  }

  // Sparse non-cover slide (e.g. slide heading + visual graphic/diagram with < 22 words)
  if (pageIndex > 0 && wordCount > 0 && wordCount <= 22 && !/\b(pause|fragen\?|danke|vielen\s+dank)\b/i.test(normPage)) {
    return true;
  }

  return false;
}

/**
 * Strict priority tier for displaying Originalquellen:
 *   3 = Grafiken im Skript (highest priority)
 *   2 = Text/Folien im Skript
 *   1 = Lehrbuch / Fachbuch
 */
export function getSourcePriorityTier(
  src: LocalSourceMeta,
  pageIndex = 0,
): { origin: SourceOriginType; isGraphic: boolean; priorityTier: 1 | 2 | 3; tierLabel: string } {
  const origin = classifySourceOrigin(src);
  const isGraphic = isGraphicPage(src, pageIndex);
  if (origin === 'skript' && isGraphic) {
    return { origin, isGraphic: true, priorityTier: 3, tierLabel: 'Skript · Grafik' };
  }
  if (origin === 'skript') {
    return { origin, isGraphic: false, priorityTier: 2, tierLabel: 'Skript' };
  }
  return { origin, isGraphic, priorityTier: 1, tierLabel: 'Lehrbuch' };
}

export function sortSourcesByPriority(sources: LocalSourceMeta[]): LocalSourceMeta[] {
  return [...sources].sort((a, b) => {
    const aOrigin = classifySourceOrigin(a);
    const bOrigin = classifySourceOrigin(b);
    if (aOrigin !== bOrigin) {
      return aOrigin === 'skript' ? -1 : 1;
    }
    const aImg = !a.mimeType.includes('pdf');
    const bImg = !b.mimeType.includes('pdf');
    if (aImg !== bImg) {
      return aImg ? -1 : 1;
    }
    return b.addedAt - a.addedAt;
  });
}

export interface SourcePageTarget {
  skriptNum?: number | null;
  pageStart?: number | null;
  pageEnd?: number | null;
  fileHint?: string | null;
  expectedPageCount?: number | null;
}

function normalizeFileStem(raw: string): string {
  return normalizeForSearch(raw.replace(/\.[^.]+$/, ''))
    .replace(/[^a-z0-9äöü]+/g, ' ')
    .trim();
}

/**
 * Resolves the exact uploaded PDF corresponding to a specific course script (e.g. Skript 1 / KP1_Vorlesungstermin1_Voll.pdf)
 * so "Originalfolie" / "Im Skript nachschlagen" jumps directly to the exact cited slide page.
 */
export function findMatchingScriptSource(
  sources: LocalSourceMeta[],
  target: SourcePageTarget | null | undefined,
  hintTerms: string[] = [],
): LocalSourceMeta | null {
  if (!sources.length || !target) return null;
  const pdfSources = sources.filter((s) => s.mimeType.includes('pdf'));
  const pool = pdfSources.length ? pdfSources : sources;

  const targetNum =
    typeof target.skriptNum === 'number' && Number.isFinite(target.skriptNum) && target.skriptNum > 0
      ? Math.floor(target.skriptNum)
      : null;
  const targetPage =
    typeof target.pageStart === 'number' && Number.isFinite(target.pageStart) && target.pageStart > 0
      ? Math.floor(target.pageStart)
      : null;
  const expectedPages =
    typeof target.expectedPageCount === 'number' &&
    Number.isFinite(target.expectedPageCount) &&
    target.expectedPageCount > 0
      ? Math.floor(target.expectedPageCount)
      : null;
  const hintStem = target.fileHint ? normalizeFileStem(target.fileHint) : '';
  const hintCompact = hintStem.replace(/\s+/g, '');

  const normTerms = hintTerms
    .map((t) => normalizeForSearch(t))
    .filter((t) => t.length >= 4)
    .slice(0, 6);

  let best: LocalSourceMeta | null = null;
  let bestScore = 0;

  for (const src of pool) {
    let score = 0;
    const baseName = src.name.split('/').pop() || src.name;
    const stem = normalizeFileStem(src.name);
    const compact = stem.replace(/\s+/g, '');
    const baseStem = normalizeFileStem(baseName);
    const baseCompact = baseStem.replace(/\s+/g, '');
    const metaCombined = `${stem} ${normalizeForSearch(src.keywords || '')}`.trim();
    const frontMatter = normalizeForSearch((src.pagesText || []).slice(0, 3).join(' '));

    // 1. Exact or near-exact filename match against known script fileHint (supports folder prefixes like "Teil 1 / ...")
    if (hintCompact && (compact || baseCompact)) {
      if (baseCompact === hintCompact || compact === hintCompact) {
        score += 280;
      } else if (
        (baseCompact && (baseCompact.includes(hintCompact) || hintCompact.includes(baseCompact))) ||
        (compact && (compact.includes(hintCompact) || hintCompact.includes(compact)))
      ) {
        score += 185;
      }
    }

    // 2. Explicit script / Vorlesungstermin / Termin / VL number detection
    if (targetNum !== null) {
      const explicitNumMatches = Array.from(
        metaCombined.matchAll(
          /\b(?:kp\s*1[\s_-]*)?(?:vorlesungstermin|vorlesung|termin|skript|script|vl|teil|einheit|woche)[\s._-]*0?(\d{1,2})\b/gi,
        ),
      ).map((m) => Number(m[1]));

      // Also catch compact tokens like "vorlesungstermin1", "skript1", "vl1"
      const compactNumMatches = Array.from(
        compact.matchAll(/(?:vorlesungstermin|vorlesung|termin|skript|script|vl|teil)0?(\d{1,2})(?!\d)/gi),
      ).map((m) => Number(m[1]));

      const allNamedNums = Array.from(new Set([...explicitNumMatches, ...compactNumMatches]));
      if (allNamedNums.length > 0) {
        if (allNamedNums.includes(targetNum)) {
          score += 165;
        } else {
          // Explicitly names a different script number -> disqualify strongly
          score -= 500;
        }
      } else {
        // Fallback: leading index like "01_Grundlagen.pdf" or "1 - Einführung.pdf"
        const leadMatch = src.name.trim().match(/^0?(\d{1,2})(?:[\s._-]|$)/);
        if (leadMatch) {
          const leadNum = Number(leadMatch[1]);
          if (leadNum === targetNum) {
            score += 75;
          } else if (leadNum >= 1 && leadNum <= 12) {
            score -= 220;
          }
        }
      }

      // Check front-matter slides (pages 1–3) for explicit Vorlesungstermin / Termin / Skript number
      if (frontMatter) {
        const frontMatches = Array.from(
          frontMatter.matchAll(
            /\b(?:vorlesungstermin|termin|skript|vorlesung|teil)\s*0?(\d{1,2})\b/gi,
          ),
        ).map((m) => Number(m[1]));
        if (frontMatches.includes(targetNum)) {
          score += 80;
        } else if (frontMatches.length > 0 && score <= 0) {
          score -= 120;
        }
      }
    }

    // 3. Page count consistency check
    if (expectedPages !== null && src.pageCount > 0) {
      const diff = Math.abs(src.pageCount - expectedPages);
      if (diff === 0) score += 45;
      else if (diff <= 2) score += 20;
    }

    if (targetPage !== null && src.pageCount > 0) {
      if (src.pageCount < targetPage) {
        score -= 140;
      } else {
        score += 10;
      }
    }

    // 4. Tie-breaker: check whether the target page (or ±2 neighbor pages) actually contains our topic terms
    if (score > 0 && targetPage !== null && src.pagesText.length > 0 && normTerms.length > 0) {
      const idx = Math.min(src.pagesText.length - 1, Math.max(0, targetPage - 1));
      const windowText = normalizeForSearch(
        src.pagesText.slice(Math.max(0, idx - 1), Math.min(src.pagesText.length, idx + 3)).join(' '),
      );
      let termHits = 0;
      for (const t of normTerms) {
        if (windowText.includes(t)) termHits += 1;
      }
      if (termHits > 0) {
        score += Math.min(35, termHits * 12);
      }
    }

    // 5. Subtle preference for course scripts over textbooks
    if (score > 0 && classifySourceOrigin(src) === 'skript') {
      score += 8;
    }

    if (score > bestScore) {
      bestScore = score;
      best = src;
    }
  }

  return bestScore > 0 ? best : null;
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

  // If no search query at all, return page 1 of each source sorted by Skript-Grafik > Skript > Lehrbuch
  if (!codes.length && !phrases.length && !words.length) {
    return sortSourcesByPriority(sources).map((src) => {
      const tier = getSourcePriorityTier(src, 0);
      return {
        sourceId: src.id,
        sourceName: src.name,
        mimeType: src.mimeType,
        pageNumber: 1,
        pageCount: src.pageCount,
        score: 1,
        sourceOrigin: tier.origin,
        isGraphic: tier.isGraphic,
        priorityTier: tier.priorityTier,
        matchedTerms: [],
        excerpt: buildExcerpt(src.pagesText[0] || src.keywords || src.name, []),
      };
    });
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
        const tier = getSourcePriorityTier(src, i);
        const matchedList = Array.from(matched).slice(0, 8);
        hits.push({
          sourceId: src.id,
          sourceName: src.name,
          mimeType: src.mimeType,
          pageNumber: i + 1,
          pageCount: src.pageCount,
          score,
          sourceOrigin: tier.origin,
          isGraphic: tier.isGraphic,
          priorityTier: tier.priorityTier,
          matchedTerms: matchedList,
          excerpt: buildExcerpt(rawPage || src.keywords || src.name, matchedList),
        });
      }
    }
  }

  // Strict priority rule:
  // 1. Skript ALWAYS has precedence over Lehrbuch
  // 2. Within Skript, graphics/diagrams ALWAYS have precedence over text-only pages
  // 3. Within the same tier, sort by match relevance score, then page number
  hits.sort((a, b) => {
    if (b.priorityTier !== a.priorityTier) return b.priorityTier - a.priorityTier;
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
