import { test, expect } from "@playwright/test";
import { dictionaries, type Lang } from "../src/i18n";

// Audit visible HTML text against its actual composited ancestor backgrounds.
// Canvas graphics are checked by the existing interaction tests and screenshots.
import { contrastFailures } from "./helpers/contrast";

test("redesign: three-language contrast, layouts, targets and review screenshots", async ({ page }, info) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  const routes = ["/", "/experiments", "/experiment/9", "/projects", "/project/sensor-gripper-robot", "/about"];
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const lang of ["kk", "ru", "en"] as Lang[]) {
      await page.goto("/");
      await page.getByRole("combobox", { name: "Тіл / Язык / Language" }).selectOption(lang);
      for (const route of routes) {
        await page.goto(`/#${route}`);
        await expect(page.locator("h1")).toBeVisible();
        if (route.startsWith("/experiment/")) await expect(page.locator("canvas")).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${lang}: ${route}: ${width}`).toBe(true);
        expect(await contrastFailures(page), `${lang}: ${route}: ${width}`).toEqual([]);
        const small = await page.locator("a:visible, button:visible, input:visible, select:visible, summary:visible").evaluateAll(els => els.filter(el => { const r = el.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).map(el => `${el.tagName} ${el.textContent?.slice(0, 40)}`));
        expect(small, `${lang}: ${route}: ${width}`).toEqual([]);
        if (lang === "kk" && width !== 768 && ["/", "/experiments", "/experiment/9", "/projects", "/project/sensor-gripper-robot"].includes(route)) {
          const name = route === "/" ? "home" : route.replaceAll("/", "-").slice(1);
          // Full-page captures do not trigger off-screen lazy images by themselves.
          for (const image of await page.locator("main img").all()) {
            if (!(await image.isVisible())) continue;
            await image.scrollIntoViewIfNeeded();
            await expect(image).toHaveJSProperty("complete", true);
            expect(await image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
          }
          await page.evaluate(() => window.scrollTo(0, 0));
          await page.screenshot({ path: `docs/screenshots/readability/${info.project.name}-${name}-${width}.png`, fullPage: true, animations: "disabled" });
        }
      }
    }
  }
  expect(errors).toEqual([]);
});

test("mobile menu opens, closes, supports keyboard and preserves page state", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#/experiment/9");
  await expect(page.locator("canvas")).toBeVisible();
  for (const lang of ["kk", "ru", "en"] as Lang[]) {
    await page.getByRole("combobox", { name: "Тіл / Язык / Language" }).selectOption(lang);
    const t = dictionaries[lang];
    await expect(page.locator("nav")).toBeHidden();
    const button = page.getByRole("button", { name: t.menu, exact: true });
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("nav")).toBeVisible();
    await expect(page.locator("nav a").first()).toBeFocused();
    expect(await contrastFailures(page)).toEqual([]);
    if (lang === "kk") await page.screenshot({ path: "docs/screenshots/readability/mobile-menu.png", fullPage: false });
    await expect(page.getByRole("button", { name: t.closeMenu })).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Escape");
    await expect(page.locator("nav")).toBeHidden();
    await expect(button).toBeFocused();
    await button.click();
    await page.getByRole("button", { name: t.closeMenu }).click();
    await expect(page.locator("nav")).toBeHidden();
    await expect(page.locator(".timer")).toContainText("0.00");
  }
  const button = page.getByRole("button", { name: dictionaries.en.menu, exact: true });
  await button.click();
  await page.locator("nav a[href='#/projects']").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".projects-page")).toBeVisible();
  await expect(page.locator("nav")).toBeHidden();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".project-card").first()).toHaveCSS("transition-duration", "0s");
});

test("canvas dragging retains world coordinates after desktop to mobile resize", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/#/experiment/1");
  await expect(page.locator("canvas")).toBeVisible();
  for (const width of [1440, 768, 390, 360, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const canvas = page.locator("canvas");
    // ResizeObserver updates the backing store before pointer coordinates are used.
    await expect.poll(() => canvas.evaluate(el => Math.abs((el as HTMLCanvasElement).width - el.getBoundingClientRect().width * Math.min(devicePixelRatio, 1.5)))).toBeLessThan(2);
    await page.locator("#param-x").fill("3");
    await canvas.scrollIntoViewIfNeeded();
    const b = (await canvas.boundingBox())!, scale = Math.min(b.width / 20, b.height / 10);
    const ox = (b.width - 20 * scale) / 2, oy = (b.height - 10 * scale) / 2;
    const x = b.x + ox + 3 * scale, y = b.y + oy + 8 * scale;
    await page.mouse.move(x, y); await page.mouse.down();
    await page.mouse.move(x + 2 * scale, y, { steps: 8 }); await page.mouse.up();
    await expect(page.locator("#param-x")).toHaveValue("5");
    await expect(page.locator(".timer")).toContainText("0.00");
  }
});
