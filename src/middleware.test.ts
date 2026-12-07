import { describe, expect, it } from "vitest";

/** Mirrors middleware barePath + isLegacyGonePath without Next request plumbing. */
function barePath(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|de|tr)(?=\/|$)/, "");
  return stripped.length > 0 ? stripped : "/";
}

function isLegacyGonePath(pathname: string): boolean {
  const path = barePath(pathname);
  return path === "/guides" || path.startsWith("/guides/") || path === "/for" || path.startsWith("/for/");
}

describe("legacy gone paths", () => {
  it("flags old CMMS guides and /for hubs with or without locale", () => {
    expect(isLegacyGonePath("/guides/cmms-implementation-timeline")).toBe(true);
    expect(isLegacyGonePath("/en/guides/downtime-cost-calculator")).toBe(true);
    expect(isLegacyGonePath("/tr/for/pharma-manufacturing")).toBe(true);
    expect(isLegacyGonePath("/de/for")).toBe(true);
    expect(isLegacyGonePath("/for/metal-fabrication")).toBe(true);
  });

  it("leaves current product and SEO paths alone", () => {
    expect(isLegacyGonePath("/en/sheet-metal")).toBe(false);
    expect(isLegacyGonePath("/wiring-harnesses")).toBe(false);
    expect(isLegacyGonePath("/en/bend-allowance-calculator")).toBe(false);
    expect(isLegacyGonePath("/")).toBe(false);
    expect(isLegacyGonePath("/en")).toBe(false);
  });
});
