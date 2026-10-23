import { test, expect } from "@playwright/test";

test("compact workspaces keep controls usable and guidance keyboard-accessible", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (let id = 1; id <= 14; id++) {
      await page.goto(`/#/experiment/${id}`);
      await page
        .getByRole("combobox", { name: "Тіл / Язык / Language" })
        .selectOption(["kk", "ru", "en"][id % 3]);
      const canvas = page.locator("canvas");
      await expect(canvas).toBeVisible();
      const guide = page.locator(".drag-instruction");
      await expect(guide).not.toHaveAttribute("open", "");
      const time = await page.locator(".timer").innerText();
      await guide.locator("summary").focus();
      await page.keyboard.press("Enter");
      await expect(guide.locator(".instruction-content")).toBeVisible();
      await page.keyboard.press("Enter");
      await expect(guide.locator(".instruction-content")).not.toBeVisible();
      await expect(page.locator(".timer")).toHaveText(time);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      const controls = await page
        .locator(".parameter input,.parameter select,.transport button")
        .evaluateAll((elements) =>
          elements.map((element) => {
            const r = element.getBoundingClientRect();
            return { width: r.width, height: r.height };
          }),
        );
      for (const control of controls) {
        expect(control.width).toBeGreaterThanOrEqual(44);
        expect(control.height).toBeGreaterThanOrEqual(44);
      }
      const canvasBox = (await canvas.boundingBox())!;
      expect(canvasBox.height).toBeGreaterThanOrEqual(260);
      if (width === 360) {
        const panel = (await page.locator(".controls-panel").boundingBox())!;
        expect(panel.y).toBeGreaterThan(canvasBox.y + canvasBox.height);
      }
      if (width === 1280 && id === 7) {
        const panel = (await page.locator(".controls-panel").boundingBox())!;
        // Legible 16 px controls take more vertical space; all stay in normal flow.
        expect(panel.height).toBeLessThan(1500);
        expect(panel.width).toBeGreaterThanOrEqual(300);
        await page.screenshot({
          path: testInfo.outputPath("compact-desktop.png"),
          fullPage: true,
        });
      }
      if (width === 360 && id === 9)
        await page.screenshot({
          path: testInfo.outputPath("compact-mobile.png"),
          fullPage: true,
        });
    }
  }
  expect(errors).toEqual([]);
});
