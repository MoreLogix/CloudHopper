import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const buildPath = path.join(root, "build.json");
const pkgPath = path.join(root, "package.json");

const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
const current = fs.existsSync(buildPath)
  ? JSON.parse(fs.readFileSync(buildPath, "utf8"))
  : { version: pkg.version, buildNumber: 0, channel: "alpha" };

const next = {
  version: pkg.version,
  buildNumber: Number(current.buildNumber || 0) + 1,
  builtAt: new Date().toISOString(),
  channel: current.channel || "alpha",
};

fs.writeFileSync(buildPath, JSON.stringify(next, null, 2) + "\n", "utf8");
console.log(`[build:bump] ${next.version} build #${next.buildNumber} at ${next.builtAt}`);
