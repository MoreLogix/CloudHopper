import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const legalDir = path.join(root, "legal");
const privacyPath = path.join(legalDir, "PRIVACY.md");
const licensingPath = path.join(legalDir, "LICENSING.md");
const termsPath = path.join(legalDir, "TERMS.md");
const licenseFile = path.join(legalDir, "MIT LICENSE");
const noticesPath = path.join(legalDir, "THIRD_PARTY_NOTICES.txt");
const outJson = path.join(root, "src", "legal.bundle.json");

function parseLegalMarkdown(raw) {
  let meta = {};
  let body = raw;
  const metaMatch = raw.match(/<!--\s*cloudhopper-legal-meta\s*([\s\S]*?)-->/);
  if (metaMatch) {
    try {
      meta = JSON.parse(metaMatch[1]);
    } catch {
      meta = {};
    }
    body = raw.slice(metaMatch[0].length).trim();
  }

  const sections = [];
  let current = null;
  for (const line of body.split(/\r?\n/)) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      if (current) sections.push(current);
      current = { title: h2[1].trim(), body: "" };
    } else if (current) {
      current.body += (current.body ? "\n" : "") + line;
    }
  }
  if (current) sections.push(current);
  for (const s of sections) s.body = s.body.trim();

  return { meta, sections };
}

for (const p of [privacyPath, licensingPath, termsPath, licenseFile, noticesPath]) {
  if (!fs.existsSync(p)) {
    console.error("[legal:bundle] Missing required legal source: " + path.relative(root, p));
    process.exit(1);
  }
}

const privacy = parseLegalMarkdown(fs.readFileSync(privacyPath, "utf8"));
const licensing = parseLegalMarkdown(fs.readFileSync(licensingPath, "utf8"));
const terms = parseLegalMarkdown(fs.readFileSync(termsPath, "utf8"));
const mitLicenseText = fs.readFileSync(licenseFile, "utf8").trim();

const bundle = {
  generatedAt: new Date().toISOString().slice(0, 10),
  sourceFiles: [
    "legal/PRIVACY.md",
    "legal/LICENSING.md",
    "legal/TERMS.md",
    "legal/MIT LICENSE",
    "legal/THIRD_PARTY_NOTICES.txt",
  ],
  terms: {
    summary: String(terms.meta.summary || ""),
    lastUpdated: String(terms.meta.lastUpdated || ""),
    sections: terms.sections,
  },
  privacy: {
    summary: String(privacy.meta.summary || ""),
    lastUpdated: String(privacy.meta.lastUpdated || ""),
    sections: privacy.sections,
  },
  licensing: {
    summary: String(licensing.meta.summary || ""),
    mitLicenseText,
    otherNotices: licensing.meta.otherNotices || [],
    sections: licensing.sections,
  },
};

fs.writeFileSync(outJson, JSON.stringify(bundle, null, 2) + "\n", "utf8");
console.log(`[legal:bundle] Wrote ${path.relative(root, outJson)}`);
