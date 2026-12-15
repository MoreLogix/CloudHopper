# Advanced Kids 3D Game Skills Bundle (`skills/`)

Place each file below into its corresponding subfolder under your project's `skills/` directory so your AI agent (Antigravity, Cursor, or Gemini) enforces visual polish, child accessibility, Hebrew audio reliability, performance budgets, and jump-reachability math automatically.

---

## 1. `skills/threejs-visual-polish/SKILL.md`

```markdown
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
```

---

## 2. `skills/kids-accessibility-safety/SKILL.md`

```markdown
---
name: kids-accessibility-safety
description: Age-5 motor accessibility, browser lockdown safeguards, and frustration-free input handling for touchscreens and keyboards.
---

# Kids Accessibility & Browser Safety Skill (Age 5)

## Motor-Skill & Touch Ergonomics
- Enforce a minimum touch target size of `64px × 64px` with at least `12px` spacing between adjacent buttons so small fingers do not trigger accidental actions.
- Support simultaneous multi-touch (holding Left/Right with one thumb while tapping Jump with the other) using `PointerEvent.pointerId` tracking instead of single-touch flags.
- Add gentle horizontal air-control assist and generous platform edge forgiveness (`coyoteTime` + slightly wider landing collision boxes than the visual mesh).

## Browser & Session Guardrails
- Prevent accidental browser back-swipes, pull-to-refresh, pinch-zoom, and context menus (`contextmenu` event prevention and `touch-action: none` on game controls).
- Never render external links, social share popups, text-heavy tutorials, or numeric timers that create time pressure.
- Keep all HUD labels icon-first paired with short, clear Hebrew (`he-IL`) cues.
```

---

## 3. `skills/web-audio-hebrew-tts/SKILL.md`

```markdown
---
name: web-audio-hebrew-tts
description: Reliable Web Audio synthesis, musical combo scaling, and Hebrew (he-IL) SpeechSynthesis lifecycle management across desktop and mobile browsers.
---

# Web Audio & Hebrew TTS Skill

## AudioContext & SpeechSynthesis Reliability
- Unlock `AudioContext` on the first `pointerdown` or `keydown` gesture and handle `state === "interrupted"` (common on iOS/iPadOS when switching apps).
- Prevent `window.speechSynthesis` queue pile-ups: cancel stale utterances before speaking urgent feedback, and debounce rapid repeated triggers (e.g., rapid star pickups within 600ms) so speech never stutters.
- Gracefully detect missing `he-IL` voices (`getVoices()`) and fall back to expressive musical chimes without throwing errors or blocking gameplay.

## Musical & Multi-Sensory Progression
- Pitch-shift star pickup chimes upward along a pentatonic scale (`C5 → D5 → E5 → G5 → A5`) as the child collects consecutive stars in a stage, reinforcing progress auditorily.
- Keep all synthesized tones soft (peak gain `<= 0.18`, smooth attack/release envelopes) so headphones or tablet speakers are never harsh on young ears.
```

---

## 4. `skills/threejs-performance-budget/SKILL.md`

```markdown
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
```

---

## 5. `skills/procedural-level-director/SKILL.md`

```markdown
---
name: procedural-level-director
description: Reachability math, pacing rules, and multi-stage theme progression for age-5 3D platformers.
---

# Procedural Level Director Skill

## Jump Reachability Validation
- Calculate the player's theoretical maximum jump height $H_{\max} = \frac{v_{\text{jump}}^2}{2|g|}$ and horizontal jump span $D_{\max} = v_{\text{max}} \cdot t_{\text{air}}$ before placing any platform.
- Enforce an age-5 safety margin: every standard gap and vertical step between consecutive platforms must stay at or below **70% of $H_{\max}$ and $D_{\max}$** so no jump ever requires pixel-perfect timing.

## Stage Pacing & Variety
- Structure every 30–60 second stage into three clear beats:
  1. **Safe Warm-up:** Wide starter island + easy first star.
  2. **Playful Toy Mechanic:** Spring pad, moving cloud, or color-activated bridge.
  3. **Triumphant Finale:** Clear sightline to the goal ring with celebratory audio and particles.
- Ensure every stage can be completed even if the child misses optional high stars, avoiding soft-locks.
```

---

## Quick Setup Instruction for Antigravity

Paste this short prompt into Antigravity after importing this file:

```text
Create the five skill files defined in `advanced_kids_game_skills.md` under `skills/` (`threejs-visual-polish`, `kids-accessibility-safety`, `web-audio-hebrew-tts`, `threejs-performance-budget`, and `procedural-level-director`), and apply their rules (procedural canvas textures, under-player drop shadow, multi-touch pointerId support, pentatonic star chimes, and background instanced clouds) to our existing Cloud Hopper Three.js project.
```