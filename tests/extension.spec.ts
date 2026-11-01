import {openCircuitAdvanced} from "./helpers/board";
import {boardPoint} from "./helpers/board";
import { test, expect } from "@playwright/test";
import { experiments } from "../src/experiments/catalog";
import { extensionDictionaries } from "../src/i18n/extension";
import { contrastFailures } from "./helpers/contrast";
const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
});
test.afterEach(() => expect(errors).toEqual([]));
test("18 unique cards, six categories, all pages in three languages and two themes", async ({
  page,
}, info) => {
  test.setTimeout(120000);
  for (const width of [360, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/#/experiments");
    await expect(page.locator(".experiment-card")).toHaveCount(18);
    expect(
      new Set(
        await page
          .locator(".experiment-card-link")
          .evaluateAll((es) => es.map((e) => e.getAttribute("href"))),
      ).size,
    ).toBe(18);
    for (const lang of ["kk", "ru", "en"] as const) {
      await page
        .getByRole("combobox", { name: "Тіл / Язык / Language" })
        .selectOption(lang);
      for (const e of experiments) {
        await page.goto("/#/experiment/" + e.id);
        await expect(page.locator("h1")).toBeVisible();
        await expect(page.locator("canvas")).toBeVisible();
        if (e.id >= 15)
          await expect(page.locator("h1")).toHaveText(
            extensionDictionaries[lang].experiments[e.id as 15].title,
          );
        for (const theme of ["light", "dark"]) {
          if ((await page.locator("html").getAttribute("data-theme")) !== theme)
            await page.locator(".theme-toggle").click();
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
            "overflow " + e.id,
          ).toBeLessThanOrEqual(width);
          expect(
            await contrastFailures(page),
            lang + " " + e.id + " " + theme,
          ).toEqual([]);
        }
        if (lang === "kk" && [1, 13, 15, 17, 18].includes(e.id)) {
          await page.screenshot({
            path: info.outputPath(width + "-" + e.id + ".png"),
            fullPage: true,
          });
          if (e.id >= 15)
            await page.locator(".science-grid").screenshot({
              path: info.outputPath("scene-" + width + "-" + e.id + ".png"),
            });
        }
      }
    }
  }
});
test("legacy routes, mode reset and stored ID migration", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "ayu-learning-v1",
      JSON.stringify({ favorites: [2, 5, 14, 16], last: 14 }),
    ),
  );
  await page.goto("/");
  await expect(page.locator(".resume-panel")).toHaveCount(0);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("ayu-learning-v1")!).last)).toBe(13);
  expect(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("ayu-learning-v1")!).favorites,
    ),
  ).toEqual([1, 13, 15]);
  await page.goto("/#/experiment/16");
  await expect(page).toHaveURL(new RegExp("/experiment/15$"));
  await expect(page.locator(".circuit-board")).toBeVisible();
  for (const [old, target, mode] of [
    [2, 1, "accelerated"],
    [5, 1, "force"],
    [14, 13, "wing"],
  ] as const) {
    await page.goto("/#/experiment/" + old);
    await expect(page).toHaveURL(
      new RegExp("/experiment/" + target + "\\?mode=" + mode + "$"),
    );
    await expect(page.locator("canvas")).toBeVisible();
    await page.locator(".transport .primary").click();
    await expect(page.locator(".timer")).not.toContainText("0.00");
    await page.locator(".mode-bar .button").first().click();
    await expect(page.locator(".timer")).toContainText("0.00");
  }
});
test("build a real circuit using tap terminals, drag, rotation, short circuit and recovery", async ({
  page,
}) => {
  await page.goto("/#/experiment/15");await openCircuitAdvanced(page);
  const m = extensionDictionaries.kk.common;
  await page.getByRole("button", { name: m.clear, exact: true }).click();
  const board = page.locator(".circuit-board");
  for (const [kind, x, y] of [
    ["source", 120, 260],
    ["resistor", 340, 140],
    ["switch", 550, 320],
  ] as const) {
    await page.getByRole("combobox",{name:m.add,exact:true}).selectOption(kind);
    await board.click({ position: await boardPoint(board,x,y) });
  }
  await expect(board.locator(".part-target")).toHaveCount(3);
  for (const [a, b] of [
    ["E1 Қысқыш +", "E2 Қысқыш +"],
    ["E2 Қысқыш −", "E3 Қысқыш +"],
    ["E3 Қысқыш −", "E1 Қысқыш −"],
  ]) {
    await board.getByRole("button", { name: a, exact: true }).click();
    await board.getByRole("button", { name: b, exact: true }).click();
  }
  const body = board.getByRole("button", { name: "E2 Резистор", exact: true });
  const box = (await body.boundingBox())!;
  const scale=Number(await board.getAttribute("data-scale"));
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(
    box.x + box.width / 2 + 30*scale,
    box.y + box.height / 2 + 15*scale,
    { steps: 4 },
  );
  await page.mouse.up();
  await expect(
    page.getByRole("spinbutton", { name: m.xPosition, exact: true }),
  ).toHaveValue("370");
  await page.getByRole("button", { name: "Бастау", exact: true }).click();
  await expect(page.locator(".timer")).not.toContainText("0.00");
  await page.getByRole("button", { name: "Кідірту", exact: false }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  const time = await page.locator(".timer").innerText();
  await page.locator(".theme-toggle").click();
  await page
    .getByRole("combobox", { name: "Тіл / Язык / Language" })
    .selectOption("en");
  await expect(page.locator(".timer")).toHaveText(time);
  await page
    .getByRole("combobox", { name: "Тіл / Язык / Language" })
    .selectOption("kk");
  await board.getByRole("button", { name: "E1 Қысқыш +", exact: true }).click();
  await board.getByRole("button", { name: "E1 Қысқыш −", exact: true }).click();
  await page.getByRole("button", { name: "Бастау", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText(m.shortCircuit);
  await page.getByLabel(m.preset).selectOption("3");
  await expect(page.getByRole("alert")).toHaveCount(0);
  await page.getByRole("button", { name: "Бастау", exact: true }).click();
  await expect(page.locator(".graph-panel polyline")).toBeVisible();
  await page.getByRole("button", { name: /Кідірту/ }).click();
  const pausedReadings = await page.locator(".readings,.circuit-indicators").innerText();
  await page.locator(".theme-toggle").click();
  await page
    .getByRole("combobox", { name: "Тіл / Язык / Language" })
    .selectOption("en");
  await page
    .getByRole("combobox", { name: "Тіл / Язык / Language" })
    .selectOption("kk");
  expect(await page.locator(".readings,.circuit-indicators").innerText()).toBe(pausedReadings);
  const graph = await page
    .locator(".graph-panel polyline")
    .getAttribute("points");
  await page.waitForTimeout(160);
  await expect(page.locator(".graph-panel polyline")).toHaveAttribute(
    "points",
    graph!,
  );
  await page.getByRole("button", { name: m.clear, exact: true }).click();
  await expect(board.locator(".part-target")).toHaveCount(0);
  await expect(page.locator(".timer")).toContainText("0.00");
});
test("mobile placement and terminal connection has keyboard alternatives", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/#/experiment/15");await openCircuitAdvanced(page);
  const m = extensionDictionaries.kk.common;
  await page.getByLabel(m.selected, { exact: true }).selectOption("R1");
  await page.getByRole("button", { name: m.rotate, exact: true }).click();
  await page
    .getByRole("spinbutton", { name: m.xPosition, exact: true })
    .fill("220");
  await expect(
    page.getByRole("spinbutton", { name: m.xPosition, exact: true }),
  ).toHaveValue("220");
  await page.getByLabel(m.from, { exact: true }).selectOption("V:a");
  await page.getByLabel(m.to, { exact: true }).selectOption("V:b");
  await page.getByRole("button", { name: m.connect, exact: true }).focus();
  await page.keyboard.press("Enter");
  const targets = await page
    .locator(".terminal-target")
    .evaluateAll((es) =>
      es.map((e) => e.getBoundingClientRect()).map((b) => [b.width, b.height]),
    );
  expect(targets.every(([w, h]) => w >= 44 && h >= 44)).toBe(true);
  await page.locator(".board-viewport").evaluate((el) => (el.scrollLeft = 0));
  await page.locator(".circuit-board").scrollIntoViewIfNeeded();
  const b = (await page.locator(".circuit-board").boundingBox())!;
  const start=await boardPoint(page.locator(".circuit-board"),120,260),end=await boardPoint(page.locator(".circuit-board"),140,275);
  const session = await page.context().newCDPSession(page);
  await session.send("Emulation.setTouchEmulationEnabled", { enabled: true });
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x: b.x + start.x, y: b.y + start.y }],
  });
  await session.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x: b.x + end.x, y: b.y + end.y }],
  });
  await session.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(
    page.getByRole("spinbutton", { name: m.xPosition, exact: true }),
  ).toHaveValue("140");
  await session.detach();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});
