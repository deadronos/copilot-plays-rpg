# DES001 - Basic Frontend Actions

**Status:** Completed

**Added:** 2026-01-26

**Updated:** 2026-01-26

## Summary

Implement deterministic, frontend-only action handling for the prototype game so that action tokens (movement, talk, wait, and random action rolls) are wired to real state changes in the UI and deterministic testable outcomes.

## Goals

- Make movement tokens (`move_n`, `move_s`, `move_e`, `move_w`) update the `mapViewport` and sync the player's entity location.
- Replace non-deterministic randomness with a simple seeded PRNG for reproducible behavior in tests and demos.
- Add a simple `handleAction` that covers basic tokens (`move_*`, `talk:<id>`, `wait`) and logs outcomes to an action log.
- Add UI affordances (buttons) so tokens can be clicked during manual testing and demos.

## Requirements (EARS)

- WHEN the player issues a movement action token (e.g., `move_n`), THE SYSTEM SHALL move the `P` character to the next tile in that direction unless blocked by a wall. [Acceptance: Unit test asserts the map row/column changes and action log contains a move message.]

- WHEN the player issues a `talk:<id>` token, THE SYSTEM SHALL append a short message to the action log referencing the target. [Acceptance: Unit test asserts the action log contains the expected talk message.]

- WHEN the player triggers a random action roll, THE SYSTEM SHALL use a deterministic seeded PRNG and update the visible RNG seed. [Acceptance: Seed changes deterministically and roll values are reproducible within a test run.]

- WHEN a movement target is blocked by a wall (`#`), THE SYSTEM SHALL not move the player and SHALL append a blocked message to the action log. [Acceptance: Unit test simulates blocked move and verifies no `P` position change and presence of blocked message.]

## Design

### Data model

- mapViewport: string[] (immutable-ish view of rows, contains characters representing base tiles and player `P` overlay).
- entities: Entity[] (player is `id: 'copilot'` and its `location` is a readable string such as `Sector S` or `Corridor`).
- availableActions: string[] (tokens displayed in the UI and used by `handleAction`).
- actionLog: string[] (recent action messages visible in UI).
- rngSeed: number (seed used by `seededRoll` PRNG).

### Core functions

- seededRoll(sides, seed) -> { value, next }
  - A lightweight LCG step returning 1..sides and next seed. Keeps behavior deterministic for tests.

- findPlayerPosition(mapViewport) -> { row, col } | null
  - Scans rows for `P` and returns coordinates.

- dirToDelta(dir) -> { dr, dc }
  - Maps `n/s/e/w` to coordinate deltas.

- charToLocation(cell) -> string
  - Converts tile characters (`S`, `H`, `E`, `C`, `.`) to human-friendly location names for entity updates.

- handleAction(token)
  - If `move_*`: compute target, check bounds & walls, update `mapViewport` (replace old player with `.` and set `P` on target), update player's entity `location`, and append log messages.
  - If `talk:<id>`: append `You talk to <id>.` message.
  - If `wait`: append `You wait. Time passes...` message.
  - Other tokens: append `Action <token> not implemented yet.` message.

### UI

- Action tokens are rendered as buttons under the action panel so users can click to trigger `handleAction` directly.
- The RNG seed is displayed in the header and updated after random rolls.
- Action log prints recent messages with the newest at the top.

## Acceptance criteria

- Unit tests exist that verify `move_n` updates map rows and entity location.
- Unit test for `talk:sentinel-03` writes the expected message to the action log.
- `pnpm --filter @copilot-plays-rpg/frontend test` passes locally.
- Manual verification: clicking a `move_*` token in the running app visibly moves `P` and updates the action log.

## Tasks

- [x] Implement seeded PRNG function in `src/frontend/src/App.tsx`.
- [x] Add `findPlayerPosition`, `dirToDelta`, `charToLocation` helpers.
- [x] Implement `handleAction` with movement/talk/wait handling and logging.
- [x] Render action token buttons in the UI.
- [x] Add unit tests under `tests/frontend/unit` for movement and talk behaviors.
- [x] Update memory/task `TASK001-implement-basic-frontend-actions.md` to reference this design.

## Risks & Notes

- Current movement model replaces the old tile with `.`. If tile persistence or overlays are required (e.g., traps that should remain), we should switch to storing base tile + entity overlay instead of a single character per tile.
- This design intentionally keeps gameplay logic simple and frontend-only for prototype and testing purposes; later work should move simulation logic to a backend or a dedicated game engine layer when scaling.

---

Design owner: developer
