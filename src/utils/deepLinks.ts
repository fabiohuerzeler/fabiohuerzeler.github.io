import { MODULES } from '../data/modules';
import type { ModuleConfig, ModuleMode } from '../types/platform';

export interface ParsedModuleDeepLink {
  module: ModuleConfig | null;
  /** 'overview' or a valid mode.id, or null if bare module root like /icddle */
  tabId: 'overview' | string | null;
  /** 0-based subtab index when specified in path or query */
  subIndex: number | null;
  /** Overview section ('modes' | 'sources') */
  section: 'modes' | 'sources' | null;
  /** Active Detailansicht item / diagnosis code / concept ID / Kachel ID */
  item: string | null;
  /** 1-based KVTdle Kachel Unterapp index */
  subapp: number | null;
  /** 1-based question / case / card / duel / mini-quiz index */
  q: number | null;
  /** True when the URL explicitly contained a sub-path or query params beyond bare /module */
  hasExplicitDeepPath: boolean;
}

/**
 * Deterministic, human-readable URL slug from any subtab label.
 * e.g. "✍️ ICD-10 Kriterien-Check (1–61)" -> "icd-10-kriterien-check"
 */
export function slugifySubTab(label: string): string {
  const cleaned = String(label || '')
    // Strip leading numbering like "1. " or "2. "
    .replace(/^\s*\d+\.\s*/, '')
    // Strip parenthetical counts/hints like "(1–61)", "(6 Paare)", "(alle 100)", "(TAB1–TAB6)"
    .replace(/\([^)]*\)/g, ' ')
    // Normalize German umlauts & eszett
    .replace(/ä/gi, 'ae')
    .replace(/ö/gi, 'oe')
    .replace(/ü/gi, 'ue')
    .replace(/ß/g, 'ss')
    // Replace non-alphanumeric chars (including emojis, arrows, punctuation) with hyphens
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return cleaned || 'ansicht';
}

export function getSubTabSlugsForMode(mode: ModuleMode | undefined | null): string[] {
  if (!mode?.subTabs?.length) return [];
  const used = new Map<string, number>();
  return mode.subTabs.map((label) => {
    const base = slugifySubTab(label);
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  });
}

export function getSubTabSlug(
  mod: ModuleConfig,
  tabId: string,
  subIndex: number,
  liveLabel?: string,
): string {
  const mode = mod.modes.find((m) => m.id === tabId);
  const slugs = getSubTabSlugsForMode(mode);
  if (subIndex >= 0 && subIndex < slugs.length) {
    return slugs[subIndex];
  }
  if (liveLabel) {
    return slugifySubTab(liveLabel);
  }
  return `sub-${subIndex + 1}`;
}

export function resolveSubTabIndex(
  mod: ModuleConfig,
  tabId: string,
  slugOrIdx: string | null | undefined,
): number | null {
  if (!slugOrIdx) return null;
  const raw = decodeURIComponent(slugOrIdx).trim().toLowerCase();
  if (!raw) return null;

  const mode = mod.modes.find((m) => m.id === tabId);
  const slugs = getSubTabSlugsForMode(mode);

  // Exact slug match
  const exactIdx = slugs.indexOf(raw);
  if (exactIdx !== -1) return exactIdx;

  // Accept "sub-2" (1-based) or numeric "0", "1", "2"
  const subMatch = raw.match(/^sub-(\d+)$/);
  if (subMatch) {
    const idx = parseInt(subMatch[1], 10) - 1;
    return idx >= 0 ? idx : null;
  }
  if (/^\d+$/.test(raw)) {
    const idx = parseInt(raw, 10);
    return idx >= 0 ? idx : null;
  }

  // Fuzzy prefix/contains match in case a label was slightly renamed
  const fuzzyIdx = slugs.findIndex((s) => s.includes(raw) || raw.includes(s));
  if (fuzzyIdx !== -1) return fuzzyIdx;

  return null;
}

export function findModuleByPathname(pathname: string): ModuleConfig | null {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/';
  return (
    MODULES.find((m) => clean === m.route || clean.startsWith(`${m.route}/`)) ??
    null
  );
}

