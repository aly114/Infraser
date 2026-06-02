import type { AccessTier } from "@infraser/shared";

/**
 * The single rule that gates premium content. Pure and dependency-free so it
 * can be unit-tested and reused by every route that returns resources.
 */
export function isLocked(tier: AccessTier, isPremium: boolean): boolean {
  return tier === "premium" && !isPremium;
}
