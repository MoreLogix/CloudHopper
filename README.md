# Cloud Hopper (`קופצני העננים`)

## Snapshot

| Field | Value |
| --- | --- |
| **Written** | 2026-12-15 |
| **Updated** | 2026-12-15 |
| **Version** | `0.1.0` |
| **Build** | `#1` (`2026-12-15T13:15:00+02:00`) |
| **Branch** | `main` |
| **Git** | `initial` |

A lightweight, high-DPI 3D browser platformer designed for 5-year-old children, built with **Vite**, **TypeScript**, and **Three.js**.

## Features
- **Expressive 3D Animation & Hi-Res Graphics:** Squash-and-stretch physics, velocity-responsive ear/fin flap, idle breathing, spring bounce reactions, pooled particle bursts, `ACESFilmicToneMapping`, `SRGBColorSpace`, and `2048x2048` soft shadows.
- **Zero Per-Frame Allocations:** Pre-allocated geometries, materials, vectors, and pooled particles outside `requestAnimationFrame`.
- **Hebrew (`he-IL`) RTL & Multi-Sensory Audio:** Synthesized Web Audio API effects + Hebrew `speechSynthesis` feedback with independent mute and Hebrew voice toggles.
- **4 Characters & 2 Stages:** `קופצני`, `ענן שמש`, `נבט מנטה`, `תות כוכב` across 2 stages with moving cloud platforms and forgiving instant respawn.
- **Version & Build Metadata:** Tracked in `package.json`, `build.json`, `src/version.ts`, and displayed in the HUD build badge.

## Commands

```bash
npm run dev          # Start local Vite dev server
npm run typecheck    # Run TypeScript type-check (tsc --noEmit)
npm run legal:build  # Generate third-party notices, legal bundle, and verify
npm run build        # Full legal build + typecheck + Vite build + dist/legal/
npm run build:bump   # Increment buildNumber and builtAt in build.json
```

## GitHub Backup & CI Build Upload
Initialize/connect your GitHub repository:

```bash
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

Every push to `main` automatically runs `.github/workflows/ci-build.yml` to verify legal notices, type-check, build `dist/`, enforce the `< 10 MB` bundle limit, and upload `dist/` as a downloadable GitHub Actions artifact.

## Legal
- [MIT LICENSE](./legal/MIT%20LICENSE)
- [Privacy & Child Safety Policy](./legal/PRIVACY.md)
- [Terms of Service](./legal/TERMS.md)
- [Licensing & Third-Party Notices](./legal/LICENSING.md)
