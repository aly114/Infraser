# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What Infraser is

A paid learning platform for **early-career engineers**: courses, tips & tricks, and standards/normative
content. Free material is open; premium material is gated behind a subscription. Content is in Romanian.

## Stack & architecture

A **single Next.js 16 app** (App Router, Turbopack, React 19, TypeScript, Tailwind v4). There is no
separate backend — the same app renders the UI and serves the API:

- **Reads** happen in **async server components** that query the database directly via Prisma (e.g.
  `src/app/page.tsx`, `src/app/r/[slug]/page.tsx`). No client-side fetching for page data.
- **Mutations** are **route handlers** under `src/app/api/**/route.ts` (auth, subscription), called from
  small `"use client"` components.
- `src/lib/` is the core: `db.ts` (Prisma singleton), `auth.ts` (sessions), `access.ts` (the gating rule),
  `schemas.ts` (Zod validation + domain types), `env.ts` (validated config), `n8n.ts` (automation hook).
- Persistence is **Prisma + PostgreSQL** (`prisma/schema.prisma`, two models: `User`, `Resource`).
  Schema changes go through **migrations** (`prisma/migrations/`), not `db push`.

### Access gating — the core domain rule

Premium content must never leak to non-subscribers. The mechanism:

- `src/lib/access.ts` exposes the single pure rule `isLocked(tier, isPremium)`. It is unit-tested
  (`src/lib/access.test.ts`) and reused everywhere a resource is shown — do not re-implement it inline.
- The catalogue (`/`) shows summaries with a lock badge. The detail page (`/r/[slug]`) computes `locked`
  **server-side**; when locked it renders a paywall and **the `body` field is never sent to the client**.
- A user becomes premium via `POST /api/subscription/checkout`. **This is a stub** that flips
  `User.isPremium` directly so the flow is testable without payment credentials. Real Stripe integration
  goes here (`src/app/api/subscription/checkout/route.ts`): create a Checkout Session, return its URL, and
  flip `isPremium` from the webhook.

### Auth

JWT in an **httpOnly cookie** (`infraser_session`). `src/lib/auth.ts` owns it all: password hashing
(bcryptjs), token sign/verify, `sessionCookieOptions()`, and `getCurrentUser()` (reads the cookie via
`next/headers` and loads the user). Route handlers set/clear the cookie on the `NextResponse`. Server
components and route handlers call `getCurrentUser()` — never trust the client for identity or access.

### n8n automations

`docker-compose.yml` runs a self-hosted **n8n** (workflow automation) on port 5678. The app fires
fire-and-forget domain events to it via `src/lib/n8n.ts` → `triggerAutomation(event, data)`, which POSTs
to `N8N_WEBHOOK_URL` when set (currently wired on `user.registered` and `subscription.activated`). To use
it: `npm run n8n`, open http://localhost:5678, create the owner account, and **import**
`n8n/workflows/welcome-on-subscription.json` (Workflows → Import from File → Activate). That first workflow
listens on `POST /webhook/infraser`, branches on the event, and prepares a welcome email — swap its final
NoOp for a Send Email node once SMTP creds are added. Paste the webhook URL into `N8N_WEBHOOK_URL` in
`.env`. Failures never break a request.

## Commands

```bash
npm install                  # also runs `prisma generate` (postinstall)
cp .env.example .env
npm run db:up                # start local Postgres (docker compose up -d db)
npx prisma migrate dev       # apply migrations + regenerate client
npm run db:seed              # load sample courses, tips, normative content
npm run dev                  # Next.js dev server on http://localhost:3000
npm run n8n                  # start n8n on http://localhost:5678 (Docker)
```

| Task | Command |
| --- | --- |
| Build | `npm run build` |
| Start production server | `npm start` |
| Typecheck | `npm run typecheck` |
| Lint | `npm run lint` |
| All tests | `npm test` |
| A single test file | `npx vitest run src/lib/access.test.ts` |
| Tests matching a name | `npx vitest run -t "isLocked"` |
| Re-seed content | `npm run db:seed` |

## Conventions

- **Validate untrusted input at the edge** with the Zod schemas in `src/lib/schemas.ts` (request bodies,
  etc.). Components import the inferred types from the same file — one source of truth.
- **`src/lib/env.ts` is the only place that reads `process.env`.** Import the typed `env` elsewhere.
- **Server-first.** Default to server components + direct Prisma queries; reach for `"use client"` only for
  interactivity (forms, buttons). Keep route handlers for mutations.
- Path alias `@/*` → `src/*`.
- `r.tier`/`r.type` come from the DB as `string`; narrow them through the `accessTierSchema` /
  `resourceTypeSchema` (or `as AccessTier`) at the read site, since the schema stores them as plain text.

## Deployment (Vercel + managed Postgres)

- Target is **Vercel** with a **managed Postgres** (Neon / Supabase / Vercel Postgres). SQLite is gone.
- Vercel runs the **`vercel-build`** script (`prisma generate && prisma migrate deploy && next build`), so
  migrations are applied automatically on every deploy. The plain `build` script stays clean (`next build`)
  for local use.
- Required env vars in the Vercel project: **`DATABASE_URL`** (pooled connection) and **`JWT_SECRET`**
  (>= 16 chars — production refuses to boot without it). **`DIRECT_URL`** (direct, non-pooled connection)
  is optional: `vercel-build` falls back to `DATABASE_URL` when it is unset, but set it explicitly when your
  provider's pooled URL can't run migrations (PgBouncer). `N8N_WEBHOOK_URL` is optional. The runtime only
  needs `DATABASE_URL`.
- With Neon/Supabase, `DATABASE_URL` is the pooled (PgBouncer) URL and `DIRECT_URL` the direct one; the
  Prisma `datasource` already wires `directUrl` so migrations use the non-pooled connection.
- `prisma generate` runs in both `postinstall` and `vercel-build` so the client is never stale on Vercel's
  cached installs. The generator includes the `rhel-openssl-3.0.x` binary target for the Lambda runtime.

## Gotchas

- `src/lib/env.ts` is strict in production: `DATABASE_URL` is always required and `JWT_SECRET` has no
  insecure fallback (it must be >= 16 chars). In local dev `JWT_SECRET` defaults to an insecure value.
- Local Postgres runs via `docker compose` (`npm run db:up`). After editing `prisma/schema.prisma`, create
  a migration with `npx prisma migrate dev` (never `db push`) and commit `prisma/migrations/`.
- n8n in Docker: the compose file sets `N8N_LISTEN_ADDRESS=0.0.0.0` (n8n defaults to IPv6 `::`, which fails
  on IPv6-less hosts) and uses a **named volume** `n8n_data` (a host bind mount hits uid permission errors
  because n8n runs as the `node` user). Don't revert these without a reason.

## Working in this repo

The active development branch is `claude/claude-md-docs-M7CHo`. Develop there; don't push to other
branches without explicit permission. Keep this file in sync when you replace the payment stub with a real
provider, add automation events, or change the data model.
