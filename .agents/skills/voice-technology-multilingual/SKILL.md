---
name: voice-technology-multilingual
description: Multilingual Web Speech API (TTS & voice selection) and Web Audio synthesis standard for child-friendly browser games across relevant languages (Hebrew he-IL, English en-US, and extensible locales).
---

# Voice Technology & Multilingual Speech Standard

## Purpose
Ensure every MoreLogix / Cloud Hopper game delivers clear, encouraging, child-friendly spoken instructions, alerts, and positive reinforcement in the player's active language using browser-native **Voice Technology** (`window.speechSynthesis` + `AudioContext`), with zero external audio asset bloat.

## Supported & Relevant Languages
| Code | BCP-47 Tag | Direction | Label | Primary Use |
| --- | --- | --- | --- | --- |
| `he` | `he-IL` | `rtl` | עברית | Default Hebrew child-friendly coaching |
| `en` | `en-US` | `ltr` | English | Bilingual / English-speaking players |

> Extending to additional languages (e.g., `es-ES`, `fr-FR`, `ar-SA`, `ru-RU`): add the locale key to `AppLanguage` in `src/i18n.ts`, add its BCP-47 mapping in `LANG_BCP47` inside `src/audio.ts`, and provide localized `LocalizedStrings` entries.

## Voice Selection & `voiceschanged` Lifecycle (`src/audio.ts`)
1. **Asynchronous Voice Loading:** Browsers (Chrome, Edge, Safari) populate `window.speechSynthesis.getVoices()` asynchronously. Always register a `voiceschanged` listener to cache available voices and re-query if the cache is empty.
2. **Best-Voice Matching Priority:**
   - Exact BCP-47 tag match (e.g. `he-IL`, `en-US`).
   - Language-prefix match (e.g. `he`, `en`), preferring `localService === true` when available for low-latency offline playback.
3. **Child-Friendly Prosody:**
   - `utterance.rate = 0.95` (slightly slower for 5-year-old comprehension).
   - `utterance.pitch = 1.15` (warm, friendly tone).
4. **Anti-Overlap & Cooldown Gating:**
   - Non-urgent speech respects a minimum `600ms` cooldown; `urgent = true` cancels queued speech and speaks immediately.
   - Gameplay alerts (`speakAlert(key, phrase, cooldownMs)`) enforce per-category cooldowns (e.g., `4500ms`–`14000ms`) so the child is coached without audio spam.

## Controls & Safety
- **`M` (Mute All):** Immediately silences Web Audio and calls `window.speechSynthesis.cancel()`.
- **`V` (Voice Toggle):** Independently enables/disables spoken TTS while keeping musical sound effects active.
- **`G` (Language Switch):** Switches active UI + `document.documentElement.dir` (`rtl`/`ltr`) + `audio.setLanguage(lang)` and speaks confirmation in the newly selected language.
- **Graceful Fallback:** Never throw if `speechSynthesis` is missing or blocked; wrap calls in `try/catch`.
