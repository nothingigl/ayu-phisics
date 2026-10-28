import { applicationPhotos } from "../src/experiments/applicationPhotos";
import { test, expect } from "@playwright/test";
import { kk } from "../src/i18n/kk";
import { ru } from "../src/i18n/ru";
import { en } from "../src/i18n/en";
import {
  applicationExperimentIds,
  applicationKeys,
} from "../src/i18n/applicationKeys";
const dictionaries = { kk, ru, en };
const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
});
test.afterEach(() => expect(errors).toEqual([]));

test("all 14 applications show the correct three examples in all languages at desktop and mobile widths", async ({
  page,
}) => {
  test.setTimeout(120000);
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 800 });
    for (const language of ["kk", "ru", "en"] as const) {
      const dictionary = dictionaries[language];
      for (const id of applicationExperimentIds) {
        await page.goto(`/#/experiment/${id}`);
        await page
          .getByRole("combobox", { name: "Тіл / Язык / Language" })
          .selectOption(language);
        const section = page.locator(
            `.applications[data-experiment-id="${id}"]`,
          ),
          keys = applicationKeys(id);
        await expect(section).toBeVisible();
        for(const summary of await section.locator(".application-details > summary").all()) await summary.click();
        await expect(section.getByRole("heading", { level: 2 })).toHaveText(
          dictionary.applicationsHeading,
        );
        await expect(section.locator(".applications-intro")).toHaveCount(0);
        const cards = section.getByRole("article");
        await expect(cards).toHaveCount(3);
        for (let slot = 0; slot < 3; slot++) {
          await expect(
            cards.nth(slot).getByRole("heading", { level: 3 }),
          ).toHaveText(dictionary[keys.examples[slot].title]);
          await expect(cards.nth(slot).locator("p")).toHaveText(
            dictionary[keys.examples[slot].text],
          );
          const image = cards.nth(slot).getByRole("img");
          await image.scrollIntoViewIfNeeded();
          await expect(image).toHaveJSProperty("complete", true);
          expect(
            await image.evaluate(
              (element) => (element as HTMLImageElement).naturalWidth,
            ),
          ).toBeGreaterThan(0);
          const photo = applicationPhotos[id][slot];
          await expect(image).toHaveAttribute(
            "alt",
            photo.altKey
              ? dictionary[photo.altKey]
              : dictionary[keys.examples[slot].title],
          );
          await expect(image).toHaveAttribute("loading", "lazy");
          const imageBox = (await image.boundingBox())!;
          expect(imageBox.height).toBeLessThanOrEqual(80);
        }
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width);
        const clipping = await section
          .locator("h2,h3,p")
          .evaluateAll((elements) =>
            elements
              .filter(
                (element) =>
                  element.scrollWidth > element.clientWidth + 1 ||
                  element.scrollHeight > element.clientHeight + 1,
              )
              .map((element) => element.textContent),
          );
        expect(clipping).toEqual([]);
        const appBox = (await section.boundingBox())!,
          controls = (await page.locator(".controls-panel").boundingBox())!,
          explanation = (await page.locator(".explanation").boundingBox())!;
        expect(appBox.y).toBeGreaterThanOrEqual(controls.y + controls.height);
        expect(appBox.y).toBeGreaterThanOrEqual(
          explanation.y + explanation.height,
        );
        const boxes = await cards.evaluateAll((elements) =>
          elements.map((element) => {
            const { x, y, width, height } = element.getBoundingClientRect();
            return { x, y, width, height };
          }),
        );
        if (width === 360) {
          for (let slot = 1; slot < 3; slot++) {
            expect(boxes[slot].x).toBeCloseTo(boxes[0].x, 0);
            expect(boxes[slot].y).toBeGreaterThan(
              boxes[slot - 1].y + boxes[slot - 1].height,
            );
          }
        } else expect(boxes[0].y).toBeCloseTo(boxes[2].y, 0);
      }
    }
  }
});