test("optical focus, virtual image and theme preserve parameters", async ({
  page,
}) => {
  const m = extensionDictionaries.kk.common;
  for (const id of [17, 18]) {
    await page.goto("/#/experiment/" + id);
    await page
      .getByRole("spinbutton", { name: m.objectDistance, exact: true })
      .fill("0.2");
    await expect(page.locator(".readings")).toContainText(m.infinity);
    await page
      .getByRole("spinbutton", { name: m.objectDistance, exact: true })
      .fill("0.1");
    await expect(page.locator(".readings")).toContainText(m.virtual);
    const before = await page.locator(".readings,.circuit-indicators").innerText();
    await page.locator(".theme-toggle").click();
    expect(await page.locator(".readings,.circuit-indicators").innerText()).toBe(before);
    if (id === 18) {
      await expect(page.locator("[data-screen-status]")).toHaveText(m.noScreen);
      await page
        .getByRole("spinbutton", { name: m.objectDistance, exact: true })
        .fill("0.4");
      await expect(page.locator("[data-screen-status]")).toHaveText(m.focused);
    }
  }
});

test("mobile optics supports touch dragging and screen position controls", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await page.goto("/#/experiment/18");
  const m = extensionDictionaries.kk.common;
  const canvas = page.locator("canvas");
  await canvas.scrollIntoViewIfNeeded();
  const b = (await canvas.boundingBox())!;
  const client = await context.newCDPSession(page);
  await client.send("Emulation.setTouchEmulationEnabled", { enabled: true });
  const x = b.x + b.width * (0.5 - 0.4 / 2.2),
    y = b.y + b.height * (0.5 - 0.12 / 1.2);
  await client.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [{ x, y }],
  });
  await client.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x: x - 20, y }],
  });
  await client.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  expect(
    +(await page
      .getByRole("spinbutton", { name: m.objectDistance, exact: true })
      .inputValue()),
  ).toBeGreaterThan(0.4);
  await page
    .getByRole("spinbutton", { name: m.screen, exact: true })
    .fill(".6");
  await expect(page.locator("[data-screen-status]")).toHaveText(m.notFocused);
  await page
    .getByRole("combobox", { name: m.mode, exact: true })
    .selectOption("negative");
  await expect(page.locator(".readings")).toContainText(m.virtual);
  await client.detach();
});
