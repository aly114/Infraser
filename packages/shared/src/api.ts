import { z } from "zod";
import { resourceTypeSchema } from "./content.js";

/** Optional filter for the resource list endpoint. */
export const listResourcesQuerySchema = z.object({
  type: resourceTypeSchema.optional(),
});
export type ListResourcesQuery = z.infer<typeof listResourcesQuerySchema>;

/** Shape of error responses returned by the API. */
export const apiErrorSchema = z.object({
  error: z.string(),
});
export type ApiError = z.infer<typeof apiErrorSchema>;

export const subscriptionStatusSchema = z.object({
  isPremium: z.boolean(),
});
export type SubscriptionStatus = z.infer<typeof subscriptionStatusSchema>;
