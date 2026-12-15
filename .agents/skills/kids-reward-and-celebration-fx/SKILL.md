---
name: kids-reward-and-celebration-fx
description: Positive-reinforcement reward choreography, combo audio-visual feedback, and motion-sickness-safe camera effects for 5-year-old players.
---

# Kids Reward & Celebration FX Skill

## Reward Choreography
- **Immediate Micro-Rewards:** Every star pickup triggers a particle burst, a gentle squash-and-stretch pop, and an ascending pentatonic chime (`C5 → D5 → E5 → G5 → A5`).
- **Stage Goal Celebration:** Reaching the goal ring plays a two-note fanfare, spins the character with joyful hops, pulses the goal ring, and emits periodic particle bursts for ~2.4s before resetting cleanly.
- **Zero-Punishment Respawn:** Falling below the stage never shows a red "Game Over" or negative buzzer; instead, play a gentle descending chime and return the character to the last safe cloud with a sparkle burst.

## Motion-Sickness Safety
- Never shake the camera violently on landings or explosions; keep camera lerping smooth (`1 - Math.exp(-6.5 * dt)`) and predictable.
