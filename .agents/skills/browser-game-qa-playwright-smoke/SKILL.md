---
name: browser-game-qa-playwright-smoke
description: Automated headless browser smoke-test checklist for verifying zero console/page errors, WebGL canvas rendering, keyboard-only controls, fullscreen, and help modal before releases.
---

# Browser Game QA Smoke Test Skill

## What to Verify in Headless / Live Browser
1. **Zero Console & Page Errors:** Load `dist/index.html` (via `vite preview`) and assert zero `console.error` or uncaught `pageerror` events.
2. **WebGL Canvas & HUD Presence:** Verify `<canvas>` renders with non-zero width/height and `#status-banner`, `#star-counter`, `#build-badge` are visible.
3. **Keyboard-Only Flow:**
   - Press `1`–`4` to switch characters and verify `#status-banner` updates.
   - Press `5` / `6` to switch stages and verify stage resets cleanly.
   - Press `H` to open `#help-modal`, then `Escape` to close it.
   - Press `M` and `V` to toggle mute and Hebrew voice buttons.
   - Hold `ArrowRight` + `Space` to confirm player movement without errors.
4. **Memory Stability:** Switch stages 5+ times and verify `renderer.info.memory.geometries` and `textures` do not leak.
