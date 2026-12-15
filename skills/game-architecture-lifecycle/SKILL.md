---
name: game-architecture-lifecycle
description: Deterministic state machines, fixed-timestep physics sub-stepping, visibility-change pause handling, and WebGL context recovery.
---

# Game Architecture & Lifecycle Skill

## Explicit State Machine & Input Hygiene
- Manage gameplay flow via an explicit state enum (`PROFILE_SELECT`, `PLAYING`, `CELEBRATING`, `PAUSED`) rather than scattered boolean flags.
- On `visibilitychange` (hidden) or `window.blur`, clear active keyboard/pointer input maps (`keysDown.clear()`), reset touch axes to `0`, and suspend `AudioContext` so keys never stick when switching tabs or apps.

## Fixed-Timestep Physics & Anti-Tunneling
- Run collision and gravity integration using fixed sub-steps (e.g., `1 / 120` sec accumulator with a max frame clamp of `0.05` sec) so high-speed falls and spring bounces never tunnel through platforms across 60Hz or 120Hz screens.

## Warmup & WebGL Resilience
- Call `renderer.compile(scene, camera)` during initialization to prevent first-frame shader compilation stutter.
- Handle `webglcontextlost` (`e.preventDefault()`) and `webglcontextrestored` cleanly on the renderer canvas.
