# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What Infraser is

A learning platform for **early-career engineers**, focused on **road infrastructure** (drumuri,
autostrăzi): courses, tips & tricks, and normative/standards content. Content is in Romanian.

**Current scope: frontend only.** This is a static Next.js site with no backend and no database, so it
deploys to Vercel with **zero environment variables**. The earlier full-stack version (auth, Prisma +
Postgres, API routes, n8n automations) was removed to unblock deployment and lives in git history (through
commit `6a8ba10`); it will be reintroduced when the database comes back.

## Stack & architecture

A single **Next.js 16** app (App Router, Turbopack, React 19, TypeScript, **Tailwind v4**), rendered as
**static pages** (SSG). No data fetching at runtime. Node >= 22.12 (Vitest 5 needs it).

- Content is **static data**, the single source of truth (and what a database would later feed):
  - `src/lib/content.ts` — the catalogue: `Resource[]`, `ResourceType`, `AccessTier`, `RESOURCE_SECTIONS`
    (label, singular, code prefix, description per type), `LEVELS`, `LEARNING_PATH` (ordered slugs of the
    recommended path) and helpers `getResource`, `getSection`, `resourceCode` ("C-02"), `getLearningPath`,
    `getPathStep`, `getRelated`, `materialsLabel` (Romanian plural).
  - `src/lib/articles.ts` — the blog: `Article[]`, `getArticle`, `latestArticles`, `formatDate`
    (formats in UTC so the build machine's time zone can't shift the day).
- `src/lib/catalogue.ts` — catalogue filters, kept in the URL (`/catalog?tip=cursuri&acces=gratuit`):
  `parseFilter`, `filterResources`, `catalogueHref`. Build filter links with `catalogueHref`.
- `src/lib/site.ts` — `SITE_NAME`, `SITE_DESCRIPTION`, `SITE_URL` (optional `NEXT_PUBLIC_SITE_URL`, else
  Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, else localhost) and `OG_DEFAULTS`.
- `src/lib/access.ts` — the pure `isLocked(tier, isPremium)` gating rule.
- `src/lib/ads.ts` — AdSense config read from `NEXT_PUBLIC_ADSENSE_CLIENT` (+ optional slot ids).
- `src/app/`:
  - `layout.tsx` — fonts, metadata defaults (title template, Open Graph, `metadataBase`), skip link,
    header/footer shell, AdSense loader.
  - `page.tsx` — landing: hero with the cross-section drawing, stats strip, content types, recommended
    path (`#traseu`), latest articles, pricing (`#preturi`), first-step CTA.
  - `catalog/page.tsx` — full catalogue with filters. `r/[slug]` — resource page (body or paywall, data
    sheet, path navigation, related). `articole` + `articole/[slug]` — blog index + article.
  - `not-found.tsx` (404), `sitemap.ts`, `robots.ts`, `ads.txt/route.ts` (AdSense ads.txt).
  - All content pages are prerendered (`generateStaticParams`).
- `src/components/`:
  - `SiteHeader` (server) + `SiteNav` (`"use client"`: active link, mobile menu), `SiteFooter`, `Logo`.
  - `CrossSection` — the hero illustration (road cross-section as a drawing sheet, theme-aware SVG).
  - `Catalogue` (`"use client"`, URL-driven filters), `ResourceCard`, `ArticleRow`.
  - `ui.tsx` — shared bits: `button` classes, `Kicker`, `SectionHeading`, `PageHeader`, `TierBadge`,
    `LevelMeter`. `icons.tsx` — UI icons plus `TypeSign` (each resource type drawn as a road sign).
  - `AdUnit` (`"use client"`), `AdScript`.

### Ads / monetization (AdSense)

Entirely optional and off by default, so the site still deploys with zero env vars. Set
`NEXT_PUBLIC_ADSENSE_CLIENT` (e.g. `ca-pub-…`) to enable: `AdScript` injects the loader, the `ads.txt`
route serves the verification line, and a `google-adsense-account` meta tag is added. `<AdUnit slot="…">`
renders a real `<ins class="adsbygoogle">` only when both the client id and a slot are set (optional
`NEXT_PUBLIC_ADSENSE_SLOT_*`); otherwise it shows a labelled placeholder in dev and nothing in production.
**NEXT_PUBLIC_* vars are build-time** — set them in Vercel and redeploy for ads to appear.

