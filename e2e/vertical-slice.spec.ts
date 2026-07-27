import { expect, test } from "@playwright/test";
import path from "node:path";

test("PDF'den kalıcı hâkimiyet ekranına tam dikey dilim", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles(path.resolve("fixtures/bookmentor-ornek.pdf"));
  await page.getByRole("button", { name: "Kitabı analiz et" }).click();
  await expect(page.getByText("ANALİZ TAMAMLANDI", { exact: false })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByRole("img", { name: /çubuk grafiği/i })).toBeVisible();

  const dashboardBox = await page.locator(".dashboard").boundingBox();
  const headerBox = await page.locator(".site-header").boundingBox();
  expect.soft(dashboardBox).not.toBeNull();
  expect.soft(headerBox).not.toBeNull();
  expect.soft(dashboardBox!.width).toBeGreaterThanOrEqual(1680);
  expect.soft(dashboardBox!.x).toBeLessThanOrEqual(120);
  expect.soft(Math.abs(dashboardBox!.x - headerBox!.x)).toBeLessThanOrEqual(1);

  const durationTickLabels = await page
    .locator('[aria-label="Konuların tahmini çalışma süreleri çubuk grafiği"] .duration-chart-label')
    .allTextContents();
  expect.soft(durationTickLabels.length).toBeGreaterThan(0);
  expect.soft(durationTickLabels.every((label) => /^\d{2}$/.test(label))).toBe(true);

  await page.getByRole("link", { name: /İlk konuya başla/i }).click();
  await expect(page.getByText("KULLANILAN KAYNAKLAR")).toBeVisible();
  const lessonBox = await page.locator(".lesson-layout").boundingBox();
  expect.soft(lessonBox).not.toBeNull();
  expect.soft(lessonBox!.width).toBeGreaterThanOrEqual(1680);
  await page.getByLabel("Yanıtın").fill(
    "Cache, tekrar kullanılan veriyi storage içinde tutarak speed ve latency performansını iyileştirir.",
  );
  const evaluationButton = page.getByRole("button", { name: /rubrikle değerlendir/i });
  const firstAttempt = page.waitForResponse((response) =>
    response.request().method() === "POST" && response.url().includes("/attempts"),
  );
  await evaluationButton.click();
  const firstResult = await (await firstAttempt).json();
  await expect(page.getByRole("heading", { name: "Alternatif ama doğru" })).toBeVisible();

  const repeatedAttempt = page.waitForResponse((response) =>
    response.request().method() === "POST" && response.url().includes("/attempts"),
  );
  await evaluationButton.click();
  const repeatedResult = await (await repeatedAttempt).json();
  expect(repeatedResult.mastery).toEqual(firstResult.mastery);
  expect(repeatedResult.review.dueAt).toBe(firstResult.review.dueAt);
  await expect(page.getByText("%20", { exact: true })).toBeVisible();
  await expect(evaluationButton).toBeEnabled();

  await page.getByRole("link", { name: /Güncellenen ilerlemeyi gör/i }).click();
  await expect(page).toHaveURL(/\/progress\//);
  await expect(page.getByText("Öğrenmenin gerçek görünümü")).toBeVisible();
  const progressBox = await page.locator(".progress-page").boundingBox();
  expect.soft(progressBox).not.toBeNull();
  expect.soft(progressBox!.width).toBeGreaterThanOrEqual(1680);
  await expect(page.getByText("%20", { exact: true }).first()).toBeVisible();
  await page.reload();
  await expect(page.getByText("%20", { exact: true }).first()).toBeVisible();
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "bookmentor-ornek" })).toBeVisible();
});

test("başarısız analiz yeniden denenebilir ve tüm verileriyle silinebilir", async ({ page }) => {
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles(path.resolve("fixtures/bookmentor-metinsiz.pdf"));
  await page.getByRole("button", { name: "Kitabı analiz et" }).click();
  await expect(page.getByText("ANALİZ DURDU", { exact: true })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByText(/metin katmanı bulunamadı/i)).toBeVisible();
  const bookId = new URL(page.url()).pathname.split("/").at(-1);

  await page.getByRole("button", { name: "Yeniden dene" }).click();
  await expect(page.getByText("ANALİZ DURDU", { exact: true })).toBeVisible({ timeout: 30_000 });

  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Kitabı sil" }).click();
  await expect(page).toHaveURL("/");
  const response = await page.request.get(`/api/books/${bookId}`);
  expect(response.status()).toBe(404);
});
test("ilk eksik cevapta küçük ipucu verir ve destekli doğruyu bağımsız saymaz", async ({ page }) => {
  await page.goto("/");
  await page.locator('input[type="file"]').setInputFiles(path.resolve("fixtures/bookmentor-ornek.pdf"));
  await page.getByRole("button", { name: "Kitabı analiz et" }).click();
  await expect(page.getByText("ANALİZ TAMAMLANDI", { exact: false })).toBeVisible({ timeout: 30_000 });
  await page.getByRole("link", { name: /İlk konuya başla/i }).click();

  await page.getByLabel("Yanıtın").fill("Cache tekrar kullanılan veriyi tutar.");
  await page.getByRole("button", { name: /rubrikle değerlendir/i }).click();

  await expect(page.getByText("ÖĞRENME DESTEĞİ · 1/4")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Birlikte tamamlayalım" })).toBeVisible();
  await expect(page.locator(".hint-box").getByText("Küçük ipucu", { exact: true })).toBeVisible();

  await page.getByLabel("Yanıtını tamamla").fill(
    "Cache, tekrar kullanılan veriyi storage içinde tutarak speed ve latency performansını iyileştirir.",
  );
  const assistedAttempt = page.waitForResponse((response) =>
    response.request().method() === "POST" && response.url().includes("/attempts"),
  );
  await page.getByRole("button", { name: "İpucuyla yeniden dene" }).click();
  const assistedResult = await (await assistedAttempt).json();

  expect(assistedResult.attempt.assistanceLevel).toBe(1);
  expect(assistedResult.mastery.independentCorrectCount).toBe(0);
  expect(assistedResult.mastery.knowledgeMastery).toBe(10);
  await expect(page.getByText("Destekli doğru", { exact: true })).toBeVisible();
  await expect(page.getByText("Bağımsız doğru sayılmadı", { exact: true })).toBeVisible();
});