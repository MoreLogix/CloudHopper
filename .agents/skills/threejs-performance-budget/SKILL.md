---
name: threejs-performance-budget
description: Draw-call reduction, instancing, adaptive resolution scaling, and strict memory management for Three.js browser games.
---

# Three.js Performance & Bundle Budget Skill

See [skills/threejs-performance-budget/SKILL.md](../../../skills/threejs-performance-budget/SKILL.md).
- Use `THREE.InstancedMesh` for repeated props (< 50 draw calls/frame), share geometries/materials, and step down `pixelRatio` if frame delta consistently exceeds `28ms`.
