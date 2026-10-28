import { test, expect } from "@playwright/test";
import { projects } from "../src/projects/catalog";
import { projectMessages } from "../src/i18n/projects";
import type { Lang } from "../src/i18n";

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", e => { if (e.type() === "error") errors.push(e.text()); });
  (page as typeof page & { projectErrors: string[] }).projectErrors = errors;
});
test.afterEach(async ({ page }) => {
  expect((page as typeof page & { projectErrors: string[] }).projectErrors).toEqual([]);
});
for (const lang of ["kk", "ru", "en"] as Lang[]) {
  test(`all project pages, translations, refresh and links: ${lang}`, async ({ page }) => {
    await page.goto("/#/projects");
    await page.getByRole("combobox").selectOption(lang);
    const m = projectMessages[lang];
    await expect(page.locator("h1")).toHaveText(m.projects);
    await expect(page.locator(".project-card")).toHaveCount(projects.length);
    for (const p of projects) {
      await page.locator(`.project-card a[href="#/project/${p.id}"]`).click();
      await expect(page.locator("h1")).toHaveText(p.translations[lang].title);
      await expect(page.locator(".project-badges")).toContainText(m[p.status]);
      await expect(page.locator(".project-flow li")).toHaveCount(3);
      await expect(page.locator(".project-full-details")).not.toHaveAttribute("open");
      await page.locator(".project-full-details > summary").click();
      for (const key of ["problem", "goal", "steps", "connection", "tools", "phases", "verification", "expected", "limits"] as const)
        await expect(page.getByRole("heading", { name: m[key], exact: true })).toBeVisible();
      await expect(page.locator(".project-related a")).toHaveCount(p.relatedExperiments.length);
      await page.reload();
      await expect(page.locator("h1")).toHaveText(p.translations[lang].title);
      await page.locator(".project-return a").click();
      await expect(page.locator(".project-card")).toHaveCount(projects.length);
    }
    await page.goto("/#/project/physics-lab");
    await page.getByRole("link", { name: m.openLab }).click();
    await expect(page.locator(".experiment-card")).toHaveCount(18);
    await page.goto("/#/project/unknown");
    await expect(page.locator("h1")).toHaveText(m.notFound);
  });
}
test("filters and multilingual search survive language changes, details, return and reload", async ({ page }) => {
  await page.goto("/#/projects");
  await page.getByRole("searchbox").fill("all");
  await expect(page).toHaveURL(/q=all$/);
  await expect(page.getByRole("searchbox")).toHaveValue("all");
  for (const p of projects) for (const lang of ["kk", "ru", "en"] as Lang[]) {
    await page.getByRole("searchbox").fill(p.translations[lang].title);
    await expect(page.locator(".project-card")).toHaveCount(1);
  }
  await page.getByRole("searchbox").fill("");
  await page.getByRole("button", { name: projectMessages.kk.robotics, exact: true }).click();
  await expect(page.locator(".project-card")).toHaveCount(projects.filter(p => p.category === "robotics").length);
  await page.getByRole("searchbox").fill("sensor");
  await expect(page).toHaveURL(/category=robotics&q=sensor$/);
  const hash = new URL(page.url()).hash;
  await page.getByRole("combobox").selectOption("en");
  expect(new URL(page.url()).hash).toBe(hash);
  await expect(page.getByRole("searchbox")).toHaveValue("sensor");
  await page.locator(".project-card a").first().click();
  await page.getByRole("combobox").selectOption("ru");
  await expect(page.locator("h1")).toHaveText(projects[0].translations.ru.title);
  await page.reload();
  await expect(page.locator("h1")).toHaveText(projects[0].translations.ru.title);
  await page.locator(".project-return a").click();
  expect(new URL(page.url()).hash).toBe(hash);
  await expect(page.getByRole("searchbox")).toHaveValue("sensor");
  await expect(page.getByRole("button", { name: projectMessages.ru.robotics, exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("searchbox").fill("no-such-project-9821");
  await expect(page.locator(".project-card")).toHaveCount(0);
  await page.getByRole("link", { name: projectMessages.ru.clear }).click();
  await expect(page.locator(".project-card")).toHaveCount(projects.length);
  await page.goBack();
  await expect(page.locator(".project-card")).toHaveCount(0);
});
test("responsive layouts, target sizes, keyboard focus and featured cards", async ({ page }) => {
  test.setTimeout(120000);
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(page.locator(".featured-projects .project-card")).toHaveCount(3);
    await expect(page.locator(".featured-projects .project-card").last()).toBeVisible();
    await page.locator(".featured-projects .section-heading a").click();
    await expect(page.locator(".projects-page")).toBeVisible();
    await expect.poll(() => page.locator(".project-grid").evaluate(el => getComputedStyle(el).gridTemplateColumns.split(" ").length)).toBe(width === 360 ? 1 : width === 768 ? 2 : 3);
    await page.screenshot({ path: `test-results/projects-catalog-${width}.png`, fullPage: true });
    for (const lang of ["kk", "ru", "en"] as Lang[]) {
      await page.getByRole("combobox").selectOption(lang);
      for (const path of ["/projects", ...projects.map(p => `/project/${p.id}`)]) {
        await page.goto(`/#${path}`);
        await expect(page.locator("h1")).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        const small = await page.locator("main a:visible, main button:visible, main input:visible, nav a:visible, .language select").evaluateAll(els => els.filter(el => { const r = el.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).map(el => el.textContent));
        expect(small).toEqual([]);
      }
    }
  }
  await page.goto("/#/projects");
  await page.getByRole("searchbox").focus();
  await page.keyboard.insertText("solar");
  await expect(page.locator(".project-card")).toHaveCount(1);
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator(".project-card a")).toBeFocused();
  expect(await page.locator(".project-card a").evaluate(el => getComputedStyle(el).outlineStyle)).toBe("solid");
  await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toHaveText(projects.find(p => p.id === "solar-angle")!.translations.en.title);
  await page.screenshot({ path: "test-results/projects-desktop.png", fullPage: true });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.screenshot({ path: "test-results/project-mobile.png", fullPage: true });
});