### Access gating

`isLocked(tier, isPremium)` (`src/lib/access.ts`) is the single rule. In this frontend-only build there is
no logged-in user, so premium resources are always locked: the resource page renders a **paywall** and
the `body` is not rendered at all. Premium is not on sale yet, so the paywall and the pricing card say
"în curând" and point to free material instead of a checkout. Reuse `isLocked` rather than re-checking the
tier inline.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static production build
npm start            # serve the production build
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm test             # vitest (access rule, catalogue filters, content helpers)
npx vitest run src/lib/access.test.ts   # a single test file
```

## Design system

"Drafting sheet + road signage": warm drafting paper, near-black ink, signal yellow (road marking),
motorway-sign green, hairline rules, small radii, monospace labels.

- **Tokens** live in `src/app/globals.css` as CSS variables, exposed to Tailwind via `@theme inline`:
  `paper`, `paper-raised`, `ink`, `ink-2`, `ink-3`, `rule`, `rule-strong`, `asphalt`, `asphalt-2`,
  `on-asphalt`, `on-asphalt-2`, `signal`, `signal-strong`, `on-signal`, `free`, `free-tint`, plus fixed
  `sign-blue` / `sign-red`. Use them as normal classes (`bg-paper`, `text-ink-3`, `border-rule`).
- **Light and dark** follow the OS (`prefers-color-scheme`); every colour is a token, so new UI should use
  tokens, not raw hex, to work in both. Text tokens are checked for WCAG AA (≥ 4.5:1) in both themes.
- **Fonts** (`next/font/google`, Romanian glyphs via `latin-ext`): Barlow (`font-sans`, body), Barlow
  Condensed (`font-display`, headings), IBM Plex Mono (`font-mono`, labels/metadata).
- Utilities: `drafting-grid`, `marker` (highlighted phrase), `.road-dash` (+ `.road-dash-moving`,
  animated only without reduced motion), `.prose-road` (long-form text).

## Conventions

- **Server-first.** Components are server components by default; `"use client"` only for interactivity
  (`SiteNav`, `Catalogue`, `AdUnit`). Pages stay statically prerenderable. Anything reading
  `useSearchParams` must sit inside `<Suspense>` (see `Catalogue`) or the static build fails.
- Path alias `@/*` → `src/*`.
- Dynamic route `params` is a **Promise** in Next 16 — `await params` in `page.tsx`/`generateMetadata`.
- `<html data-scroll-behavior="smooth">` must stay: with CSS smooth scrolling, Next 16 otherwise leaves a
  new page scrolled part-way down after client navigation.
- A page that sets `openGraph` replaces the layout's, so spread `OG_DEFAULTS` into it.
- Keep `LEARNING_PATH` slugs valid (a test checks them).
- After deleting routes, clear stale generated types with `rm -rf .next` before `npm run typecheck`.

## Deployment (Vercel)

Zero-config: import the repo into Vercel (auto-detects Next.js) and deploy. **No environment variables,
no database.** The build is `next build`; every page is prerendered (static / SSG). Canonical URLs and the
sitemap use the Vercel production domain automatically; set `NEXT_PUBLIC_SITE_URL` once a custom domain
exists. To turn on ads, add `NEXT_PUBLIC_ADSENSE_CLIENT` (and optional `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE` /
`NEXT_PUBLIC_ADSENSE_SLOT_LIST`) and redeploy.

## Bringing the backend back

When adding accounts/payments/persistence again, restore from git history (Prisma schema, `src/lib/db.ts`,
`auth.ts`, `env.ts`, `n8n.ts`, the `api/` routes) and point `src/lib/content.ts`'s shape at the DB. Keep
`isLocked` as the gating rule and recompute `isPremium` per-user server-side.

## Working in this repo

Develop on the branch assigned to your session; don't push to other branches without explicit permission.
Keep this file in sync with the actual scope.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
