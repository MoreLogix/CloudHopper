---
name: github-backup-and-release
description: Use Git and GitHub for backing up Cloud Hopper source, running CI builds, uploading dist/ build artifacts, and publishing GitHub Pages/Releases.
---

# GitHub Backup & Release Skill

## Repository & Backup Workflow
1. Ensure `.gitignore` excludes `node_modules/`, `dist/`, `.env*`, and OS/editor temp files while tracking `src/`, `legal/`, `docs/`, `skills/`, `.agents/`, `.github/`, `scripts/`, `package.json`, `package-lock.json`, and `build.json`.
2. Before committing: run `pre-commit-docs-refresh` and `npm run build`.
3. Push to GitHub remote (`origin main`) for backup.

## Automated CI Build & Artifact Upload (`.github/workflows/ci-build.yml`)
- Triggers on every `push` to `main`, `pull_request`, and `v*` tag (plus manual `workflow_dispatch`).
- Runs `npm ci`, `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`), and checks that `dist/` stays under **10 MB**.
- Uploads `dist/` as a downloadable GitHub Actions build artifact (`cloud-hopper-dist-<version>-build-<buildNumber>`).
- On `v*` tags, creates a GitHub Release with a zipped `dist/` bundle attached.
