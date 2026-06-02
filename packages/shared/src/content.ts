import { z } from "zod";

/** The kind of learning material. */
export const resourceTypeSchema = z.enum(["course", "tip", "normative"]);
export type ResourceType = z.infer<typeof resourceTypeSchema>;

/** Access tier. `premium` requires an active subscription. */
export const accessTierSchema = z.enum(["free", "premium"]);
export type AccessTier = z.infer<typeof accessTierSchema>;

/**
 * A resource as shown in a list. `body` is intentionally omitted here and for
 * premium-locked items so it never reaches the client unless access is granted.
 */
export const resourceSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  type: resourceTypeSchema,
  tier: accessTierSchema,
  title: z.string(),
  summary: z.string(),
  /** Set by the server: true when the current user may not read the body. */
  locked: z.boolean(),
});
export type ResourceSummary = z.infer<typeof resourceSummarySchema>;

/** A fully readable resource, returned only when access is granted. */
export const resourceDetailSchema = resourceSummarySchema.extend({
  body: z.string(),
});
export type ResourceDetail = z.infer<typeof resourceDetailSchema>;
