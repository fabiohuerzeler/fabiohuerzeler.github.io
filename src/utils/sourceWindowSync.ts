import type { ModuleId } from '../types/platform';
import type { SourcePageTarget } from './pdfSourceStore';

export const SOURCE_WINDOW_ROUTE = '/originalquellen';
export const SOURCE_WINDOW_TARGET = 'psychdle_originalquellen_window';
export const EXTERNAL_SOURCE_ROOT_ID = 'psychdle-external-source-root';

export interface SourceWindowLiveState {
  activeSourceId: string | null;
  currentPage: number;
  availableTerms: string[];
  selectedTerms: string[];
  activeQuery: string;
  searchInput: string;
  zoom: number;
  selectedHitIdx: number;
}

export interface SourceWindowSnapshot {
  version: 1;
  updatedAt: number;
  nonce: number;
  activeModuleId: ModuleId;
  activeView: 'viewer' | 'manage';
  lookupQuery: string;
  lookupTerms: string[];
  lookupTitle: string;
  lookupSourceId: string | null;
  lookupPageTarget: SourcePageTarget | null;
  liveState?: SourceWindowLiveState | null;
}

export function isSourceWindowRoutePath(pathname?: string): boolean {
  const path =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '');
  return path === SOURCE_WINDOW_ROUTE || path.startsWith(`${SOURCE_WINDOW_ROUTE}/`);
}

/**
 * Mirrors all active stylesheets (inline <style> and same-origin/external <link rel="stylesheet">)
 * from the main document into the detached OS popup window so Tailwind & fonts render crisply
 * with zero flash of unstyled content.
 */
export function syncStylesToExternalWindow(sourceDoc: Document, targetDoc: Document): void {
  const existing = targetDoc.querySelectorAll('[data-psychdle-mirrored-style="1"]');
  existing.forEach((node) => node.remove());

  const targetHead = targetDoc.head;
  if (!targetHead) return;

  // Mirror Google Fonts & icon links
  const linkNodes = sourceDoc.querySelectorAll<HTMLLinkElement>(
    'link[rel="stylesheet"], link[rel="preconnect"], link[rel="icon"]',
  );
  linkNodes.forEach((linkEl) => {
    const rel = (linkEl.getAttribute('rel') || '').toLowerCase();
    if (rel === 'stylesheet') {
      // Try synchronous same-origin CSS rule copy first so Tailwind applies immediately on frame 0
      try {
        const sheet = linkEl.sheet;
        if (sheet && sheet.cssRules && sheet.cssRules.length > 0) {
          const styleEl = targetDoc.createElement('style');
          styleEl.setAttribute('data-psychdle-mirrored-style', '1');
          styleEl.textContent = Array.from(sheet.cssRules)
            .map((rule) => rule.cssText)
            .join('\n');
          targetHead.appendChild(styleEl);
          return;
        }
      } catch {
        // Cross-origin stylesheet (e.g. Google Fonts) -> fall back to <link>
      }
      const clonedLink = targetDoc.createElement('link');
      clonedLink.rel = 'stylesheet';
      clonedLink.href = linkEl.href;
      clonedLink.setAttribute('data-psychdle-mirrored-style', '1');
      clonedLink.onload = () => {
        try {
          targetDoc.defaultView?.dispatchEvent(new targetDoc.defaultView.Event('resize'));
        } catch {
          // Ignore if window already closed
        }
      };
      targetHead.appendChild(clonedLink);
      return;
    }

    const clonedMetaLink = targetDoc.createElement('link');
    clonedMetaLink.rel = linkEl.rel;
    if (linkEl.href) clonedMetaLink.href = linkEl.href;
    if (linkEl.crossOrigin) clonedMetaLink.crossOrigin = linkEl.crossOrigin;
    clonedMetaLink.setAttribute('data-psychdle-mirrored-style', '1');
    targetHead.appendChild(clonedMetaLink);
  });

  // Mirror all <style> elements (including Vite dev Tailwind v4 style tags)
  const styleNodes = sourceDoc.querySelectorAll<HTMLStyleElement>('style');
  styleNodes.forEach((styleEl) => {
    const clonedStyle = targetDoc.createElement('style');
    clonedStyle.setAttribute('data-psychdle-mirrored-style', '1');
    clonedStyle.textContent = styleEl.textContent || '';
    targetHead.appendChild(clonedStyle);
  });
}

export interface ExternalSourceWindowHandle {
  win: Window;
  container: HTMLDivElement;
}

