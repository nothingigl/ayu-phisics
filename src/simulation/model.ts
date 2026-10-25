import type { AirflowState } from "./airflow";
﻿import type { Dictionary } from "../i18n";
export type Values = Record<string, number>;
export type Param = {
  key: string;
  label: keyof Dictionary;
  min: number;
  max: number;
  step: number;
  value: number;
  unit: string;
  live?: boolean;
  options?: (keyof Dictionary)[];
};
export type State = {
  airflow?: AirflowState;
  t: number;
  x: number;
  y: number;
  v: number;
  vy: number;
  x2: number;
  v2: number;
  theta: number;
  omega: number;
  q: number;
  u: number;
  level: number;
  ended: boolean;
  joined: boolean;
  trail: [number, number][];
  history: [number, number][];
};
export type Model = {
  id: number;
  params: Param[];
  init: (p: Values) => State;
  step: (s: State, p: Values, dt: number) => void;
  dispose: () => void;
  resize: () => void;
};
export const g = 9.81;
export const clamp = (x: number, a: number, b: number) =>
  Number.isFinite(x) ? Math.max(a, Math.min(b, x)) : a;
export const parameter = (
  key: string,
  label: keyof Dictionary,
  min: number,
  max: number,
  step: number,
  value: number,
  unit = "",
  live = false,
): Param => ({ key, label, min, max, step, value, unit, live });
export const base = (p: Values): State => ({
  t: 0,
  x: p.x ?? 3,
  y: p.h ?? 2,
  v: p.v ?? 0,
  vy: 0,
  x2: p.x2 ?? 13,
  v2: p.v2 ?? -1,
  theta: ((p.angle ?? 35) * Math.PI) / 180,
  omega: 0,
  q: 0,
  u: 0,
  level: p.level ?? 7,
  ended: false,
  joined: false,
  trail: [],
  history: [],
});
export function collision(
  m1: number,
  m2: number,
  v1: number,
  v2: number,
  elastic: boolean,
) {
  const p = m1 * v1 + m2 * v2;
  return elastic
    ? [(p + m2 * (v2 - v1)) / (m1 + m2), (p + m1 * (v1 - v2)) / (m1 + m2)]
    : [p / (m1 + m2), p / (m1 + m2)];
}
export function frictionAcceleration(
  v: number,
  angle: number,
  mu: number,
  dt: number,
) {
  const drive = g * Math.sin(angle),
    normal = g * Math.cos(angle);
  if (Math.abs(v) < 1e-9 && Math.abs(drive) <= mu * normal) return 0;
  const sign = Math.abs(v) < 1e-9 ? Math.sign(drive) : Math.sign(v);
  let a = drive - sign * 0.8 * mu * normal;
  if (
    v &&
    Math.sign(v + a * dt) !== Math.sign(v) &&
    Math.abs(drive) <= mu * normal
  )
    a = -v / dt;
  return a;
}
export function pendulumStep(s: State, L: number, dt: number) {
  const a = (-g / L) * Math.sin(s.theta);
  s.theta += s.omega * dt + 0.5 * a * dt * dt;
  s.omega += 0.5 * (a - (g / L) * Math.sin(s.theta)) * dt;
}
export const trackHeight = (x: number) => 1 + 0.1 * (x - 10) ** 2;
export const arc = (x: number) => {
  const z = 0.2 * (x - 10);
  return (z * Math.sqrt(1 + z * z) + Math.asinh(z)) / 0.4;
};
export function trackX(q: number) {
  let x = 10 + q;
  for (let i = 0; i < 8; i++)
    x -= (arc(x) - q) / Math.sqrt(1 + 0.04 * (x - 10) ** 2);
  return x;
}
export function energyStep(s: State, dt: number) {
  const a = (q: number) => {
    const z = 0.2 * (trackX(q) - 10);
    return (-g * z) / Math.sqrt(1 + z * z);
  };
  const old = a(s.q);
  s.q += s.u * dt + 0.5 * old * dt * dt;
  s.u += 0.5 * (old + a(s.q)) * dt;
  s.x = trackX(s.q);
  s.y = trackHeight(s.x);
  s.v = s.u;
}
export function makeModel(
  id: number,
  params: Param[],
  step: Model["step"],
  initialize?: (s: State, p: Values) => void,
): Model {
  return {
    id,
    params,
    init(p) {
      const s = base(p);
      initialize?.(s, p);
      return s;
    },
    step(s, p, dt) {
      if (s.ended) return;
      step(s, p, dt);
      if (!Number.isFinite(s.x + s.y + s.v + s.theta + s.level))
        throw new Error("Invalid physics state");
    },
    resize() {},
    dispose() {},
  };
}
