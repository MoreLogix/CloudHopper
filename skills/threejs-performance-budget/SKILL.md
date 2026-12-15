---
name: threejs-performance-budget
description: Draw-call reduction, instancing, adaptive resolution scaling, and strict memory management for Three.js browser games.
---

# Three.js Performance & Bundle Budget Skill

## Draw Calls & Geometry Optimization
- Use `THREE.InstancedMesh` for repeated decorative props (background clouds, grass tufts, sparkles, coins/stars) to keep total draw calls under 50 per frame.
- Share `BufferGeometry` and `Material` instances across platforms and stages; scale meshes rather than creating unique geometries for every platform size.

## Adaptive Frame-Rate Protection
- Monitor rolling frame delta; if frame times consistently exceed `28ms` (~35 FPS) on low-power devices, dynamically step down `renderer.setPixelRatio` (e.g., from `2` to `1.25`) or disable soft shadow map updates while keeping gameplay responsive.
- Verify `renderer.info.memory` (`geometries` and `textures` counts) stays flat across stage switches and resets—never growing over time.
