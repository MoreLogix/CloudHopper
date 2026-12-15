---
name: keyboard-first-kids-controls
description: Standard requiring all games to be 100% manageable by keyboard with zero mouse dependency (mouse/touch as separate optional handling), because 5-year-old children cannot reliably move or control a mouse.
---

# Keyboard-First Kids Controls Skill

## Core Rule: Zero Mouse Dependency
5-year-old children cannot reliably aim, hover, or click small UI targets with a mouse. Every game must be **100% playable and manageable from the keyboard alone**.
- **Mouse / Touch = Separate Optional Layer:** Pointer/touch buttons may exist for tablets or parent assistance, but must **never** be required to start, switch characters, switch stages, toggle audio, open help, toggle fullscreen, or restart.
- **Visible Keycap Badges:** Every interactive HUD/selector button should display its keyboard shortcut keycap (e.g., `[1]`, `[M]`, `[H]`, `[F]`) so kids and parents immediately see which key does what.

## Standard Cloud Hopper Key Map
| Action | Keys |
| --- | --- |
| Move Left / Right | `ArrowLeft` / `ArrowRight` or `A` / `D` |
| Jump | `Space` / `ArrowUp` / `W` |
| Select Character (1–4) | `1`, `2`, `3`, `4` (or `C` to cycle) |
| Select Stage (1–2) | `5`, `6` (or `L` to cycle) |
| Restart Stage | `R` |
| Toggle Mute | `M` |
| Toggle Hebrew Voice | `V` |
| Toggle Fullscreen | `F` (or `F11`) |
| Toggle Graphical Help | `H` or `?` (close with `Escape` or `H`) |

## Implementation Guardrails
- Always call `e.preventDefault()` for game keys (`Space`, `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`, `F1`) so the browser does not scroll or trigger browser help popups.
- Ignore `e.repeat` on toggle/action keys (`1`–`6`, `M`, `V`, `R`, `F`, `H`, `Escape`) so holding a key never flickers modals or spams speech synthesis.
- Pause movement/jump input while the Help modal is open, and resume cleanly when closed.
