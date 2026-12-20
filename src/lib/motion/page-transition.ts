export const TRANSITION_COLOR = "#a3e635";
export const TRANSITION_SCROLL_TOP_EVENT = "page-transition-scroll-top";
export const TRANSITION_FALLBACK_TIMEOUT_MS = 2500;
export const TRANSITION_SVG_PATH =
  "M43 259C296 11.5688 994 -3 922.994 498.259C851.988 999.517 281.229 1004.28 123 767C-35.2287 529.721 179 259 472 259C765 259 792 498.259 659 654C526 809.741 319 755 285 669.001C251 583.001 299 452 496 452C693 452 876.073 639.171 935 937.001";

const PRIMARY_MOUSE_BUTTON = 0;

export type TransitionLinkCandidate = {
  href: string | null;
  target: string | null;
  hasDownload: boolean;
  hasNoTransition: boolean;
  defaultPrevented: boolean;
  button: number;
  metaKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
  altKey: boolean;
  currentOrigin: string;
  currentPathname: string;
};

export type RevealSchedulerDeps = {
  scheduleFrame: (callback: () => void) => number;
  cancelFrame: (id: number) => void;
  clearFallback: () => void;
  onReveal: () => void;
  onReset: () => void;
};

export type RevealScheduler = {
  beginTransition: () => void;
  cancelPending: () => void;
  isPending: () => boolean;
  onPathnameChange: () => () => void;
  onPopState: () => void;
};

export function createRevealScheduler(
  deps: RevealSchedulerDeps
): RevealScheduler {
  let pending = false;
  let queuedFrameId: number | null = null;

  const cancelQueuedFrame = () => {
    if (queuedFrameId !== null) {
      deps.cancelFrame(queuedFrameId);
      queuedFrameId = null;
    }
  };

  return {
    beginTransition: () => {
      cancelQueuedFrame();
      pending = true;
    },
    cancelPending: () => {
      cancelQueuedFrame();
      pending = false;
    },
    isPending: () => pending,
    onPathnameChange: () => {
      if (!pending) {
        return () => {
          // No pending reveal to cancel.
        };
      }
      cancelQueuedFrame();
      const frameId = deps.scheduleFrame(() => {
        if (queuedFrameId !== frameId || !pending) {
          return;
        }
        queuedFrameId = null;
        pending = false;
        deps.clearFallback();
        deps.onReveal();
      });
      queuedFrameId = frameId;
      return () => {
        if (queuedFrameId === frameId) {
          deps.cancelFrame(frameId);
          queuedFrameId = null;
        }
      };
    },
    onPopState: () => {
      if (!pending && queuedFrameId === null) {
        return;
      }
      cancelQueuedFrame();
      pending = false;
      deps.clearFallback();
      deps.onReset();
    },
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function resolveInternalNavigationTarget(
  candidate: TransitionLinkCandidate
): string | null {
  if (
    candidate.defaultPrevented ||
    candidate.button !== PRIMARY_MOUSE_BUTTON ||
    candidate.metaKey ||
    candidate.ctrlKey ||
    candidate.shiftKey ||
    candidate.altKey ||
    candidate.hasDownload ||
    candidate.hasNoTransition
  ) {
    return null;
  }

  if (candidate.target && candidate.target !== "_self") {
    return null;
  }

  const trimmedHref = candidate.href?.trim();
  if (!trimmedHref) {
    return null;
  }

  let targetUrl: URL;
  try {
    targetUrl = new URL(
      trimmedHref,
      `${candidate.currentOrigin}${candidate.currentPathname}`
    );
  } catch {
    return null;
  }

  const isHttpProtocol =
    targetUrl.protocol === "http:" || targetUrl.protocol === "https:";
  if (!isHttpProtocol || targetUrl.origin !== candidate.currentOrigin) {
    return null;
  }

  if (targetUrl.pathname === candidate.currentPathname) {
    return null;
  }

  return `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`;
}
