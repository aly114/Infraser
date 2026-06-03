import { z } from "zod";

/**
 * Validated server config. Read once here; import `env` elsewhere instead of
 * reaching into `process.env`.
 *
 * Production is strict: DATABASE_URL is always required, and JWT_SECRET must be
 * a real secret (no insecure fallback). Local dev gets a convenient default
 * JWT_SECRET so the app boots with minimal setup.
 */
const isProd = process.env.NODE_ENV === "production";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required."),
  JWT_SECRET: isProd
    ? z.string().min(16, "JWT_SECRET must be set to a strong value (>= 16 chars) in production.")
    : z.string().min(1).default("dev-insecure-secret-change-me"),
  N8N_WEBHOOK_URL: z.string().url().optional(),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  const issues = parsed.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n");
  throw new Error(`Invalid environment configuration:\n${issues}`);
}

export const env = parsed.data;
