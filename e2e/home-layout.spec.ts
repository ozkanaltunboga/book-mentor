import { expect, test } from "@playwright/test";

test("ana ekran normal genişliği korur ve tam ekranda kontrollü biçimde genişler", async ({ page }) => {
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.goto("/");

  const normalHome = await page.locator(".home-page").boundingBox();
  expect(normalHome).not.toBeNull();
  expect(normalHome!.width).toBeGreaterThanOrEqual(1179);
  expect(normalHome!.width).toBeLessThanOrEqual(1181);

  await page.setViewportSize({ width: 1920, height: 1080 });

  const wideHome = await page.locator(".home-page").boundingBox();
  const wideHeader = await page.locator(".site-header").boundingBox();
  expect(wideHome).not.toBeNull();
  expect(wideHeader).not.toBeNull();
  expect(wideHome!.width).toBeGreaterThanOrEqual(1680);
  expect(wideHome!.x).toBeLessThanOrEqual(120);
  expect(Math.abs(wideHome!.x - wideHeader!.x)).toBeLessThanOrEqual(1);
});
