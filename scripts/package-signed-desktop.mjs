import { spawnSync } from "node:child_process";

const missing = ["CSC_LINK", "CSC_KEY_PASSWORD"].filter((name) => !process.env[name]);
if (missing.length) {
  console.error(
    `İmzalı paket üretmek için eksik ortam değişkenleri: ${missing.join(", ")}. ` +
    "Sertifika veya parola kaynak koduna yazılmamalıdır.",
  );
  process.exitCode = 1;
} else {
  const result = spawnSync("npm", ["run", "desktop:dist"], {
    cwd: process.cwd(),
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  process.exitCode = result.status ?? 1;
}
