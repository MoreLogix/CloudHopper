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
