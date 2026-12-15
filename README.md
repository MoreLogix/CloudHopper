# Cloud Hopper (`קופצני העננים`)

## Snapshot

| Field | Value |
| --- | --- |
| **Developer** | `MoreLogix` (`morelogix1@gmail.com`) |
| **Written** | 2026-12-15 |
| **Updated** | 2026-12-15 |
| **Version** | `0.1.0` |
| **Build** | `#22` (`2026-12-15T14:36:35.292Z`) |
| **Branch** | `main` |
| **Git** | `3e55601` |

A lightweight, high-DPI 3D browser platformer designed for 5-year-old children, built with **Vite**, **TypeScript**, and **Three.js**.

## Features
- **100% Keyboard-First Controls (No Mouse Required):** Every action—movement, jumping, character selection, stage selection, fullscreen, graphical help, mute, Hebrew voice, and restart—is controlled directly from the keyboard (mouse/touch buttons are optional).
- **Fullscreen & Graphical Help:** Press `F` for fullscreen and `H` (or `?`) for the graphical keycap Help overlay inside `index.html`, plus standalone [help.html](./help.html).
- **Expressive 3D Animation & Hi-Res Graphics:** Squash-and-stretch physics, velocity-responsive ear/fin flap, idle breathing, spring bounce reactions, pooled particle bursts, `ACESFilmicToneMapping`, `SRGBColorSpace`, and `2048x2048` soft shadows.
- **Zero Per-Frame Allocations:** Pre-allocated geometries, materials, vectors, and pooled particles outside `requestAnimationFrame`.
- **Hebrew (`he-IL`) RTL & Multi-Sensory Audio:** Synthesized Web Audio API effects + Hebrew `speechSynthesis` feedback with independent mute and Hebrew voice toggles.
- **4 Articulated 3D Characters & 6 Complex Stages:** `קופצני` (Bunny), `ענן שמש` (Floating Sun-Cloud), `נבט מנטה` (Mint Dino), `תות כוכב` (Winged Star-Wizard) across 6 themed stages (8–15 stars each) with moving clouds, sinking clouds, bouncy bumpers, stomp-to-explode Cloud Monsters, swirling wind zones, Rainbow Gates + Switches, and forgiving instant respawn.
- **Living World Companions:** A golden flying companion that trails the player and hints toward uncollected stars when idle, plus friendly platform neighbors that wave, hop, and greet in Hebrew (`src/companions.ts`).
- **4 Local Family Profiles & Fixed-Timestep Lifecycle:** `🦁 אריה`, `🦋 פרפר`, `🐬 דולפין`, `🌟 כוכב` persisted in `localStorage` (`src/storage.ts`), paired with `1/120`s fixed-step physics and WebGL context recovery (`src/lifecycle.ts`).
- **Version & Build Metadata:** Tracked in `package.json`, `build.json`, `src/version.ts`, and displayed in `#build-badge` and `window.__CLOUD_HOPPER_BUILD__`.

## Keyboard Controls (No Mouse Needed)

| Action | Keys |
| --- | --- |
| Move Left / Right | `ArrowLeft` / `ArrowRight` or `A` / `D` |
| Jump | `Space` / `ArrowUp` / `W` |
| Select Character (`1`–`4`) | `1`, `2`, `3`, `4` (or `C` to cycle) |
| Select Stage (`1`–`6`) | `5`–`9`, `0` (or `L` to cycle) |
| Cycle Family Profile | `P` |
| Restart Stage | `R` |
| Toggle Fullscreen | `F` (or `F11`) |
| Toggle Graphical Help | `H` or `?` (`Esc` to close) |
| Toggle Mute | `M` |
| Toggle Voice | `V` |
| Switch Language (Hebrew / English) | `G` |

## Commands

```bash
npm run dev          # Start local Vite dev server
npm run typecheck    # Run TypeScript type-check (tsc --noEmit)
npm run legal:build  # Generate third-party notices, legal bundle, and verify
npm run docs:html    # Generate colourful README.html from README.md
npm run build        # Full legal build + typecheck + Vite build + dist/legal/ + dist/help.html
npm run build:bump   # Increment buildNumber and builtAt in build.json
```

## GitHub Backup & CI Build Upload
Connect your GitHub repository and push:

```bash
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

Every push to `main` automatically runs `.github/workflows/ci-build.yml` to verify legal notices, type-check, build `dist/`, enforce the `< 10 MB` bundle limit, and upload `dist/` as a downloadable GitHub Actions artifact.

## Legal & Help
- [Graphical Help Guide (help.html)](./help.html)
- [Colourful README (README.html)](./README.html)
- [MIT LICENSE](./legal/MIT%20LICENSE)
- [Privacy & Child Safety Policy](./legal/PRIVACY.md)
- [Terms of Service](./legal/TERMS.md)
- [Licensing & Third-Party Notices](./legal/LICENSING.md)
