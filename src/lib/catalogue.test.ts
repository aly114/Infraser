import { describe, it, expect } from "vitest";
import { catalogueHref, filterResources, parseFilter, ALL } from "./catalogue";
import { resources } from "./content";

const params = (query: string) => new URLSearchParams(query);

describe("parseFilter", () => {
  it("defaults to everything", () => {
    expect(parseFilter(params(""))).toEqual(ALL);
  });

  it("reads the Romanian param values", () => {
    expect(parseFilter(params("tip=cursuri&acces=gratuit"))).toEqual({ type: "course", tier: "free" });
    expect(parseFilter(params("tip=normative&acces=premium"))).toEqual({
      type: "normative",
      tier: "premium",
    });
  });

  it("ignores unknown values", () => {
    expect(parseFilter(params("tip=altceva&acces=vip"))).toEqual(ALL);
  });
});

describe("filterResources", () => {
  it("returns everything for the default filter", () => {
    expect(filterResources(resources, ALL)).toHaveLength(resources.length);
  });

  it("combines type and tier", () => {
    const result = filterResources(resources, { type: "tip", tier: "free" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((r) => r.type === "tip" && r.tier === "free")).toBe(true);
  });
});

describe("catalogueHref", () => {
  it("omits default values", () => {
    expect(catalogueHref()).toBe("/catalog");
    expect(catalogueHref(ALL)).toBe("/catalog");
  });

  it("round-trips through parseFilter", () => {
    const filter = { type: "tip", tier: "free" } as const;
    const href = catalogueHref(filter);
    expect(href).toBe("/catalog?tip=tips&acces=gratuit");
    expect(parseFilter(params(href.split("?")[1]))).toEqual(filter);
  });
});
