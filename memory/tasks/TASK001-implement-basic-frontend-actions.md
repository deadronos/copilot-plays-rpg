# TASK001 - Implement basic frontend action handling

**Status:** Completed

**Added:** 2026-01-26

**Updated:** 2026-01-26

## Original Request

Make the frontend functional so actions like move work and update the player position and a basic gameplay for all functions work.

## Thought Process

- The frontend had UI and state but actions were mocked and movement did not change the map.

- Implement deterministic RNG for repeatable outcomes in the frontend prototype.

- Add a handler for action tokens (movement, talk, wait) and wire action buttons to the handler.

- Update map viewport when the player moves and keep entity locations in sync.

- Add unit tests to verify movement and action logging behavior.

## Implementation Plan

- Add deterministic seeded RNG helper and use it for random action roll.

- Add helper utilities: find player, compute deltas for directions, and map cell -> location text.

- Implement `handleAction` to process `move_*` tokens and basic `talk:` and `wait` tokens.

- Render action token buttons in the UI for direct testing and interaction.

- Add tests under `tests/frontend/unit` to verify movement and talk behaviors.

**Design:** `memory/designs/DES001-basic-frontend-actions.md`

## Progress Log

### 2026-01-26

- Implemented seed-based RNG and `handleAction` in `src/frontend/src/App.tsx`.

- Added UI rendering of all `availableActions` as buttons.

- Added tests `tests/frontend/unit/app.actions.test.tsx` covering `move_n` and `talk` tokens.

- Ran tests locally and fixed issues (React import in tests). All tests pass.

## Notes

- Player is assumed to map to the entity with id `copilot` for the purposes of location updates.

- Movement is blocked by `#` walls and logs a message to the action log in that case.

- Future work: implement more interaction tokens (craft, hack, use items), enemy encounters, and tile-state persistence so stepping off tiles restores underlying tile content (e.g., traps).
