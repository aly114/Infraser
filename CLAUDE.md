# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What Infraser is

A paid learning platform for **early-career engineers**: courses, tips & tricks, and standards/normative
content. Free material is open; premium material is gated behind a subscription. It is a full-stack
TypeScript app organized as an **npm workspaces monorepo**.

## Architecture

```
packages/shared/   # @infraser/shared — Zod schemas + inferred types shared by both apps (the wire contract)
apps/api/          # @infraser/api    — Express + Prisma (SQLite) JSON API
apps/web/          # @infraser/web    — React + Vite single-page app
```

The single most important rule: **`packages/shared` is the contract between frontend and backend.** Every
shape that crosses the wire — request bodies, responses, domain types (`ResourceType`, `AccessTier`,
`PublicUser`, …) — is defined there once as a Zod schema with an inferred type, and imported by both apps.
Never hand-duplicate a cross-the-wire type in `apps/web` or `apps/api`. When you change an endpoint's
shape, edit the schema in `packages/shared` first; the type errors that light up in both apps are your
to-do list. Shared is consumed as **TypeScript source** (its `package.json` `exports` points at `src`), so
there is no build step for it — tsx (api) and Vite (web) compile it on the fly.

### How access gating works (the core domain rule)

Premium content must never leak. The flow:

- `apps/api/src/access.ts` exposes the one pure rule: `isLocked(tier, isPremium)`. It is unit-tested and
  reused by every resource route — do not re-implement this check inline.
- `GET /api/resources` returns **summaries only** (no `body`), each carrying a server-computed `locked`
  flag. `GET /api/resources/:slug` returns the full `body` only when unlocked; otherwise it responds
  **403** and the body never reaches the client.
- A user becomes premium via `POST /api/subscription/checkout`. **This is currently a stub** that flips
  `User.isPremium` directly so the gated-content flow is testable without payment credentials. Real Stripe
  integration goes here (`apps/api/src/routes/subscription.ts`): create a Checkout Session, return its URL,
  and flip `isPremium` from the webhook on success.

### Auth

JWT bearer tokens. `apps/api/src/auth.ts` holds the password hashing (bcryptjs), token signing, and the
two middlewares: `requireAuth` (401s without a valid token) and `optionalAuth` (populates `req.userId`
when present, never rejects — used by resource routes so anonymous users still see the free catalogue).
The web app stores the token in `localStorage` and attaches it in `apps/web/src/api.ts`; auth state lives
in `apps/web/src/auth-context.tsx`.

## Commands

Run from the repo root.

| Task | Command |
| --- | --- |
| Install deps | `npm install` |
| First-time DB setup | `cp .env.example apps/api/.env` then `npm run db:push && npm run db:seed` |
| Run api + web together | `npm run dev` |
| Run only the api | `npm run dev -w apps/api` (http://localhost:4000) |
| Run only the web | `npm run dev -w apps/web` (http://localhost:5173, proxies `/api` → 4000) |
| Build everything | `npm run build` |
| Typecheck everything | `npm run typecheck` |
| Lint | `npm run lint` (`npm run lint -- --fix` to autofix) |
| All tests | `npm test` |
| Tests for one workspace | `npm test -w apps/api` |
| A single test file | `npm test -w apps/api -- src/__tests__/access.test.ts` |
| Tests matching a name | `npm test -w apps/api -- -t "isLocked"` |
| Re-seed sample content | `npm run db:seed` |

After editing `apps/api/prisma/schema.prisma`, run `npm run db:push` to sync the SQLite schema, then
`npx prisma generate -w apps/api` if the client types changed.

## Conventions

- **TypeScript is strict** (`strict` + `noUncheckedIndexedAccess`, base config in `tsconfig.base.json`).
  Don't weaken it per-workspace. `verbatimModuleSyntax` is on, so import types with `import type` (or an
  inline `type` modifier).
- **Validate at the edges.** Untrusted input (request bodies, query params, `process.env`) is parsed
  through a Zod schema before it is trusted. `apps/api/src/env.ts` is the only place that reads
  `process.env`; import the typed `env` object elsewhere rather than reaching into `process.env`.
- **The api never trusts the client for access.** `locked`/premium decisions are computed server-side from
  the DB, never from anything the client sends.
- **No build step for `@infraser/shared`** — edit its source and both apps pick it up. The api runs via
  `tsx` (no emit); only the web app produces a bundle (`vite build`).
- Lint disables core `no-undef` for TS files on purpose (TypeScript already resolves identifiers); rely on
  `npm run typecheck` to catch undefined references.

## Gotchas

- `apps/api/src/env.ts` falls back to an insecure default `JWT_SECRET` and a local SQLite `DATABASE_URL`
  so the app boots without config; it logs a warning. Set real values via `apps/api/.env` before
  deploying. The Prisma **CLI** (`db push`/`db seed`) reads `DATABASE_URL` from `apps/api/.env`, so that
  file must exist for DB commands even though the running server has defaults.
- The SQLite file lives at `apps/api/prisma/dev.db` and is gitignored. It is disposable — recreate it any
  time with `npm run db:push && npm run db:seed`.

## Working in this repo

The active development branch is `claude/claude-md-docs-M7CHo`. Develop there; don't push to other
branches without explicit permission. Keep this file in sync when you add commands, move the wire
contract, or replace the payment stub with a real provider.
