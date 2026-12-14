import { expect, gotoApp, test } from "./fixtures/app.js";
import { gotoEmbed } from "./fixtures/embed.js";

for (const [mode, width, height] of [
  ["viewer", 1280, 800],
  ["viewer", 375, 700],
  ["embed", 320, 420],
  ["embed", 960, 520],
]) {
  test(`${mode} shows a readable, collapsible map disclaimer at ${width}×${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    if (mode === "embed") await gotoEmbed(page, "?tab=hazard&panel=expanded");
    else await gotoApp(page, "#hazard");

    const box = page.locator(".map-disclaimer");
    const toggle = box.locator("summary");
    const text = box.locator("p");
    await expect(toggle).toHaveText("Disclaimer");
    await expect(text).toBeVisible();
    await expect(text).toContainText("Falkland Islands (Malvinas)");
    const map = await page.locator(".app-map").boundingBox();
    const card = await box.boundingBox();
    const panel = await page.locator(".layer-panel").boundingBox();
    expect(card.x).toBeGreaterThanOrEqual(map.x);
    expect(card.x + card.width).toBeLessThanOrEqual(map.x + map.width);
    expect(card.x + card.width).toBeGreaterThan(map.x + map.width - 24);
    expect(card.y + card.height).toBeLessThanOrEqual(map.y + map.height - 24);
    expect(card.y + card.height).toBeGreaterThan(map.y + map.height - 48);
    expect(panel.x + panel.width <= card.x || panel.y + panel.height <= card.y).toBe(true);
    await toggle.press("End");
    await expect
      .poll(() => box.evaluate((el) => el.scrollHeight - el.scrollTop - el.clientHeight))
      .toBeLessThanOrEqual(1);
    await expect(toggle).toBeInViewport({ ratio: 1 });
    await toggle.press("Enter");
    await expect(text).toBeHidden();
    await toggle.press("Space");
    await expect(text).toBeVisible();
  });
}
