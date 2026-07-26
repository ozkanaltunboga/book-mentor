import { spawnSync } from "node:child_process";

const isWindows = process.platform === "win32";
const npm = "npm";
const npx = "npx";
let exitCode = 0;

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: process.cwd(),
    stdio: "inherit",
    shell: isWindows,
  });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

exitCode = run(npm, ["run", "native:electron"]);
if (exitCode === 0) exitCode = run(npm, ["run", "build"]);
if (exitCode === 0) {
  const builderArgs = ["electron-builder"];
  if (process.argv.includes("--dir")) builderArgs.push("--dir");
  exitCode = run(npx, builderArgs);
}

process.exitCode = exitCode;
