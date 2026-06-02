import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  DATABASE_URL: z.string().default("file:./dev.db"),
  JWT_SECRET: z.string().min(1).default("dev-insecure-secret-change-me"),
  PORT: z.coerce.number().int().positive().default(4000),
});

/**
 * Validated, typed config. Read once here and import `env` elsewhere — do not
 * reach into `process.env` directly throughout the codebase.
 */
export const env = envSchema.parse(process.env);

if (env.JWT_SECRET === "dev-insecure-secret-change-me") {
  console.warn("[env] Using the insecure default JWT_SECRET. Set JWT_SECRET before deploying.");
}