export const SOURCE_WINDOW_CHANNEL = 'psychdle_source_window_channel_v1';
export const SOURCE_WINDOW_HEARTBEAT_KEY = 'psychdle_ext_src_heartbeat_v1';
export const SOURCE_WINDOW_HEARTBEAT_TTL_MS = 4500;

let sharedExternalHandle: ExternalSourceWindowHandle | null = null;

export function isExternalSourceHandleAlive(
  handle: ExternalSourceWindowHandle | null | undefined,
): handle is ExternalSourceWindowHandle {
  if (!handle) return false;
  try {
    if (handle.win.closed) return false;
    const doc = handle.win.document;
    if (!doc) return false;
    if (!handle.container || !doc.contains(handle.container)) return false;
    return true;
  } catch {
    return false;
  }
}

export function getLiveExternalSourceHandle(): ExternalSourceWindowHandle | null {
  if (isExternalSourceHandleAlive(sharedExternalHandle)) {
    return sharedExternalHandle;
  }
  sharedExternalHandle = null;
  return null;
}

export function setLiveExternalSourceHandle(handle: ExternalSourceWindowHandle | null): void {
  sharedExternalHandle = handle && isExternalSourceHandleAlive(handle) ? handle : null;
}

export function writeExternalSourceHeartbeat(ownerId: string): void {
  try {
    localStorage.setItem(
      SOURCE_WINDOW_HEARTBEAT_KEY,
      JSON.stringify({ ownerId, ts: Date.now() }),
    );
  } catch {
    // Ignore storage restrictions
  }
}

export function clearExternalSourceHeartbeat(ownerId?: string): void {
  try {
    if (ownerId) {
      const raw = localStorage.getItem(SOURCE_WINDOW_HEARTBEAT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { ownerId?: string };
        if (parsed?.ownerId && parsed.ownerId !== ownerId) return;
      }
    }
    localStorage.removeItem(SOURCE_WINDOW_HEARTBEAT_KEY);
  } catch {
    // Ignore storage restrictions
  }
}

export function hasFreshRemoteExternalHeartbeat(selfOwnerId: string): boolean {
  try {
    const raw = localStorage.getItem(SOURCE_WINDOW_HEARTBEAT_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { ownerId?: string; ts?: number };
    if (!parsed || typeof parsed.ts !== 'number') return false;
    if (parsed.ownerId === selfOwnerId) return false;
    return Date.now() - parsed.ts <= SOURCE_WINDOW_HEARTBEAT_TTL_MS;
  } catch {
    return false;
  }
}

/**
 * Opens a real standalone OS popup window (about:blank) sharing the exact same JS realm,
 * partitioned IndexedDB, and React runtime — completely immune to cross-site iframe storage
 * partitioning.
 */
export function openExternalSourcePopupWindow(): ExternalSourceWindowHandle | null {
  const existing = getLiveExternalSourceHandle();
  if (existing) {
    try {
      existing.win.focus();
    } catch {
      // Ignore focus restriction
    }
    return existing;
  }

  const width = Math.min(1120, Math.max(820, Math.round((window.screen?.availWidth || 1440) * 0.56)));
  const height = Math.min(920, Math.max(680, Math.round((window.screen?.availHeight || 900) * 0.86)));
  const left = Math.max(40, Math.round(((window.screen?.availWidth || 1440) - width) / 2));
  const top = Math.max(40, Math.round(((window.screen?.availHeight || 900) - height) / 2));

  const features = `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`;
  const popup = window.open('', SOURCE_WINDOW_TARGET, features);
  if (!popup) return null;

  try {
    const doc = popup.document;
    doc.open();
    doc.write(
      `<!doctype html><html lang="de-CH"><head><meta charset="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><title>Originalquellen – Psychdle</title><base href="${window.location.origin}/" /></head><body class="m-0 overflow-hidden bg-slate-100 text-slate-900 antialiased"><div id="${EXTERNAL_SOURCE_ROOT_ID}" style="width:100vw;height:100vh;overflow:hidden;"></div></body></html>`,
    );
    doc.close();

    if (document.documentElement.className) {
      doc.documentElement.className = document.documentElement.className;
    }

    syncStylesToExternalWindow(document, doc);

    const container = doc.getElementById(EXTERNAL_SOURCE_ROOT_ID) as HTMLDivElement | null;
    if (!container) {
      popup.close();
      return null;
    }

    try {
      popup.focus();
    } catch {
      // Ignore focus restriction
    }

    const handle: ExternalSourceWindowHandle = { win: popup, container };
    setLiveExternalSourceHandle(handle);
    return handle;
  } catch {
    try {
      popup.close();
    } catch {
      // Ignore
    }
    return null;
  }
}
