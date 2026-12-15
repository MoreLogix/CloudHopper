---
name: game-architecture-lifecycle
description: Deterministic state machines, fixed-timestep physics sub-stepping, visibility-change pause handling, and WebGL context recovery.
---

# Game Architecture & Lifecycle Skill

See [skills/game-architecture-lifecycle/SKILL.md](../../../skills/game-architecture-lifecycle/SKILL.md).
- Explicit `GamePhase` state machine, `1/120`s fixed-step physics accumulator, `visibilitychange`/`blur` input cleanup, and `webglcontextlost`/`webglcontextrestored` guards.
