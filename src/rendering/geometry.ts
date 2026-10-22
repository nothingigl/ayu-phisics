import type { Values } from "../simulation/model";
export type Point = [number, number];
export function bodyPolygon(id: number, p: Values): Point[] {
  const shape = id === 14 ? 4 : p.shape;
  let pts: Point[] = [];
  if (shape === 0)
    pts = Array.from(
      { length: 40 },
      (_, i) =>
        [
          1.15 * Math.cos((i * Math.PI) / 20),
          1.15 * Math.sin((i * Math.PI) / 20),
        ] as Point,
    );
  if (shape === 1)
    pts = [
      [-0.15, -1.5],
      [0.15, -1.5],
      [0.15, 1.5],
      [-0.15, 1.5],
    ];
  if (shape === 2)
    pts = [
      [-1.6, 0],
      [-1.4, 0.55],
      [-0.8, 0.8],
      [0, 0.68],
      [1.8, 0],
      [0, -0.68],
      [-0.8, -0.8],
      [-1.4, -0.55],
    ];
  if (shape === 3)
    pts = [
      [-1.9, -0.6],
      [1.9, -0.6],
      [1.9, 0.2],
      [0.9, 0.4],
      [0.3, 1],
      [-0.8, 1],
      [-1.3, 0.35],
      [-1.9, 0.25],
    ];
  if (shape === 4)
    pts = [
      [-2, 0],
      [-1.8, 0.32],
      [-1.3, 0.55],
      [-0.5, 0.58],
      [0.5, 0.38],
      [2, 0],
      [0.6, -0.12],
      [-0.8, -0.17],
      [-1.6, -0.12],
    ];
  const a = ((id === 14 ? -1 : 1) * (p.angle ?? 0) * Math.PI) / 180,
    c = Math.cos(a),
    s = Math.sin(a),
    cx = id === 14 ? 10 : p.x,
    cy = id === 14 ? 5 : p.h;
  return pts.map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
}
export function inside(point: Point, poly: Point[]) {
  let v = false;
  const [x, y] = point;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [a, b] = poly[i],
      [c, d] = poly[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) v = !v;
  }
  return v;
}
let flowCacheKey = "";
let flowCache = { cx: 0, cy: 0, radius: 0, ry: 0, wake: 0 };
export function flowY(
  x: number,
  base: number,
  id: number,
  p: Values,
  time = 0,
) {
  const key = [id, p.shape, p.angle, p.x, p.h].join("/");
  if (key !== flowCacheKey) {
    const poly = bodyPolygon(id, p),
      cx = id === 14 ? 10 : p.x,
      cy = id === 14 ? 5 : p.h;
    let rx = Math.max(...poly.map(([a]) => Math.abs(a - cx))) + 0.18,
      ry = Math.max(...poly.map(([, b]) => Math.abs(b - cy))) + 0.18;
    const factor = Math.max(
      1,
      ...poly.map(([a, b]) => Math.hypot((a - cx) / rx, (b - cy) / ry)),
    );
    rx *= factor;
    ry *= factor;
    flowCache = {
      cx,
      cy,
      radius: rx,
      ry,
      wake:
        id === 14
          ? Math.abs(p.angle) > 16
            ? 1
            : 0.18
          : [0.5, 1.25, 0.18, 0.8][p.shape],
    };
    flowCacheKey = key;
  }
  const { cx, cy, radius, ry, wake } = flowCache;
  const rel = base - cy,
    sign = rel >= 0 ? 1 : -1,
    dx = x - cx;
  // A smooth envelope enclosing the solid prevents particle or streamline penetration.
  const hump = ry * Math.exp(-0.5 * (dx / radius) ** 2);
  let y = cy + sign * Math.sqrt(rel * rel + hump * hump);

  if (dx > radius) {
    const spread = 1 - Math.exp(-(dx - radius));
    y +=
      wake *
      0.25 *
      Math.sin(dx * 2 - time * 3 + base) *
      spread *
      Math.exp(-Math.abs(rel) / 2);
  }
  return y;
}
export const pipeRadius = (x: number, r: number) =>
  2 - (2 - r) * Math.exp(-1 * ((x - 10) / 3.1) ** 4);
let pipeCache = { r: NaN, total: 0, areas: [] as number[] };
export function pipeParticle(phase: number, lane: number, r: number): Point {
  // Arc time coordinate: advance proportionally faster where area is smaller.
  const N = 160;
  if (pipeCache.r !== r) {
    let total = 0;
    const areas: number[] = [];
    for (let i = 0; i < N; i++) {
      const a = pipeRadius(((i + 0.5) * 20) / N, r) ** 2;
      areas.push(a);
      total += a;
    }
    pipeCache = { r, total, areas };
  }
  const { total, areas } = pipeCache;
  let target = (((phase % 1) + 1) % 1) * total,
    index = 0;
  while (index < N - 1 && target > areas[index]) target -= areas[index++];
  const x = ((index + target / areas[index]) * 20) / N;
  return [x, 5 + lane * pipeRadius(x, r)];
}

export function pipePhaseRate(r: number, inlet: number) {
  pipeParticle(0, 0, r);
  return (4 * inlet) / ((pipeCache.total * 20) / 160);
}
