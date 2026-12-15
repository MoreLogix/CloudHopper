---
name: ticket-reporting
description: Open, update, and close tracker tickets for every user complaint, bug report, UX regression, or change request in docs/ISSUES_AND_BUILDS_TRACKER.md with complete version, build, git, and timestamp metadata.
---

# Ticket Reporting Skill (With Full Metadata)

Replicated and adapted from **Logix SimPanel** (`issue-tracker-complaints.mdc`, `export-report-metadata.mdc`, and `document-snapshot-metadata.mdc`).

Treat **any user complaint** as tracker work — not only formal bug reports. A complaint includes dissatisfaction, "this is wrong," "doesn't work," regressions, errors, performance issues, broken UI, missing behavior, or any request to fix or change something.

## Tracker File
All tickets live in `docs/ISSUES_AND_BUILDS_TRACKER.md`.

## Required Ticket Format & Metadata

1. **Sequential ID:** Use the next sequential **`CH-####`** identifier (e.g., `CH-0001`, `CH-0002`), or update the existing ticket if it is the same issue.
2. **Heading format:** `## CH-####: <Short Title> [Open]` or `## CH-####: <Short Title> [Closed]` (exactly one status tag).
3. **Mandatory Metadata Table** immediately under the heading:

```markdown
| Field | Value |
| --- | --- |
| **Ticket ID** | `CH-####` |
| **Status** | `Open` / `Closed` |
| **Severity** | `Critical` / `High` / `Medium` / `Low` |
| **Component** | `player` / `levels` / `scene` / `audio` / `hud` / `build` / `legal` |
| **Opened At** | `YYYY-MM-DD HH:mm (local)` |
| **Opened In Version** | `<package.json version>` (Build `#<build.json buildNumber>`) |
| **Opened Git SHA** | `<git rev-parse --short HEAD>` (`<branch>`) |
| **Closed At** | `YYYY-MM-DD HH:mm (local)` (or `—` while open) |
| **Closed In Build** | `<version>` Build `#<buildNumber>` (`<git sha>`) (or `—` while open) |
| **Last Updated** | `YYYY-MM-DD HH:mm (local)` |
```

4. **Required Sections:**
   - **Reported Issue:** Summary of what the user reported / observed.
   - **Root Cause / Triage:** Investigation notes (even if still under investigation).
   - **Implementation & Fix:** Exact files and symbols changed.
   - **Validation:** Commands run (`npx tsc --noEmit`, `npm run build`, `npm run legal:verify`, manual/browser checks) and observed results.

## Report & Export Metadata Rule
Any exported report, JSON dump, or Markdown summary generated from tickets or diagnostics must include top-level metadata:
- `appVersion` (`package.json` `version`)
- `buildNumber` (`build.json` `buildNumber`)
- `builtAt` (`build.json` `builtAt`)
- `gitSha` and `branch`
- `exportedAt` (ISO-8601 timestamp)
- `lastSavedAt` (ISO-8601 timestamp of source file)

## Guardrails
- Never silently fix or dismiss a complaint without opening/updating a `CH-####` ticket.
- Refresh the top **Snapshot** block in `docs/ISSUES_AND_BUILDS_TRACKER.md` whenever you edit it.
