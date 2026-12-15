---
name: pre-commit-docs-refresh
description: Before any git commit, refresh README.md, tracker docs, Snapshot metadata blocks, and legal bundles so they match the current tree. Replicated from Logix SimPanel.
---

# Pre-commit Docs Refresh

Replicated and adapted from **Logix SimPanel** (`.agents/skills/pre-commit-docs-refresh/SKILL.md`).

Run this **before every commit** unless the user explicitly skips it.

## Checklist
1. **Find what changed:** Run `git status` and `git diff --stat`. List source, legal, skill, and config files touched.
2. **Update affected docs:**
   - `README.md`: Features, setup/build commands, controls, version/build info.
   - `docs/ISSUES_AND_BUILDS_TRACKER.md`: Ticket status (`[Open]`/`[Closed]`) and metadata for work in this commit.
   - `legal/*`: If dependencies changed in `package-lock.json`, run `npm run legal:build`.
3. **Refresh Snapshot blocks:**
   - Run `npm run docs:snapshot` to read current `version`, `buildNumber`, `builtAt`, `branch`, and `gitSha`.
   - Update the `## Snapshot` table at the top of every edited Markdown doc (`README.md`, `docs/ISSUES_AND_BUILDS_TRACKER.md`).
4. **Regenerate Colourful HTML & Verify Build:**
   - Run `npm run docs:html` to regenerate `README.html` from `README.md`.
   - Run `npm run build` (`legal:build` + `tsc --noEmit` + `vite build` + `legal:dist`).
5. **Stage docs with the commit:**
   - Stage `README.md`, `README.html`, `help.html`, `docs/ISSUES_AND_BUILDS_TRACKER.md`, `legal/THIRD_PARTY_NOTICES.txt`, `src/legal.bundle.json`, and `LICENSE` alongside code changes.
