# Cloud Hopper (`קופצני העננים`) — Issues & Builds Tracker

## Snapshot

| Field | Value |
| --- | --- |
| **Written** | 2026-12-15 |
| **Updated** | 2026-12-15 |
| **Version** | `0.1.0` |
| **Build** | `#1` (`2026-12-15T13:15:00+02:00`) |
| **Branch** | `main` |
| **Git** | `5c004d3` |

---

## CH-0004: Living World Companions, Local Save Profiles, and Lifecycle Sub-Stepping [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0004` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `player` |
| **Opened At** | `2026-12-15 13:28 (local)` |
| **Opened In Version** | `0.1.0` (Build `#1`) |
| **Opened Git SHA** | `5c004d3` (`main`) |
| **Closed At** | `2026-12-15 13:33 (local)` |
| **Closed In Build** | `0.1.0` Build `#1` (`5c004d3`) |
| **Last Updated** | `2026-12-15 13:33 (local)` |

- **Reported Issue:** Add skills and developments from `docs/Friendly Companions.md` and master blueprint (`living-world-companions`, `local-save-profiles`, `progression-layers-difficulty`, `game-architecture-lifecycle`, `camera-parent-safety`, plus `src/companions.ts`, `src/storage.ts`, `src/lifecycle.ts`).
- **Implementation & Fix:**
  - Added 5 skills in `skills/` and `.agents/skills/`: `living-world-companions`, `local-save-profiles`, `progression-layers-difficulty`, `game-architecture-lifecycle`, and `camera-parent-safety`.
  - Implemented `src/companions.ts` (`LivingWorldCompanions`), `src/storage.ts` (`SaveProfileManager`), and `src/lifecycle.ts` (`GameLifecycleController`, `attachWebGlContextGuard`).
  - Wired into `index.html`, `help.html`, and `src/main.ts` with 4 local profiles (`P` key + HUD buttons), 1–3 star grading, idle star-hint companion, platform neighbor greetings with 3.5s speech cooldown, and `1/120`s fixed-step physics.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0003: Advanced Kids 3D Game Skills & Runtime Polish [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0003` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `levels` |
| **Opened At** | `2026-12-15 13:15 (local)` |
| **Opened In Version** | `0.1.0` (Build `#1`) |
| **Opened Git SHA** | `652be25` (`main`) |
| **Closed At** | `2026-12-15 13:20 (local)` |
| **Closed In Build** | `0.1.0` Build `#1` (`652be25`) |
| **Last Updated** | `2026-12-15 13:20 (local)` |

- **Reported Issue:** Add advanced relevant kids 3D game skills (`docs/advanced_kids_3d_game_skills_bundle_antigravity.md` + browser QA smoke + reward FX) and apply their runtime polish to Cloud Hopper.
- **Implementation & Fix:**
  - Added 7 skills under `.agents/skills/` (and 5 under `skills/`): `threejs-visual-polish`, `kids-accessibility-safety`, `web-audio-hebrew-tts`, `threejs-performance-budget`, `procedural-level-director`, `browser-game-qa-playwright-smoke`, and `kids-reward-and-celebration-fx`.
  - Applied procedural `CanvasTexture` platform stripes & radial drop-shadow blob (`src/levels.ts`), `THREE.InstancedMesh` drifting background clouds (`src/levels.ts`), pentatonic star chimes + `"interrupted"` AudioContext recovery + 600ms debounced Hebrew TTS (`src/audio.ts`), adaptive FPS `pixelRatio` guard (`src/scene.ts`), and `PointerEvent.pointerId` multi-touch + `contextmenu` prevention (`src/main.ts`).
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0002: Keyboard-First Controls, Fullscreen (F), Graphical Help (HTML), and Colourful README.html [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0002` |
| **Status** | `Closed` |
| **Severity** | `High` |
| **Component** | `hud` |
| **Opened At** | `2026-12-15 13:14 (local)` |
| **Opened In Version** | `0.1.0` (Build `#1`) |
| **Opened Git SHA** | `c23958d` (`main`) |
| **Closed At** | `2026-12-15 13:17 (local)` |
| **Closed In Build** | `0.1.0` Build `#1` (`c23958d`) |
| **Last Updated** | `2026-12-15 13:17 (local)` |

- **Reported Issue:** Kids cannot reliably control a mouse, so all game management must work 100% by keyboard (mouse/touch as separate optional handling). Add Fullscreen key (`F`), a graphical Help section in `index.html` + standalone `help.html`, a skill to always keep `README.md` updated and generate a colourful `README.html`.
- **Implementation & Fix:**
  - Added skills `.agents/skills/keyboard-first-kids-controls/SKILL.md`, `.agents/skills/fullscreen-and-graphical-help/SKILL.md`, and `.agents/skills/readme-and-html-docs/SKILL.md`, and updated `.agents/rules/cloudhopper-guardrails.md` and `pre-commit-docs-refresh/SKILL.md`.
  - Updated `index.html` and `src/main.ts` with full keyboard management (`1`–`4` characters, `C` cycle, `5`–`6`/`L` stages, `R` restart, `M` mute, `V` Hebrew voice, `F` fullscreen, `H`/`?`/`F1` graphical Help modal, `Escape` close) and keycap badges.
  - Added standalone `help.html` (copied to `dist/help.html`) and `scripts/export-readme-html.mjs` (`npm run docs:html`) to generate colourful `README.html`.
- **Validation:** Verified with `npm run docs:html` and `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).

---

## CH-0001: Initial Cloud Hopper 3D Game, Legal Bundle, Skills & CI Setup [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0001` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `build` |
| **Opened At** | `2026-12-15 13:11 (local)` |
| **Opened In Version** | `0.1.0` (Build `#1`) |
| **Opened Git SHA** | `initial` (`main`) |
| **Closed At** | `2026-12-15 13:18 (local)` |
| **Closed In Build** | `0.1.0` Build `#1` |
| **Last Updated** | `2026-12-15 13:18 (local)` |

- **Reported Issue:** Scaffold Cloud Hopper (`קופצני העננים`) from `docs/cloud_hopper_complete_project_blueprint_codebase_antigravity_handoff.md` with version/build metadata, replicated SimPanel legal & skills, ticket reporting skill, and GitHub backup/CI build workflow.
- **Implementation & Fix:** Created Vite + TypeScript + Three.js project (`index.html`, `src/audio.ts`, `src/scene.ts`, `src/player.ts`, `src/levels.ts`, `src/version.ts`, `src/main.ts`), legal pipeline (`legal/*`, `scripts/generate-*.mjs`, `scripts/legal-*.mjs`), skills (`skills/*`, `.agents/skills/*`, `.agents/rules/*`), and `.github/workflows/ci-build.yml`.
- **Validation:** Verified with `npm run legal:build`, `npx tsc --noEmit`, and `npm run build` (`dist/` under 10 MB).
