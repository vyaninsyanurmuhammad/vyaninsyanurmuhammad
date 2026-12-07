import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

export const TRANSITION_COLOR = "#a3e635";
export const TRANSITION_SCROLL_TOP_EVENT = "page-transition-scroll-top";
export const TRANSITION_FALLBACK_TIMEOUT_MS = 2500;
export const TRANSITION_SVG_PATH =
  "M43 259C296 11.5688 994 -3 922.994 498.259C851.988 999.517 281.229 1004.28 123 767C-35.2287 529.721 179 259 472 259C765 259 792 498.259 659 654C526 809.741 319 755 285 669.001C251 583.001 299 452 496 452C693 452 876.073 639.171 935 937.001";

const PRIMARY_MOUSE_BUTTON = 0;
const TIMELINE_START_SEC = 0;
const INITIAL_HOLD_SEC = 0.18;
const INITIAL_REVEAL_SEC = 0.95;
const OUT_DRAW_SEC = 0.45;
const OUT_STROKE_SEC = 0.36;
const OUT_STROKE_AT_SEC = 0.1;
const OUT_BG_SEC = 0.12;
const OUT_BG_AT_SEC = 0.36;
const IN_HOLD_SEC = 0.06;
const IN_REVEAL_SEC = 0.85;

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

let pluginsRegistered = false;
let activeTransitionTl: gsap.core.Timeline | null = null;

function ensurePluginsRegistered(): void {
  if (pluginsRegistered || typeof window === "undefined") {
    return;
  }
  gsap.registerPlugin(DrawSVGPlugin);
  pluginsRegistered = true;
}

function resetTransitionTimeline(paths: NodeListOf<SVGPathElement>): void {
  activeTransitionTl?.kill();
  activeTransitionTl = null;
  gsap.killTweensOf(paths);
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

export function resetActiveTransition(wrap: HTMLElement | null): void {
  if (!wrap) {
    return;
  }
  const paths = wrap.querySelectorAll<SVGPathElement>("svg path");
  resetTransitionTimeline(paths);
  wrap.setAttribute("data-transition-ready", "");
  gsap.set(wrap, { autoAlpha: 0, backgroundColor: "transparent" });
  if (paths.length > 0) {
    gsap.set(paths, { strokeWidth: "0%", drawSVG: "0% 0%" });
  }
}

export function playInitialTransitionReveal(wrap: HTMLElement | null): void {
  if (!wrap) {
    return;
  }
  ensurePluginsRegistered();
  const paths = wrap.querySelectorAll<SVGPathElement>("svg path");
  if (prefersReducedMotion() || paths.length === 0) {
    resetActiveTransition(wrap);
    return;
  }

  resetTransitionTimeline(paths);
  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(wrap, { autoAlpha: 0, backgroundColor: "transparent" });
      gsap.set(paths, { strokeWidth: "0%", drawSVG: "0% 0%" });
      activeTransitionTl = null;
    },
  });
  activeTransitionTl = tl;

  tl.set(
    wrap,
    { autoAlpha: 1, backgroundColor: TRANSITION_COLOR },
    TIMELINE_START_SEC
  )
    .set(paths, { drawSVG: "0% 100%", strokeWidth: "42%" }, TIMELINE_START_SEC)
    .add("reveal", INITIAL_HOLD_SEC)
    .call(
      () => {
        wrap.setAttribute("data-transition-ready", "");
        gsap.set(wrap, { backgroundColor: "transparent" });
      },
      undefined,
      "reveal"
    )
    .to(
      paths,
      {
        drawSVG: "100% 100%",
        strokeWidth: "4%",
        duration: INITIAL_REVEAL_SEC,
        ease: "power1.inOut",
      },
      "reveal"
    );
}

export function playRouteTransitionOut(
  wrap: HTMLElement | null
): Promise<void> {
  return new Promise((resolve) => {
    if (!wrap) {
      resolve();
      return;
    }
    ensurePluginsRegistered();
    const paths = wrap.querySelectorAll<SVGPathElement>("svg path");
    if (prefersReducedMotion() || paths.length === 0) {
      resolve();
      return;
    }

    resetTransitionTimeline(paths);
    const tl = gsap.timeline({
      onComplete: () => {
        activeTransitionTl = null;
        resolve();
      },
    });
    activeTransitionTl = tl;

    tl.set(
      wrap,
      { autoAlpha: 1, backgroundColor: "transparent" },
      TIMELINE_START_SEC
    )
      .set(paths, { strokeWidth: "6%", drawSVG: "0% 0%" }, TIMELINE_START_SEC)
      .to(
        paths,
        {
          duration: OUT_DRAW_SEC,
          drawSVG: "0% 100%",
          ease: "power1.inOut",
        },
        TIMELINE_START_SEC
      )
      .to(
        paths,
        {
          strokeWidth: "42%",
          duration: OUT_STROKE_SEC,
          ease: "power1.inOut",
        },
        OUT_STROKE_AT_SEC
      )
      .to(
        wrap,
        {
          backgroundColor: TRANSITION_COLOR,
          duration: OUT_BG_SEC,
          ease: "none",
        },
        OUT_BG_AT_SEC
      );
  });
}

export function playRouteTransitionIn(wrap: HTMLElement | null): void {
  if (!wrap) {
    return;
  }
  ensurePluginsRegistered();
  const paths = wrap.querySelectorAll<SVGPathElement>("svg path");
  if (prefersReducedMotion() || paths.length === 0) {
    resetActiveTransition(wrap);
    return;
  }

  resetTransitionTimeline(paths);
  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(wrap, { autoAlpha: 0, backgroundColor: "transparent" });
      gsap.set(paths, { strokeWidth: "0%", drawSVG: "0% 0%" });
      activeTransitionTl = null;
    },
  });
  activeTransitionTl = tl;

  tl.set(
    wrap,
    { autoAlpha: 1, backgroundColor: TRANSITION_COLOR },
    TIMELINE_START_SEC
  )
    .set(paths, { drawSVG: "0% 100%", strokeWidth: "42%" }, TIMELINE_START_SEC)
    .add("reveal", IN_HOLD_SEC)
    .set(wrap, { backgroundColor: "transparent" }, "reveal")
    .to(
      paths,
      {
        duration: IN_REVEAL_SEC,
        drawSVG: "100% 100%",
        strokeWidth: "4%",
        ease: "power1.inOut",
      },
      "reveal"
    );
}
