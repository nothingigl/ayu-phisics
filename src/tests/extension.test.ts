import { test } from "node:test";
import assert from "node:assert/strict";
import {
  solveCircuit,
  CircuitError,
  type Branch,
  type Wire,
} from "../experiments/electricity/solver";
import { preset } from "../experiments/electricity/presets";
import { CircuitSimulation } from "../experiments/electricity/runtime";
import { imageFor, clippedRay } from "../experiments/optics/model";
import {
  catalogueIds,
  normalizeRoute,
  normalizeLearning,
} from "../experiments/routes";
import { extensionDictionaries } from "../i18n/extension";
import { experiments } from "../experiments/catalog";
import m1 from "../experiments/mechanics/01";
import m2 from "../experiments/mechanics/02";
import m5 from "../experiments/mechanics/05";
import { Engine } from "../simulation/Engine";
const near = (a: number, b: number, tol = 1e-8) =>
  assert.ok(Math.abs(a - b) <= tol, a + " != " + b);
const simple = () => ({
  parts: [
    { id: "V", kind: "source", value: 6 },
    { id: "R", kind: "resistor", value: 1000 },
  ] as Branch[],
  wires: [
    { id: "a", a: "V:a", b: "R:a" },
    { id: "b", a: "V:b", b: "R:b" },
  ] as Wire[],
});
test("electric graph: one resistor follows Ohm law and KCL, independent of positions", () => {
  const c = simple(),
    r = solveCircuit(c.parts, c.wires);
  near(r.current.R, 0.006);
  near(r.voltage.R, 6);
  Object.values(r.nodeBalance).forEach((v) => near(v, 0));
  near(
    solveCircuit(
      c.parts.map((b) => ({ ...b, x: 37 })),
      c.wires,
    ).current.R,
    0.006,
  );
});
test("series and parallel circuits have correct equivalent resistance and branch voltages", () => {
  for (const mode of [1, 2]) {
    const c = preset(mode),
      r = solveCircuit(c.parts, c.wires);
    near(-r.current.V, mode === 1 ? 0.002 : 0.009);
    if (mode === 1) {
      near(r.current.R1, r.current.R2);
      near(r.voltage.R1 + r.voltage.R2, 6);
    } else {
      near(r.voltage.R1, 6);
      near(r.voltage.R2, 6);
      near(r.current.R1 + r.current.R2, -r.current.V);
    }
  }
});
test("instruments have finite loading and signed readings", () => {
  const c = simple();
  c.parts.push({ id: "A", kind: "ammeter", value: 1 });
  c.wires[1] = { id: "b", a: "R:b", b: "A:a" };
  c.wires.push({ id: "c", a: "A:b", b: "V:b" });
  let r = solveCircuit(c.parts, c.wires);
  near(r.current.A, 6 / 1000.01);
  c.parts.push({ id: "M", kind: "voltmeter", value: 1 });
  c.wires.push(
    { id: "m1", a: "M:a", b: "R:b" },
    { id: "m2", a: "M:b", b: "R:a" },
  );
  r = solveCircuit(c.parts, c.wires);
  assert.ok(r.voltage.M < 0);
  assert.ok(-r.current.V > 6 / 1000.01);
  near(r.current.M, r.voltage.M / 1e7);
});
test("open circuits and unpowered disconnected islands have zero current", () => {
  const c = preset(0);
  c.parts.find((b) => b.kind === "switch")!.closed = false;
  near(solveCircuit(c.parts, c.wires).current.R1, 0);
  c.parts.push({
    id: "floating",
    kind: "resistor",
    value: 123,
    x: 0,
    y: 0,
    rotation: 0,
  });
  near(solveCircuit(c.parts, c.wires).current.floating, 0);
});
test("short circuits, inconsistent sources and invalid values return controlled errors", () => {
  const c = simple();
  assert.throws(
    () =>
      solveCircuit(c.parts, [...c.wires, { id: "short", a: "V:a", b: "V:b" }]),
    (e: unknown) => e instanceof CircuitError && e.code === "shortCircuit",
  );
  c.parts.push({ id: "V2", kind: "source", value: 3 });
  assert.throws(
    () =>
      solveCircuit(c.parts, [
        ...c.wires,
        { id: "s1", a: "V2:a", b: "V:a" },
        { id: "s2", a: "V2:b", b: "V:b" },
      ]),
    CircuitError,
  );
  assert.throws(
    () => solveCircuit([{ id: "R", kind: "resistor", value: NaN }], []),
    CircuitError,
  );
});
test("RC charging and discharging match analytic time constant, charge and pause preserve state", () => {
  for (const mode of [3, 4]) {
    const sim = new CircuitSimulation(preset(mode));
    sim.engine.start();
    for (let i = 0; i < 120; i++) sim.engine.advance(1 / 120);
    const expected = mode === 3 ? 6 * (1 - Math.exp(-1)) : 6 * Math.exp(-1);
    near(sim.voltage.C, expected, 0.011);
    near(sim.engine.s.t, 1);
    sim.engine.pause();
    const before = JSON.stringify({
      v: sim.voltage,
      t: sim.engine.s.t,
      h: sim.history,
    });
    sim.engine.frame(99999);
    sim.engine.advance(100);
    assert.equal(
      JSON.stringify({ v: sim.voltage, t: sim.engine.s.t, h: sim.history }),
      before,
    );
    sim.engine.start();
    sim.engine.frame(200000);
    near(sim.engine.s.t, 1);
    sim.reset();
    assert.equal(sim.engine.s.t, 0);
    assert.equal(sim.history.length, 0);
    near(sim.voltage.C, mode === 3 ? 0 : 6);
  }
});
test("backward Euler remains finite for stiff RC and bounded plot history", () => {
  const c = preset(3);
  c.parts.find((p) => p.id === "C")!.value = 1e-6;
  const sim = new CircuitSimulation(c);
  sim.engine.start();
  for (let i = 0; i < 10000; i++) sim.engine.advance(1 / 120);
  assert.ok(Number.isFinite(sim.voltage.C));
  near(sim.voltage.C, 6, 1e-6);
  assert.ok(sim.history.length <= 240);
});
test("concave mirror and converging lens at 2F have equal-size inverted real images", () => {
  const r = imageFor(0.2, 0.4);
  near(r.di!, 0.4);
  near(r.m!, -1);
  assert.equal(r.real, true);
});
test("convex mirror and diverging lens form upright smaller virtual images", () => {
  for (const d of [0.05, 0.2, 1]) {
    const r = imageFor(-0.2, d);
    assert.ok(r.di! < 0 && r.m! > 0 && r.m! < 1);
    assert.equal(r.real, false);
  }
});
test("converging lens inside F is virtual; focus singularity has no infinite coordinates", () => {
  assert.ok(imageFor(0.2, 0.1).di! < 0);
  for (const d of [0.2, 0.2 + 1e-9]) {
    const r = imageFor(0.2, d);
    assert.equal(r.di, null);
    assert.equal(r.m, null);
  }
  for (const d of [0.199999, 0.200001]) {
    const r = imageFor(0.2, d);
    assert.ok(Number.isFinite(r.di));
    const ray = clippedRay([0, 0.12], [1, -0.12 / 0.2], [-1.1, 1.1, -0.6, 0.6]);
    assert.ok(ray!.flat().every(Number.isFinite));
  }
});
test("18 canonical cards, old routes and saved favourites migrate without duplicates", () => {
  assert.equal(experiments.length, 18);
  assert.equal(new Set(catalogueIds).size, 18);
  assert.equal(
    normalizeRoute("/experiment/2"),
    "/experiment/1?mode=accelerated",
  );
  assert.equal(normalizeRoute("/experiment/5"), "/experiment/1?mode=force");
  assert.equal(normalizeRoute("/experiment/14"), "/experiment/13?mode=wing");
  assert.equal(normalizeRoute("/experiment/16"), "/experiment/15");
  assert.deepEqual(normalizeLearning({favorites: [15,16], last:16}), {favorites:[15],last:15,lastMode:undefined});
  assert.ok(!experiments.some(e => Number(e.id) === 16));
  assert.deepEqual(
    normalizeLearning({ favorites: [1, 2, 5, 13, 14, 999], last: 14 }),
    { favorites: [1, 13], last: 13, lastMode: "wing" },
  );
});
test("three motion modes reset cleanly and live force/acceleration preserves past history", () => {
  for (const model of [m1, m2, m5]) {
    const e = new Engine(model);
    e.start();
    for (let i = 0; i < 24; i++) e.advance(1 / 120);
    assert.ok(e.s.x !== e.p.x);
    const history = JSON.stringify(e.s.history);
    e.set(model.id === 2 ? "a" : "f", -1);
    assert.equal(JSON.stringify(e.s.history), history);
    e.reset();
    near(e.s.t, 0);
    assert.equal(e.s.history.length, 0);
  }
  const e = new Engine(m5);
  e.set("v", -2);
  e.start();
  e.advance(0.1);
  near(e.s.v, -2 + (0.1 * e.p.f) / e.p.m);
});
test("new educational content and common controls have matching full translations", () => {
  for (const d of Object.values(extensionDictionaries)) {
    assert.deepEqual(
      Object.keys(d.common),
      Object.keys(extensionDictionaries.kk.common),
    );
    assert.ok(Object.values(d.common).every((v) => v.trim()));
    for (const id of [15, 17, 18, 19, 20, 21, 22] as const) {
      const e = d.experiments[id];
      assert.equal(e.applications.length, 3);
      for (const v of [
        e.title,
        e.goal,
        e.guide,
        e.explanation,
        ...e.applications.flatMap((a) => [a.title, a.text]),
      ])
        assert.ok(v.trim().length > 0);
    }
  }
});

test("a charged capacitor directly shorted by an ideal wire reports an unsupported impulse", () => {
  assert.throws(
    () =>
      solveCircuit(
        [{ id: "C", kind: "capacitor", value: 0.001, initial: 6 }],
        [{ id: "w", a: "C:a", b: "C:b" }],
      ),
    (e: unknown) => e instanceof CircuitError && e.code === "shortCircuit",
  );
});
