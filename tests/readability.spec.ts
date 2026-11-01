import {experiments} from "../src/experiments/catalog";
import { test, expect } from "@playwright/test";
import { dictionaries, type Lang } from "../src/i18n";
import { shortTitles } from "../src/experiments/reading";
const language = (page: import("@playwright/test").Page, lang: Lang) => page.getByRole("combobox", { name: "Тіл / Язык / Language" }).selectOption(lang);

test("hierarchy, readable type and text zoom at four widths in all languages", async ({ page }, info) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  const issues: unknown[] = [];
  const routes = ["/", "/experiments", "/experiment/7", "/projects", "/project/sensor-gripper-robot"];
  for (const width of [360, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const lang of ["kk", "ru", "en"] as Lang[]) {
      await page.goto("/"); await language(page, lang);
      for (const route of routes) {
        await page.goto(`/#${route}`); await expect(page.locator("h1")).toBeVisible();
        if (route === "/") {
          const cta = page.locator(".hero-actions .primary");
          await expect(cta).toContainText(dictionaries[lang].begin);
          expect((await cta.boundingBox())!.y + (await cta.boundingBox())!.height).toBeLessThan(900);
          if (width <= 760) expect((await cta.boundingBox())!.y).toBeLessThan((await page.locator(".hero-art").boundingBox())!.y);
        }
        for (const zoom of [100, 200]) {
          await page.evaluate(size => { document.documentElement.style.fontSize = `${size}%`; }, zoom);
          const overflow = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth, elements: [...document.querySelectorAll("body *")].filter(el => el instanceof HTMLElement && el.checkVisibility() && el.getBoundingClientRect().right > innerWidth + 1).slice(0, 6).map(el => el.outerHTML.slice(0, 180)) }));
          if (overflow.scroll > overflow.width) issues.push({ width, lang, route, zoom, overflow });
          const small = await page.locator("main *").evaluateAll(elements => elements.filter(el => el instanceof HTMLElement && el.checkVisibility() && !el.closest(".sr-only") && [...el.childNodes].some(n => n.nodeType === Node.TEXT_NODE && n.textContent?.trim()) && parseFloat(getComputedStyle(el).fontSize) < 14).map(el => `${el.className}: ${el.textContent?.slice(0,30)}`));
          if (small.length) issues.push({ width, lang, route, zoom, small });
          const bodySizes = await page.locator("main p:visible").evaluateAll(els => els.filter(el => !el.closest(".resume-panel, .result-count")).map(el => parseFloat(getComputedStyle(el).fontSize)));
          if (bodySizes.some(size => size < 16)) issues.push({ width, lang, route, zoom, bodySizes: bodySizes.filter(size => size < 16) });
          const clipped = await page.locator("main h1,main h2,main h3,main p").evaluateAll(els => els.filter(el => el.checkVisibility() && el.scrollWidth > el.clientWidth + 1).map(el => el.textContent));
          if (clipped.length) issues.push({ width, lang, route, zoom, clipped });
        }
        await page.evaluate(() => { document.documentElement.style.fontSize = "100%"; });
        if (lang === "kk") {
          const name = route === "/" ? "home" : route.replaceAll("/", "-").slice(1);
          await page.screenshot({ path: `docs/screenshots/readability/${info.project.name}-${name}-${width}.png`, fullPage: true });
        }
      }
    }
  }
  expect(errors).toEqual([]);
  expect(issues).toEqual([]);
});

