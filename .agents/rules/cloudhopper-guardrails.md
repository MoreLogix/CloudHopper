# Cloud Hopper Project Guardrails

1. **Zero Per-Frame Allocations:** Never allocate `THREE.Geometry`, `THREE.Material`, `THREE.Texture`, or `THREE.Vector3` inside `requestAnimationFrame`.
2. **Keyboard-First Controls (No Mouse Required):** Every game action, character/stage selection, audio toggle, fullscreen (`F`), and help (`H`) must work 100% via keyboard; mouse/touch is separate optional handling.
3. **Child-Safe UX (Age 5):** No Game Over screens, no external links/popups during gameplay, high-contrast landmarks, safe instant respawn, and graphical Help in `index.html` + `help.html`.
4. **Ticket Reporting:** Every user complaint, bug, or change request must be logged/updated in `docs/ISSUES_AND_BUILDS_TRACKER.md` using `CH-####` and full metadata (see `ticket-reporting` skill).
5. **Version & Build Freeze:** Do not bump `package.json` `version` unless explicitly requested; use `build.json` + `npm run build:bump` for build numbers.
6. **Docs & Colourful README.html:** Always keep `README.md` updated and regenerate `README.html` via `npm run docs:html` before committing.
7. **Legal & Build Integrity:** Always keep `legal/` and `src/legal.bundle.json` in sync via `npm run legal:build` and verify `dist/` stays under 10 MB.
