export type OpticalResult = {
  di: number | null;
  m: number | null;
  real: boolean;
  infinite: boolean;
};
export function imageFor(f: number, d: number): OpticalResult {
  if (
    !Number.isFinite(f) ||
    !Number.isFinite(d) ||
    Math.abs(f) < 1e-6 ||
    d <= 0
  )
    throw Error("invalid optics parameter");
  if (Math.abs(d - f) <= 1e-7 * Math.max(1, Math.abs(f)))
    return { di: null, m: null, real: false, infinite: true };
  const di = (f * d) / (d - f);
  return { di, m: -di / d, real: di > 0, infinite: false };
}
export type Point = [number, number];
// Infinite ray/line clipped to a finite viewport; never clamp an image to the border.
export function clippedRay(
  p: Point,
  v: Point,
  bounds: [number, number, number, number],
  extension = false,
): [Point, Point] | null {
  let lo = extension ? -1e6 : 0,
    hi = 1e6;
  for (let j = 0; j < 2; j++) {
    const min = bounds[j * 2],
      max = bounds[j * 2 + 1];
    if (Math.abs(v[j]) < 1e-12) {
      if (p[j] < min || p[j] > max) return null;
      continue;
    }
    let a = (min - p[j]) / v[j],
      b = (max - p[j]) / v[j];
    if (a > b) [a, b] = [b, a];
    lo = Math.max(lo, a);
    hi = Math.min(hi, b);
  }
  if (lo > hi) return null;
  return [
    [p[0] + lo * v[0], p[1] + lo * v[1]],
    [p[0] + hi * v[0], p[1] + hi * v[1]],
  ];
}
