import { Engine } from "../../simulation/Engine";
import { base } from "../../simulation/model";
import { solveCircuit, type Solution } from "./solver";
import type { Circuit } from "./presets";
export class CircuitSimulation {
  engine: Engine;
  voltage: Record<string, number> = {};
  result: Solution | null = null;
  heat: Record<string, number> = {};
  history: [number, number][] = [];
  constructor(public circuit: Circuit) {
    this.engine = new Engine({
      id: 15,
      params: [],
      init: () => base({}),
      step: (_s, _p, dt) => {
        this.result = solveCircuit(
          this.circuit.parts,
          this.circuit.wires,
          this.voltage,
          dt,
        );
        this.voltage = { ...this.result.capacitor };
        for (const p of this.circuit.parts) if (["lamp","heater","rheostat"].includes(p.kind)) {
          this.heat[p.id] = (this.heat[p.id] ?? 0) + Math.max(0, this.result.voltage[p.id] * this.result.current[p.id]) * dt;
        }
        if (this.engine.sample + dt >= 0.08) {
          const c = this.circuit.parts.find((b) => b.kind === "capacitor");
          this.history.push([this.engine.s.t + dt, c ? this.voltage[c.id] : 0]);
          if (this.history.length > 240) this.history.shift();
        }
      },
      resize() {},
      dispose() {},
    });
    this.reset(circuit);
  }
  reset(circuit = this.circuit) {
    this.engine.reset();
    this.circuit = circuit;
    this.voltage = Object.fromEntries(
      circuit.parts
        .filter((b) => b.kind === "capacitor")
        .map((b) => [b.id, b.initial ?? 0]),
    );
    this.result = null;
    this.history = [];
    this.heat = {};
  }
}
