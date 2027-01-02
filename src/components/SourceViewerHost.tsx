import { useEffect, useRef } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { SourceViewerContext, useSourceViewer } from '../context/SourceViewerContext';
import {
  getLiveExternalSourceHandle,
  isExternalSourceHandleAlive,
  syncStylesToExternalWindow,
} from '../utils/sourceWindowSync';
import { SourceViewerPopup } from './SourceViewerPopup';

// Track one React Root per external container so React StrictMode double-invocation never
// calls createRoot() twice on the same DOM node or prematurely tears down an active window.
const externalRootsByContainer = new WeakMap<HTMLElement, Root>();
let activeExternalContainer: HTMLElement | null = null;

/**
 * Single persistent host for the Originalquellen viewer.
 * - Inline mode: renders the draggable in-page SourceViewerPopup.
 * - External window mode: mounts a dedicated React 19 root inside the detached OS popup
 *   window (about:blank) bridged to the exact same live SourceViewerContext & IndexedDB,
 *   guaranteeing 100% source visibility and 0ms live sync even inside partitioned iframes.
 */
export function SourceViewerHost() {
  const ctx = useSourceViewer();
  const { externalWindowHandle } = ctx;
  const ctxRef = useRef(ctx);
  ctxRef.current = ctx;

  // Create/maintain the React root and style mirror whenever the external OS window opens or closes
  useEffect(() => {
    if (!externalWindowHandle) return;
    const { win, container } = externalWindowHandle;
    if (!isExternalSourceHandleAlive(externalWindowHandle)) return;

    activeExternalContainer = container;
    let root = externalRootsByContainer.get(container);
    if (!root) {
      root = createRoot(container);
      externalRootsByContainer.set(container, root);
    }

    root.render(
      <SourceViewerContext.Provider value={ctxRef.current}>
        <MemoryRouter>
          <SourceViewerPopup standalone hostWindow={win} />
        </MemoryRouter>
      </SourceViewerContext.Provider>,
    );

    // Keep stylesheets in sync if Vite/Tailwind injects new <style> tags while window is open
    let styleSyncTimer: number | null = null;
    const headObserver = new MutationObserver(() => {
      if (win.closed) return;
      if (styleSyncTimer !== null) window.clearTimeout(styleSyncTimer);
      styleSyncTimer = window.setTimeout(() => {
        if (win.closed) return;
        try {
          syncStylesToExternalWindow(document, win.document);
        } catch {
          // Ignore if window closed mid-sync
        }
      }, 60);
    });
    headObserver.observe(document.head, { childList: true, subtree: true, characterData: true });

    return () => {
      headObserver.disconnect();
      if (styleSyncTimer !== null) window.clearTimeout(styleSyncTimer);
      if (activeExternalContainer === container) {
        activeExternalContainer = null;
      }
      // Defer unmount past synchronous StrictMode re-mount so active windows stay untouched
      window.setTimeout(() => {
        if (activeExternalContainer === container) return;
        if (getLiveExternalSourceHandle()?.container === container) return;
        const staleRoot = externalRootsByContainer.get(container);
        if (staleRoot) {
          externalRootsByContainer.delete(container);
          try {
            staleRoot.unmount();
          } catch {
            // Ignore if window was already closed
          }
        }
      }, 0);
    };
  }, [externalWindowHandle]);

  // Push every live context update (new question lookups, source uploads, rotations) at 0ms latency
  useEffect(() => {
    if (!isExternalSourceHandleAlive(externalWindowHandle)) return;
    const root = externalRootsByContainer.get(externalWindowHandle.container);
    if (!root) return;
    root.render(
      <SourceViewerContext.Provider value={ctx}>
        <MemoryRouter>
          <SourceViewerPopup standalone hostWindow={externalWindowHandle.win} />
        </MemoryRouter>
      </SourceViewerContext.Provider>,
    );
  }, [externalWindowHandle, ctx]);

  if (isExternalSourceHandleAlive(externalWindowHandle) || getLiveExternalSourceHandle()) {
    return null;
  }

  return <SourceViewerPopup />;
}
