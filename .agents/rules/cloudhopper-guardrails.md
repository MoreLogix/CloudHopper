# Cloud Hopper Project Guardrails

1. **Zero Per-Frame Allocations:** Never allocate `THREE.Geometry`, `THREE.Material`, `THREE.Texture`, or `THREE.Vector3` inside `requestAnimationFrame`.
2. **Child-Safe UX (Age 5):** No Game Over screens, no external links/popups during gameplay, high-contrast landmarks, safe instant respawn.
3. **Ticket Reporting:** Every user complaint, bug, or change request must be logged/updated in `docs/ISSUES_AND_BUILDS_TRACKER.md` using `CH-####` and full metadata (see `ticket-reporting` skill).
4. **Version & Build Freeze:** Do not bump `package.json` `version` unless explicitly requested; use `build.json` + `npm run build:bump` for build numbers.
5. **Legal & Build Integrity:** Always keep `legal/` and `src/legal.bundle.json` in sync via `npm run legal:build` and verify `dist/` stays under 10 MB.
