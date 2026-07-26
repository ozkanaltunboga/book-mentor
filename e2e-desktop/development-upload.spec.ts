import { _electron as electron, expect, test } from "@playwright/test";
import Database from "better-sqlite3";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

test("masaüstü geliştirme modu PDF analiz eder ve yarım işi açılışta sürdürür", async () => {
  // Paketli Electron testinden sonra Windows'un uygulama mutex/port kaynaklarını
  // tamamen bırakmasına kısa bir pencere tanı.
  await new Promise((resolve) => setTimeout(resolve, 3_000));
  const userData = await fs.mkdtemp(path.join(os.tmpdir(), "bookmentor-development-"));
  const launch = () => electron.launch({
    args: ["."],
    env: { ...process.env, BOOKMENTOR_TEST_USER_DATA: userData },
  });
  const desktopApp = await launch();
  let bookId = "";
  try {
    const window = await desktopApp.firstWindow();
    await window.locator('input[type="file"]').setInputFiles(
      path.resolve("fixtures", "bookmentor-ornek.pdf"),
    );
    await window.getByRole("button", { name: "Kitabı analiz et" }).click();
    await expect(window.getByText("ANALİZ TAMAMLANDI", { exact: false })).toBeVisible({
      timeout: 30_000,
    });
    bookId = new URL(window.url()).pathname.split("/").at(-1) ?? "";
  } finally {
    await desktopApp.close();
  }

  const database = new Database(path.join(userData, "bookmentor.db"));
  database.prepare(
    "update books set status = 'processing', analysis_stage = 'extracting', analysis_progress = 15 where id = ?",
  ).run(bookId);
  database.close();

  const resumedApp = await launch();
  try {
    const window = await resumedApp.firstWindow();
    await expect(window.getByRole("heading", { name: "bookmentor-ornek" })).toBeVisible({
      timeout: 30_000,
    });
    await expect(window.getByText("Hazır", { exact: true })).toBeVisible({ timeout: 30_000 });
  } finally {
    await resumedApp.close();
    await fs.rm(userData, { recursive: true, force: true });
  }
});
