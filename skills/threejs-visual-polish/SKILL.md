---
name: threejs-visual-polish
description: Procedural textures, shaders, lighting depth, and environmental storytelling in Three.js while staying under a 10 MB bundle size.
---

# Three.js Visual Polish & Procedural Textures Skill

## Procedural Hi-Res Textures (Zero External Assets)
- Generate crisp 2D `<canvas>` textures (`THREE.CanvasTexture`) at 512x512 or 1024x1024 for grass stripes, wood grain, cloud fluff, and radial sky gradients instead of downloading heavy PNG/JPG files.
- Always set `texture.colorSpace = THREE.SRGBColorSpace` for albedo/color maps and dispose of unused `CanvasTexture` instances during cleanup.

## Depth & Spatial Readability for 3D Platformers
- Add subtle ambient background elements (drifting background clouds, distant floating islands, gentle parallax hills) so the child easily perceives horizontal speed and jump height.
- Render a soft drop-shadow blob (`THREE.CircleGeometry` with radial alpha gradient) directly underneath the player onto the nearest platform surface below so a 5-year-old always knows exactly where they will land.
- Use hemisphere + directional lighting setups to keep character silhouettes distinct from colorful backgrounds.
