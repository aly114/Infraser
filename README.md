# Infraser

Learning platform for early-career engineers, focused on **road infrastructure** — courses, tips & tricks,
and normative content (in Romanian).

**Current scope: frontend only.** A static **Next.js 16** site (App Router, React 19, TypeScript,
Tailwind v4) with no backend or database, so it deploys to Vercel with zero configuration. The catalogue
lives in `src/lib/content.ts` and the articles in `src/lib/articles.ts`.

## Quick start

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Commands

| | |
| --- | --- |
| `npm run dev` | dev server |
| `npm run build` / `npm start` | static build / serve |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | lint |
| `npm test` | unit tests (Vitest) |

## Deploy to Vercel

Import the repo into Vercel (it auto-detects Next.js) and deploy. **No environment variables, no
database** — every page is prerendered (SSG). Optional: `NEXT_PUBLIC_SITE_URL` for a custom domain and
`NEXT_PUBLIC_ADSENSE_*` for ads.

## What's in it

- **Landing page** — hero with a road cross-section drawing, stats, the three content types, a
  recommended learning path, latest articles, pricing and a first-step call to action.
- **Catalogue** (`/catalog`) — filter by type and access; filters live in the URL so views can be shared.
- **Resource pages** (`/r/…`) — free material is readable directly; premium shows an honest "coming soon"
  paywall with free alternatives. Includes a data sheet, learning-path navigation and related material.
- **Articles** (`/articole`) — blog index and article pages, with optional AdSense slots.
- Light and dark theme (follows the OS), mobile menu, 404 page, sitemap, robots.txt, Open Graph tags.

Auth, payments, and persistence were removed to keep deployment trivial and live in git history —
they'll return when a database is added.

See [CLAUDE.md](./CLAUDE.md) for architecture and conventions.
