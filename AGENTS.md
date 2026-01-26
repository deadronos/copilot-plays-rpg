# AGENTS.md — copilot-plays-rpg

This file is a concise, action-oriented reference for coding agents working in this repository. Use it for quick commands, patterns, and where to look for project-specific rules.

## Project overview

- Monorepo (pnpm workspaces) with packages in `src/`: **frontend**, **backend**, **copilot**, **shared**.
- `frontend`: React + Vite app. `backend` and `copilot`: small Express services (TypeScript, `type: module`). `shared`: TypeScript helpers/types referenced by other packages.
- Tests live under top-level `tests/` with per-package subfolders (e.g., `tests/backend`, `tests/frontend`, `tests/copilot`). Vitest configs live under `src/<pkg>/vitest.config.ts` and point tests to `../../tests/<pkg>`.

## Required setup

- Install dependencies: `pnpm install` (pnpm v>=6 recommended; repo uses pnpm workspace)
- Create any package env files you need (e.g., `src/copilot/.env` from `src/copilot/.env.example`).

## How to run (quick)

- Start whole monorepo in dev: `pnpm dev` (runs `pnpm -r --parallel dev`)
- Start a single package:
  - Frontend: `pnpm dev:frontend` or `pnpm --filter @copilot-plays-rpg/frontend dev`
  - Backend: `pnpm dev:backend` or `pnpm --filter @copilot-plays-rpg/backend dev`
  - Copilot: `pnpm dev:copilot` or `pnpm --filter @copilot-plays-rpg/copilot dev`
- Build all: `pnpm build`
- Run all tests: `pnpm test` (runs `pnpm -r test`)
- Lint all: `pnpm lint`

Notes:

- Use `pnpm --filter <package> <script>` to run package-level scripts (faster when focusing on one package).
- Server dev scripts use `tsx watch src/index.ts` (see `src/backend/package.json`, `src/copilot/package.json`).

## Testing

- Run tests for a package: `pnpm --filter @copilot-plays-rpg/backend test`
- Run a specific test pattern: `pnpm --filter @copilot-plays-rpg/backend test -- -t "pattern"`
- Run coverage for a package (if available): `pnpm --filter @copilot-plays-rpg/backend test:coverage`
- Vitest settings to note:
  - `src/<pkg>/vitest.config.ts` sets `include`, `environment` and aliases.
  - Tests for all packages live under `tests/<package>/...`; `passWithNoTests: true` is enabled.
  - Shared code is exposed to tests via alias `@copilot-plays-rpg/shared` (see each package's `vitest.config.ts`).

## Common local-development gotchas

- Frontend dev server uses Vite proxy: check `src/frontend/vite.config.ts`.
  - Default proxy target: `http://backend:3000` which works in Docker networks.
  - For host-based dev set `BACKEND_URL=http://localhost:3000` before `pnpm dev:frontend`.
- If tests can't resolve `@copilot-plays-rpg/shared`, verify the alias in the package `vitest.config.ts` points to `../shared/src/index.ts`.
- Server packages expect compiled output under `dist` when running `node dist/index.js` after `tsc`.

## Code style & linting

- ESLint config files live in each package: `src/*/eslint.config.js`. Keep `typescript` strict options intact.
- Run lint for a package: `pnpm --filter @copilot-plays-rpg/backend lint`.

## Build & TypeScript

- Server build: `tsc -p tsconfig.json` (package scripts use this). Output is `dist/` by default for server packages.
- Frontend build: `pnpm --filter @copilot-plays-rpg/frontend build` (runs `tsc -b && vite build`).
- Frontend tsconfig uses project references (`tsconfig.app.json`, `tsconfig.node.json`).

## Memory Bank / Tasks / Designs (CRITICAL for agent workflows)

Follow the Memory Bank rules (see `.github/instructions/memory-bank.instructions.md`) when adding or tracking work:

- When creating a task: add `memory/tasks/TASK###-short-name.md` and update `memory/tasks/_index.md`.
  - Allocation: scan `memory/tasks` and `memory/tasks/COMPLETED` for numeric prefixes and choose `max+1` (zero-padded to 3 digits).
- For non-trivial features, create a matching design: `memory/designs/DES###-short-name.md` (follow same allocation rules).
- Keep active decisions and progress in `memory/activeContext.md` and `memory/progress.md`.

## PR & contribution checklist (for automation and agents)

Before opening a PR, ensure:

- [ ] Tests added or updated for new behavior and unit tests pass locally (`pnpm --filter <pkg> test`).
- [ ] `pnpm lint` passes for changed packages.
- [ ] `memory/tasks/_index.md` updated if you added/changed a task; include a `memory/designs` file for larger work.
- [ ] Add a short exec summary in the PR body and link to any design/task files.

## Debugging & troubleshooting

- Use `console.log` for quick checks in server code; services print their listening port (backend: `3000`, copilot: `3001` default).
- For frontend network issues, verify Vite proxy and `BACKEND_URL`.
- When running tests in CI, ensure aliases are identical to local vitest configs.

## Where to look (quick map)

- Root: `package.json` (workspace scripts & filters) and this `AGENTS.md`.
- Packages: `src/<pkg>/package.json`, `src/<pkg>/vitest.config.ts`, `src/<pkg>/eslint.config.js`.
- Source: `src/backend/src/index.ts`, `src/copilot/src/index.ts`, `src/frontend/src/main.tsx`, `src/shared/src/index.ts`.
- Tests: `tests/<package>/...` (example tests exist in `tests/backend/example.test.ts` and `tests/copilot/example.test.ts`).
- Process docs: `.github/instructions/spec-driven-workflow-v1.instructions.md`, `.github/instructions/memory-bank.instructions.md`.

## Agent workflow recommendation (short)

1. READ: Start by reading `memory/activeContext.md`, `memory/tasks/_index.md`, and the spec-driven workflow file.
2. PLAN: If research is missing, create/augment `memory/tasks/TASK###-...` and a `DES###-...` design if needed.
3. IMPLEMENT: Follow TDD - create one failing test, implement minimal code to pass, refactor.
4. VALIDATE: Run `pnpm --filter <pkg> test -- --coverage` locally and verify thresholds.
5. HANDOFF: Update memory, write concise PR summary linking tasks/designs, and request review.

---
If you'd like, I can also:

- Add per-package `AGENTS.md` files (e.g., `src/backend/AGENTS.md`) with package-specific examples, or
- Create a task + design template in `memory/tasks` and `memory/designs` to serve as a starter.

Feedback welcome — tell me which sections you want expanded or any project-specific details to add.
