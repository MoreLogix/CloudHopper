import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const build = JSON.parse(fs.readFileSync(path.join(root, "build.json"), "utf8"));

let gitBranch = "main";
let gitSha = "uncommitted";
try {
  gitBranch = execSync("git branch --show-current", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || "main";
  gitSha = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || "uncommitted";
} catch {
  // Ignore if no commits yet
}

const today = new Date().toISOString().slice(0, 10);
console.log(
  JSON.stringify(
    {
      updated: today,
      version: pkg.version,
      buildNumber: build.buildNumber,
      builtAt: build.builtAt,
      branch: gitBranch,
      gitSha,
    },
    null,
    2
  )
);
