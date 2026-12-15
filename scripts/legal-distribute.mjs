import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const legalDir = path.join(root, "legal");
const distLegalDir = path.join(root, "dist", "legal");

fs.copyFileSync(path.join(legalDir, "MIT LICENSE"), path.join(root, "LICENSE"));

if (fs.existsSync(path.join(root, "dist"))) {
  fs.mkdirSync(distLegalDir, { recursive: true });
  for (const file of ["MIT LICENSE", "PRIVACY.md", "TERMS.md", "LICENSING.md", "THIRD_PARTY_NOTICES.txt"]) {
    fs.copyFileSync(path.join(legalDir, file), path.join(distLegalDir, file));
  }
  if (fs.existsSync(path.join(root, "help.html"))) {
    fs.copyFileSync(path.join(root, "help.html"), path.join(root, "dist", "help.html"));
  }
  console.log("[legal:dist] Copied legal notices and help.html to LICENSE, dist/legal/, and dist/");
}
