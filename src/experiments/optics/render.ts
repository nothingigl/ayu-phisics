import { imageFor, clippedRay, type Point } from "./model";
import type { ExtensionMessages } from "../../i18n/extension";
export interface OpticalParams {
  negative: boolean;
  distance: number;
  height: number;
  focal: number;
  screen: number;
  rays: boolean;
}
export function drawOptics(
  canvas: HTMLCanvasElement,
  p: OpticalParams,
  mirror: boolean,
  m: ExtensionMessages,
) {
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  const c = canvas.getContext("2d")!;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const w = rect.width,
    h = rect.height;
  const css = getComputedStyle(document.documentElement),
    color = (s: string) => css.getPropertyValue("--scene-" + s).trim();
  const X = (x: number) => w / 2 + (x * w) / 2.2,
    Y = (y: number) => h / 2 - (y * h) / 1.2;
  const f = p.focal * (p.negative ? -1 : 1),
    image = imageFor(f, p.distance);
  c.fillStyle = color("bg");
  c.fillRect(0, 0, w, h);
  c.font = "13px system-ui";
  c.lineWidth = 1;
  c.strokeStyle = color("edge");
  c.beginPath();
  c.moveTo(0, Y(0));
  c.lineTo(w, Y(0));
  c.stroke();
  const text = (s: string, x: number, y: number) => {
    c.fillStyle = color("text");
    c.fillText(
      s,
      Math.max(4, Math.min(w - c.measureText(s).width - 4, X(x) + 4)),
      Y(y) - 6,
    );
  };
  const line = (a: Point, b: Point, role: string, dash = false) => {
    c.strokeStyle = color(role);
    c.lineWidth = 2;
    c.setLineDash(dash ? [6, 5] : []);
    c.beginPath();
    c.moveTo(X(a[0]), Y(a[1]));
    c.lineTo(X(b[0]), Y(b[1]));
    c.stroke();
    c.setLineDash([]);
  };
  const arrow = (x: number, y: number, role: string) => {
    if (!Number.isFinite(x + y) || Math.abs(x) > 1.1 || Math.abs(y) > 0.58)
      return;
    line([x, 0], [x, y], role);
    line([x - 0.025, y - Math.sign(y) * 0.035], [x, y], role);
    line([x + 0.025, y - Math.sign(y) * 0.035], [x, y], role);
  };
  for (const x of mirror
    ? [-f, -2 * f]
    : [-p.focal, p.focal, -2 * p.focal, 2 * p.focal]) {
    line([x, -0.015], [x, 0.015], "edge");
    text(
      mirror
        ? Math.abs(x + f) < 1e-8
          ? "F"
          : "C"
        : Math.abs(Math.abs(x) - p.focal) < 1e-8
          ? "F"
          : "2F",
      x,
      -0.045,
    );
  }
  text("O", 0, 0);
  arrow(-p.distance, p.height, "green");
  text(m.object, -p.distance, p.height + 0.025);
  c.strokeStyle = color("edge");
  c.fillStyle = color("fill");
  c.lineWidth = 3;
  c.beginPath();
  if (mirror) {
    c.moveTo(X(-0.08 * Math.sign(f)), Y(0.43));
    c.quadraticCurveTo(
      X(0.08 * Math.sign(f)),
      Y(0),
      X(-0.08 * Math.sign(f)),
      Y(-0.43),
    );
    c.stroke();
  } else {
    if (p.negative) {
      c.moveTo(X(-0.065), Y(0.43));
      c.bezierCurveTo(
        X(-0.005),
        Y(0.2),
        X(-0.005),
        Y(-0.2),
        X(-0.065),
        Y(-0.43),
      );
      c.lineTo(X(0.065), Y(-0.43));
      c.bezierCurveTo(X(0.005), Y(-0.2), X(0.005), Y(0.2), X(0.065), Y(0.43));
      c.closePath();
    } else {
      c.moveTo(X(0), Y(0.43));
      c.bezierCurveTo(
        X(p.negative ? -0.08 : 0.08),
        Y(0.25),
        X(p.negative ? -0.08 : 0.08),
        Y(-0.25),
        X(0),
        Y(-0.43),
      );
      c.bezierCurveTo(
        X(p.negative ? 0.08 : -0.08),
        Y(-0.25),
        X(p.negative ? 0.08 : -0.08),
        Y(0.25),
        X(0),
        Y(0.43),
      );
    }
    c.fill();
    c.stroke();
  }
  if (p.rays) {
    const tips: Point[] = [
      [0, p.height],
      [0, 0],
    ];
    tips.forEach((tip, i) => {
      const role = i ? "warmInk" : "blue";
      line([-p.distance, p.height], tip, role);
      const v: Point = mirror
        ? [-1, i ? -p.height / p.distance : -p.height / f]
        : [1, i ? -p.height / p.distance : -p.height / f];
      const ray = clippedRay(tip, v, [-1.1, 1.1, -0.6, 0.6]);
      if (ray) {
        line(...ray, role);
        const dx = ray[1][0] - ray[0][0],
          dy = ray[1][1] - ray[0][1],
          a = Math.atan2((-dy * h) / 1.2, (dx * w) / 2.2),
          x = (X(ray[0][0]) + X(ray[1][0])) / 2,
          y = (Y(ray[0][1]) + Y(ray[1][1])) / 2;
        c.strokeStyle = color(role);
        c.beginPath();
        c.moveTo(x - 9 * Math.cos(a - 0.45), y - 9 * Math.sin(a - 0.45));
        c.lineTo(x, y);
        c.lineTo(x - 9 * Math.cos(a + 0.45), y - 9 * Math.sin(a + 0.45));
        c.stroke();
        c.fillStyle = color(role);
        c.fillText(String(i + 1), x + 5, y + 14);
      }
      if (!image.real && !image.infinite) {
        const backward = clippedRay(
          tip,
          [-v[0], -v[1]],
          [-1.1, 1.1, -0.6, 0.6],
        );
        if (backward) line(...backward, role, true);
      }
    });
  }
  if (image.di !== null && image.m !== null) {
    const ix = mirror ? -image.di : image.di;
    arrow(ix, image.m * p.height, "teal");
    if (Math.abs(ix) <= 1.1 && Math.abs(image.m * p.height) < 0.55)
      text(m.image, ix, image.m * p.height);
  }
  if (!mirror) {
    line([p.screen, -0.45], [p.screen, 0.45], "edge", true);
    text(m.screen, p.screen, -0.47);
  }
}
