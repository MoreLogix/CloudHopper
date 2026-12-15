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
