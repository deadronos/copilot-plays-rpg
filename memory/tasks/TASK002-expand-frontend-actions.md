# TASK002 - Expand frontend action handling with interact/hack/craft/use

**Status:** Completed

**Added:** 2026-01-26

**Updated:** 2026-01-26

## Original Request

Add meaningful frontend behavior for the remaining action tokens (`interact`, `hack`, `craft:*`, `use:*`) so the prototype can demonstrate more gameplay loops before the backend service exists.

## Thought Process

- Recognized current handlers only covered movement, talk, and wait, leaving all other tokens as placeholders that merely logged “Action ... not implemented yet.”
- Instead of building backend-level systems during this prototype phase, we should stash simple state changes in quest flags, inventory, and entity metadata to show progress to players and to keep the UI responsive.
- Each new token should update observable state (inventory counts, quest flag list, entity status) or log contextually meaningful text so testers can see results from clicking the buttons.
- Keep new logic isolated to the frontend so it can easily be replaced with server responses later; use helper utilities (quest flag ensure, definitions map) for reuse.

## Implementation Plan

- Extend `actionHandlers.ts` with helpers for quest flag updates and inventory definitions.
- Implement `interact` to record an exploration flag tied to the player’s current location, ensuring the log reflects the area inspected.
- Implement `hack` to update the AI core entity (`core-01`) status/hp and add a quest flag showing core systems are rerouted.
- Implement `craft:shock_patch` to transform the existing `Shock Patch` item into a new `Reinforced Shock Coil` inventory entry and log whether crafting succeeded.
- Implement `use:grapple_spool` to consume the Grapple Spool item, add a quest flag, and log a descriptive message for success or missing item.
- Keep fallback messaging for other craft/use tokens so they remain extensible without crashing.

## Progress Log

### 2026-01-26

- Added `ensureQuestFlag` helper and `useDefinitions` map in `actionHandlers.ts`.
- Implemented `interact`, `hack`, `craft:shock_patch`, and `use:grapple_spool` handlers to mutate quest flags, inventory, and relevant entity data, plus contextual log entries.
- Confirmed the new flows still allow tests to run smoothly; existing `tests/frontend/unit/app.actions.test.tsx` continues to pass.

## Notes

- Logic is intentionally frontend-only and should be mirrored or replaced by backend resolution later; quest flags/actions serve as placeholders for future data.
- Crafting currently requires removing the input item (`Shock Patch`) and adding a predetermined reward (`Reinforced Shock Coil`); similar transforms can be added for new recipes by following the same pattern.
- Using the Grapple Spool only records a flag and log message without altering map/output beyond the quest flags; additional gameplay (e.g., unlocking new map connections) can be layered in once backend is introduced.
