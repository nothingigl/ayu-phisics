import { chromium } from "@playwright/test";
import { spawn } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import os from "node:os";
const server = spawn(
  process.execPath,
  [
    "node_modules/vite/bin/vite.js",
    "preview",
    "--host",
    "127.0.0.1",
    "--port",
    "4174",
    "--strictPort",
  ],
  { stdio: "pipe", windowsHide: true },
);
const origin = "http://127.0.0.1:4174";
let browser;
async function ready() {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(origin)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error("Preview not ready");
}
const result = {
  date: new Date().toISOString(),
  os: os.platform(),
  cpu: os.cpus()[0]?.model,
  ramGB: Math.round(os.totalmem() / 2 ** 30),
  note: "Desktop headless browsers, no CPU throttling. Canvas draw calls measure render scheduling, not GPU frame completion. No old physical device was tested.",
  browsers: [],
};
try {
  await ready();
  mkdirSync("docs/screenshots", { recursive: true });
  for (const channel of ["chrome", "msedge"]) {
    browser = await chromium.launch({ channel, headless: true });
    const page = await browser.newPage({
      viewport: { width: 1280, height: 800 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    const report = {
      channel,
      version: browser.version(),
      experimentsOpened: 0,
      metrics: [],
      errors,
    };
    for (let id = 1; id <= 14; id++) {
      await page.goto(`${origin}/#/experiment/${id}`);
      await page.locator("canvas").waitFor();
      await page.waitForTimeout(80);
      report.experimentsOpened++;
      if (channel === "chrome" && [4, 8, 11, 12, 13, 14].includes(id))
        await page
          .locator(".scene-panel")
          .screenshot({ path: `docs/screenshots/experiment-${id}.png` });
    }
    for (const id of [11, 13, 14]) {
      await page.goto(`${origin}/#/experiment/${id}`);
      await page.locator("canvas").waitFor();
      for (const quality of ["auto", "low", "high"]) {
        await page.locator(".quality select").selectOption(quality);
        if (
          await page
            .locator(".transport .primary")
            .textContent()
            .then((s) => s.includes("Бастау"))
        )
          await page.locator(".transport .primary").click();
        await page.waitForTimeout(150);
        const measurement = await page.evaluate(async () => {
          const original = CanvasRenderingContext2D.prototype.drawImage;
          const timestamps = [];
          CanvasRenderingContext2D.prototype.drawImage = function (...args) {
            timestamps.push(performance.now());
            return original.apply(this, args);
          };
          const start = performance.now();
          await new Promise((r) => setTimeout(r, 1500));
          CanvasRenderingContext2D.prototype.drawImage = original;
          const duration = performance.now() - start;
          const intervals = timestamps
            .slice(1)
            .map((t, i) => t - timestamps[i])
            .sort((a, b) => a - b);
          return {
            drawCalls: timestamps.length,
            durationMs: Math.round(duration),
            drawsPerSecond: +((timestamps.length * 1000) / duration).toFixed(1),
            p95IntervalMs: +(
              intervals[Math.floor(intervals.length * 0.95)] ?? 0
            ).toFixed(1),
          };
        });
        report.metrics.push({ id, quality, ...measurement });
      }
    }
    if (errors.length) throw new Error(errors.join("\n"));
    result.browsers.push(report);
    await browser.close();
    browser = null;
  }
  writeFileSync("docs/verification.json", JSON.stringify(result, null, 2));
  console.log(JSON.stringify(result, null, 2));
} finally {
  await browser?.close();
  server.kill();
}
