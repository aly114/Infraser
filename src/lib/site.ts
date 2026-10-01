export const SITE_NAME = "Infraser";

export const SITE_DESCRIPTION =
  "Cursuri, tips din șantier și normative de infrastructură rutieră, explicate pentru ingineri la început de drum.";

/**
 * Absolute site URL, used for canonical links, Open Graph and the sitemap.
 * Optional NEXT_PUBLIC_SITE_URL wins; on Vercel the production domain is picked
 * up automatically, so the site still deploys with zero environment variables.
 */
export function resolveSiteUrl(env: Record<string, string | undefined> = process.env): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

/**
 * Open Graph fields every page shares. Next.js replaces (not merges) a parent's
 * `openGraph` when a page sets its own, so pages spread these in.
 */
export const OG_DEFAULTS = { locale: "ro_RO", siteName: SITE_NAME } as const;
