import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "legal/MIT LICENSE",
  "legal/PRIVACY.md",
  "legal/TERMS.md",
  "legal/LICENSING.md",
  "legal/THIRD_PARTY_NOTICES.txt",
  "src/legal.bundle.json",
];

let failed = false;
for (const rel of required) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    console.error(`[legal:verify] Missing or empty: ${rel}`);
    failed = true;
  }
}

if (!failed) {
  const bundle = JSON.parse(fs.readFileSync(path.join(root, "src/legal.bundle.json"), "utf8"));
  if (!bundle.privacy?.sections?.length || !bundle.terms?.sections?.length || !bundle.licensing?.mitLicenseText) {
    console.error("[legal:verify] Invalid legal.bundle.json structure");
    failed = true;
  }
}

if (failed) process.exit(1);
console.log("[legal:verify] All legal files and bundle verified.");
