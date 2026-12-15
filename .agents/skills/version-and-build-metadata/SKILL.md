---
name: version-and-build-metadata
description: Manage Cloud Hopper version, build number, build timestamp, git SHA injection, developer information (MoreLogix), and Markdown Snapshot metadata blocks. Replicated from Logix SimPanel.
---

# Version, Build & Developer Metadata Skill

Replicated and adapted from **Logix SimPanel** (`simpanel-build-number.mdc`, `document-snapshot-metadata.mdc`, `export-report-metadata.mdc`).

## Sources of Truth
- **Game Name:** `Cloud Hopper (קופצני העננים)` (`BUILD_META.appName`)
- **App Version:** `package.json` (`version`, e.g. `0.1.0`)
- **Build Number & Timestamp:** `build.json` (`buildNumber`, `builtAt`, `channel`)
- **Developer Information:**
  - **Developer / Publisher:** `MoreLogix`
  - **Contact:** `morelogix1@gmail.com`
  - **Repository:** `https://github.com/MoreLogix/CloudHopper`
- **Compile-time Injection:** `vite.config.ts` injects `__APP_VERSION__`, `__BUILD_NUMBER__`, `__BUILD_TIMESTAMP__`, and `__GIT_SHA__` into `src/version.ts` (`BUILD_META`), displayed in `#build-badge` (`MoreLogix · v0.1.0 · Build #N (sha)`), `#help-modal`, `help.html`, and `window.__CLOUD_HOPPER_BUILD__`.

## Rules
1. **Do not bump `package.json` `version` unprompted:** Keep the current semantic version unless the user explicitly asks for a new version (e.g. "release 0.2.0").
2. **Bumping build number:** Run `npm run build:bump` when cutting a new build or release artifact.
3. **Developer Attribution:** Every build, HUD badge, help document, legal bundle, and Markdown Snapshot must carry `MoreLogix` developer information.
4. **Markdown Snapshot Block:** Every created or edited `.md` doc under `docs/` or `README.md` must include a `## Snapshot` table at the top populated via `npm run docs:snapshot`:

```markdown
## Snapshot

| Field | Value |
| --- | --- |
| **Developer** | `MoreLogix` |
| **Written** | YYYY-MM-DD |
| **Updated** | YYYY-MM-DD |
| **Version** | `0.1.0` |
| **Build** | `#13` (`2026-12-15T14:25:00Z`) |
| **Branch** | `main` |
| **Git** | `<short-sha>` |
```
