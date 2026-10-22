import { test } from "node:test";
import assert from "node:assert/strict";
import { Engine } from "../simulation/Engine";
import {
  collision,
  frictionAcceleration,
  g,
  trackHeight,
  type Model,
} from "../simulation/model";
import uniform from "../experiments/mechanics/01";
import accelerated from "../experiments/mechanics/02";
import fall from "../experiments/mechanics/03";
import projectile from "../experiments/mechanics/04";
import force from "../experiments/mechanics/05";
import incline from "../experiments/mechanics/06";
import carts from "../experiments/mechanics/07";
import energy from "../experiments/mechanics/08";
import pendulum from "../experiments/mechanics/09";
import spring from "../experiments/mechanics/10";
import pipe from "../experiments/hydrodynamics/11";
import tank from "../experiments/hydrodynamics/12";
import tunnel from "../experiments/aerodynamics/13";
import airfoil from "../experiments/aerodynamics/14";
import {
  bodyPolygon,
  inside,
  flowY,
  pipeParticle,
  pipeRadius,
} from "../rendering/geometry";
import { kk } from "../i18n/kk";
import { ru } from "../i18n/ru";
import { en } from "../i18n/en";
const close = (a: number, b: number, tol = 1e-8) =>
  assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
function run(m: Model, time: number, settings: Record<string, number> = {}) {
  const e = new Engine(m);
  for (const [k, v] of Object.entries(settings)) e.set(k, v);
  e.start();
  for (let n = 0; n < time / e.dt; n++) e.advance(e.dt);
  return e;
}
test("uniform motion matches analytical solution", () => {
  const e = run(uniform, 2);
  close(e.s.x, 3 + 2 * e.s.t);
});
test("accelerated motion matches analytical solution including reversal", () => {
  const e = run(accelerated, 2, { x: 10, v: 1, a: -2 });
  close(e.s.x, 10 + e.s.t - e.s.t ** 2);
  close(e.s.v, 1 - 2 * e.s.t);
  assert.ok(e.s.v < 0);
});
test("free fall impact time and ground boundary", () => {
  const e = run(fall, 4);
  close(e.s.t, Math.sqrt(12 / g), e.dt + 0.00001);
  close(e.s.y, 0);
  assert.ok(e.s.ended);
});
test("elastic collision conserves momentum and kinetic energy", () => {
  for (const m1 of [0.5, 2, 8])
    for (const m2 of [0.5, 3, 8]) {
      const [a, b] = collision(m1, m2, 3, -2, true);
      close(m1 * a + m2 * b, m1 * 3 - m2 * 2);
      close(m1 * a * a + m2 * b * b, m1 * 9 + m2 * 4);
      assert.ok(a <= b);
    }
});
test("inelastic collision conserves momentum and joins carts", () => {
  const e = run(carts, 3, { mode: 1 });
  close(e.s.v, e.s.v2);
  close(e.s.x2 - e.s.x, 1.2);
  close(e.p.m * e.s.v + e.p.m2 * e.s.v2, 2);
  assert.ok(e.s.joined);
});
test("elastic carts separate after collision", () => {
  const e = run(carts, 4);
  assert.ok(e.s.x2 - e.s.x > 1.2);
  close(e.s.v, -1);
  close(e.s.v2, 2);
});
test("track energy remains bounded over ten simulated minutes", () => {
  const e = new Engine(energy);
  const E = g * trackHeight(e.s.x);
  e.start();
  let maxError = 0;
  for (let n = 0; n < 72000; n++) {
    e.advance(e.dt);
    maxError = Math.max(maxError, Math.abs(0.5 * e.s.v ** 2 + g * e.s.y - E));
    assert.ok(e.s.x > 2.9 && e.s.x < 17.1);
  }
  assert.ok(maxError / E < 0.0001, `relative error ${maxError / E}`);
  assert.ok(e.s.trail.length <= 240 && e.s.history.length <= 240);
});
test("nonlinear pendulum energy stable for ten minutes", () => {
  const e = new Engine(pendulum);
  e.set("angle", 80);
  const E = g * e.p.L * (1 - Math.cos(e.s.theta));
  e.start();
  for (let n = 0; n < 72000; n++) e.advance(e.dt);
  const result =
    0.5 * (e.p.L * e.s.omega) ** 2 + g * e.p.L * (1 - Math.cos(e.s.theta));
  assert.ok(Math.abs(result - E) / E < 0.001);
});
test("spring energy stable for ten minutes", () => {
  const e = run(spring, 600);
  close(
    0.5 * e.p.m * e.s.v ** 2 + 0.5 * e.p.k * (e.s.x - 10) ** 2,
    0.5 * e.p.k * e.p.extension ** 2,
    1e-9,
  );
});
test("static friction does not accelerate a resting body", () => {
  const e = run(incline, 30, { angle: 10, mu: 0.9 });
  close(e.s.v, 0);
  close(e.s.x, 5);
  for (const v of [-0.001, 0.001]) {
    const a = frictionAcceleration(v, 0, 0.8, 1 / 120);
    assert.ok(Math.abs(v + a / 120) < 1e-9);
  }
});
test("pause freezes time, resume has no hidden time jump", () => {
  const e = new Engine(uniform);
  e.start();
  e.frame(0);
  e.frame(100);
  e.pause();
  const t = e.s.t;
  e.frame(100000);
  close(e.s.t, t);
  e.start();
  e.frame(200000);
  close(e.s.t, t);
  e.frame(200016);
  assert.ok(e.s.t < t + 0.02);
});
test("reset clears bodies, time, graph, trajectory and collision state", () => {
  const e = run(carts, 3, { mode: 1 });
  e.reset();
  assert.deepEqual(e.s, carts.init(e.p));
  assert.equal(e.running, false);
  assert.equal(e.accumulator, 0);
  assert.equal(e.last, null);
});
test("all fourteen models remain finite with their default settings", () => {
  for (const model of [
    uniform,
    accelerated,
    fall,
    projectile,
    force,
    incline,
    carts,
    energy,
    pendulum,
    spring,
    pipe,
    tank,
    tunnel,
    airfoil,
  ]) {
    const e = run(model, 5);
    for (const value of Object.values(e.s))
      if (typeof value === "number") assert.ok(Number.isFinite(value));
  }
});
test("tank drains, stops at a dry hole and ignores density for speed", () => {
  const a = run(tank, 10, { fluid: 0 }),
    b = run(tank, 10, { fluid: 2 });
  assert.ok(a.s.level < 7);
  close(a.s.level, b.s.level);
  const dry = run(tank, 10, { level: 2, hole: 5 });
  close(dry.s.level, 2);
  close(dry.s.v, 0);
});
test("pipe particles stay inside walls at all throat widths", () => {
  for (const r of [0.55, 1, 1.8])
    for (let n = 0; n < 300; n++) {
      const [x, y] = pipeParticle(n / 300, ((n % 17) / 17 - 0.5) * 1.7, r);
      assert.ok(Math.abs(y - 5) < pipeRadius(x, r));
    }
});
test("air particles and sampled streamline segments avoid every solid shape", () => {
  for (const id of [13, 14])
    for (const shape of [0, 1, 2, 3])
      for (const angle of [-30, 0, 30, 45]) {
        const p = { shape, angle, x: 9, h: 5, flow: 8 };
        const poly = bodyPolygon(id, p);
        for (let lane = 0.4; lane < 10; lane += 0.6)
          for (let x = 0; x < 20; x += 0.08) {
            const y = flowY(x, lane, id, p, 1);
            assert.equal(inside([x, y], poly), false);
          }
      }
});
test("parameter bounds reject NaN and unsafe mass values", () => {
  const e = new Engine(force);
  e.set("m", 0);
  assert.equal(e.p.m, 0.5);
  e.set("m", NaN);
  assert.equal(e.p.m, 0.5);
});
test("all interface dictionaries contain the same translated keys", () => {
  assert.deepEqual(Object.keys(kk).sort(), Object.keys(ru).sort());
  assert.deepEqual(Object.keys(kk).sort(), Object.keys(en).sort());
  for (const d of [kk, ru, en])
    for (const value of Object.values(d)) assert.ok(value.trim().length > 0);
});
test("air streamlines are continuous across obstacle envelope transitions", () => {
  for (const id of [13, 14])
    for (const shape of [0, 1, 2, 3]) {
      const p = { shape, angle: 20, x: 9, h: 5, flow: 8 };
      for (const lane of [4.4, 5, 5.6]) {
        let prev = flowY(0, lane, id, p);
        for (let x = 0.04; x <= 20; x += 0.04) {
          const y = flowY(x, lane, id, p);
          assert.ok(Math.abs(y - prev) < 0.1);
          prev = y;
        }
      }
    }
});
test("natural completion clears the frame accumulator and freezes state", () => {
  const e = new Engine(fall);
  e.start();
  for (let ms = 0; ms < 3000; ms += 16) e.frame(ms);
  assert.ok(e.s.ended);
  assert.equal(e.running, false);
  assert.equal(e.accumulator, 0);
  assert.equal(e.s.v, 0);
  const snapshot = JSON.stringify(e.s);
  e.frame(99999);
  assert.equal(JSON.stringify(e.s), snapshot);
});
