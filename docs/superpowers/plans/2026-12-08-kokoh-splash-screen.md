# Kokoh-Style SVG Brush Splash Screen Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a full-screen Kokoh-Garage-style SVG brush-stroke splash screen and route transition (initial load reveal + internal route exit/enter sweep) in lime `#a3e635` across `/`, `/portfolio`, and `/experience`.

**Architecture:** Extract pure internal-link resolution and GSAP `DrawSVGPlugin` brush timelines into `src/lib/motion/page-transition.ts`, mount a single root `<PageTransition>` client component in `src/app/layout.tsx` that intercepts internal anchor clicks in the document capture phase, sync scroll-to-top with Lenis via a custom window event in `src/components/layouts/scroll-smooth-layout.tsx`, and style the SSR-visible overlay in `src/app/globals.css`.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript 5, Tailwind CSS v4, GSAP 3.13 (`gsap/DrawSVGPlugin`), Lenis 1.3, Node built-in test runner (`node:test` + `node:assert/strict`), Biome / Ultracite.

**Spec:** [docs/superpowers/specs/2026-12-08-kokoh-splash-screen-design.md](../specs/2026-12-08-kokoh-splash-screen-design.md)

## Global Constraints

- Splash accent color is `#a3e635` (solid SSR backdrop before hydration so there is zero flash of underlying content).
- SVG geometry matches Kokoh Garage: `130vw × 130vh` `.transition__shape`, `viewBox="0 0 1000 1000"`, `preserveAspectRatio="none"`, exact swirling `<path>` scaled to `strokeWidth: "42%"` at peak coverage so no viewport corners leak.
- Do not modify existing `<Link>` call sites, unused `DelayLayout`, or Suspense `LoaderBrand`.
- Respect `prefers-reduced-motion: reduce` in both CSS (hidden immediately) and JS (skip animations and interception).
- All code and tests must pass `bun run lint` (`biome check`, Ultracite rules: no `any`, no `console`, no magic numbers outside `src/components/ui/**`, `import type`, `node:` builtins, SVG `<title>`).
- Use `node:test` + `node:assert/strict` (no `@types/bun` in repo) so `bun x tsc --noEmit` stays green.

## Review Focus

- Same-page hash anchors (`/#work` while on `/`) bypass interception, whereas cross-route hash links (`/#work` while on `/portfolio`) trigger the brush transition and preserve `#work` without clobbering scroll position on arrival.
- Non-standard links and modifier clicks (`mailto:`, `tel:`, external origin, `target="_blank"`, `download`, Ctrl/Meta/Shift/Alt-click, middle-click, `defaultPrevented`, `data-no-transition`) bypass interception untouched.
- Rapid double-clicks while a brush-out transition is in progress are swallowed cleanly (`preventDefault` + `stopPropagation`) instead of firing competing navigations or leaking through to native navigation.
- Stalled navigation, same-path redirect, or browser Back/Forward (`popstate`) mid-transition clears via fallback timeout (`2500ms`) or `popstate` recovery so the overlay can never stay stuck covering the screen.
- `prefers-reduced-motion: reduce` hides `[data-transition-wrap]` in CSS before hydration and skips click interception so navigation stays instantaneous.

---

### Task 1: Motion Engine & Internal Navigation Resolver

**Files:**
- Create: `src/lib/motion/page-transition.ts`
- Test: `src/lib/motion/page-transition.test.ts`

**Interfaces:**
- Consumes: `gsap`, `gsap/DrawSVGPlugin`
- Produces (exported from `src/lib/motion/page-transition.ts`):
  - `TRANSITION_COLOR = "#a3e635"`
  - `TRANSITION_SCROLL_TOP_EVENT = "page-transition-scroll-top"`
  - `TRANSITION_FALLBACK_TIMEOUT_MS = 2500`
  - `TRANSITION_SVG_PATH: string`
  - `type TransitionLinkCandidate = { href: string | null; target: string | null; hasDownload: boolean; hasNoTransition: boolean; defaultPrevented: boolean; button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; currentOrigin: string; currentPathname: string; }`
  - `resolveInternalNavigationTarget(candidate: TransitionLinkCandidate): string | null`
  - `prefersReducedMotion(): boolean`
  - `playInitialTransitionReveal(wrap: HTMLElement | null): void`
  - `playRouteTransitionOut(wrap: HTMLElement | null): Promise<void>`
  - `playRouteTransitionIn(wrap: HTMLElement | null): void`
  - `resetActiveTransition(wrap: HTMLElement | null): void`

