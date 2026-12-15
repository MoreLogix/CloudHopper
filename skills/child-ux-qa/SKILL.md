---
name: child-ux-qa
description: UX design guardrails and QA checklist for 5-year-old players in browser 3D games with excellent animation and hi-res graphics.
---

# Child UX & QA Skill (Age 5)

## Design Guardrails
- **Excellent animation & hi-res clarity:** Pair high-resolution, vibrant visuals and expressive animations with immediate feedback so a 5-year-old child clearly reads movement, bounce, collectible stars, and goal celebration.
- **Forgiving gameplay:** No punitive "Game Over" screens. Falling off a platform smoothly returns the character to the last safe platform with a playful animation.
- **Simple controls & clear landmarks:** High-contrast colors, clear platform edges, and an obvious goal landmark.
- **Multi-sensory clarity:** Combine visual cues with gentle Web Audio tones and concise Hebrew prompts/audio (`he-IL`).

## QA Checklist
- [ ] TypeScript compiles cleanly (`npx tsc --noEmit`) and production bundle builds (`npm run build`, target under 10 MB).
- [ ] Animations (hop, landing squash-and-stretch, spring bounce, particles, goal celebration) stay smooth across display refresh rates.
- [ ] Hi-res rendering (`devicePixelRatio` scaling, crisp lighting/materials) looks sharp without hurting frame rate.
- [ ] Moving cloud platforms carry the character smoothly without jitter or edge clipping.
- [ ] Character selector (`בחירת דמויות`) and stage selector (`בחירת שלבים`) switch cleanly with Hebrew voice feedback.
- [ ] Rapid key presses, multi-key mash, and repeated pointer/touch taps do not break player state or physics.
- [ ] Respawning and level restarts preserve frame rate without WebGL memory or texture leaks.
- [ ] Mute toggle silences Web Audio effects and Hebrew speech prompts reliably.
