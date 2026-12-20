# Kokoh-Style SVG Brush Splash Screen & Route Transition Design

Date: 2026-12-08
Size: Small change

## Intent & Why

Port the full-screen SVG brush-stroke splash screen and route transition from `kokoh-garage` (`page-transition.svelte` + `engine.ts`) into `vyaninsyanurmuhammad`, adapted to the portfolio's dark olive (`#0E1200`) and lime (`#a3e635`) visual identity so initial load and page transitions (`/` <-> `/portfolio` <-> `/experience`) feel cohesive and kinetic without jarring cuts.

## Goals, Non-Goals & Anti-Goals

- **Goals:**
  - **Initial load reveal:** Render the overlay solid `#a3e635` in initial SSR HTML (zero flash), wait for `document.fonts.ready`, then unwind the SVG brush stroke (`drawSVG: "0% 100%" -> "100% 100%"`, `strokeWidth: "42%" -> "4%"`, `0.95s`, `power1.inOut`) to reveal the page.
  - **Internal route transitions:** On internal route changes (`/` <-> `/portfolio` <-> `/experience`), sweep the brush stroke to 100% full-viewport `#a3e635` coverage (`0.45s`), trigger `router.push()`, reset scroll to top in sync with Lenis, then unwind (`0.85s`) to reveal the destination page.
  - **Zero link churn:** Existing and future `next/link` elements work automatically without replacing them with custom components.
- **Non-Goals:**
  - No transition for same-page hash anchors (`#about`, `#work`, etc.), external URLs, `target="_blank"`, `download`, modifier-key clicks (Cmd/Ctrl/Shift/Alt), non-primary mouse buttons, or browser Back/Forward (`popstate`).
  - Do not modify unused `DelayLayout` or the existing Suspense `LoaderBrand`.
- **Anti-Goals:**
  - **Stuck overlay:** Rapid clicks, aborted navigations, or stalled route loads must never leave the viewport blocked in solid lime (guarded by single active GSAP timeline cancellation, `isTransitioning` ref, and a safety reveal timeout).
  - **Incomplete viewport coverage:** Must cover 100% of the viewport at peak sweep with no exposed corners (`130vw × 130vh` SVG container, `strokeWidth: "42%"`, peak solid `#a3e635` wrap background, hidden via `autoAlpha: 0` on settle).
  - **Reduced-motion violation:** Must respect `prefers-reduced-motion: reduce` in both CSS (hidden immediately, no flash) and JS (skip animations).

## Constraints

- Stack: Next.js 15 App Router, React 19, Tailwind CSS v4, `lenis@1.3.11`, `gsap@3.13.0` (`gsap/DrawSVGPlugin` included locally).
- Code quality: Must pass `biome check` / Ultracite strict TypeScript, accessibility (`aria-hidden="true"` on non-focusable overlay, `<title>` on SVG), and formatting rules.

## Approaches Considered

1. **Option 1 — Root `<PageTransition>` with capture-phase `document` click interceptor (Picked):**
   - Mount one client component in `src/app/layout.tsx` that listens for clicks in the capture phase (before Next.js `<Link>` bubble handlers), prevents default only for true internal pathname changes, awaits the brush-out animation, calls `router.push()`, and reveals via `usePathname()` change + Lenis top-scroll sync.
   - *Trade-off:* Uses a delegated document listener rather than explicit link wrappers, in exchange for zero changes across existing `<Link>` call sites and automatic coverage for future links.
2. **Option 2 — Custom `<TransitionLink>` + React Context:**
   - Explicit wrapper component replacing `next/link`. Rejected because it requires modifying every internal link file and silently breaks if future code uses `next/link`.
3. **Option 3 — Browser View Transitions API:**
   - Rejected because it cannot faithfully reproduce Kokoh Garage's GSAP `DrawSVG` + dynamic `strokeWidth` brush animation consistently across browsers.

**Why Option 1:** Closest behavioral match to Kokoh Garage's SvelteKit `beforeNavigate`/`afterNavigate` architecture with zero maintenance burden across routes.

## Decided Details

- **Scope:** Full — initial load reveal + exit/enter transitions across internal routes (user decision).
- **Color:** Lime `#a3e635` matching the portfolio's existing accent (`CatalogStickerShortcut`, selection/brand accents) instead of Kokoh Garage's `#0038ff` (proposed default, accepted).
- **Interception strategy:** Option 1 — root capture-phase click interceptor (user decision).

## Left to the Builder

- Exact module organization (e.g., GSAP timeline helpers in `src/lib/motion/page-transition.ts`, overlay + navigation controller in `src/components/layouts/page-transition.tsx`, CSS rules in `src/app/globals.css`, root mount in `src/app/layout.tsx`).
- Clean Lenis scroll-to-top synchronization between `PageTransition` and `ScrollSmoothLayout` (e.g., custom window event so Lenis jumps immediately to `0` while covered by the splash).
- Exact safety timeout duration for stalled navigation recovery (suggested: ~2.5s) and verification across `/`, `/portfolio`, and `/experience`.
