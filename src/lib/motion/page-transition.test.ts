import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  resolveInternalNavigationTarget,
  type TransitionLinkCandidate,
} from "./page-transition";

const PRIMARY_BUTTON = 0;
const MIDDLE_BUTTON = 1;
const DEFAULT_ORIGIN = "https://vyan.example";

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