- [ ] **Step 1: Write the failing unit tests in `src/lib/motion/page-transition.test.ts`**

Create `src/lib/motion/page-transition.test.ts` using `node:test` and `node:assert/strict` (no exports, no magic numbers — define constants for mouse buttons). Test `resolveInternalNavigationTarget` with:
- Internal route change `/` -> `/portfolio` returns `"/portfolio"`.
- Cross-route hash + query `/portfolio` -> `/?tab=web#work` returns `"/?tab=web#work"`.
- Same-page hash `/` -> `/#work` returns `null`.
- Same pathname `/` -> `/` and `/portfolio` -> `/portfolio?sort=asc` returns `null`.
- External origin `https://kokoh-garage.vercel.app` returns `null`.
- Non-HTTP protocols (`mailto:hi@example.com`, `tel:+62123`, `javascript:void(0)`) return `null`.
- `target="_blank"`, `hasDownload: true`, `hasNoTransition: true`, `defaultPrevented: true` each return `null`.
- Non-primary button (`button: 1`) and modifier keys (`metaKey`, `ctrlKey`, `shiftKey`, `altKey`) each return `null`.
- Missing/empty `href` (`null` or `""`) returns `null`.

- [ ] **Step 2: Run the test to verify it fails**

Run: `node --test src/lib/motion/page-transition.test.ts`
Expected: FAIL with module-not-found error for `./page-transition.ts`.

- [ ] **Step 3: Implement `src/lib/motion/page-transition.ts`**

Implement the exported constants, `TransitionLinkCandidate`, `resolveInternalNavigationTarget`, `prefersReducedMotion`, `resetActiveTransition`, `playInitialTransitionReveal`, `playRouteTransitionOut`, and `playRouteTransitionIn`:
- Store all numeric timings and stroke widths as named constants (`INITIAL_HOLD_SEC = 0.18`, `INITIAL_REVEAL_SEC = 0.95`, `OUT_DRAW_SEC = 0.45`, `OUT_STROKE_SEC = 0.36`, `OUT_STROKE_AT_SEC = 0.1`, `OUT_BG_SEC = 0.12`, `OUT_BG_AT_SEC = 0.36`, `IN_HOLD_SEC = 0.06`, `IN_REVEAL_SEC = 0.85`, `PRIMARY_MOUSE_BUTTON = 0`, etc.) to satisfy Ultracite `noMagicNumbers`.
- Lazily register `DrawSVGPlugin` once in the browser (`if (registered || typeof window === "undefined") return`).
- Track a module-level `activeTransitionTl: gsap.core.Timeline | null` and kill prior timelines + path tweens before starting any new animation (`resetTransitionTimeline`).
- Exact Kokoh Garage brush path (`TRANSITION_SVG_PATH`):
  `"M43 259C296 11.5688 994 -3 922.994 498.259C851.988 999.517 281.229 1004.28 123 767C-35.2287 529.721 179 259 472 259C765 259 792 498.259 659 654C526 809.741 319 755 285 669.001C251 583.001 299 452 496 452C693 452 876.073 639.171 935 937.001"`
- `playInitialTransitionReveal`: starts solid `TRANSITION_COLOR` with `drawSVG: "0% 100%"`, `strokeWidth: "42%"`, sets `data-transition-ready=""` and `backgroundColor: "transparent"` at `0.18s`, tweens to `drawSVG: "100% 100%"`, `strokeWidth: "4%"` over `0.95s` (`power1.inOut`), then hides (`autoAlpha: 0`, `strokeWidth: "0%"`, `drawSVG: "0% 0%"`). If `prefersReducedMotion()` or no paths, immediately sets `data-transition-ready=""` and `autoAlpha: 0`.
- `playRouteTransitionOut`: returns a `Promise<void>` that sweeps from `strokeWidth: "6%"`, `drawSVG: "0% 0%"` to `drawSVG: "0% 100%"` (`0.45s`), `strokeWidth: "42%"` (`0.36s` at `0.1s`), and `backgroundColor: TRANSITION_COLOR` (`0.12s` at `0.36s`), resolving on complete. Resolves immediately if `prefersReducedMotion()` or missing wrap/paths.
- `playRouteTransitionIn`: starts at `autoAlpha: 1`, `backgroundColor: TRANSITION_COLOR`, `drawSVG: "0% 100%"`, `strokeWidth: "42%"`, clears wrap bg at `0.06s`, tweens to `drawSVG: "100% 100%"`, `strokeWidth: "4%"` over `0.85s` (`power1.inOut`), hides cleanly on complete.
- `resetActiveTransition`: kills active timeline and sets `autoAlpha: 0`, `backgroundColor: "transparent"`, `strokeWidth: "0%"`, `drawSVG: "0% 0%"` on paths.

