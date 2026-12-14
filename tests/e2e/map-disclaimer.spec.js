import { expect, gotoApp, test } from "./fixtures/app.js";
import { gotoEmbed } from "./fixtures/embed.js";

for (const [mode, width, height] of [
  ["viewer", 1280, 800],
  ["viewer", 768, 700],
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
    expect(card.y - map.y - map.height).toBeGreaterThanOrEqual(0);
    expect(card.y - map.y - map.height).toBeLessThanOrEqual(1);
    if (mode === "embed") {
      const attribution = await page.locator(".embed-attribution").boundingBox();
      expect(card.y + card.height).toBeLessThanOrEqual(attribution.y);
      expect(card.width).toBeCloseTo(map.width, 1);
    } else {
      const build = page.locator(".build-info");
      if (width < 768) {
        await expect(build).toBeHidden();
        expect(card.width).toBeCloseTo(map.width, 1);
      } else {
        const version = await build.boundingBox();
        expect(card.x + card.width).toBeLessThanOrEqual(version.x);
        expect(version.y).toBeCloseTo(card.y, 1);
        expect(version.y + version.height).toBeLessThanOrEqual(card.y + card.height);
        expect(version.x + version.width).toBeLessThanOrEqual(map.x + map.width);
      }
    }
    expect(
      await box.evaluate((el) => el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    if (width >= 960) await expect(box).toBeInViewport({ ratio: 1 });
    await last.scrollIntoViewIfNeeded();
    await expect(last).toBeInViewport({ ratio: 1 });
  });
}

test("the disclaimer follows the map when switching tabs", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await gotoApp(page, "#hazard");
  const box = page.locator(".map-disclaimer");
  await expect(box).toBeVisible();
  await page.evaluate(() => {
    location.hash = "sources";
  });
  await expect(box).toBeHidden();
  await expect(page.locator(".build-info")).toBeVisible();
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
