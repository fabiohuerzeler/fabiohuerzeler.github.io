import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

const ALLOWED_MODULES = new Set([
  'amdpdle',
  'icddle',
  'kvtdle',
  'freuddle',
  'humandle',
  'systemdle',
]);

const SAFE_SOURCE_ID_RE = /^[a-zA-Z0-9_-]{1,120}$/;

const BASE_DIR = path.resolve(process.cwd(), '.private-admin-sources');
const INDEX_FILE = path.resolve(BASE_DIR, 'index.json');

interface FirebaseConfigSubset {
  projectId?: string;
}

function loadProjectId(): string {
  try {
    const raw = fs.readFileSync(path.resolve(process.cwd(), 'firebase-applet-config.json'), 'utf8');
    const parsed = JSON.parse(raw) as FirebaseConfigSubset;
    if (typeof parsed.projectId === 'string' && parsed.projectId.trim()) {
      return parsed.projectId.trim();
    }
  } catch {
    // Fallback below
  }
  return '';
}

const FIREBASE_PROJECT_ID = loadProjectId();
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'fabio.huerzeler@gmail.com').trim().toLowerCase();

interface CertCache {
  certs: Record<string, string>;
  expiresAt: number;
}

let certCache: CertCache | null = null;

async function fetchGoogleCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && certCache && certCache.expiresAt > now) {
    return certCache.certs;
  }

  const res = await fetch(FIREBASE_CERTS_URL, { method: 'GET' });
  if (!res.ok) {
    throw new Error(`Failed to fetch Firebase public certificates (${res.status})`);
  }

  const certs = (await res.json()) as Record<string, string>;
  const cc = res.headers.get('cache-control') || '';
  const maxAgeMatch = cc.match(/max-age=(\d+)/i);
  const maxAgeSec = maxAgeMatch ? Math.min(86400, Math.max(60, Number(maxAgeMatch[1]))) : 3600;

  certCache = {
    certs,
    expiresAt: now + maxAgeSec * 1000,
  };
  return certs;
}

