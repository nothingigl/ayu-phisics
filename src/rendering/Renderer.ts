import { AeroBody } from "./AeroBody";
import { readSceneColors } from "./palette";
import type { Dictionary } from "../i18n";
import type { State, Values } from "../simulation/model";
import { g, trackHeight } from "../simulation/model";
import {
  flowY,
  pipeParticle,
  pipePhaseRate,
  pipeRadius,
  type Point,
} from "./geometry";
export type Handle = { key: string; x: number; y: number };
export function handles(id: number, s: State, p: Values): Handle[] {
  if (id === 3) return [{ key: "h", x: 6, y: s.y }];
  if (id === 4)
    return [
      { key: "launch", x: s.x, y: s.y },
      {
        key: "angle",
        x: p.x + 2.2 * Math.cos((p.angle * Math.PI) / 180),
        y: p.h + 2.2 * Math.sin((p.angle * Math.PI) / 180),
      },
    ];
  if (id === 6)
    return [
      { key: "x", x: s.x, y: s.y },
      { key: "angle", x: 14, y: 7 - 12 * Math.tan((p.angle * Math.PI) / 180) },
    ];
  if (id === 7)
    return [
      { key: "x", x: s.x, y: 2 },
      { key: "x2", x: s.x2, y: 2 },
    ];
  if (id === 9) return [{ key: "angle", x: s.x, y: s.y }];
  if (id === 10) return [{ key: "extension", x: s.x, y: 4 }];
  if (id === 11) return [{ key: "r", x: 10, y: 5 + p.r }];
  if (id === 12)
    return [
      { key: "level", x: 4, y: s.level },
      { key: "hole", x: 7, y: p.hole },
    ];
  if (id === 13) return [{ key: "body", x: p.x, y: p.h }];
  if (id === 14)
    return [
      {
        key: "angle",
        x: 10 - 2.6 * Math.cos((p.angle * Math.PI) / 180),
        y: 5 + 2.6 * Math.sin((p.angle * Math.PI) / 180),
      },
    ];
  return [{ key: "x", x: s.x, y: id === 8 ? s.y : 2 }];
}
export class Renderer {
  private aeroBody = new AeroBody();
  c: CanvasRenderingContext2D;
  w = 800;
  h = 440;
  scale = 40;
  ox = 0;
  oy = 0;
  background: HTMLCanvasElement;
  bg: CanvasRenderingContext2D;
  dpr = 1;
  quality = "auto";
  disposed = false;
  colors: Record<string, string> = {};
  color(value: string): string {
    return this.colors[value] || value;
  }
  updateTheme() {
    this.resize(this.w, this.h, this.quality);
  }
  constructor(public canvas: HTMLCanvasElement) {
    const c = canvas.getContext("2d");
    if (!c) throw new Error("Canvas unavailable");
    this.c = c;
    this.background = document.createElement("canvas");
    this.bg = this.background.getContext("2d")!;
  }
  resize(w: number, h: number, quality: string) {
    if (
      this.disposed ||
      !Number.isFinite(w) ||
      !Number.isFinite(h) ||
      w <= 0 ||
      h <= 0
    )
      return;
    this.quality = quality;
    this.colors = readSceneColors();
    this.w = w;
    this.h = h;
    this.dpr = Math.min(
      window.devicePixelRatio || 1,
      quality === "low" ? 1 : 1.5,
    );
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.scale = Math.min(w / 20, h / 10);
    this.ox = (w - 20 * this.scale) / 2;
    this.oy = (h - 10 * this.scale) / 2;
    this.background.width = this.canvas.width;
    this.background.height = this.canvas.height;
    const c = this.bg;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.fillStyle = this.color("#eef3ef");
    c.fillRect(0, 0, w, h);
    c.strokeStyle = this.color("#dce6df");
    c.lineWidth = 0.6;
    for (let x = 0; x <= 20; x++) {
      c.beginPath();
      c.moveTo(this.X(x), this.Y(0));
      c.lineTo(this.X(x), this.Y(10));
      c.stroke();
    }
    for (let y = 0; y <= 10; y++) {
      c.beginPath();
      c.moveTo(this.X(0), this.Y(y));
      c.lineTo(this.X(20), this.Y(y));
      c.stroke();
    }
  }
  X(x: number) {
    return this.ox + x * this.scale;
  }
  Y(y: number) {
    return this.oy + (10 - y) * this.scale;
  }
  world(clientX: number, clientY: number): Point {
    const r = this.canvas.getBoundingClientRect();
    return [
      (clientX - r.left - this.ox) / this.scale,
      10 - (clientY - r.top - this.oy) / this.scale,
    ];
  }
  line(
    points: Point[],
    color = this.color("#507a77"),
    width = 2,
    dash: number[] = [],
  ) {
    const c = this.c;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.setLineDash(dash);
    c.beginPath();
    points.forEach(([x, y], i) =>
      i ? c.lineTo(this.X(x), this.Y(y)) : c.moveTo(this.X(x), this.Y(y)),
    );
    c.stroke();
    c.setLineDash([]);
  }
  polygon(points: Point[], fill: string, stroke = this.color("#397374")) {
    const c = this.c;
    c.beginPath();
    points.forEach(([x, y], i) =>
      i ? c.lineTo(this.X(x), this.Y(y)) : c.moveTo(this.X(x), this.Y(y)),
    );
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    c.strokeStyle = stroke;
    c.lineWidth = 2;
    c.stroke();
  }
  ball(x: number, y: number, r = 0.3, color = this.color("#dc9256")) {
    const c = this.c;
    const grad = c.createRadialGradient(
      this.X(x - r * 0.3),
      this.Y(y + r * 0.4),
      0,
      this.X(x),
      this.Y(y),
      this.scale * r,
    );
    grad.addColorStop(
      0,
      color === this.color("#dc9256")
        ? this.color("#f5c18e")
        : this.color("#81beb2"),
    );
    grad.addColorStop(1, color);
    c.fillStyle = grad;
    c.beginPath();
    c.arc(this.X(x), this.Y(y), r * this.scale, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = this.color("#397374");
    c.lineWidth = 1;
    c.stroke();
  }
  text(text: string, x: number, y: number, color = this.color("#536e68")) {
    this.c.fillStyle = color;
    this.c.font = "12px system-ui";
    this.c.fillText(text, this.X(x), this.Y(y));
  }
  arrow(
    x: number,
    y: number,
    dx: number,
    dy: number,
    color = this.color("#d18443"),
    label = "",
  ) {
    const mag = Math.hypot(dx, dy);
    if (mag < 0.02) return;
    this.line(
      [
        [x, y],
        [x + dx, y + dy],
      ],
      color,
      2.5,
    );
    const a = Math.atan2(dy, dx),
      r = 0.2;
    this.line(
      [
        [x + dx - r * Math.cos(a - 0.5), y + dy - r * Math.sin(a - 0.5)],
        [x + dx, y + dy],
        [x + dx - r * Math.cos(a + 0.5), y + dy - r * Math.sin(a + 0.5)],
      ],
      color,
      2.5,
    );
    if (label) this.text(label, x + dx + 0.12, y + dy + 0.18, color);
  }
  cart(x: number, color = this.color("#3e9291")) {
    this.polygon(
      [
        [x - 0.55, 2],
        [x + 0.55, 2],
        [x + 0.55, 2.65],
        [x - 0.55, 2.65],
      ],
      color,
    );
    this.ball(x - 0.35, 1.94, 0.14, this.color("#41655f"));
    this.ball(x + 0.35, 1.94, 0.14, this.color("#41655f"));
  }
  draw(id: number, s: State, p: Values, t: Dictionary, detail: number) {
    if (this.disposed || !this.background.width || !this.background.height)
      return;
    const c = this.c;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.drawImage(this.background, 0, 0);
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.save();
    c.beginPath();
    c.rect(this.X(0), this.Y(10), 20 * this.scale, 10 * this.scale);
    c.clip();
    if ([1, 2, 5, 7].includes(id)) {
      this.line(
        [
          [0.2, 1.75],
          [19.8, 1.75],
        ],
        this.color("#9aaea4"),
        3,
      );
      for (let x = 0; x <= 20; x += 2) {
        this.line(
          [
            [x, 1.7],
            [x, 1.5],
          ],
          this.color("#91a79b"),
          1,
        );
        this.text(`${x} m`, x + 0.1, 1.1);
      }
      this.cart(s.x);
      if (id === 7) this.cart(s.x2, this.color("#d79a61"));
      this.arrow(
        s.x,
        3.2,
        Math.max(-3, Math.min(3, s.v * 0.6)),
        0,
        this.color("#387e9b"),
        "v",
      );
      if (id === 5) {
        this.arrow(s.x, 4.4, p.f * 0.22, 0, this.color("#d18443"), "F");
        this.arrow(s.x, 5.5, (p.f / p.m) * 0.25, 0, this.color("#6c8a66"), "a");
      }
    }
    if (id === 3) {
      this.line(
        [
          [3, 0],
          [10, 0],
        ],
        this.color("#879b8f"),
        4,
      );
      this.line(
        [
          [6, 0],
          [6, p.h],
        ],
        this.color("#8faaa0"),
        1,
        [4, 5],
      );
      for (let y = 0; y <= 8; y += 2) this.text(`${y} m`, 3, y + 0.1);
      this.ball(6, s.y + 0.3, 0.43);
      this.arrow(
        6.7,
        s.y + 0.3,
        0,
        Math.max(-2, s.v * 0.15),
        this.color("#387e9b"),
        "v",
      );
      this.text(`${t.height}: ${s.y.toFixed(2)} m`, 8, 7);
    }
    if (id === 4) {
      this.line(
        [
          [0, 0],
          [20, 0],
        ],
        this.color("#879b8f"),
        4,
      );
      const points: Point[] = Array.from({ length: 70 }, (_, i) => {
        const u = i * 0.04;
        return [
          p.x + p.v * Math.cos((p.angle * Math.PI) / 180) * u,
          p.h + p.v * Math.sin((p.angle * Math.PI) / 180) * u - 0.5 * g * u * u,
        ] as Point;
      }).filter((a) => a[1] >= 0 && a[0] < 20);
      this.line(points, this.color("#b6c9bf"), 1, [4, 5]);
      this.line(s.trail, this.color("#559a99"), 2);
      this.ball(s.x, s.y + 0.25, 0.25);
      this.arrow(
        p.x,
        p.h,
        2.2 * Math.cos((p.angle * Math.PI) / 180),
        2.2 * Math.sin((p.angle * Math.PI) / 180),
        this.color("#b38050"),
        `${p.angle}°`,
      );
      this.arrow(
        s.x,
        s.y + 0.3,
        s.v * 0.16,
        s.vy * 0.16,
        this.color("#387e9b"),
        "v",
      );
    }
    if (id === 6) {
      const a = (p.angle * Math.PI) / 180;
      this.polygon(
        [
          [2, 0],
          [2, 7],
          [14, 7 - 12 * Math.tan(a)],
          [14, 0],
        ],
        this.color("#dce5d7"),
        this.color("#a2b39a"),
      );
      const x = s.x,
        y = s.y + 0.3;
      const u: Point = [0.42 * Math.cos(a), -0.42 * Math.sin(a)],
        v: Point = [0.35 * Math.sin(a), 0.35 * Math.cos(a)];
      this.polygon(
        [
          [x - u[0] - v[0], y - u[1] - v[1]],
          [x + u[0] - v[0], y + u[1] - v[1]],
          [x + u[0] + v[0], y + u[1] + v[1]],
          [x - u[0] + v[0], y - u[1] + v[1]],
        ],
        this.color("#d69b61"),
      );
      this.arrow(x, y, 0, -1.7, this.color("#bc7756"), "mg");
      this.arrow(
        x,
        y,
        Math.sin(a) * 1.5,
        Math.cos(a) * 1.5,
        this.color("#498e94"),
        "N",
      );
      const f =
        Math.abs(s.v) < 0.001
          ? Math.min(Math.sin(a), p.mu * Math.cos(a))
          : 0.8 * p.mu * Math.cos(a);
      this.arrow(
        x,
        y,
        -Math.cos(a) * f * 2,
        Math.sin(a) * f * 2,
        this.color("#71874c"),
        "Fμ",
      );
    }
    if (id === 8) {
      this.line(
        Array.from({ length: 161 }, (_, i) => {
          const x = 2 + i * 0.1;
          return [x, trackHeight(x)] as Point;
        }),
        this.color("#8caaa0"),
        5,
      );
      this.ball(s.x, s.y + 0.26, 0.28);
      const E = p.m * g * (trackHeight(p.x) - 1),
        K = 0.5 * p.m * s.v * s.v,
        U = p.m * g * (s.y - 1);
      [K, U, E].forEach((v, i) => {
        const len = E > 0 ? Math.max(0, v / E) * 4 : 0;
        this.line(
          [
            [14, 9 - i * 0.6],
            [14 + len, 9 - i * 0.6],
          ],
          [this.color("#d79a61"), this.color("#3e9291"), this.color("#6c8a66")][
            i
          ],
          7,
        );
        this.text(["K", "U", "E"][i], 13, 9 - i * 0.6);
      });
    }
    if (id === 9) {
      this.line(
        [
          [8.5, 8.25],
          [11.5, 8.25],
        ],
        this.color("#8aa094"),
        5,
      );
      this.line(
        [
          [10, 8],
          [10, 8 - p.L],
        ],
        this.color("#b3c6bc"),
        1,
        [4, 4],
      );
      this.line(
        [
          [10, 8],
          [s.x, s.y],
        ],
        this.color("#6d8880"),
        2.5,
      );
      this.ball(10, 8, 0.1, this.color("#41655f"));
      this.ball(s.x, s.y, 0.38);
      this.text(`θ = ${((s.theta * 180) / Math.PI).toFixed(1)}°`, 12, 7.5);
    }
    if (id === 10) {
      this.line(
        [
          [2, 2.8],
          [18, 2.8],
        ],
        this.color("#92a99a"),
        3,
      );
      this.line(
        [
          [3, 2.8],
          [3, 6],
        ],
        this.color("#92a99a"),
        4,
      );
      const end = s.x - 0.55,
        pts: Point[] = [
          [3, 4],
          [3.5, 4],
        ];
      for (let i = 0; i <= 24; i++)
        pts.push([
          3.5 + ((end - 3.8) * i) / 24,
          4 + (i === 0 || i === 24 ? 0 : i % 2 ? 0.35 : -0.35),
        ]);
      pts.push([end, 4]);
      this.line(pts, this.color("#608b83"), 2);
      this.polygon(
        [
          [s.x - 0.55, 3.4],
          [s.x + 0.55, 3.4],
          [s.x + 0.55, 4.6],
          [s.x - 0.55, 4.6],
        ],
        this.color("#d59a61"),
      );
      this.line(
        [
          [10, 3],
          [10, 5.7],
        ],
        this.color("#b2c5b7"),
        1,
        [4, 4],
      );
      this.arrow(
        s.x,
        5.5,
        Math.max(-3, Math.min(3, -(s.x - 10))),
        0,
        this.color("#387e9b"),
        "F",
      );
    }
    if (id === 11) {
      const top: Point[] = [],
        bottom: Point[] = [];
      for (let i = 0; i <= 100; i++) {
        const x = i * 0.2,
          r = pipeRadius(x, p.r);
        top.push([x, 5 + r]);
        bottom.push([x, 5 - r]);
      }
      this.polygon(
        [...top, ...bottom.reverse()],
        this.color("#d5e9e4"),
        this.color("#7ca69e"),
      );
      for (const lane of [-0.72, -0.36, 0, 0.36, 0.72])
        this.line(
          Array.from({ length: 101 }, (_, i) => {
            const x = i * 0.2;
            return [x, 5 + lane * pipeRadius(x, p.r)] as Point;
          }),
          this.color("#9bc6bd"),
          1,
        );
      const count = detail;
      for (let i = 0; i < count; i++) {
        const lane = (((i * 17) % count) / count - 0.5) * 1.7;
        const [x, y] = pipeParticle(
          i / count + s.t * pipePhaseRate(p.r, p.flow),
          lane,
          p.r,
        );
        this.ball(x, y, 0.055, this.color("#3e9291"));
      }
      this.text(`v₁ = ${p.flow.toFixed(1)} m/s`, 1, 8.5);
      this.text(`v₂ = ${((p.flow * 4) / p.r ** 2).toFixed(1)} m/s`, 9, 8.5);
    }
    if (id === 12) {
      this.polygon(
        [
          [2, 0],
          [7, 0],
          [7, s.level],
          [2, s.level],
        ],
        this.color("#b7d9d2"),
        this.color("#91bfb6"),
      );
      this.line(
        [
          [2, 8.5],
          [2, 0],
          [7, 0],
          [7, p.hole - 0.16],
        ],
        this.color("#7b9e92"),
        4,
      );
      this.line(
        [
          [7, p.hole + 0.16],
          [7, 8.5],
        ],
        this.color("#7b9e92"),
        4,
      );
      this.line(
        [
          [2, s.level],
          [7, s.level],
        ],
        this.color("#478f8c"),
        2,
      );
      const v = Math.sqrt(2 * g * Math.max(0, s.level - p.hole));
      if (v > 0.01) {
        const jet: Point[] = [];
        for (let i = 0; i <= 70; i++) {
          const dt = i * 0.018,
            x = 7 + v * dt,
            y = p.hole - 0.5 * g * dt * dt;
          if (y < 0 || x > 20) break;
          jet.push([x, y]);
        }
        this.line(jet, this.color("#72b7b3"), Math.max(2, p.r * this.scale));
        for (let i = 0; i < detail / 2; i++) {
          const dt = (s.t + i * 0.047) % 1.25,
            x = 7 + v * dt,
            y = p.hole - 0.5 * g * dt * dt;
          if (y > 0 && x < 20) this.ball(x, y, 0.045, this.color("#3e9291"));
        }
      }
      this.line(
        [
          [0, 0],
          [20, 0],
        ],
        this.color("#9eb1a2"),
        3,
      );
      this.text(`${t.level}: ${s.level.toFixed(2)} m`, 9, 8);
    }
    if (id >= 13) {
      for (let lane = 0; lane < 16; lane++) {
        const base = 0.4 + lane * 0.6;
        const points: Point[] = Array.from({ length: 181 }, (_, j) => {
          const x = j / 9;
          return [x, flowY(x, base, id, p, s.t)] as Point;
        });
        this.line(
          points,
          lane % 2 ? this.color("#a4c8be") : this.color("#89b9af"),
          1.1,
        );
      }
      for (let i = 0; i < detail; i++) {
        const x = (i * 2.617 + s.t * p.flow * 0.35) % 20,
          base = 0.35 + ((i * 3.73) % 9.3),
          y = flowY(x, base, id, p, s.t);
        if (y > 0.1 && y < 9.9) this.ball(x, y, 0.045, this.color("#3e9291"));
      }
      const wake =
          id === 14
            ? Math.abs(p.angle) > 16
              ? 1
              : 0.15
            : [0.6, 1.3, 0.22, 0.8][p.shape],
        cx = id === 14 ? 10 : p.x,
        cy = id === 14 ? 5 : p.h;
      for (let j = 0; j < 4; j++) {
        const x = cx + 2.8 + j * 1.4,
          y = cy + (j % 2 ? -0.4 : 0.4) * wake;
        c.beginPath();
        c.strokeStyle = this.color("#8db7aa");
        c.lineWidth = 1;
        c.ellipse(
          this.X(x),
          this.Y(y),
          (0.25 + j * 0.035) * this.scale,
          wake * 0.23 * this.scale,
          Math.sin(s.t * 2 + j) * 0.2,
          0.2 + s.t * 0.7,
          Math.PI * 1.65 + s.t * 0.7,
        );
        c.stroke();
      }
      this.aeroBody.draw(c, id, p, this.scale, this.dpr, this.X(cx), this.Y(cy), value => this.color(value));
      if (id === 14) {
        const a = (p.angle * Math.PI) / 180;
        const strength =
          Math.sin(2 * a) * Math.exp(-Math.max(0, Math.abs(p.angle) - 16) / 18);
        this.arrow(10, 5, 0, strength * 3, this.color("#3e8294"), t.lift);
        this.line(
          [
            [10, 5],
            [10 - 2.6 * Math.cos(a), 5 + 2.6 * Math.sin(a)],
          ],
          this.color("#b38050"),
          1,
          [4, 4],
        );
      }
      this.arrow(1, 8.8, 1.3, 0, this.color("#6c9387"), `${p.flow} m/s`);
    }
    for (const h of handles(id, s, p)) {
      c.beginPath();
      c.arc(this.X(h.x), this.Y(h.y), 5, 0, Math.PI * 2);
      c.fillStyle = this.color("#fafbf5");
      c.fill();
      c.strokeStyle = this.color("#3d8c88");
      c.lineWidth = 2;
      c.stroke();
      c.beginPath();
      c.arc(this.X(h.x), this.Y(h.y), 2, 0, Math.PI * 2);
      c.fillStyle = this.color("#3d8c88");
      c.fill();
    }
    c.restore();
  }
  dispose() {
    this.disposed = true;
    this.aeroBody.dispose();
    this.background.width = 0;
    this.background.height = 0;
  }
}