- [ ] **Step 4: Run tests and linter to verify Task 1 passes**

Run: `node --test src/lib/motion/page-transition.test.ts; bun run lint; bun x tsc --noEmit`
Expected: All unit tests PASS, `biome check` reports 0 errors, `tsc --noEmit` exits 0.

- [ ] **Step 5: Commit Task 1**

```bash
git add src/lib/motion/page-transition.ts src/lib/motion/page-transition.test.ts
git commit -m "feat: add kokoh-style brush transition engine and link resolver"
```

---

### Task 2: Overlay Styles, Lenis Scroll-Top Hook & Root `<PageTransition>` Integration

**Files:**
- Modify: `src/app/globals.css:115-126`
- Modify: `src/components/layouts/scroll-smooth-layout.tsx:42-65`
- Create: `src/components/layouts/page-transition.tsx`
- Modify: `src/app/layout.tsx:1-51`

**Interfaces:**
- Consumes from Task 1 (`@/lib/motion/page-transition`):
  - `TRANSITION_FALLBACK_TIMEOUT_MS`
  - `TRANSITION_SCROLL_TOP_EVENT`
  - `TRANSITION_SVG_PATH`
  - `playInitialTransitionReveal`
  - `playRouteTransitionIn`
  - `playRouteTransitionOut`
  - `prefersReducedMotion`
  - `resetActiveTransition`
  - `resolveInternalNavigationTarget`
- Produces:
  - Default export `PageTransition` React component mounted in `src/app/layout.tsx`
  - Window custom event listener `TRANSITION_SCROLL_TOP_EVENT` in `ScrollSmoothLayout`
  - CSS rules for `[data-transition-wrap]`, `[data-transition-wrap][data-transition-ready]`, `.transition__shape`, `.transition__svg`, and `@media (prefers-reduced-motion: reduce)` in `src/app/globals.css`

- [ ] **Step 1: Add page transition overlay styles to `src/app/globals.css`**

Append to `src/app/globals.css`:
- `[data-transition-wrap]`: `position: fixed; inset: 0; z-index: 9999; pointer-events: none; background-color: #a3e635; display: flex; align-items: center; justify-content: center; overflow: hidden;`
- `[data-transition-wrap][data-transition-ready]`: `background-color: transparent;`
- `.transition__shape`: `width: 130vw; height: 130vh; color: #a3e635;`
- `.transition__svg`: `width: 100%; height: 100%; overflow: visible;`
- `@media (prefers-reduced-motion: reduce) { [data-transition-wrap] { display: none; } }`

- [ ] **Step 2: Wire `TRANSITION_SCROLL_TOP_EVENT` listener in `src/components/layouts/scroll-smooth-layout.tsx`**

Import `TRANSITION_SCROLL_TOP_EVENT` from `@/lib/motion/page-transition`. Inside the existing `useEffect` in `ScrollSmoothLayout`, register a `window` listener for `TRANSITION_SCROLL_TOP_EVENT` that calls `lenis.scrollTo(0, { immediate: true })` and clean it up on unmount.

- [ ] **Step 3: Create `src/components/layouts/page-transition.tsx`**

