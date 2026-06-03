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
**static pages** (SSG). No data fetching at runtime.

- Content is **static data**: the catalogue in `src/lib/content.ts` (`Resource[]`, `ResourceType`,
  `AccessTier`, `RESOURCE_SECTIONS`; `getResource(slug)`) and the blog in `src/lib/articles.ts`
  (`Article[]`; `getArticle(slug)`, `formatDate`). These are the single source of truth and what a database
  would later feed.
- `src/app/` — `layout.tsx` (header/footer shell + AdSense loader), `page.tsx` (landing), `r/[slug]`
  (resource detail), `articole` + `articole/[slug]` (blog index + article), `ads.txt` (route handler that
  generates the AdSense ads.txt). All content pages are prerendered (`generateStaticParams`).
- `src/components/` — presentational + client islands: `SiteHeader`, `SiteFooter`, `RoadGraphic` (hero
  SVG), `ResourceCard`, `ArticleCard`, `Catalogue` (`"use client"` filter tabs), `AdUnit` (`"use client"`),
  `AdScript`, `icons.tsx`.
- `src/lib/access.ts` — the pure, unit-tested `isLocked(tier, isPremium)` gating rule.
- `src/lib/ads.ts` — AdSense config read from `NEXT_PUBLIC_ADSENSE_CLIENT` (+ optional slot ids).

### Ads / monetization (AdSense)

Entirely optional and off by default, so the site still deploys with zero env vars. Set
`NEXT_PUBLIC_ADSENSE_CLIENT` (e.g. `ca-pub-…`) to enable: `AdScript` injects the loader, the `ads.txt`
route serves the verification line, and a `google-adsense-account` meta tag is added. `<AdUnit slot="…">`
renders a real `<ins class="adsbygoogle">` only when both the client id and a slot are set (optional
`NEXT_PUBLIC_ADSENSE_SLOT_*`); otherwise it shows a labelled placeholder in dev and nothing in production.
**NEXT_PUBLIC_* vars are build-time** — set them in Vercel and redeploy for ads to appear.

### Access gating

`isLocked(tier, isPremium)` (`src/lib/access.ts`, tested in `access.test.ts`) is the single rule. In this
frontend-only build there is no logged-in user, so premium resources are always locked: the detail page
renders a **paywall** and the resource `body` is simply not rendered (the catalogue cards show a Premium
badge). Reuse `isLocked` rather than re-checking the tier inline.

## Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static production build
npm start            # serve the production build
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm test             # vitest (the access rule)
npx vitest run src/lib/access.test.ts   # a single test file
```

## Conventions

- **Server-first.** Components are server components by default; reach for `"use client"` only for
  interactivity (e.g. `Catalogue` filter tabs). Pages stay statically prerenderable.
- Path alias `@/*` → `src/*`.
- **Design tokens** live in `src/app/globals.css` under Tailwind v4's `@theme`: `--color-asphalt-*`
  (dark base) and `--color-signal-*` (amber accent = road signage). Use `asphalt-900`, `signal-400`, etc.
  as normal Tailwind classes. The animated dashed `.road-line` divider is defined there too.
- Dynamic route `params` is a **Promise** in Next 16 — `await params` in `page.tsx`/`generateMetadata`.
- After deleting routes, clear stale generated types with `rm -rf .next` before `npm run typecheck`.

## Deployment (Vercel)

Zero-config: import the repo into Vercel (auto-detects Next.js) and deploy. **No environment variables,
no database.** The build is `next build`; every page is prerendered (static / SSG). To turn on ads later,
add `NEXT_PUBLIC_ADSENSE_CLIENT` (and optional `NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE` /
`NEXT_PUBLIC_ADSENSE_SLOT_LIST`) in Vercel and redeploy.

## Bringing the backend back

When adding accounts/payments/persistence again, restore from git history (Prisma schema, `src/lib/db.ts`,
`auth.ts`, `env.ts`, `n8n.ts`, the `api/` routes) and point `src/lib/content.ts`'s shape at the DB. Keep
`isLocked` as the gating rule and recompute `isPremium` per-user server-side.

## Working in this repo

The active development branch is `claude/claude-md-docs-M7CHo`. Develop there; don't push to other
branches without explicit permission. Keep this file in sync with the actual scope.
