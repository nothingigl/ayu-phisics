import { test, expect, type Page } from "@playwright/test";
const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
});
test.afterEach(() => expect(errors).toEqual([]));
const lang = async (page: Page, value: string) => {
  await page
    .getByRole("combobox", { name: "Тіл / Язык / Language" })
    .selectOption(value);
};
test("home, category navigation, multilingual search and persistence", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Физиканы",
  );
  await page.waitForTimeout(100);
  await page.screenshot({
    path: "test-results/home-desktop.png",
    fullPage: true,
    animations: "disabled",
  });
  await page.getByRole("link", { name: "Тәжірибені бастау" }).click();
  await expect(page.locator(".experiment-card")).toHaveCount(18);
  await page.getByRole("searchbox").fill("pendulum");
  await expect(page.locator(".experiment-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("свободное");
  await expect(page.locator(".experiment-card")).toHaveCount(1);
  await page.getByRole("searchbox").fill("");
  await lang(page, "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Experiments",
  );
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Experiments",
  );
  await page.locator(".filter-toggle").click();
  await page.getByRole("button", { name: /Aerodynamics/ }).click();
  await expect(page.locator(".experiment-card")).toHaveCount(1);
});
for (let id = 1; id <= 14; id++)
  test(`experiment ${id} opens, runs, pauses and resets`, async ({ page }) => {
    await page.goto(`/#/experiment/${id}`);
    await expect(page.locator("canvas")).toBeVisible();
    await page.locator(".transport .primary").click();
    await page.waitForTimeout(id === 3 || id === 4 ? 250 : 350);
    await expect(page.locator(".timer")).not.toContainText("0.00");
    if (await page.locator(".transport .primary").isEnabled())
      await page.locator(".transport .primary").click();
    const text = await page.locator(".timer").innerText();
    await page.waitForTimeout(150);
    await expect(page.locator(".timer")).toHaveText(text);
    await page.locator(".transport button").nth(1).click();
    await expect(page.locator(".timer")).toContainText("0.00");
    await expect(page.locator(".scene-top .status")).toContainText("Дайын");
    await page.locator(".explanation > summary").click();
    await expect(page.locator(".explanation p").first()).toBeVisible();
  });
test("language switching preserves physics state and translates canvas accessibility labels", async ({
  page,
}) => {
  await page.goto("/#/experiment/9");
  await page.locator(".transport .primary").click();
  await page.waitForTimeout(400);
  await page.locator(".transport .primary").click();
  const time = await page.locator(".timer").innerText();
  await lang(page, "ru");
  await expect(page.locator("h1")).toHaveText("Математический маятник");
  await expect(page.locator(".timer")).toHaveText(time);
  await expect(page.locator("canvas")).toHaveAttribute("aria-label", /Область/);
  await lang(page, "en");
  await expect(page.locator("h1")).toHaveText("Simple pendulum");
  await expect(page.locator("canvas")).toHaveAttribute(
    "aria-label",
    /Interactive/,
  );
});
test("mouse drag changes initial position, retains grab offset and does not autostart", async ({
  page,
}) => {
  await page.goto("/#/experiment/1");
  await page.locator("canvas").scrollIntoViewIfNeeded();
  const box = await page.locator("canvas").boundingBox();
  expect(box).not.toBeNull();
  const b = box!,
    scale = Math.min(b.width / 20, b.height / 10),
    ox = (b.width - 20 * scale) / 2,
    oy = (b.height - 10 * scale) / 2;
  const x = b.x + ox + 3 * scale + 8,
    y = b.y + oy + 8 * scale;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + scale * 2, y, { steps: 8 });
  await page.mouse.up();
  await expect(page.locator("#param-x")).toHaveValue("5");
  await expect(page.locator(".timer")).toContainText("0.00");
  await page.keyboard.press("Tab");
});
test("touch dragging, pointercancel, mobile layout and screenshots", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 360, height: 800 },
    hasTouch: true,
    isMobile: true,
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://127.0.0.1:4173/#/experiment/3");
  const box = (await page.locator("canvas").boundingBox())!;
  const scale = Math.min(box.width / 20, box.height / 10),
    ox = (box.width - 20 * scale) / 2,
    oy = (box.height - 10 * scale) / 2;
  const x = box.x + ox + 6 * scale,
    y = box.y + oy + 4 * scale;
  const cdp = await context.newCDPSession(page);
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x, y }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x, y: y + scale * 2 }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(page.locator("#param-h")).toHaveValue("4");
  await expect(page.locator(".timer")).toContainText("0.00");
  await page.locator("canvas").evaluate((c) =>
    c.addEventListener("pointercancel", () => {
      c.setAttribute("data-cancelled", "yes");
    }),
  );
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x, y: y + scale * 2 }],
  });
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchCancel",
    touchPoints: [],
  });
  await expect(page.locator("canvas")).toHaveAttribute("data-cancelled", "yes");
  await page.mouse.move(x, y + scale * 3);
  await expect(page.locator("#param-h")).toHaveValue("4");
  const dims = await page.evaluate(() => ({
    width: innerWidth,
    scroll: document.documentElement.scrollWidth,
  }));
  expect(dims.scroll).toBeLessThanOrEqual(dims.width);
  const panel = (await page.locator(".controls-panel").boundingBox())!;
  expect(panel.y).toBeGreaterThan(box.y + box.height);
  await page.screenshot({
    path: "test-results/mobile-lab.png",
    fullPage: true,
  });
  await page.goto("http://127.0.0.1:4173/");
  await page.screenshot({
    path: "test-results/mobile-home.png",
    fullPage: true,
  });
  await context.close();
});
test("keyboard controls, quality modes and background pause", async ({
  page,
}) => {
  await page.goto("/#/experiment/10");
  await page.locator("#param-extension").fill("1");
  await page.locator("input[type=range]").first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#param-extension")).toHaveValue("1.1");
  await page.locator(".quality select").selectOption("low");
  await page.locator(".transport .primary").click();
  await page.waitForTimeout(250);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(page.locator(".notice")).toBeVisible();
  const time = await page.locator(".timer").innerText();
  await page.waitForTimeout(200);
  await expect(page.locator(".timer")).toHaveText(time);
  await page.locator(".quality select").selectOption("high");
  await expect(page.locator(".timer")).toHaveText(time);
  await page.screenshot({
    path: "test-results/spring-desktop.png",
    fullPage: true,
  });
});
test("all experiment layouts fit 360px and all languages", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const language of ["kk", "ru", "en"]) {
    for (let id = 1; id <= 14; id++) {
      await page.goto(`/#/experiment/${id}`);
      await lang(page, language);
      await expect(page.locator("canvas")).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(360);
    }
  }
});