export function parseModuleUrl(pathname: string, search: string): ParsedModuleDeepLink {
  const mod = findModuleByPathname(pathname);
  if (!mod) {
    return {
      module: null,
      tabId: null,
      subIndex: null,
      section: null,
      item: null,
      subapp: null,
      q: null,
      hasExplicitDeepPath: false,
    };
  }

  const cleanPath = (pathname || '/').replace(/\/+$/, '');
  const rest = cleanPath.slice(mod.route.length).replace(/^\/+/, '');
  const segments = rest ? rest.split('/').filter(Boolean) : [];
  const params = new URLSearchParams(search || '');

  let tabId: 'overview' | string | null = null;
  let subIndex: number | null = null;

  if (segments.length >= 1) {
    const seg0 = decodeURIComponent(segments[0]).toLowerCase();
    if (seg0 === 'overview' || seg0 === 'uebersicht') {
      tabId = 'overview';
    } else {
      const matchedMode = mod.modes.find((m) => m.id.toLowerCase() === seg0);
      if (matchedMode) {
        tabId = matchedMode.id;
      }
    }
  }

  // Also support legacy/query ?tab=... fallback
  if (!tabId && params.get('tab')) {
    const qTab = params.get('tab')!.trim().toLowerCase();
    if (qTab === 'overview') {
      tabId = 'overview';
    } else {
      const matchedMode = mod.modes.find((m) => m.id.toLowerCase() === qTab);
      if (matchedMode) tabId = matchedMode.id;
    }
  }

  if (tabId && tabId !== 'overview') {
    if (segments.length >= 2) {
      subIndex = resolveSubTabIndex(mod, tabId, segments[1]);
    } else if (params.get('sub')) {
      subIndex = resolveSubTabIndex(mod, tabId, params.get('sub'));
    }
  }

  const rawSection = params.get('section');
  const section: 'modes' | 'sources' | null =
    rawSection === 'sources' || rawSection === 'modes' ? rawSection : null;

  const rawItem = params.get('item');
  const item = rawItem && rawItem.trim() ? rawItem.trim() : null;

  const rawSubapp = params.get('subapp');
  const parsedSubapp =
    rawSubapp && /^\d+$/.test(rawSubapp.trim()) ? Math.max(1, parseInt(rawSubapp.trim(), 10)) : null;

  const rawQ = params.get('q');
  const parsedQ =
    rawQ && /^\d+$/.test(rawQ.trim()) ? Math.max(1, parseInt(rawQ.trim(), 10)) : null;

  const hasExplicitDeepPath =
    segments.length > 0 ||
    params.has('tab') ||
    params.has('sub') ||
    params.has('section') ||
    params.has('item') ||
    params.has('subapp') ||
    params.has('q');

  return {
    module: mod,
    tabId,
    subIndex,
    section,
    item,
    subapp: parsedSubapp,
    q: parsedQ,
    hasExplicitDeepPath,
  };
}

export function buildModuleUrl(opts: {
  mod: ModuleConfig;
  tabId: 'overview' | string;
  subIndex?: number | null;
  subLabel?: string;
  section?: 'modes' | 'sources' | null;
  item?: string | null;
  subapp?: number | null;
  q?: number | null;
}): string {
  const { mod, tabId, subIndex, subLabel, section, item, subapp, q } = opts;
  const params = new URLSearchParams();

  if (tabId === 'overview') {
    if (section === 'sources') {
      params.set('section', 'sources');
    }
    const qs = params.toString();
    return `${mod.route}/overview${qs ? `?${qs}` : ''}`;
  }

  const mode = mod.modes.find((m) => m.id === tabId);
  let path = `${mod.route}/${encodeURIComponent(tabId)}`;

  const hasSubTabs = Boolean((mode?.subTabs && mode.subTabs.length > 0) || subLabel);
  if (hasSubTabs && typeof subIndex === 'number' && subIndex >= 0) {
    const slug = getSubTabSlug(mod, tabId, subIndex, subLabel);
    path += `/${encodeURIComponent(slug)}`;
  }

  if (item && item.trim()) {
    params.set('item', item.trim());
    if (typeof subapp === 'number' && subapp >= 1) {
      params.set('subapp', String(subapp));
    }
  }

  if (typeof q === 'number' && q >= 1) {
    params.set('q', String(q));
  }

  const qs = params.toString();
  return `${path}${qs ? `?${qs}` : ''}`;
}
