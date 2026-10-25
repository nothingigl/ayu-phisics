import { test, expect } from "@playwright/test";
test("new circuit and optical canvases redraw in both themes at 360 and 1440 pixels", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  for (const width of [360, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const id of [15, 16, 17, 18]) {
      await page.goto("/#/experiment/" + id);
      await expect(page.locator("canvas")).toBeVisible();
      for (const theme of ["light", "dark"]) {
        if ((await page.locator("html").getAttribute("data-theme")) !== theme)
          await page.locator(".theme-toggle").click();
        await expect
          .poll(() =>
            page.locator("canvas").evaluate((el) =>
              Array.from(
                (el as HTMLCanvasElement)
                  .getContext("2d")!
                  .getImageData(0, 0, 1, 1).data,
              )
                .slice(0, 3)
                .join(","),
            ),
          )
          .toBe(theme === "light" ? "238,241,237" : "28,40,33");
        await page
          .locator(".science-grid")
          .screenshot({
            path: info.outputPath(theme + "-" + width + "-" + id + ".png"),
          });
      }
    }
  }
  expect(errors).toEqual([]);
});

test("paused circuit stops painting and theme change still repaints immediately", async ({
  page,
}) => {
  await page.goto("/#/experiment/15");
  await expect(page.locator("canvas")).toBeVisible();
  await page.evaluate(() => {
    const native = CanvasRenderingContext2D.prototype.clearRect;
    (window as any).boardPaints = 0;
    CanvasRenderingContext2D.prototype.clearRect = function (
      ...args: Parameters<typeof native>
    ) {
      if (this.canvas.closest(".circuit-board")) (window as any).boardPaints++;
      return native.apply(this, args);
    };
  });
  await page.waitForTimeout(180);
  expect(await page.evaluate(() => (window as any).boardPaints)).toBe(0);
  await page.getByRole("button", { name: "Бастау", exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => (window as any).boardPaints))
    .toBeGreaterThan(2);
  await page.getByRole("button", { name: "Кідірту", exact: true }).click();
  await page.waitForTimeout(80);
  const before = await page.evaluate(() => (window as any).boardPaints);
  await page.waitForTimeout(180);
  expect(await page.evaluate(() => (window as any).boardPaints)).toBe(before);
  await page.locator(".theme-toggle").click();
  await expect
    .poll(() => page.evaluate(() => (window as any).boardPaints))
    .toBeGreaterThan(before);
});
