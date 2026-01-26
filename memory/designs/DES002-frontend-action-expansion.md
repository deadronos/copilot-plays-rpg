# DES002 - Frontend Action Expansion

**Status:** Completed

**Added:** 2026-01-26

**Updated:** 2026-01-26

## Summary

Extend the frontend-only action handler to cover more gameplay tokens (`interact`, `hack`, crafting recipes, and item usage) so the prototype UI can showcase additional loops prior to backend logic migration.

## Goals

- Provide observable state changes (quest flags, inventory transforms, entity status) when the additional tokens are triggered.
- Keep the handlers deterministic and simple enough to replace with backend-driven results later.
- Surface meaningful log entries describing what the player accomplished for each new token.

## Requirements (EARS)

- WHEN the player clicks `interact`, THE SYSTEM SHALL add a quest flag referencing the current tile location and log the interaction. [Acceptance: Flags list grows with “Documented glyphs…” entry; log shows the location.]
- WHEN the player clicks `hack`, THE SYSTEM SHALL set the AI core entity to `Awakened`, restore a few HP, add a rerouting quest flag, and log the hack success. [Acceptance: Entity list reflects new status/hp and quest flag contains “Core systems rerouted”.]
- WHEN the player crafts `craft:shock_patch`, THE SYSTEM SHALL consume the `Shock Patch` from inventory and add `Reinforced Shock Coil`, logging success or deficiency. [Acceptance: Inventory length stays the same if successful, item name changes, and log indicates result.]
- WHEN the player uses `use:grapple_spool`, THE SYSTEM SHALL require the Grapple Spool item, add a quest flag about deploying it, and log whether it succeeded. [Acceptance: Flags list updates and log states the grapple tether is set; missing item logs a warning without changing state.]

## Design

- `ensureQuestFlag` helper ensures quest flags stay unique and can be reused by new tokens.
- `useDefinitions` map connects `use:` tokens to inventory items, resulting quest flags, and log messages.
- `interact` handler reads the player’s current tile to produce `Documented glyphs in <location>` and update quest flags accordingly.
- `hack` handler updates the specific entity (`core-01`) to show the hacking reward, while also ensuring the rerouted quest flag is present.
- `craft:shock_patch` checks for the required item, removes it from inventory, and adds a crafted item while logging the result.
- `use:grapple_spool` relies on `useDefinitions` to manage inventory checks and flag updates, keeping the logic extensible.

## Implementation

- Added helper `ensureQuestFlag` and helper map `useDefinitions`.
- Added handlers for `interact`, `hack`, `craft:shock_patch`, and `use:grapple_spool` to `actionHandlers.ts`.
- Logged descriptive messages for the new actions.

## Testing & Verification

- Existing frontend tests continue to pass without modification.
- Manual verification can involve clicking the new tokens and watching quest flags/log updates.

## Risks & Notes

- These behaviors are placeholder logic to keep the UI engaging; they should target backend hooks later.
- Crafting logic is limited to one recipe; further recipes follow the same pattern.
- Use tokens only update quest flags/logs and rely on inventory presence.
