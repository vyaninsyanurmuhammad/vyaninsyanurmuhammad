// Holds everything that needs GSAP, so it can be loaded after the first paint.
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { prefersReducedMotion, TRANSITION_COLOR } from "./page-transition";

const TIMELINE_START_SEC = 0;
const OUT_DRAW_SEC = 0.45;
const OUT_STROKE_SEC = 0.36;
const OUT_STROKE_AT_SEC = 0.1;
const OUT_BG_SEC = 0.12;
const OUT_BG_AT_SEC = 0.36;
const IN_HOLD_SEC = 0.06;
const IN_REVEAL_SEC = 0.85;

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
