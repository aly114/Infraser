# Infraser

Paid learning platform for early-career engineers — courses, tips & tricks, and standards/normative
content (in Romanian). Free material is open; premium material is gated behind a subscription.

A single **Next.js 16** app (App Router, React 19, TypeScript, Tailwind v4) with **Prisma + PostgreSQL**,
plus self-hosted **n8n** for automations. Deploys to **Vercel**.

## Quick start

```bash
npm install                # also runs prisma generate
cp .env.example .env
npm run db:up              # start local Postgres (Docker)
npx prisma migrate dev     # apply migrations
npm run db:seed            # load sample courses, tips, and normative content
npm run dev                # http://localhost:3000
```

Register an account, browse the free catalogue, and use **Activează Premium** on the account page to
unlock premium content (the checkout is a stub until Stripe is wired up).

### Automations (n8n)

```bash
npm run n8n          # docker compose up -d n8n  ->  http://localhost:5678
```

Import the ready-made workflow `n8n/workflows/welcome-on-subscription.json` (Workflows → Import from File
→ Activate), then set `N8N_WEBHOOK_URL="http://localhost:5678/webhook/infraser"` in `.env`. The app POSTs
events (`user.registered`, `subscription.activated`) to it; the workflow prepares a welcome email on new
subscriptions. See `src/lib/n8n.ts` and `n8n/workflows/README.md`.

## Common commands

| | |
| --- | --- |
| `npm run dev` | dev server |
| `npm run build` / `npm start` | production build / serve |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | lint |
| `npm test` | unit tests (Vitest) |

## Deploy to Vercel

1. Create a managed Postgres (Neon, Supabase, or Vercel Postgres).
2. Import the repo into Vercel (it auto-detects Next.js).
3. Set these Environment Variables in the Vercel project:
   - `DATABASE_URL` — connection string (**required**)
   - `JWT_SECRET` — a long random string, ≥ 16 chars (**required**)
   - `DIRECT_URL` — direct (non-pooled) connection for migrations (optional; falls back to `DATABASE_URL`.
     Set it if your provider's pooled URL can't run migrations)
   - `N8N_WEBHOOK_URL` — optional
4. Deploy. Vercel runs `vercel-build` = `prisma generate && prisma migrate deploy && next build`, so the
   schema migrations are applied automatically on every deploy.
5. After the first deploy, seed content once against the production DB (locally, with prod `DATABASE_URL`):
   `npm run db:seed`.

See [CLAUDE.md](./CLAUDE.md) for architecture, conventions, and contributor guidance.

## Status

Working foundation: cookie-based JWT auth, server-side free/premium gating, a stubbed subscription flow,
and an n8n automation hook. **Payments are not real yet** — `POST /api/subscription/checkout` grants
premium directly; replace it with Stripe (see `src/app/api/subscription/checkout/route.ts`).
