---
name: fullscreen-and-graphical-help
description: Standard for adding a Fullscreen toggle key (F) and a colourful, graphical Help section/overlay + standalone help.html explaining all keys and buttons for 5-year-old players and parents.
---

# Fullscreen & Graphical Help Skill

## Fullscreen Key (`F`)
- Every game must provide a **Fullscreen toggle** bound to **`F`** (and a matching HUD button `⛶ מסך מלא [F]`).
- Use `document.documentElement.requestFullscreen()` / `document.exitFullscreen()` wrapped in `try/catch` (and update button text/state on `fullscreenchange`).
- Never require a mouse click to enter or exit fullscreen.

## Graphical Help Section (`index.html` + `help.html`)
1. **In-Game Graphical Help Overlay (`index.html`):**
   - Toggled via **`H`** (or `?` / `❓ עזרה [H]` button) and closed via **`Escape`** or **`H`** or the close button.
   - Displays **graphical keycap cards** (directional arrows, spacebar, `1`–`4` character badges with color swatches, `5`–`6` stage badges, `F` fullscreen, `M` mute, `V` voice, `R` restart) in clear Hebrew RTL (`he-IL`) so a 5-year-old and parent can understand controls visually at a glance.
   - Keeps the child inside the app (no external links or popups).
2. **Standalone `help.html`:**
   - Also ship a colourful standalone `help.html` in the project root (copied to `dist/help.html` during `npm run build`) with the same graphical keycaps, character showcase, stage guide, and parent tips.
