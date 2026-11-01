import { test, expect, type Page } from "@playwright/test";
import { contrastFailures } from "./helpers/contrast";
import { dictionaries } from "../src/i18n";
const toggle = (page: Page) => page.locator(".theme-toggle");
const theme = (page: Page, value: string) =>
  expect(page.locator("html")).toHaveAttribute("data-theme", value);
const errors: string[] = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
});
test.afterEach(() => expect(errors).toEqual([]));
test("day and Kazakh defaults before app scripts, branding and saved choices", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.route("**/*", (route) =>
    route.request().resourceType() === "script"
      ? route.fulfill({
          status: 200,
          contentType: "application/javascript",
          body: "",
        })
      : route.continue(),
  );
  await page.goto("/");
  await theme(page, "light");
  await expect(page.locator("html")).toHaveAttribute("lang","kk");
  await expect(page).toHaveTitle("PhysicsMind");
  await expect(toggle(page)).toHaveCount(0);
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).backgroundColor,
    ),
  ).toBe("rgb(238, 241, 237)");
  await page.unroute("**/*");
  await page.reload();
  await expect(toggle(page)).toBeVisible();
  await expect(page.locator(".site-header .brand")).toHaveAccessibleName("PhysicsMind");
  await expect(page.getByRole("combobox",{name:"Тіл / Язык / Language"})).toHaveValue("kk");
  await page.emulateMedia({colorScheme:"dark"});
  await theme(page,"light");
  await page.emulateMedia({ colorScheme: "light" });
  await theme(page, "light");
  await toggle(page).focus();
  await page.keyboard.press("Enter");
  await theme(page, "dark");
  expect(await page.evaluate(() => localStorage.getItem("ayu-theme"))).toBe(
    "dark",
  );
  await page.emulateMedia({ colorScheme: "dark" });
  await page.emulateMedia({ colorScheme: "light" });
  await theme(page, "dark");
  await page.reload();
  await theme(page, "dark");
  await page.locator(".brand").first().click();
  await theme(page, "dark");
  await toggle(page).click();
  await theme(page, "light");
  await page.reload();
  await theme(page, "light");
  await page.evaluate(() => localStorage.setItem("ayu-theme", "invalid"));
  await page.reload();
  await theme(page, "light");
});
test("both themes work without storage and expose translated keyboard actions on mobile", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Storage.prototype.getItem = () => {
      throw Error("blocked");
    };
    Storage.prototype.setItem = () => {
      throw Error("blocked");
    };
  });
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await theme(page, "light");
  await toggle(page).click();
  await theme(page,"dark");
  for (const lang of ["kk", "ru", "en"] as const) {
    await page
      .getByRole("combobox", { name: "Тіл / Язык / Language" })
      .selectOption(lang);
    await expect(toggle(page)).toHaveAccessibleName(
      dictionaries[lang].switchToLight,
    );
    const b = (await toggle(page).boundingBox())!;
    expect(b.width).toBeGreaterThanOrEqual(44);
    expect(b.height).toBeGreaterThanOrEqual(44);
    await expect(page.locator("nav")).not.toBeVisible();
    await toggle(page).focus();
    await page.keyboard.press("Space");
    await theme(page, "light");
    await expect(toggle(page)).toHaveAccessibleName(
      dictionaries[lang].switchToDark,
    );
    await toggle(page).click();
    await theme(page, "dark");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(360);
  }
});
test("all fourteen paused and running experiments preserve state, history and the animation loop", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.addInitScript(() => {
    const proto = CanvasRenderingContext2D.prototype as any,
      drawImage = proto.drawImage,
      arc = proto.arc;
    proto.drawImage = function (...args: any[]) {
      this.canvas.dataset.themeArcs = "[]";
      return drawImage.apply(this, args);
    };
    proto.arc = function (...args: any[]) {
      const points = JSON.parse(this.canvas.dataset.themeArcs || "[]");
      points.push(args);
      this.canvas.dataset.themeArcs = JSON.stringify(points);
      return arc.apply(this, args);
    };
    const native = window.requestAnimationFrame.bind(window);
    const callbacks = new Set<FrameRequestCallback>();
    (window as any).themeRafCallbacks = callbacks;
    window.requestAnimationFrame = (cb) => {
      callbacks.add(cb);
      return native(cb);
    };
  });
  for (let id = 1; id <= 14; id++) {
    await page.goto("/#/experiment/" + id);
    await expect(page.locator("canvas")).toBeVisible();
    await page
      .locator("canvas")
      .evaluate((el) => el.setAttribute("data-preserved", "yes"));
    await page.locator(".transport .primary").click();
    await expect(page.locator(".timer")).not.toContainText("0.00");
    const loops = await page.evaluate(
      () => (window as any).themeRafCallbacks.size,
    );
    const time = Number(
      (await page.locator(".timer").innerText()).match(/[\d.]+/)![0],
    );
    await toggle(page).click();
    await expect(page.locator(".transport .primary")).toContainText("Ⅱ");
    expect(
      Number((await page.locator(".timer").innerText()).match(/[\d.]+/)![0]),
    ).toBeGreaterThanOrEqual(time);
    await page.locator(".transport .primary").click();
    const state = async () => ({
      time: await page.locator(".timer").innerText(),
      readings: await page.locator(".reading strong").allTextContents(),
      params: await page
        .locator(".parameter input")
        .evaluateAll((es) => es.map((e) => (e as HTMLInputElement).value)),
      graph: (await page.locator(".graph-panel polyline").count())
        ? await page.locator(".graph-panel polyline").first().getAttribute("points")
        : null,
    });
    await page.waitForTimeout(50);
    const before = await state();
    const geometry = await page
      .locator("canvas")
      .getAttribute("data-theme-arcs");
    const image = await page
      .locator("canvas")
      .evaluate((el) => (el as HTMLCanvasElement).toDataURL());
    const pixel = await page
      .locator("canvas")
      .evaluate((el) =>
        Array.from(
          (el as HTMLCanvasElement).getContext("2d")!.getImageData(0, 0, 1, 1)
            .data,
        ).join(","),
      );
    await toggle(page).click();
    await expect
      .poll(() =>
        page
          .locator("canvas")
          .evaluate((el) => (el as HTMLCanvasElement).toDataURL()),
      )
      .not.toBe(image);
    expect(await state()).toEqual(before);
    await expect(page.locator("canvas")).toHaveAttribute(
      "data-preserved",
      "yes",
    );
    await expect(page.locator("canvas")).toHaveAttribute(
      "data-theme-arcs",
      geometry!,
    );
    expect(
      await page.evaluate(() => (window as any).themeRafCallbacks.size),
    ).toBe(loops);
    await toggle(page).click();
    await expect
      .poll(() =>
        page
          .locator("canvas")
          .evaluate((el) =>
            Array.from(
              (el as HTMLCanvasElement)
                .getContext("2d")!
                .getImageData(0, 0, 1, 1).data,
            ).join(","),
          ),
      )
      .toBe(pixel);
    expect(await state()).toEqual(before);
  }
});
test("all pages and scenes have readable themes, no mobile overflow and stable layout", async ({
  page,
}, info) => {
  test.setTimeout(120000);
  for (const width of [360, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/experiments",
      "/projects",
      "/project/sensor-gripper-robot",
      "/about",
      ...Array.from({ length: 14 }, (_, i) => "/experiment/" + (i + 1)),
    ]) {
      await page.goto("/#" + route);
      await expect(page.locator("h1")).toBeVisible();
      const boxes = [];
      for (const value of ["light", "dark"]) {
        if ((await page.locator("html").getAttribute("data-theme")) !== value)
          await toggle(page).click();
        await theme(page, value);
        expect(
          await contrastFailures(page),
          value + " " + route + " " + width,
        ).toEqual([]);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
          route,
        ).toBeLessThanOrEqual(width);
        boxes.push(
          await page.locator("h1").evaluate((el) => {
            const b = el.getBoundingClientRect();
            return {
              x: b.x + scrollX,
              y: b.y + scrollY,
              width: b.width,
              height: b.height,
            };
          }),
        );
        if (route.startsWith("/experiment/")) {
          const canvas = page.locator("canvas");
          await expect(canvas).toBeVisible();
          const expected = value === "dark" ? "28,40,33" : "238,241,237";
          await expect
            .poll(() =>
              canvas.evaluate((el) =>
                Array.from(
                  (el as HTMLCanvasElement)
                    .getContext("2d")!
                    .getImageData(0, 0, 1, 1).data,
                )
                  .slice(0, 3)
                  .join(","),
              ),
            )
            .toBe(expected);
        }
        if (
          [
            "/",
            "/projects",
            "/project/sensor-gripper-robot",
            "/experiment/6",
            "/experiment/11",
            "/experiment/14",
          ].includes(route)
        ) {
          const path =
            route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
          await page.screenshot({
            path: info.outputPath(value + "-" + width + "-" + path + ".png"),
            fullPage: true,
          });
          if (route.startsWith("/experiment/"))
            await page.locator(".scene-panel").screenshot({
              path: info.outputPath(
                value + "-" + width + "-" + path + "-scene.png",
              ),
            });
        }
      }
      expect(boxes[0]).toEqual(boxes[1]);
    }
  }
});

