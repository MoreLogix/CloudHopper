---
name: legal-compliance
description: Maintain, verify, and bundle Cloud Hopper MIT license, Privacy & Child Safety policy, Terms of Service, and npm third-party notices. Replicated from Logix SimPanel.
---

# Legal Compliance Skill

Replicated and adapted from **Logix SimPanel** (`legal/` and `scripts/generate-legal-bundle.mjs`, `scripts/legal-verify.mjs`, `scripts/legal-distribute.mjs`).

## Legal Sources (`legal/`)
- `legal/MIT LICENSE` — Morelogix 2026 MIT License (copied to root `LICENSE` on build).
- `legal/PRIVACY.md` — Offline-first, zero personal data, zero ads, child-safe (COPPA/GDPR-K/Israeli Privacy Protection Law).
- `legal/TERMS.md` — Entertainment only, AS-IS warranty, MIT License, State of Israel / Tel Aviv-Yafo governing law.
- `legal/LICENSING.md` — Application & dependency license summary.
- `legal/THIRD_PARTY_NOTICES.txt` — Auto-generated from `package-lock.json`.

## Build & Verification Commands
- `npm run legal:notices` — Regenerates `legal/THIRD_PARTY_NOTICES.txt` from `package-lock.json`.
- `npm run legal:bundle` — Compiles `src/legal.bundle.json`.
- `npm run legal:verify` — Validates all required legal files and JSON structure.
- `npm run legal:dist` — Copies `MIT LICENSE` to root `LICENSE` and all legal docs to `dist/legal/`.
- `npm run legal:build` — Runs notices + bundle + verify (automatically included in `npm run build`).
