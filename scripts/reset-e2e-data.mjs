import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.cwd());
const target = path.resolve(root, "data", "e2e");
if (target !== path.join(root, "data", "e2e")) {
  throw new Error("E2E veri hedefi çalışma alanı içinde doğrulanamadı.");
}
fs.rmSync(target, { recursive: true, force: true });
console.log(`E2E verisi temizlendi: ${target}`);
