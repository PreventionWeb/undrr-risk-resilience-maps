import { expect, gotoApp, test } from "./fixtures/app.js";
import { gotoEmbed } from "./fixtures/embed.js";

for (const [mode, width, height] of [
  ["viewer", 1280, 800],
  ["viewer", 375, 700],
  ["embed", 320, 420],
  ["embed", 960, 520],
]) {
  test(`${mode} shows a persistent map disclaimer below the map at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    if (mode === "embed") await gotoEmbed(page, "?tab=hazard&panel=expanded");
    else await gotoApp(page, "#hazard");

    const box = page.locator(".map-disclaimer");
    await expect(box).toContainText("official endorsement or acceptance by the United Nations.");
    const last = box.locator("p").last();
    await expect(last).toContainText("Falkland Islands (Malvinas)");
    const map = await page.locator(".app-map").boundingBox();
    const card = await box.boundingBox();
    const footer = await page.locator(mode === "embed" ? ".embed-attribution" : ".build-info").boundingBox();
    expect(card.y).toBeCloseTo(map.y + map.height, 1);
    expect(card.width).toBeCloseTo(map.width, 1);
    expect(card.y + card.height).toBeLessThanOrEqual(footer.y);
    expect(
      await box.evaluate((el) => el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    if (width >= 960) await expect(box).toBeInViewport({ ratio: 1 });
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeInViewport({ ratio: 1 });
  });
}

test("the disclaimer follows the map when switching tabs", async ({ page }) => {
  await gotoApp(page, "#hazard");
  const box = page.locator(".map-disclaimer");
  await expect(box).toBeVisible();
  await page.evaluate(() => {
    location.hash = "sources";
  });
  await expect(box).toBeHidden();
  await page.evaluate(() => {
    location.hash = "gar";
  });
  await expect(box).toBeVisible();
});

test("short screens keep a usable layer list above the notice", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 320 });
  await gotoApp(page, "#hazard");
  for (const width of [320, 640]) {
    await page.setViewportSize({ width, height: 320 });
    const body = await page.locator(".layer-panel-body").boundingBox();
    expect(body.height).toBeGreaterThanOrEqual(64);
    const notice = await page.locator(".map-disclaimer").boundingBox();
    expect(body.y + body.height).toBeLessThanOrEqual(notice.y);
  }
});
