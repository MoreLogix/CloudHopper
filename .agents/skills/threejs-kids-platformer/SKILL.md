---
name: threejs-kids-platformer
description: Architecture, animation quality, hi-res graphics, performance, and multi-sensory standards for building lightweight 3D browser platformers for 5-year-old children using Vite, TypeScript, and Three.js.
---

# Three.js Kids Platformer Skill

See [skills/threejs-kids-platformer/SKILL.md](../../../skills/threejs-kids-platformer/SKILL.md) — kept in sync for both Antigravity `.agents/skills` discovery and blueprint `skills/` layout.

## Key Standards
- **Stack:** Vite + TypeScript (`vanilla-ts`) + Three.js (`three`), `dist/` under 10 MB.
- **Graphics:** `ACESFilmicToneMapping`, `SRGBColorSpace`, `2048x2048` `PCFSoftShadowMap`, `devicePixelRatio` capped at `2`.
- **Performance:** Zero per-frame `Geometry`/`Material`/`Texture`/`Vector3` allocations inside `requestAnimationFrame`.
- **Controls:** `coyoteTime` (`0.14s`), `jumpBuffer` (`0.15s`), keyboard + pointer/touch, clean `.dispose()` on unload.
