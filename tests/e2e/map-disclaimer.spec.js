import { expect, gotoApp, test } from "./fixtures/app.js";
import { gotoEmbed } from "./fixtures/embed.js";

for (const [mode, width, height] of [
  ["viewer", 1280, 800],
  ["viewer", 375, 700],
  ["embed", 320, 420],
  ["embed", 960, 520],
]) {
  test(`${mode} shows a persistent map disclaimer with expandable notes at ${width}×${height}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    if (mode === "embed") await gotoEmbed(page, "?tab=hazard&panel=expanded");
    else await gotoApp(page, "#hazard");

    const box = page.locator(".map-disclaimer");
    const toggle = box.locator("summary");
    const text = box.locator("p");
    await expect(toggle).toContainText("official endorsement or acceptance by the United Nations.");
    await expect(toggle).toContainText("Boundary notes");
    await expect(text).toBeHidden();
    await toggle.press("Enter");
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
    await text.press("End");
    await expect
      .poll(() => text.evaluate((el) => el.scrollHeight - el.scrollTop - el.clientHeight))
      .toBeLessThanOrEqual(1);
    await expect(toggle).toBeInViewport({ ratio: 1 });
    await toggle.press("Enter");
    await expect(text).toBeHidden();
    await expect(toggle).toContainText("The boundaries and names");
    await toggle.press("Space");
    await expect(text).toBeVisible();
  });
}

test("short screens keep a usable layer list above the notice", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 320 });
  await gotoApp(page, "#hazard");
  for (const width of [320, 640]) {
    await page.setViewportSize({ width, height: 320 });
    const body = await page.locator(".layer-panel-body").boundingBox();
    expect(body.height).toBeGreaterThanOrEqual(64);
    const notice = await page.locator(".map-disclaimer").boundingBox();
    expect(body.y + body.height).toBeLessThanOrEqual(notice.y);
    const toggle = page.locator(".map-disclaimer summary");
    await toggle.click();
    expect((await page.locator(".layer-panel-body").boundingBox()).height).toBeGreaterThanOrEqual(64);
    await toggle.click();
  }
});

test("dragging and resizing narrow panels leaves the disclaimer usable", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 670 });
  await gotoApp(page, "#hazard");
  const panel = page.locator(".layer-panel");
  const notice = page.locator(".map-disclaimer");
  const summary = notice.locator("summary");
  for (const handle of [".panel-resize-grip", ".layer-panel-title"]) {
    const rect = await panel.locator(handle).boundingBox();
    const x = rect.x + rect.width / 2;
    const y = rect.y + rect.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x, y + 170, { steps: 5 });
    await page.mouse.up();
    const bounds = await panel.boundingBox();
    expect(bounds.y + bounds.height).toBeLessThanOrEqual((await notice.boundingBox()).y);
    await summary.click();
    await expect(notice.locator("p")).toBeVisible();
    await summary.click();
    await expect(notice.locator("p")).toBeHidden();
  }
});
