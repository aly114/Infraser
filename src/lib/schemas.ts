import { z } from "zod";

/**
 * Domain types and the validation schemas for everything that crosses an API
 * boundary. Route handlers validate untrusted input against these; components
 * import the inferred types. One source of truth.
 */

export const resourceTypeSchema = z.enum(["course", "tip", "normative"]);
export type ResourceType = z.infer<typeof resourceTypeSchema>;

export const accessTierSchema = z.enum(["free", "premium"]);
export type AccessTier = z.infer<typeof accessTierSchema>;

export const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Parola trebuie să aibă cel puțin 8 caractere."),
});
export type Credentials = z.infer<typeof credentialsSchema>;

export const publicUserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  isPremium: z.boolean(),
});
export type PublicUser = z.infer<typeof publicUserSchema>;

export const RESOURCE_SECTIONS: { type: ResourceType; label: string }[] = [
  { type: "course", label: "Cursuri" },
  { type: "tip", label: "Tips & tricks" },
  { type: "normative", label: "Normative" },
];
