import type { Model, State, Values } from "./model";
export class Engine {
  model: Model;
  p: Values;
  s: State;
  running = false;
  accumulator = 0;
  last: number | null = null;
  sample = 0;
  readonly dt = 1 / 120;
  readonly maxSteps = 24;
  constructor(model: Model) {
    this.model = model;
    this.p = Object.fromEntries(model.params.map((p) => [p.key, p.value]));
    this.s = model.init(this.p);
  }
  pause() {
    this.running = false;
    this.last = null;
    this.accumulator = 0;
  }
  start() {
    if (this.s.ended) return;
    this.running = true;
    this.last = null;
  }
  reset() {
    this.pause();
    this.s = this.model.init(this.p);
    this.sample = 0;
  }
  set(key: string, value: number) {
    const def = this.model.params.find((x) => x.key === key);
    if (!def || !Number.isFinite(value)) return;
    this.p[key] = Math.max(def.min, Math.min(def.max, value));
    if (this.s.t === 0) this.s = this.model.init(this.p);
  }
  frame(now: number) {
    if (!this.running) {
      this.last = null;
      return;
    }
    if (this.last === null) {
      this.last = now;
      return;
    }
    this.accumulator += Math.min(0.1, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    let n = 0;
    while (this.accumulator >= this.dt && n++ < this.maxSteps && this.running) {
      this.accumulator -= this.dt;
      this.advance(this.dt);
    }
    if (n >= this.maxSteps) this.accumulator = 0;
  }
  advance(dt: number) {
    if (!this.running) return;
    this.model.step(this.s, this.p, dt);
    this.s.t += dt;
    this.sample += dt;
    if (this.sample >= 0.08) {
      this.sample = 0;
      this.s.trail.push([this.s.x, this.s.y]);
      if (this.s.trail.length > 240) this.s.trail.shift();
      this.s.history.push([
        this.s.t,
        (this.model.id === 2 || this.model.id === 5)
          ? this.s.v
          : this.model.id === 9
            ? (this.s.theta * 180) / Math.PI
            : this.model.id === 10
              ? this.s.x - 10
              : this.s.x,
      ]);
      if (this.s.history.length > 240) this.s.history.shift();
    }
    if (this.s.ended) this.pause();
  }
  dispose() {
    this.pause();
    this.model.dispose();
  }
}
