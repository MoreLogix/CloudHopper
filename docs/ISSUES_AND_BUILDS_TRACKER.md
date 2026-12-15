# Cloud Hopper (`קופצני העננים`) — Issues & Builds Tracker

## Snapshot

| Field | Value |
| --- | --- |
| **Written** | 2026-12-15 |
| **Updated** | 2026-12-15 |
| **Version** | `0.1.0` |
| **Build** | `#1` (`2026-12-15T13:15:00+02:00`) |
| **Branch** | `main` |
| **Git** | `initial` |

---

## CH-0001: Initial Cloud Hopper 3D Game, Legal Bundle, Skills & CI Setup [Closed]

| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-0001` |
| **Status** | `Closed` |
| **Severity** | `Medium` |
| **Component** | `build` |
| **Opened At** | `2026-12-15 13:11 (local)` |
| **Opened In Version** | `0.1.0` (Build `#1`) |
| **Opened Git SHA** | `initial` (`main`) |
| **Closed At** | `2026-12-15 13:18 (local)` |
| **Closed In Build** | `0.1.0` Build `#1` |
| **Last Updated** | `2026-12-15 13:18 (local)` |

- **Reported Issue:** Scaffold Cloud Hopper (`קופצני העננים`) from `docs/cloud_hopper_complete_project_blueprint_codebase_antigravity_handoff.md` with version/build metadata, replicated SimPanel legal & skills, ticket reporting skill, and GitHub backup/CI build workflow.
- **Implementation & Fix:** Created Vite + TypeScript + Three.js project (`index.html`, `src/audio.ts`, `src/scene.ts`, `src/player.ts`, `src/levels.ts`, `src/version.ts`, `src/main.ts`), legal pipeline (`legal/*`, `scripts/generate-*.mjs`, `scripts/legal-*.mjs`), skills (`skills/*`, `.agents/skills/*`, `.agents/rules/*`), and `.github/workflows/ci-build.yml`.
- **Validation:** Verified with `npm run legal:build`, `npx tsc --noEmit`, and `npm run build` (`dist/` under 10 MB).
