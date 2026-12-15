---
name: threejs-kids-platformer
description: Architecture, animation quality, hi-res graphics, performance, and multi-sensory standards for building lightweight 3D browser platformers for 5-year-old children using Vite, TypeScript, and Three.js.
---

# Three.js Kids Platformer Skill

## Tech Stack & Build Constraints
- Use **Vite**, **TypeScript** (`vanilla-ts`), and **Three.js** (`three`) as the core 3D engine. Avoid heavy game engines or bloated dependencies.
- Deliver **excellent animation** and **hi-res graphics** while keeping the production build (`npm run build` -> `dist/`) fast to load in a browser (target under 10 MB).
- Keep code modular across `src/scene.ts`, `src/player.ts`, `src/levels.ts`, `src/audio.ts`, `src/version.ts`, and `src/main.ts`.

## Excellent Animation & Hi-Res Graphics Standards
- **Excellent Animation:** Craft expressive, fluid motion—smooth squash-and-stretch, anticipation/follow-through on jumps and landings, spring bounce reactions, star-pickup pops, goal celebration choreography, and pooled particle bursts—driven by clamped `delta` time.
- **Hi-Res Graphics:** Configure high-DPI renderer scaling (`renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))`), `ACESFilmicToneMapping`, `SRGBColorSpace`, crisp `2048x2048` shadow maps, balanced lighting, and smooth mesh segments.
- **Zero Per-Frame Allocations:** Never allocate new `THREE.Geometry`, `THREE.Material`, `THREE.Texture`, or `THREE.Vector3` instances inside `requestAnimationFrame`; reuse pre-allocated objects and pools.
- **Responsive Controls & Cleanup:** Implement `coyoteTime` and `jumpBuffer`, support keyboard and pointer/touch inputs, and dispose geometries, materials, textures, and renderers cleanly.

## Multi-Sensory & Hebrew Audio Rules
- Combine visual animation and hi-res cues with Web Audio API sound effects and Hebrew UI/speech cues (`he-IL` via `window.speechSynthesis` with safe fallback).
- Include clear, child-safe mute and Hebrew voice toggles in the corner and avoid external links or popups.