function decodeBase64UrlJson(segment: string): Record<string, unknown> | null {
  try {
    const raw = Buffer.from(segment, 'base64url').toString('utf8');
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export type AdminAuthResult =
  | { ok: true; uid: string; email: string }
  | { ok: false; status: 401 | 403; error: string };

/**
 * Cryptographically verifies a Firebase Auth ID Token (RS256 against Google's
 * official securetoken X.509 certificates) and requires verified Admin email.
 */
export async function verifyAdminFirebaseToken(
  authorizationHeader: string | undefined,
): Promise<AdminAuthResult> {
  if (!FIREBASE_PROJECT_ID) {
    return { ok: false, status: 403, error: 'Firebase-Projektkonfiguration fehlt.' };
  }

  const rawAuth = typeof authorizationHeader === 'string' ? authorizationHeader.trim() : '';
  if (!rawAuth.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Authentifizierung erforderlich.' };
  }

  const token = rawAuth.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 3) {
    return { ok: false, status: 401, error: 'Ungültiges Token-Format.' };
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = decodeBase64UrlJson(headerB64);
  const payload = decodeBase64UrlJson(payloadB64);

  if (!header || !payload) {
    return { ok: false, status: 401, error: 'Token konnte nicht gelesen werden.' };
  }

  const alg = header.alg;
  const kid = header.kid;
  if (alg !== 'RS256' || typeof kid !== 'string' || !kid) {
    return { ok: false, status: 401, error: 'Ungültiger Token-Algorithmus.' };
  }

  let certs: Record<string, string>;
  try {
    certs = await fetchGoogleCerts(false);
    if (!certs[kid]) {
      certs = await fetchGoogleCerts(true);
    }
  } catch {
    return { ok: false, status: 401, error: 'Signaturzertifikate konnten nicht geladen werden.' };
  }

  const pem = certs[kid];
  if (!pem) {
    return { ok: false, status: 401, error: 'Unbekannter Signaturschlüssel.' };
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();

  let signatureValid = false;
  try {
    const sigBuf = Buffer.from(signatureB64, 'base64url');
    signatureValid = verifier.verify(pem, sigBuf);
  } catch {
    signatureValid = false;
  }

  if (!signatureValid) {
    return { ok: false, status: 401, error: 'Ungültige Token-Signatur.' };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIssuer = `https://securetoken.google.com/${FIREBASE_PROJECT_ID}`;
  const aud = payload.aud;
  const iss = payload.iss;
  const sub = payload.sub;
  const exp = payload.exp;
  const iat = payload.iat;
  const authTime = payload.auth_time;

  if (
    aud !== FIREBASE_PROJECT_ID ||
    iss !== expectedIssuer ||
    typeof sub !== 'string' ||
    sub.length === 0 ||
    sub.length > 128 ||
    typeof exp !== 'number' ||
    exp <= nowSec ||
    typeof iat !== 'number' ||
    iat > nowSec + 300 ||
    (typeof authTime === 'number' && authTime > nowSec + 300)
  ) {
    return { ok: false, status: 401, error: 'Token ist abgelaufen oder ungültig.' };
  }

  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const emailVerified = payload.email_verified === true;

  if (!emailVerified || email !== ADMIN_EMAIL) {
    return { ok: false, status: 403, error: 'Nur der verifizierte Admin-Account hat Zugriff.' };
  }

  return { ok: true, uid: sub, email };
}

export interface AdminSyncedSourceInput {
  id: string;
  moduleId: string;
  name: string;
  mimeType: string;
  sizeBytes: number;
  pageCount: number;
  addedAt: number;
  keywords: string;
  sourceRole?: 'skript' | 'lehrbuch';
  pagesText: string[];
}

export interface AdminSyncedSourceMeta {
  id: string;
  moduleId: string;
  name: string;
  mimeType: string;
  sizeBytes: number;
  pageCount: number;
  addedAt: number;
  keywords: string;
  sourceRole: 'skript' | 'lehrbuch';
  syncedAt: number;
}

export interface AdminSyncedSourceRecord extends AdminSyncedSourceMeta {
  pagesText: string[];
}

function ensureSafeModuleId(moduleId: unknown): string | null {
  if (typeof moduleId !== 'string') return null;
  const clean = moduleId.trim().toLowerCase();
  return ALLOWED_MODULES.has(clean) ? clean : null;
}

function ensureSafeSourceId(sourceId: unknown): string | null {
  if (typeof sourceId !== 'string') return null;
  const clean = sourceId.trim();
  return SAFE_SOURCE_ID_RE.test(clean) ? clean : null;
}

function resolveSafeSourcePath(moduleId: string, sourceId: string): string {
  const safeMod = ensureSafeModuleId(moduleId);
  const safeId = ensureSafeSourceId(sourceId);
  if (!safeMod || !safeId) {
    throw new Error('Ungültige Modul- oder Quellen-ID.');
  }
  const modDir = path.resolve(BASE_DIR, safeMod);
  if (!modDir.startsWith(BASE_DIR + path.sep)) {
    throw new Error('Ungültiger Zielpfad.');
  }
  const filePath = path.resolve(modDir, `${safeId}.json`);
  if (!filePath.startsWith(modDir + path.sep)) {
    throw new Error('Ungültiger Dateipfad.');
  }
  return filePath;
}

function ensureBaseDir(): void {
  fs.mkdirSync(BASE_DIR, { recursive: true, mode: 0o700 });
}

function writeJsonAtomic(filePath: string, data: unknown): void {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const tmpPath = `${filePath}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmpPath, filePath);
}

function rebuildIndex(): AdminSyncedSourceMeta[] {
  ensureBaseDir();
  const items: AdminSyncedSourceMeta[] = [];

  for (const mod of ALLOWED_MODULES) {
    const modDir = path.resolve(BASE_DIR, mod);
    if (!modDir.startsWith(BASE_DIR + path.sep) || !fs.existsSync(modDir)) continue;
    const files = fs.readdirSync(modDir);
    for (const file of files) {
      if (!file.endsWith('.json')) continue;
      const fullPath = path.resolve(modDir, file);
      if (!fullPath.startsWith(modDir + path.sep)) continue;
      try {
        const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf8')) as Partial<AdminSyncedSourceRecord>;
        if (!parsed || typeof parsed.id !== 'string' || typeof parsed.moduleId !== 'string') {
          continue;
        }
        items.push({
          id: parsed.id,
          moduleId: parsed.moduleId,
          name: typeof parsed.name === 'string' ? parsed.name : file,
          mimeType: typeof parsed.mimeType === 'string' ? parsed.mimeType : 'application/pdf',
          sizeBytes: typeof parsed.sizeBytes === 'number' ? parsed.sizeBytes : 0,
          pageCount: typeof parsed.pageCount === 'number' ? parsed.pageCount : 1,
          addedAt: typeof parsed.addedAt === 'number' ? parsed.addedAt : 0,
          keywords: typeof parsed.keywords === 'string' ? parsed.keywords : '',
          sourceRole: parsed.sourceRole === 'lehrbuch' ? 'lehrbuch' : 'skript',
          syncedAt: typeof parsed.syncedAt === 'number' ? parsed.syncedAt : Date.now(),
        });
      } catch {
        // Ignore unreadable file
      }
    }
  }

  items.sort((a, b) => b.addedAt - a.addedAt);
  writeJsonAtomic(INDEX_FILE, { updatedAt: Date.now(), count: items.length, items });
  return items;
}

export function listAdminSources(): AdminSyncedSourceMeta[] {
  if (fs.existsSync(INDEX_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8')) as {
        items?: AdminSyncedSourceMeta[];
      };
      if (Array.isArray(parsed.items)) {
        return parsed.items;
      }
    } catch {
      // Rebuild below
    }
  }
  return rebuildIndex();
}

export function upsertAdminSource(raw: unknown): AdminSyncedSourceMeta {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Ungültige Nutzdaten.');
  }
  const obj = raw as Record<string, unknown>;
  const safeMod = ensureSafeModuleId(obj.moduleId);
  const safeId = ensureSafeSourceId(obj.id);
  if (!safeMod) {
    throw new Error('Ungültige Modul-ID.');
  }
  if (!safeId) {
    throw new Error('Ungültige Quellen-ID.');
  }

  const name = typeof obj.name === 'string' ? obj.name.trim().slice(0, 240) : '';
  if (!name) {
    throw new Error('Dateiname fehlt.');
  }

  const mimeType =
    typeof obj.mimeType === 'string' && obj.mimeType.trim()
      ? obj.mimeType.trim().slice(0, 100)
      : 'application/pdf';

  const sizeBytes =
    typeof obj.sizeBytes === 'number' && Number.isFinite(obj.sizeBytes) && obj.sizeBytes >= 0
      ? Math.floor(obj.sizeBytes)
      : 0;

  const rawPages = Array.isArray(obj.pagesText) ? obj.pagesText : [];
  const pagesText = rawPages
    .slice(0, 1500)
    .map((p) => (typeof p === 'string' ? p.slice(0, 30000) : ''));

  const pageCount =
    typeof obj.pageCount === 'number' && Number.isFinite(obj.pageCount) && obj.pageCount >= 1
      ? Math.min(1500, Math.floor(obj.pageCount))
      : Math.max(1, pagesText.length);

  const addedAt =
    typeof obj.addedAt === 'number' && Number.isFinite(obj.addedAt) && obj.addedAt > 0
      ? Math.floor(obj.addedAt)
      : Date.now();

  const keywords = typeof obj.keywords === 'string' ? obj.keywords.trim().slice(0, 1000) : '';
  const sourceRole: 'skript' | 'lehrbuch' = obj.sourceRole === 'lehrbuch' ? 'lehrbuch' : 'skript';
  const syncedAt = Date.now();

  const record: AdminSyncedSourceRecord = {
    id: safeId,
    moduleId: safeMod,
    name,
    mimeType,
    sizeBytes,
    pageCount,
    addedAt,
    keywords,
    sourceRole,
    syncedAt,
    pagesText,
  };

  const targetPath = resolveSafeSourcePath(safeMod, safeId);
  writeJsonAtomic(targetPath, record);
  rebuildIndex();

  const { pagesText: _ignored, ...meta } = record;
  return meta;
}

export function deleteAdminSource(moduleId: unknown, sourceId: unknown): boolean {
  const safeMod = ensureSafeModuleId(moduleId);
  const safeId = ensureSafeSourceId(sourceId);
  if (!safeMod || !safeId) {
    throw new Error('Ungültige Modul- oder Quellen-ID.');
  }
  const targetPath = resolveSafeSourcePath(safeMod, safeId);
  if (fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath);
    rebuildIndex();
    return true;
  }
  return false;
}
