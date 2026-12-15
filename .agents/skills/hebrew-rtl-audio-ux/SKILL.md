---
name: hebrew-rtl-audio-ux
description: Guidelines for Hebrew (he-IL) RTL HUD, Web Audio API synthesis, and SpeechSynthesis voice feedback with child-safe mute and voice toggles.
---

# Hebrew RTL & Multi-Sensory Audio UX Skill

## Hebrew (`he-IL`) RTL Standards
- Root HTML element must set `<html lang="he" dir="rtl">`.
- Keep `.build-badge` and numeric counters readable (`direction: ltr` where appropriate for version strings).
- Use clear, encouraging, age-5 Hebrew phrasing (e.g., `"כל הכבוד! אספת X מתוך Y כוכבים"`, `"הופ! חוזרים לענן הבטוח"`, `"יש! הגענו ליעד! כל הכבוד!"`).

## Audio & Speech Synthesis Rules
- **User Gesture Unlock:** Always call `audio.unlock()` on first `pointerdown`, `click`, or `keydown` to resume `AudioContext` cleanly across Chrome/Safari/Edge.
- **Graceful Speech Fallback:** Wrap `window.speechSynthesis` in `try/catch`, prefer a voice matching `lang.startsWith("he")`, and cancel queued utterances before speaking a new phrase so rapid taps never queue stale speech.
- **Independent Toggles:** Provide `#mute-btn` (silences both Web Audio and speech) and `#hebrew-voice-btn` (toggles spoken Hebrew independently while keeping gentle sound effects).
