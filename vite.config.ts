import { defineConfig } from "vite";
import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function readBuildMeta() {
  const pkgPath = path.resolve(__dirname, "package.json");
  const buildPath = path.resolve(__dirname, "build.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const build = fs.existsSync(buildPath)
    ? JSON.parse(fs.readFileSync(buildPath, "utf8"))
    : { buildNumber: 1, builtAt: new Date().toISOString() };

  let gitSha = "local";
  try {
    gitSha = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
  } catch {
    gitSha = "uncommitted";
  }

  return {
    version: pkg.version,
    buildNumber: build.buildNumber,
    builtAt: build.builtAt || new Date().toISOString(),
    gitSha,
  };
}

const meta = readBuildMeta();

export default defineConfig({
  base: "./",
  define: {
    __APP_VERSION__: JSON.stringify(meta.version),
    __BUILD_NUMBER__: JSON.stringify(meta.buildNumber),
    __BUILD_TIMESTAMP__: JSON.stringify(meta.builtAt),
    __GIT_SHA__: JSON.stringify(meta.gitSha),
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
