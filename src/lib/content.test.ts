import { describe, it, expect, afterEach } from "vitest";
import {
  LEARNING_PATH,
  getPathStep,
  getRelated,
  getResource,
  materialsLabel,
  resourceCode,
  resources,
} from "./content";
import { formatDate, latestArticles } from "./articles";
import { resolveSiteUrl } from "./site";

describe("catalogue data", () => {
  it("has unique slugs", () => {
    expect(new Set(resources.map((r) => r.slug)).size).toBe(resources.length);
  });

  it("only references existing resources in the learning path", () => {
    for (const slug of LEARNING_PATH) expect(getResource(slug), slug).toBeDefined();
  });

  it("numbers resources per type", () => {
    const codes = resources.map(resourceCode);
    expect(new Set(codes).size).toBe(codes.length);
    expect(resourceCode(resources[0])).toBe("C-01");
  });
});

describe("materialsLabel", () => {
  it("follows Romanian plural rules", () => {
    expect(materialsLabel(0)).toBe("0 materiale");
    expect(materialsLabel(1)).toBe("1 material");
    expect(materialsLabel(8)).toBe("8 materiale");
    expect(materialsLabel(19)).toBe("19 materiale");
    expect(materialsLabel(20)).toBe("20 de materiale");
    expect(materialsLabel(101)).toBe("101 materiale");
    expect(materialsLabel(120)).toBe("120 de materiale");
  });
});

describe("getPathStep", () => {
  it("links each step to its neighbours", () => {
    const first = getPathStep(LEARNING_PATH[0])!;
    expect(first.index).toBe(0);
    expect(first.prev).toBeUndefined();
    expect(first.next?.slug).toBe(LEARNING_PATH[1]);
  });

  it("is undefined outside the path", () => {
    const outside = resources.find((r) => !LEARNING_PATH.includes(r.slug))!;
    expect(getPathStep(outside.slug)).toBeUndefined();
  });
});

describe("getRelated", () => {
  it("never includes the resource itself and prefers the same type", () => {
    const resource = resources[0];
    const related = getRelated(resource, 3);
    expect(related).toHaveLength(3);
    expect(related.some((r) => r.slug === resource.slug)).toBe(false);
    expect(related[0].type).toBe(resource.type);
  });
});

describe("articles", () => {
  const originalTz = process.env.TZ;
  afterEach(() => {
    process.env.TZ = originalTz;
  });

  it("formats the calendar day regardless of the machine time zone", () => {
    for (const tz of ["UTC", "Europe/Bucharest", "America/New_York", "Pacific/Honolulu"]) {
      process.env.TZ = tz;
      expect(formatDate("2026-05-20"), tz).toBe("20 mai 2026");
    }
  });

  it("lists the newest article first", () => {
    const [first, second] = latestArticles(2);
    expect(first.date >= second.date).toBe(true);
  });
});

describe("resolveSiteUrl", () => {
  it("prefers the explicit URL and strips trailing slashes", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://infraser.ro/" })).toBe("https://infraser.ro");
  });

  it("falls back to the Vercel production domain, then localhost", () => {
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "infraser.vercel.app" })).toBe(
      "https://infraser.vercel.app",
    );
    expect(resolveSiteUrl({})).toBe("http://localhost:3000");
  });
});
