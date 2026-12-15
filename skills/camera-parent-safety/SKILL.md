---
name: camera-parent-safety
description: Child-friendly camera framing, anti-jitter deadzones, WebGL occlusion prevention, and parent-gated destructive actions.
---

# Camera Ergonomics & Parent Safety Skill

## Camera Framing & Readability
- Apply gentle horizontal look-ahead (`player.velocity.x * lookAheadFactor`) so upcoming platforms and moving clouds stay clearly visible before the child jumps.
- Use a vertical camera deadzone during small hops to eliminate vertical camera jitter, and never place opaque objects between the camera (`z > 0`) and the gameplay plane (`z = 0`).

## Parent Gate & Safe Controls
- Protect profile deletion, progress resets, and external settings behind a 3-second press-and-hold Parent Gate so a 5-year-old cannot accidentally erase saved stars.
- Support standalone fullscreen/PWA viewport sizing (`100dvh`) with safe-area insets for notches and tablet edges.
