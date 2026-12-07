import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import {
  createRevealScheduler,
  resolveInternalNavigationTarget,
  type TransitionLinkCandidate,
} from "./page-transition";

const PRIMARY_BUTTON = 0;
const MIDDLE_BUTTON = 1;
const ZERO_COUNT = 0;
const ONE_COUNT = 1;
const DEFAULT_ORIGIN = "https://vyan.example";
const SHAPE_RULE_REGEX = /\.transition__shape\s*\{[^}]*\}/;
const WIDTH_130VW_REGEX = /width:\s*130vw/;
const FLEX_SHRINK_ZERO_REGEX = /flex-shrink:\s*0/;

const makeCandidate = (
  overrides: Partial<TransitionLinkCandidate> = {}
): TransitionLinkCandidate => ({
  href: "/portfolio",
  target: null,
  hasDownload: false,
  hasNoTransition: false,
  defaultPrevented: false,
  button: PRIMARY_BUTTON,
  metaKey: false,
  ctrlKey: false,
  shiftKey: false,
  altKey: false,
  currentOrigin: DEFAULT_ORIGIN,
  currentPathname: "/",
  ...overrides,
});

describe("resolveInternalNavigationTarget", () => {
  it("returns target path for internal route navigation", () => {
    const result = resolveInternalNavigationTarget(
      makeCandidate({ href: "/portfolio", currentPathname: "/" })
    );
    assert.equal(result, "/portfolio");
  });

  it("preserves search and hash on cross-route navigation", () => {
    const result = resolveInternalNavigationTarget(
      makeCandidate({
        href: "/?tab=web#work",
        currentPathname: "/portfolio",
      })
    );
    assert.equal(result, "/?tab=web#work");
  });

  it("ignores same-page hash navigation", () => {
    assert.equal(
      resolveInternalNavigationTarget(
        makeCandidate({ href: "#work", currentPathname: "/" })
      ),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(
        makeCandidate({ href: "/#work", currentPathname: "/" })
      ),
      null
    );
  });

  it("ignores same-pathname navigation including query-only changes", () => {
    assert.equal(
      resolveInternalNavigationTarget(
        makeCandidate({ href: "/", currentPathname: "/" })
      ),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(
        makeCandidate({
          href: "/portfolio?sort=asc",
          currentPathname: "/portfolio",
        })
      ),
      null
    );
  });

  it("ignores external origins and non-http protocols", () => {
    assert.equal(
      resolveInternalNavigationTarget(
        makeCandidate({ href: "https://kokoh-garage.vercel.app" })
      ),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(
        makeCandidate({ href: "mailto:hi@example.com" })
      ),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ href: "tel:+62123456" })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(
        makeCandidate({ href: "javascript:void(0)" })
      ),
      null
    );
  });

  it("ignores links with target=_blank, download, data-no-transition, or defaultPrevented", () => {
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ target: "_blank" })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ hasDownload: true })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ hasNoTransition: true })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(
        makeCandidate({ defaultPrevented: true })
      ),
      null
    );
  });

  it("allows explicit target=_self for internal links", () => {
    assert.equal(
      resolveInternalNavigationTarget(
        makeCandidate({ href: "/experience", target: "_self" })
      ),
      "/experience"
    );
  });

  it("ignores non-primary button and modifier keys", () => {
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ button: MIDDLE_BUTTON })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ metaKey: true })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ ctrlKey: true })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ shiftKey: true })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ altKey: true })),
      null
    );
  });

  it("ignores missing or empty href", () => {
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ href: null })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ href: "" })),
      null
    );
    assert.equal(
      resolveInternalNavigationTarget(makeCandidate({ href: "   " })),
      null
    );
  });
});

describe("createRevealScheduler", () => {
  it("still reveals when pathname changes again before the first RAF fires", () => {
    const queuedFrames = new Map<number, () => void>();
    let nextId = 1;
    let revealCount = 0;
    let clearFallbackCount = 0;

    const scheduler = createRevealScheduler({
      scheduleFrame: (cb) => {
        const id = nextId;
        nextId += 1;
        queuedFrames.set(id, cb);
        return id;
      },
      cancelFrame: (id) => {
        queuedFrames.delete(id);
      },
      clearFallback: () => {
        clearFallbackCount += 1;
      },
      onReveal: () => {
        revealCount += 1;
      },
      onReset: () => {
        // Unused in this test case.
      },
    });

    scheduler.beginTransition();
    const cancelFirst = scheduler.onPathnameChange();
    // Simulate rapid second pathname commit before RAF fires
    cancelFirst();
    scheduler.onPathnameChange();

    assert.equal(revealCount, ZERO_COUNT);
    assert.equal(clearFallbackCount, ZERO_COUNT);
    assert.equal(queuedFrames.size, ONE_COUNT);

    for (const cb of queuedFrames.values()) {
      cb();
    }

    assert.equal(revealCount, ONE_COUNT);
    assert.equal(clearFallbackCount, ONE_COUNT);
    assert.equal(scheduler.isPending(), false);
  });

  it("resets overlay if popstate arrives between pathname commit and RAF", () => {
    const queuedFrames = new Map<number, () => void>();
    let nextId = 1;
    let revealCount = 0;
    let resetCount = 0;
    let clearFallbackCount = 0;

    const scheduler = createRevealScheduler({
      scheduleFrame: (cb) => {
        const id = nextId;
        nextId += 1;
        queuedFrames.set(id, cb);
        return id;
      },
      cancelFrame: (id) => {
        queuedFrames.delete(id);
      },
      clearFallback: () => {
        clearFallbackCount += 1;
      },
      onReveal: () => {
        revealCount += 1;
      },
      onReset: () => {
        resetCount += 1;
      },
    });

    scheduler.beginTransition();
    scheduler.onPathnameChange();
    scheduler.onPopState();

    for (const cb of queuedFrames.values()) {
      cb();
    }

    assert.equal(resetCount, ONE_COUNT);
    assert.equal(clearFallbackCount, ONE_COUNT);
    assert.equal(revealCount, ZERO_COUNT);
    assert.equal(scheduler.isPending(), false);
  });
});

describe("transition overlay CSS geometry", () => {
  it("prevents flex shrinking of .transition__shape below 130vw", () => {
    const css = readFileSync(
      new URL("../../app/globals.css", import.meta.url),
      "utf8"
    );
    const shapeBlock = css.match(SHAPE_RULE_REGEX)?.at(ZERO_COUNT) ?? "";
    assert.match(shapeBlock, WIDTH_130VW_REGEX);
    assert.match(shapeBlock, FLEX_SHRINK_ZERO_REGEX);
  });
});
