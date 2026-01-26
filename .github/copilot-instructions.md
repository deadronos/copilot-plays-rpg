# Copilot Instructions — copilot-plays-rpg 🔧

This file captures the minimal, project-specific guidance agents need to be productive quickly. Keep it short and actionable.

## Big picture
- Monorepo (pnpm workspaces) with packages under `src/`: **frontend**, **backend**, **copilot**, **shared**.
- `frontend`: React + Vite (client app). `backend` & `copilot`: small Express services. `shared`: TypeScript utilities and types consumed by all packages.
- Tests live in a top-level `tests/` directory (per-package subfolders). Vitest configs in each package point tests at these folders.

## Quick commands
- Install: `pnpm install`
- Start everything (dev): `pnpm dev` (runs `pnpm -r --parallel dev`)
- Start one package:
  - Frontend: `pnpm dev:frontend` or `pnpm --filter @copilot-plays-rpg/frontend dev`
  - Backend: `pnpm dev:backend` or `pnpm --filter @copilot-plays-rpg/backend dev`
  - Copilot service: `pnpm dev:copilot` or `pnpm --filter @copilot-plays-rpg/copilot dev`
- Build: `pnpm build` (workspace build)
- Test (all): `pnpm test` (runs `pnpm -r test`)
- Lint: `pnpm lint`

## Testing & coverage
- Vitest is used. Configs:
  - `src/backend/vitest.config.ts`, `src/frontend/vitest.config.ts`, `src/copilot/vitest.config.ts`
- Tests must be placed under `tests/<package>/...` so the package vitest config can discover them.
- Shared module is referenced via alias (`@copilot-plays-rpg/shared`) inside vitest configs. When adding tests that import `shared`, rely on those aliases (do not rewire tests to import from `src/shared` directly).
- Coverage thresholds are set in each package's vitest config (defaults present). Use `--coverage` if you need a report.

## Conventions & patterns
- Packages follow the naming convention `@copilot-plays-rpg/<name>` and live under `src/`.
- Server packages use `type: module` and run in dev with `tsx watch src/index.ts` (see `src/backend/package.json` and `src/copilot/package.json`).
- Frontend dev server proxies `/api` to `BACKEND_URL` (see `src/frontend/vite.config.ts`). For Docker-local development the default is `http://backend:3000`.
- Environment files:
  - `src/copilot/.env.example` shows required variables. Use `.env` in local dev when appropriate.
- Linting uses ESLint configs per package (see `src/*/eslint.config.js`). Keep TypeScript `strict` settings intact.

## Adding code/tests
- To add a new package: create `src/<name>` with package.json using the `@copilot-plays-rpg/<name>` name; add typical scripts (`dev`, `build`, `test`, `lint`) matching other packages.
- Add tests to `tests/<package>/...` and ensure `vitest.config.ts` (in the package) includes the test folder path (pattern already used in this repo). If tests need to import from `shared`, add alias entry similar to existing configs.
- When adding a new task/feature/bug: create a `memory/tasks/TASK###-short-name.md` file and update `memory/tasks/_index.md` to reflect the task. Follow the Memory Bank allocation rules (scan existing IDs in `memory/tasks` and `memory/tasks/COMPLETED`, choose `max+1`, zero-pad to 3 digits). For non-trivial features, consider adding a matching spec in `memory/designs/DES###-short-name.md`.
- Keep server side logic in `src/<pkg>/src/` and compiled output in `dist/` (default `tsc` outDir for server packages).

## Debugging & common gotchas
- When running inside Docker or via host networking, the frontend proxy default (`http://backend:3000`) is intended for inter-container calls; override with `BACKEND_URL=http://localhost:3000` for host-based dev.
- If tests can't resolve `@copilot-plays-rpg/shared`, confirm the package alias in the package's `vitest.config.ts` points to `../shared/src/index.ts` (path resolution differences between package and top-level tests are intentional).
- Use `pnpm --filter <package> <script>` to run or debug a single package quickly.

## Where to look for guidance
- Spec & process: `.github/instructions/spec-driven-workflow-v1.instructions.md` (follow the project's Spec-Driven Workflow).
- Memory bank & tasks: `.github/instructions/memory-bank.instructions.md` (project keeps tasks/designs in `/memory`).
- Agent helpers & rules: check `.github/agents/*.agent.md` when performing planning or research work.

---
Please review and tell me if any missing or unclear points should be added (examples, commands, or patterns to emphasize). Thank you! ✅
