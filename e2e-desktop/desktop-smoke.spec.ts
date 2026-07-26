import { _electron as electron, expect, test } from "@playwright/test";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("paketlenmiş Windows uygulaması kendi penceresinde açılır", async () => {
  const executablePath = path.resolve("dist", "win-unpacked", "BookMentor.exe");
  const userData = await fs.mkdtemp(path.join(os.tmpdir(), "bookmentor-packaged-"));
  const desktopApp = await electron.launch({
    executablePath,
    env: { ...process.env, BOOKMENTOR_TEST_USER_DATA: userData },
  });
  try {
    const window = await desktopApp.firstWindow();
    await expect(window).toHaveTitle(/BookMentor/);
    await expect(window.getByRole("heading", { name: /öğrenme sistemine/i })).toBeVisible();
    await expect(window.getByRole("heading", { name: "Bir kitap ekle" })).toBeVisible();
    await window.locator('input[type="file"]').setInputFiles(
      path.resolve("fixtures", "bookmentor-ornek.pdf"),
    );
    await window.getByRole("button", { name: "Kitabı analiz et" }).click();
    await expect(window.getByText("ANALİZ TAMAMLANDI", { exact: false })).toBeVisible({
      timeout: 30_000,
    });
  } finally {
    await desktopApp.close();
    await fs.rm(userData, { recursive: true, force: true });
  }
});
