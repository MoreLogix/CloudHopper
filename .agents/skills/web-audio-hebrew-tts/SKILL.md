---
name: web-audio-hebrew-tts
description: Reliable Web Audio synthesis, musical combo scaling, and Hebrew (he-IL) SpeechSynthesis lifecycle management across desktop and mobile browsers.
---

# Web Audio & Hebrew TTS Skill

See [skills/web-audio-hebrew-tts/SKILL.md](../../../skills/web-audio-hebrew-tts/SKILL.md).
- Handle `AudioContext.state === "interrupted"`, debounce rapid `speechSynthesis` calls (600ms), and pitch-shift star chimes along a pentatonic scale (`C5 → D5 → E5 → G5 → A5`).
