# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status: greenfield

This repository is **empty** at the time of writing — there is no application code yet. Infraser is a
**full-stack web application** written in **TypeScript / Node.js**. This document defines the target
architecture and the conventions every contributor (human or AI) should follow as the codebase is built.

> When you scaffold or change real structure, **update this file to match reality**. Remove this notice
> once the first working slice (one frontend route hitting one backend endpoint) exists, and replace any
> "intended" wording below with what is actually true.

## Architecture

Infraser is organized as an **npm workspaces monorepo** so the frontend, backend, and shared code live in
one repo and share a single dependency graph and TypeScript config.

```
apps/
  web/        # Frontend — React + Vite (TypeScript). Browser UI.
  api/        # Backend — Node.js + Express (TypeScript). HTTP/JSON API.
packages/
  shared/     # Types, validation schemas, and pure helpers imported by BOTH web and api.
```

The single most important architectural rule: **`packages/shared` is the contract between frontend and
backend.** Request/response shapes, domain types, and validation schemas live there and are imported by
both `apps/web` and `apps/api`. Neither app defines its own copy of a shared type. When you change an API
endpoint's shape, you change the type in `packages/shared` first, and the type errors surfaced in both apps
are your to-do list. This is the mechanism that keeps client and server in sync — do not bypass it by
hand-duplicating interfaces.

Data flow for a typical feature:
1. Define/extend the type + validation schema in `packages/shared`.
2. Implement (or update) the route handler in `apps/api`, validating input against the shared schema.
3. Call it from `apps/web` using the shared types, so the compiler enforces the contract end-to-end.

## Commands

Run from the repo root unless noted. (These are the conventions to wire up in the root `package.json`
`scripts` when scaffolding — keep the names stable so this section stays accurate.)

| Task | Command |
| --- | --- |
| Install all workspace deps | `npm install` |
| Run everything in dev (web + api) | `npm run dev` |
| Run only the frontend | `npm run dev -w apps/web` |
| Run only the backend | `npm run dev -w apps/api` |
| Build all workspaces | `npm run build` |
| Typecheck (no emit) | `npm run typecheck` |
| Lint | `npm run lint` |
| Auto-fix lint + format | `npm run lint -- --fix` |
| Run all tests | `npm test` |
| Run tests for one workspace | `npm test -w apps/api` |
| Run a single test file | `npm test -w apps/api -- src/path/to/file.test.ts` |
| Run tests matching a name | `npm test -w apps/api -- -t "partial test name"` |

Tooling baseline: **Vitest** for tests, **ESLint + Prettier** for lint/format, `tsc --noEmit` for
typechecking. Prefer adding a script to the relevant workspace and a root passthrough over running tools
ad-hoc, so the commands above keep working.

## Conventions

- **TypeScript is strict.** `strict: true` in the base tsconfig; do not weaken it per-workspace. Avoid
  `any` — reach for `unknown` plus a validation schema at boundaries instead.
- **Validate at the edges.** Untrusted input (HTTP request bodies, query params, env vars) is parsed
  through a shared schema before it is trusted as a typed value. Inside the app, rely on the types.
- **Shared types are the source of truth** (see Architecture). Frontend and backend import from
  `packages/shared`; they never redeclare a shape that crosses the wire.
- **Environment config** is read once at startup, validated, and passed down — not read from
  `process.env` scattered through the code. Secrets stay in `.env` (gitignored); commit a `.env.example`
  documenting required keys.
- **Path/import style:** import shared code via the workspace package name (e.g. `@infraser/shared`),
  not deep relative paths across workspace boundaries.

## Working in this repo

- The active development branch is `claude/claude-md-docs-M7CHo`. Develop there; do not push to other
  branches without explicit permission.
- When you add a real build/test setup, **verify the commands in the table above actually run**, and edit
  this file to reflect any names you changed. A CLAUDE.md that lies about its commands is worse than none.
