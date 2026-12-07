"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import {
  playInitialTransitionReveal,
  playRouteTransitionIn,
  playRouteTransitionOut,
  prefersReducedMotion,
  resetActiveTransition,
  resolveInternalNavigationTarget,
  TRANSITION_FALLBACK_TIMEOUT_MS,
  TRANSITION_SCROLL_TOP_EVENT,
  TRANSITION_SVG_PATH,
} from "@/lib/motion/page-transition";

const SCROLL_TOP_Y = 0;
const INITIAL_STROKE_WIDTH = 0;

export default function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const initialDoneRef = useRef(false);
  const isTransitioningRef = useRef(false);
  const pendingRevealRef = useRef(false);
  const prevPathnameRef = useRef(pathname);
  const isMountedRef = useRef(true);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    const wrap = wrapRef.current;

    const startInitialReveal = async () => {
      try {
        await document.fonts?.ready;
      } catch {
        // Ignore font readiness errors and reveal the page immediately.
      }
      if (!isMountedRef.current) {
        return;
      }
      playInitialTransitionReveal(wrap);
      initialDoneRef.current = true;
    };

    startInitialReveal();

    return () => {
      isMountedRef.current = false;
      clearFallbackTimer();
      resetActiveTransition(wrap);
    };
  }, [clearFallbackTimer]);

  useEffect(() => {
    const handlePopState = () => {
      if (!(isTransitioningRef.current || pendingRevealRef.current)) {
        return;
      }
      clearFallbackTimer();
      isTransitioningRef.current = false;
      pendingRevealRef.current = false;
      resetActiveTransition(wrapRef.current);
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
      pendingRevealRef.current = true;
      clearFallbackTimer();
      fallbackTimerRef.current = setTimeout(() => {
        fallbackTimerRef.current = null;
        if (!pendingRevealRef.current) {
          return;
        }
        pendingRevealRef.current = false;
        isTransitioningRef.current = false;
        playRouteTransitionIn(wrapRef.current);
      }, TRANSITION_FALLBACK_TIMEOUT_MS);

      const navigateAfterSweep = async () => {
        try {
          await playRouteTransitionOut(wrapRef.current);
          if (!(isMountedRef.current && pendingRevealRef.current)) {
            return;
          }
          router.push(targetPath);
        } catch {
          clearFallbackTimer();
          pendingRevealRef.current = false;
          isTransitioningRef.current = false;
          resetActiveTransition(wrapRef.current);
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

    if (!pendingRevealRef.current) {
      return;
    }

    clearFallbackTimer();
    pendingRevealRef.current = false;
    isTransitioningRef.current = false;

    if (!window.location.hash) {
      window.dispatchEvent(new CustomEvent(TRANSITION_SCROLL_TOP_EVENT));
      window.scrollTo(SCROLL_TOP_Y, SCROLL_TOP_Y);
    }

    const rafId = requestAnimationFrame(() => {
      if (isMountedRef.current) {
        playRouteTransitionIn(wrapRef.current);
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [pathname, clearFallbackTimer]);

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