test("scene labels, graph strokes and interactive states retain contrast in both themes", async ({
  page,
}) => {
  await page.goto("/#/experiment/9");
  await expect(page.locator("canvas")).toBeVisible();
  for (const value of ["light", "dark"]) {
    if ((await page.locator("html").getAttribute("data-theme")) !== value)
      await toggle(page).click();
    const failures = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      const lum = (name: string) => {
        const hex = style.getPropertyValue(name).trim().slice(1);
        return [0, 2, 4]
          .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
          .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
          .reduce((n, c, i) => n + c * [0.2126, 0.7152, 0.0722][i], 0);
      };
      const ratio = (a: string, b: string) => {
        const x = lum(a),
          y = lum(b);
        return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
      };
      const failures: string[] = [];
      for (const role of ["text", "warmInk", "blue", "green", "teal"])
        for (const bg of ["bg", "fill"]) {
          const r = ratio("--scene-" + role, "--scene-" + bg);
          if (r < 4.5) failures.push(role + "/" + bg + ": " + r.toFixed(2));
        }
      for (const [fg, bg] of [
        ["--focus", "--surface"],
        ["--control-border", "--surface"],
      ])
        if (ratio(fg, bg) < 3) failures.push(fg);
      return failures;
    });
    expect(failures, value).toEqual([]);
    await page.locator(".transport .primary").hover();
    expect(await contrastFailures(page)).toEqual([]);
    await toggle(page).focus();
    expect(
      await toggle(page).evaluate((el) => getComputedStyle(el).outlineStyle),
    ).toBe("solid");
  }
});

test("a temporarily zero-sized canvas survives theme changes and resumes drawing", async ({
  page,
}) => {
  await page.goto("/#/experiment/9");
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  await canvas.evaluate((el) => {
    el.style.display = "none";
  });
  await page.waitForTimeout(50);
  await toggle(page).click();
  await canvas.evaluate((el) => {
    el.style.display = "";
  });
  await expect(canvas).toBeVisible();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await page.locator(".transport .primary").click();
  await expect(page.locator(".timer")).not.toContainText("0.00");
});
