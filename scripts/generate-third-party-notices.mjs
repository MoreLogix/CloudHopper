import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const lockPath = path.join(root, "package-lock.json");
const outPath = path.join(root, "legal", "THIRD_PARTY_NOTICES.txt");

if (!fs.existsSync(lockPath)) {
  console.error("[legal:notices] Missing package-lock.json");
  process.exit(1);
}

const lock = JSON.parse(fs.readFileSync(lockPath, "utf8"));
const packages = lock.packages || {};

const rows = [];
for (const [pkgKey, info] of Object.entries(packages)) {
  if (!pkgKey.startsWith("node_modules/")) continue;
  const name = pkgKey.replace(/^node_modules\//, "");
  const version = info.version || "unknown";
  const license = info.license || "SEE PACKAGE";
  const scope = info.dev ? "dev" : "runtime";
  rows.push({ name, version, license, scope });
}

rows.sort((a, b) => a.name.localeCompare(b.name));

const lines = [
  "THIRD-PARTY SOFTWARE NOTICES AND INFORMATION",
  "Logix Games: Cloud Hopper (קופצני העננים)",
  `Generated: ${new Date().toISOString().slice(0, 10)}`,
  "",
  "This file lists npm packages resolved in package-lock.json:",
  "",
  ...rows.map((r) => `- ${r.name}@${r.version} | ${r.license} | ${r.scope}`),
  "",
];

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join("\n"), "utf8");
console.log(`[legal:notices] Wrote ${rows.length} packages to legal/THIRD_PARTY_NOTICES.txt`);
