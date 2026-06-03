# Infraser

Learning platform for early-career engineers, focused on **road infrastructure** — courses, tips & tricks,
and normative content (in Romanian).

**Current scope: frontend only.** A static **Next.js 16** site (App Router, React 19, TypeScript,
Tailwind v4) with no backend or database, so it deploys to Vercel with zero configuration. The catalogue
content lives in `src/lib/content.ts`.

## Quick start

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
database** — `/` is static and every resource page is prerendered (SSG).

## Status

Frontend-only static site with a modern road-infrastructure design (landing, catalogue with filters,
pricing, and resource pages with a premium paywall). Auth, payments, and persistence were removed to keep
deployment trivial and live in git history — they'll return when a database is added.

See [CLAUDE.md](./CLAUDE.md) for architecture and conventions.