test("applications language changes preserve each experiment state and the existing canvas", async ({
  page,
}) => {
  for (const id of applicationExperimentIds) {
    await page.goto(`/#/experiment/${id}`);
    await expect(page.locator("canvas")).toBeVisible();
    await page.locator(".transport .primary").click();
    await expect(page.locator(".timer")).not.toContainText("0.00");
    await page.locator(".transport .primary").click();
    const time = await page.locator(".timer").innerText();
    const measurements = await page
      .locator(".reading strong")
      .allTextContents();
    const parameters = await page
      .locator(".parameter input[type=number]")
      .evaluateAll((elements) =>
        elements.map((element) => (element as HTMLInputElement).value),
      );
    await page
      .locator("canvas")
      .evaluate((canvas) => canvas.setAttribute("data-preserved", "yes"));
    for (const language of ["ru", "en", "kk"] as const) {
      await page
        .getByRole("combobox", { name: "Тіл / Язык / Language" })
        .selectOption(language);
      await expect(page.locator(".applications h2")).toHaveText(
        dictionaries[language].applicationsHeading,
      );
      await expect(page.locator(".timer")).toHaveText(time);
      expect(await page.locator(".reading strong").allTextContents()).toEqual(
        measurements,
      );
      expect(
        await page
          .locator(".parameter input[type=number]")
          .evaluateAll((elements) =>
            elements.map((element) => (element as HTMLInputElement).value),
          ),
      ).toEqual(parameters);
      await expect(page.locator("canvas")).toHaveAttribute(
        "data-preserved",
        "yes",
      );
    }
  }
  await page.goto("/#/experiment/9");
  await page.locator(".transport .primary").click();
  await expect(page.locator(".timer")).not.toContainText("0.00");
  const before = Number(
    (await page.locator(".timer").innerText()).match(/[\d.]+/)![0],
  );
  await page
    .getByRole("combobox", { name: "Тіл / Язык / Language" })
    .selectOption("en");
  await expect(page.locator(".transport .primary")).toContainText("Pause");
  expect(
    Number((await page.locator(".timer").innerText()).match(/[\d.]+/)![0]),
  ).toBeGreaterThanOrEqual(before);
});

test("applications screenshots and expanded explanation placement", async ({
  page,
}, testInfo) => {
  await page.goto("/#/experiment/11");
  await page.locator(".explanation > summary").click();
  const section = page.locator(".applications");
  for(const summary of await section.locator(".application-details > summary").all()) await summary.click();
  await expect(page.locator(".explanation p").last()).toBeVisible();
  const appBox = (await section.boundingBox())!,
    explanation = (await page.locator(".explanation").boundingBox())!;
  expect(appBox.y).toBeGreaterThanOrEqual(explanation.y + explanation.height);
  await section.scrollIntoViewIfNeeded();
  await expect(section.locator("img")).toHaveCount(3);
  await expect
    .poll(() =>
      section
        .locator("img")
        .evaluateAll((images) =>
          images.every(
            (image) =>
              (image as HTMLImageElement).complete &&
              (image as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
  await section.screenshot({
    path: testInfo.outputPath("applications-desktop-kk.png"),
  });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#/experiment/14");
  await page
    .getByRole("combobox", { name: "Тіл / Язык / Language" })
    .selectOption("en");
  for(const summary of await page.locator(".application-details > summary").all()) await summary.click();
  await expect(page.locator(".applications article")).toHaveCount(3);
  await page.locator(".applications").scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page
        .locator(".applications img")
        .evaluateAll((images) =>
          images.every(
            (image) =>
              (image as HTMLImageElement).complete &&
              (image as HTMLImageElement).naturalWidth > 0,
          ),
        ),
    )
    .toBe(true);
  await page
    .locator(".applications")
    .screenshot({ path: testInfo.outputPath("applications-mobile-en.png") });
  const credits = page.locator(".application-photo-credits");
  await credits.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(credits.locator("li")).toHaveCount(3);
  await expect(credits.locator("li").first()).toBeVisible();
  await expect(credits.locator("li > a")).toHaveCount(3);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});

test("falling ball photo fills the same compact frame at desktop and mobile sizes", async ({
  page,
}, testInfo) => {
  for (const width of [1280, 360]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/#/experiment/3");
    const section = page.locator(".applications");
  for(const summary of await section.locator(".application-details > summary").all()) await summary.click();
    const photo = section.locator("img").first();
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).toHaveCSS("object-fit", "cover");
    await expect(photo).toHaveJSProperty("complete", true);
    expect(
      await photo.evaluate((image) => (image as HTMLImageElement).naturalWidth),
    ).toBeGreaterThan(0);
    const box = (await photo.boundingBox())!,
      other = (await section.locator("img").nth(1).boundingBox())!;
    expect(box.width).toBe(other.width);
    expect(box.height).toBe(other.height);
    await section.screenshot({
      path: testInfo.outputPath("falling-ball-" + width + ".png"),
    });
  }
});
