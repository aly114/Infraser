import type { AccessTier, Resource, ResourceType } from "./content";

/**
 * Catalogue filters live in the URL (`/catalog?tip=cursuri&acces=gratuit`) so a
 * filtered view can be linked to. Romanian, human-readable param values.
 */
export interface CatalogueFilter {
  type: ResourceType | "all";
  tier: AccessTier | "all";
}

export const ALL: CatalogueFilter = { type: "all", tier: "all" };

export const TYPE_PARAM: Record<ResourceType, string> = {
  course: "cursuri",
  tip: "tips",
  normative: "normative",
};

export const TIER_PARAM: Record<AccessTier, string> = {
  free: "gratuit",
  premium: "premium",
};

function fromParam<K extends string>(map: Record<K, string>, value: string | null): K | "all" {
  const match = (Object.keys(map) as K[]).find((key) => map[key] === value);
  return match ?? "all";
}

/** Unknown or missing values fall back to "all". */
export function parseFilter(params: { get(name: string): string | null }): CatalogueFilter {
  return {
    type: fromParam(TYPE_PARAM, params.get("tip")),
    tier: fromParam(TIER_PARAM, params.get("acces")),
  };
}

export function filterResources(resources: Resource[], filter: CatalogueFilter): Resource[] {
  return resources.filter(
    (r) =>
      (filter.type === "all" || r.type === filter.type) &&
      (filter.tier === "all" || r.tier === filter.tier),
  );
}

/** `/catalog`, `/catalog?tip=cursuri`, `/catalog?tip=tips&acces=gratuit`, … */
export function catalogueHref(filter: Partial<CatalogueFilter> = {}): string {
  const params = new URLSearchParams();
  if (filter.type && filter.type !== "all") params.set("tip", TYPE_PARAM[filter.type]);
  if (filter.tier && filter.tier !== "all") params.set("acces", TIER_PARAM[filter.tier]);
  const query = params.toString();
  return query ? `/catalog?${query}` : "/catalog";
}