Implement `"use client"` `<PageTransition />` using `usePathname` and `useRouter` from `next/navigation`:
- Renders `<div aria-hidden="true" data-transition-wrap="" ref={wrapRef}>` wrapping `<div className="transition__shape">` and `<svg className="transition__svg" fill="none" preserveAspectRatio="none" viewBox="0 0 1000 1000" width="100%" xmlns="http://www.w3.org/2000/svg">` with `<title>Page transition</title>` and `<path d={TRANSITION_SVG_PATH} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={0} />`.
- **Initial mount effect:** Waits for `document.fonts?.ready` (catching errors silently), checks `cancelled`, calls `playInitialTransitionReveal(wrapRef.current)`, sets `initialDoneRef.current = true`. On cleanup, clears any fallback timer and calls `resetActiveTransition(wrapRef.current)`.
- **Capture-phase `click` + `popstate` effect:**
  - Registers `document.addEventListener("click", handleClick, true)`.
  - In `handleClick`: skips if `!initialDoneRef.current` or `prefersReducedMotion()`. Finds closest `a[href]` from `event.target`. Calls `resolveInternalNavigationTarget(...)` with the anchor's attributes, event flags, `window.location.origin`, and `window.location.pathname`.
  - If `targetPath` is `null`, returns immediately.
  - Calls `event.preventDefault()` and `event.stopPropagation()`.
  - If `isTransitioningRef.current` is already `true`, returns (swallowing rapid double-clicks).
  - Sets `isTransitioningRef.current = true`, `pendingRevealRef.current = true`, arms fallback timer (`TRANSITION_FALLBACK_TIMEOUT_MS`) that resets refs and runs `playRouteTransitionIn(wrapRef.current)` if pathname never changes.
  - Awaits `playRouteTransitionOut(wrapRef.current)`, then calls `router.push(targetPath)` (guarded by mounted check).
  - Registers `window.addEventListener("popstate", handlePopState)`: if `isTransitioningRef.current || pendingRevealRef.current`, clears fallback timer, resets refs, and calls `resetActiveTransition(wrapRef.current)`.
- **Pathname change reveal effect (`[pathname]`):**
  - Tracks `prevPathnameRef.current`. When `pathname !== prevPathnameRef.current`: updates `prevPathnameRef.current = pathname`.
  - If `pendingRevealRef.current` is `true`: clears fallback timer, resets `pendingRevealRef.current = false` and `isTransitioningRef.current = false`; if `!window.location.hash`, dispatches `new CustomEvent(TRANSITION_SCROLL_TOP_EVENT)` and calls `window.scrollTo(0, 0)`; then calls `requestAnimationFrame(() => playRouteTransitionIn(wrapRef.current))`.

- [ ] **Step 4: Mount `<PageTransition />` in `src/app/layout.tsx`**

Import `PageTransition` from `@/components/layouts/page-transition` and render `<PageTransition />` as the first child inside `<body>`, right before `<ScrollSmoothLayout>{children}</ScrollSmoothLayout>`.

- [ ] **Step 5: Run tests, lint, typecheck, and production build**

Run: `node --test src/lib/motion/page-transition.test.ts; bun run lint; bun x tsc --noEmit; bun run build`
Expected: All unit tests PASS, `biome check` 0 errors, `tsc --noEmit` 0 errors, `next build --turbopack` succeeds cleanly.

- [ ] **Step 6: Commit Task 2**

```bash
git add src/app/globals.css src/components/layouts/scroll-smooth-layout.tsx src/components/layouts/page-transition.tsx src/app/layout.tsx
git commit -m "feat: integrate kokoh-style lime brush splash screen and route transitions"
```

---

### Task 3: End-to-End Browser Verification

**Files:**
- No product files modified (verification only; fix any discovered issue before completing).

- [ ] **Step 1: Verify live behavior in a real browser against `next start`**

Start the built app (`bun run start` on a local port) and run a Playwright verification script (or headless browser check) confirming:
1. Initial load on `/`: `[data-transition-wrap]` starts visible, sets `data-transition-ready`, and settles to `opacity: 0` with `0` console/page errors.
2. Clicking the internal link to `/portfolio` (`CatalogStickerShortcut` or `View Full Catalog`): overlay sweeps to peak `rgb(163, 230, 53)` (`#a3e635`) before pathname switches to `/portfolio`, then reveals `/portfolio` cleanly (`opacity: 0`, `scrollY === 0`).
3. Clicking `Back to Home` on `/portfolio`: sweeps full `#a3e635`, returns to `/`, settles cleanly (`opacity: 0`, `scrollY === 0`).
4. Clicking a same-page hash link (`#work`) on `/`: does NOT trigger the splash overlay.
5. Emulating `prefers-reduced-motion: reduce`: `[data-transition-wrap]` has `display: none` immediately and navigation to `/portfolio` succeeds instantaneously.

- [ ] **Step 2: Stop the temporary server and confirm clean `git status`**

Ensure the temporary server process is stopped and `git status` shows no stray scratch artifacts in the repo.