test("favourites and last experiment persist without promising simulation state", async ({ page }) => {
  await page.goto("/#/experiment/7");
  await expect(page.locator("canvas")).toBeVisible();
  await page.locator("#param-m").fill("3");
  await page.locator(".transport .primary").click();
  await expect(page.locator(".timer")).not.toContainText("0.00");
  await page.locator(".transport .primary").click();
  const time = await page.locator(".timer").innerText();
  await page.locator(".lab-actions .favorite-button").click();
  await expect(page.locator(".timer")).toHaveText(time);
  await expect(page.locator("#param-m")).toHaveValue("3");
  await language(page, "en");
  await expect(page.locator(".lab-actions .favorite-button")).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.locator(".lab-actions .favorite-button")).toHaveAttribute("aria-pressed", "true");
  await page.goto("/");
  await expect(page.locator(".resume-panel")).toHaveCount(0);
  await page.goto("/#/experiment/7");
  await expect(page.locator(".timer")).toContainText("0.00");
  await expect(page.locator(".next-lab a")).toHaveCount(3);
  await page.goto("/#/experiments");
  if(await page.locator(".filter-toggle").getAttribute("aria-expanded")==="false")await page.locator(".filter-toggle").click();
  await page.getByRole("button", { name: /Favourites/ }).click();
  await expect(page.locator(".experiment-card")).toHaveCount(1);
  await expect(page.locator(".experiment-card h3")).toHaveText(shortTitles.en[6]);
  await page.reload();
  await expect(page.locator(".experiment-card .favorite-button[aria-pressed='true']")).toHaveCount(1);
  if(await page.locator(".filter-toggle").getAttribute("aria-expanded")==="false")await page.locator(".filter-toggle").click();
  await page.getByRole("button", { name: /Favourites/ }).click();
  await page.locator(".experiment-card .favorite-button").click();
  await expect(page.locator(".experiment-card")).toHaveCount(0);
  await page.getByRole("button", { name: dictionaries.en.clearFilters }).click();
  await expect(page.locator(".experiment-card")).toHaveCount(18);
});

test("mobile filters and progressive explanations support keyboard and expanded state", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/#/experiments");
  const filter = page.locator(".filter-toggle");
  await expect(filter).toHaveAttribute("aria-expanded", "false");
  await filter.focus(); await page.keyboard.press("Enter");
  await expect(filter).toHaveAttribute("aria-expanded", "true");
  await page.locator(".filters").getByRole("button", { name: /Механика/ }).click();
  await expect(page.locator(".experiment-card")).toHaveCount(9);
  await page.goto("/#/experiment/7");
  await expect(page.locator(".workspace-controls > summary")).toBeVisible();
  await expect(page.locator(".model-note")).toBeVisible();
  for (const selector of [".explanation", ".formula-details", ".application-details"]) {
    if(selector===".formula-details")await page.locator(".experiment-info > .explanation > summary").click();
    if(selector===".application-details")await page.locator(".applications-panel > summary").click();
    const details=page.locator(selector).first();
    const summary = details.locator(":scope > summary");
    await expect(summary).toHaveAttribute("aria-expanded", "false");
    await summary.focus(); await page.keyboard.press("Enter");
    await expect(summary).toHaveAttribute("aria-expanded", "true");
    await expect(details.locator(":scope > .accordion-content")).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(summary).toHaveAttribute("aria-expanded", "false");
  }
});

test("unavailable storage does not break exploration", async ({ page }) => {
  await page.addInitScript(() => { Storage.prototype.getItem = () => { throw new Error("unavailable"); }; Storage.prototype.setItem = () => { throw new Error("unavailable"); }; });
  await page.goto("/#/experiment/1");
  await expect(page.locator("canvas")).toBeVisible();
  await page.locator(".favorite-button").click();
  await expect(page.locator(".favorite-button")).toHaveAttribute("aria-pressed", "true");
  await page.goto("/#/");
  await expect(page.locator(".resume-panel")).toHaveCount(0);
  await expect(page.locator(".featured .experiment-card")).toHaveCount(3);
});

test("all short card titles are searchable in every language", async ({ page }) => {
  await page.goto("/#/experiments");
  for (const lang of ["kk", "ru", "en"] as Lang[]) {
    await language(page, lang);
    for (const {id} of experiments) {
      const index=id-1;
      await page.getByRole("searchbox").fill(shortTitles[lang][index]);
      await expect(page.locator(`.experiment-card-link[href="#/experiment/${index + 1}"]`)).toBeVisible();
    }
  }
});
