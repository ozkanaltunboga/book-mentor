import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const isWindows = process.platform === "win32";
const root = process.cwd();
const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const electronVersion = packageJson.devDependencies.electron;
const sqliteVersion = packageJson.dependencies["better-sqlite3"];
const targetDirectory = path.join(root, "desktop", "native", `${process.platform}-${process.arch}`);
const targetBinary = path.join(targetDirectory, "better_sqlite3.node");
const manifestPath = path.join(targetDirectory, "manifest.json");

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    shell: isWindows,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${command} ${args.join(" ")} başarısız.`);
}

let currentManifest;
try {
  currentManifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
} catch {
  currentManifest = null;
}

if (
  fs.existsSync(targetBinary) &&
  currentManifest?.electronVersion === electronVersion &&
  currentManifest?.sqliteVersion === sqliteVersion
) {
  console.log(`Electron SQLite ikilisi hazır: ${targetBinary}`);
} else {
  fs.mkdirSync(targetDirectory, { recursive: true });
  try {
    run("npx", ["electron-rebuild", "--force", "--which-module", "better-sqlite3"]);
    const compiledBinary = path.join(
      root,
      "node_modules",
      "better-sqlite3",
      "build",
      "Release",
      "better_sqlite3.node",
    );
    fs.copyFileSync(compiledBinary, targetBinary);
    fs.writeFileSync(
      manifestPath,
      JSON.stringify({ electronVersion, sqliteVersion, platform: process.platform, arch: process.arch }, null, 2),
    );
    console.log(`Electron SQLite ikilisi oluşturuldu: ${targetBinary}`);
  } finally {
    // Geliştirme araçları ve web E2E testleri sistem Node ABI'sini kullanır.
    run("npm", ["rebuild", "better-sqlite3"]);
  }
}
