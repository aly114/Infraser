import type { AccessTier } from "./schemas";

/**
 * The single rule that gates premium content. Pure and dependency-free so it
 * can be unit-tested and reused everywhere a resource is exposed.
 */
export function isLocked(tier: AccessTier, isPremium: boolean): boolean {
  return tier === "premium" && !isPremium;
}
