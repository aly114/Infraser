# Infraser

Paid learning platform for early-career engineers — courses, tips & tricks, and standards/normative
content (in Romanian). Free material is open; premium material is gated behind a subscription.

A single **Next.js 16** app (App Router, React 19, TypeScript, Tailwind v4) with **Prisma + SQLite**, plus
self-hosted **n8n** for automations.

## Quick start

```bash
npm install
cp .env.example .env
npx prisma generate
npm run db:push      # create the SQLite schema
npm run db:seed      # load sample courses, tips, and normative content
npm run dev          # http://localhost:3000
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

See [CLAUDE.md](./CLAUDE.md) for architecture, conventions, and contributor guidance.

## Status

Working foundation: cookie-based JWT auth, server-side free/premium gating, a stubbed subscription flow,
and an n8n automation hook. **Payments are not real yet** — `POST /api/subscription/checkout` grants
premium directly; replace it with Stripe (see `src/app/api/subscription/checkout/route.ts`).
