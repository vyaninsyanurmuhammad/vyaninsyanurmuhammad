"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import {
  createRevealScheduler,
  prefersReducedMotion,
  type RevealScheduler,
  resolveInternalNavigationTarget,
  TRANSITION_FALLBACK_TIMEOUT_MS,
  TRANSITION_SCROLL_TOP_EVENT,
  TRANSITION_SVG_PATH,
} from "@/lib/motion/page-transition";

const SCROLL_TOP_Y = 0;
const INITIAL_STROKE_WIDTH = 0;

type TransitionAnimations =
  typeof import("@/lib/motion/page-transition-animations");

const loadAnimations = (): Promise<TransitionAnimations> =>
  import("@/lib/motion/page-transition-animations");

export default function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const initialDoneRef = useRef(false);
  const isTransitioningRef = useRef(false);
  const prevPathnameRef = useRef(pathname);
  const isMountedRef = useRef(true);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const schedulerRef = useRef<RevealScheduler | null>(null);
  const animationsRef = useRef<TransitionAnimations | null>(null);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  if (schedulerRef.current === null) {
    schedulerRef.current = createRevealScheduler({
      scheduleFrame: (callback) => requestAnimationFrame(callback),
      cancelFrame: (id) => cancelAnimationFrame(id),
      clearFallback: clearFallbackTimer,
      onReveal: () => {
        isTransitioningRef.current = false;
        if (isMountedRef.current) {
          animationsRef.current?.playRouteTransitionIn(wrapRef.current);
        }
      },
      onReset: () => {
        isTransitioningRef.current = false;
        animationsRef.current?.resetActiveTransition(wrapRef.current);
      },
    });
  }

  useEffect(() => {
    isMountedRef.current = true;
    const wrap = wrapRef.current;

    // The first reveal is a CSS animation (globals.css), so it never waits for
    // JavaScript. This only hands the overlay over to GSAP once it has ended.
    const takeOverInitialReveal = async () => {
      const running = wrap?.getAnimations({ subtree: true }) ?? [];
      await Promise.allSettled(running.map(({ finished }) => finished));
      if (!isMountedRef.current) {
        return;
      }
      wrap?.setAttribute("data-transition-ready", "");
      initialDoneRef.current = true;
      try {
        animationsRef.current = await loadAnimations();
      } catch {
        // The click handler retries, and navigates without a sweep if it fails.
      }
    };

    takeOverInitialReveal();

    return () => {
      isMountedRef.current = false;
      clearFallbackTimer();
      schedulerRef.current?.cancelPending();
      isTransitioningRef.current = false;
      animationsRef.current?.resetActiveTransition(wrap);
    };
  }, [clearFallbackTimer]);

  useEffect(() => {
    const handlePopState = () => {
      if (!(isTransitioningRef.current || schedulerRef.current?.isPending())) {
        return;
      }
      schedulerRef.current?.onPopState();
    };

    const handleClick = (event: MouseEvent) => {
      if (!initialDoneRef.current || prefersReducedMotion()) {
        return;
      }

      const targetElement =
        event.target instanceof Element ? event.target : null;
      const anchor = targetElement?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) {
        return;
      }

      const targetPath = resolveInternalNavigationTarget({
        href: anchor.getAttribute("href"),
        target: anchor.getAttribute("target"),
        hasDownload: anchor.hasAttribute("download"),
        hasNoTransition: anchor.hasAttribute("data-no-transition"),
        defaultPrevented: event.defaultPrevented,
        button: event.button,
        metaKey: event.metaKey,
        ctrlKey: event.ctrlKey,
        shiftKey: event.shiftKey,
        altKey: event.altKey,
        currentOrigin: window.location.origin,
        currentPathname: window.location.pathname,
      });

      if (!targetPath) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      if (isTransitioningRef.current) {
        return;
      }

      isTransitioningRef.current = true;
      schedulerRef.current?.beginTransition();
      clearFallbackTimer();
      fallbackTimerRef.current = setTimeout(() => {
        fallbackTimerRef.current = null;
        if (!schedulerRef.current?.isPending()) {
          return;
        }
        schedulerRef.current.cancelPending();
        isTransitioningRef.current = false;
        animationsRef.current?.playRouteTransitionIn(wrapRef.current);
      }, TRANSITION_FALLBACK_TIMEOUT_MS);

      const navigateAfterSweep = async () => {
        try {
          animationsRef.current ??= await loadAnimations();
          await animationsRef.current.playRouteTransitionOut(wrapRef.current);
          if (!(isMountedRef.current && schedulerRef.current?.isPending())) {
            return;
          }
          router.push(targetPath);
        } catch {
          clearFallbackTimer();
          schedulerRef.current?.cancelPending();
          isTransitioningRef.current = false;
          animationsRef.current?.resetActiveTransition(wrapRef.current);
          router.push(targetPath);
        }
      };

      navigateAfterSweep();
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [router, clearFallbackTimer]);

  useEffect(() => {
    if (pathname === prevPathnameRef.current) {
      return;
    }
    prevPathnameRef.current = pathname;

    if (!schedulerRef.current?.isPending()) {
      return;
    }

    if (!window.location.hash) {
      window.dispatchEvent(new CustomEvent(TRANSITION_SCROLL_TOP_EVENT));
      window.scrollTo(SCROLL_TOP_Y, SCROLL_TOP_Y);
    }

    return schedulerRef.current.onPathnameChange();
  }, [pathname]);

  return (
    <div aria-hidden="true" data-transition-wrap="" ref={wrapRef}>
      <div className="transition__shape">
        <svg
          className="transition__svg"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 1000 1000"
          width="100%"
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>Page transition</title>
          <path
            d={TRANSITION_SVG_PATH}
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={INITIAL_STROKE_WIDTH}
          />
        </svg>
      </div>
    </div>
  );
}
