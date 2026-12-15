---
name: readme-and-html-docs
description: Keep README.md always up to date with Snapshot metadata and generate a colourful, themed README.html alongside it before every commit.
---

# README & Colourful HTML Docs Skill

## Rules
1. **Always Keep `README.md` Current:** Whenever features, controls, scripts, legal files, or version/build metadata change, update `README.md` and its `## Snapshot` block.
2. **Always Generate Colourful `README.html`:** Run `npm run docs:html` (`node scripts/export-readme-html.mjs`) to produce a vibrant, sky-and-cloud themed `README.html` from `README.md` (with Snapshot header cards, styled tables, keycap badges, and syntax-highlighted code blocks).
3. **Pre-commit Integration:** `pre-commit-docs-refresh` must run `npm run docs:html` and stage both `README.md` and `README.html` with the commit.
