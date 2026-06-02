import { z } from "zod";

/**
 * Validated server config. Read once here; import `env` elsewhere instead of
 * reaching into `process.env`. Defaults let the app boot with no .env for local
 * dev (with a warning) — set real values before deploying.
 */
const envSchema = z.object({
  DATABASE_URL: z.string().default("file:./dev.db"),
  JWT_SECRET: z.string().min(1).default("dev-insecure-secret-change-me"),
  N8N_WEBHOOK_URL: z.string().url().optional(),
});

export const env = envSchema.parse(process.env);
