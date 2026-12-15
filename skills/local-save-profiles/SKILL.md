---
name: local-save-profiles
description: Versioned local persistence and visual multi-user profile switching for shared family computers and tablets.
---

# Local Save & Multi-User Profiles Skill

## Versioned Local Persistence
- Persist game state in `localStorage` under a versioned key (e.g., `cloud_hopper_state_v1`) containing active profile ID, per-profile unlocked stages, best stars per stage, unlocked character cosmetics, and audio preferences.
- Wrap all `localStorage` reads and writes in `try/catch` blocks with schema validation and default fallback state so Private Mode or corrupted storage never crashes the game.
- Auto-save immediately on stage completion, star milestone unlock, character change, and audio toggle.

## Child-Friendly Multi-User Switcher
- Provide up to 4 visual local profile slots using large animal/icon badges and Hebrew labels (`אריה`, `פרפר`, `דולפין`, `כוכב`) so a 5-year-old can tap their own icon without typing.
- Display each profile's total stars and last played stage on the profile card, and keep every profile's progress and selected character strictly isolated.
