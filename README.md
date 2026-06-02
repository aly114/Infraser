# Infraser

Paid learning platform for early-career engineers — courses, tips & tricks, and standards/normative
content. Free material is open; premium material is gated behind a subscription.

Full-stack TypeScript in an npm workspaces monorepo:

- `packages/shared` — Zod schemas + types shared by both apps (the API contract).
- `apps/api` — Express + Prisma (SQLite) JSON API.
- `apps/web` — React + Vite single-page app.

## Quick start

```bash
npm install
cp .env.example apps/api/.env
npm run db:push      # create the SQLite schema
npm run db:seed      # load sample courses, tips, and normative content
npm run dev          # api on :4000, web on :5173
```

Open http://localhost:5173. Register an account, browse the free catalogue, and use **Activează Premium**
on the account page to unlock premium content (the checkout is a stub until Stripe is wired up).

## Common commands

| | |
| --- | --- |
| `npm run dev` | run api + web together |
| `npm run build` | build all workspaces |
| `npm run typecheck` | typecheck all workspaces |
| `npm run lint` | lint |
| `npm test` | run tests |

See [CLAUDE.md](./CLAUDE.md) for architecture, conventions, and contributor guidance.

## Status

Working foundation: auth (JWT), free/premium content gating enforced server-side, and a stubbed
subscription flow. **Payments are not real yet** — `POST /api/subscription/checkout` grants premium
directly; replace it with Stripe (see `apps/api/src/routes/subscription.ts`).
