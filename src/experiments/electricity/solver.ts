export type Kind =
  | "source"
  | "resistor"
  | "capacitor"
  | "switch"
  | "ammeter"
  | "voltmeter"
  | "lamp"
  | "rheostat"
  | "heater";
export interface Branch {
  id: string;
  kind: Kind;
  value: number;
  initial?: number;
  closed?: boolean;
}
export interface Wire {
  id: string;
  a: string;
  b: string;
}
export interface Solution {
  voltage: Record<string, number>;
  current: Record<string, number>;
  capacitor: Record<string, number>;
  wireCurrent: Record<string, number | null>;
  nodeBalance: Record<string, number>;
}
export type CircuitErrorCode =
  | "shortCircuit"
  | "singularCircuit"
  | "invalidCircuit"
  | "tooLarge";
export class CircuitError extends Error {
  constructor(public code: CircuitErrorCode) {
    super(code);
  }
}
export const terminals = (id: string) => [id + ":a", id + ":b"];
export const resistance = (b: Branch) =>
  b.kind === "ammeter"
    ? 0.01
    : b.kind === "voltmeter"
      ? 1e7
      : b.kind === "switch"
        ? b.closed
          ? 0.001
          : Infinity
        : b.value;
function linear(a: number[][], b: number[]) {
  const n = b.length;
  for (let k = 0; k < n; k++) {
    let p = k;
    for (let i = k + 1; i < n; i++)
      if (Math.abs(a[i][k]) > Math.abs(a[p][k])) p = i;
    if (Math.abs(a[p][k]) < 1e-12) throw new CircuitError("singularCircuit");
    [a[k], a[p]] = [a[p], a[k]];
    [b[k], b[p]] = [b[p], b[k]];
    for (let i = k + 1; i < n; i++) {
      const q = a[i][k] / a[k][k];
      for (let j = k; j < n; j++) a[i][j] -= q * a[k][j];
      b[i] -= q * b[k];
    }
  }
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i];
    for (let j = i + 1; j < n; j++) s -= a[i][j] * x[j];
    x[i] = s / a[i][i];
    if (!Number.isFinite(x[i])) throw new CircuitError("singularCircuit");
  }
  return x;
}
export function solveCircuit(
  branches: Branch[],
  wires: Wire[],
  previous: Record<string, number> = {},
  dt = 1 / 120,
): Solution {
  if (branches.length > 24 || wires.length > 48)
    throw new CircuitError("tooLarge");
  if (!Number.isFinite(dt) || dt <= 0) throw new CircuitError("invalidCircuit");
  const ids = new Set<string>(),
    ends = new Set<string>();
  for (const b of branches) {
    if (
      ids.has(b.id) ||
      !Number.isFinite(b.value) ||
      Math.abs(b.value) > 1e7 ||
      (["resistor", "lamp", "rheostat", "heater"].includes(b.kind) && b.value < 1) ||
      (b.kind === "capacitor" && (b.value < 1e-6 || b.value > 0.01)) ||
      (b.kind === "source" && Math.abs(b.value) > 24) ||
      !Number.isFinite(previous[b.id] ?? b.initial ?? 0)
    )
      throw new CircuitError("invalidCircuit");
    ids.add(b.id);
    terminals(b.id).forEach((t) => ends.add(t));
  }
  const parent = new Map([...ends].map((t) => [t, t]));
  const find = (t: string): string => {
    const p = parent.get(t);
    if (!p) throw new CircuitError("invalidCircuit");
    if (p === t) return p;
    const root = find(p);
    parent.set(t, root);
    return root;
  };
  const wireIds = new Set<string>();
  for (const w of wires) {
    if (!ends.has(w.a) || !ends.has(w.b) || wireIds.has(w.id))
      throw new CircuitError("invalidCircuit");
    wireIds.add(w.id);
    parent.set(find(w.a), find(w.b));
  }
  const nodes = [...new Set([...ends].map(find))];
  const adjacency = new Map(nodes.map((n) => [n, new Set<string>()]));
  const low = new Map(nodes.map((n) => [n, new Set<string>()]));
  for (const b of branches) {
    if (b.kind === "switch" && !b.closed) continue;
    const [a, z] = terminals(b.id).map(find);
    adjacency.get(a)!.add(z);
    adjacency.get(z)!.add(a);
    if (["switch", "ammeter"].includes(b.kind)) {
      low.get(a)!.add(z);
      low.get(z)!.add(a);
    }
  }
  for (const b of branches.filter((b) => b.kind === "source")) {
    const [a, z] = terminals(b.id).map(find);
    const seen = new Set<string>(),
      stack = [a];
    while (stack.length) {
      const n = stack.pop()!;
      if (seen.has(n)) continue;
      seen.add(n);
      stack.push(...low.get(n)!);
    }
    if (seen.has(z)) throw new CircuitError("shortCircuit");
  }
  for (const b of branches)
    if (
      b.kind === "capacitor" &&
      find(b.id + ":a") === find(b.id + ":b") &&
      Math.abs(previous[b.id] ?? b.initial ?? 0) > 1e-9
    )
      throw new CircuitError("shortCircuit");
  // One independent reference per connected island. Only voltage differences are physical.
  const refs = new Set<string>(),
    seen = new Set<string>();
  for (const n of nodes)
    if (!seen.has(n)) {
      refs.add(n);
      const todo = [n];
      while (todo.length) {
        const v = todo.pop()!;
        if (seen.has(v)) continue;
        seen.add(v);
        todo.push(...adjacency.get(v)!);
      }
    }
  const free = nodes.filter((n) => !refs.has(n)),
    index = new Map(free.map((n, i) => [n, i]));
  const sources = branches.filter((b) => b.kind === "source"),
    size = free.length + sources.length;
  const A = Array.from({ length: size }, () => Array(size).fill(0)),
    rhs = Array(size).fill(0);
  const add = (a: string, b: string, v: number) => {
    const i = index.get(a),
      j = index.get(b);
    if (i !== undefined && j !== undefined) A[i][j] += v;
  };
  const inject = (a: string, v: number) => {
    const i = index.get(a);
    if (i !== undefined) rhs[i] += v;
  };
  for (const b of branches) {
    const [a, z] = terminals(b.id).map(find);
    if (b.kind === "source") continue;
    const G = b.kind === "capacitor" ? b.value / dt : 1 / resistance(b);
    if (!Number.isFinite(G) || G < 0) throw new CircuitError("invalidCircuit");
    add(a, a, G);
    add(z, z, G);
    add(a, z, -G);
    add(z, a, -G);
    if (b.kind === "capacitor") {
      const I = G * (previous[b.id] ?? b.initial ?? 0);
      inject(a, I);
      inject(z, -I);
    }
  }
  sources.forEach((b, k) => {
    const row = free.length + k;
    const [a, z] = terminals(b.id).map(find);
    for (const [n, sign] of [
      [a, 1],
      [z, -1],
    ] as [string, number][]) {
      const i = index.get(n);
      if (i !== undefined) {
        A[i][row] += sign;
        A[row][i] += sign;
      }
    }
    rhs[row] = b.value;
  });
  const x = linear(A, rhs),
    potential = (t: string) => {
      const i = index.get(find(t));
      return i === undefined ? 0 : x[i];
    };
  const voltage: Record<string, number> = {},
    current: Record<string, number> = {},
    capacitor: Record<string, number> = {},
    nodeBalance = Object.fromEntries(nodes.map((n) => [n, 0])),
    injection = Object.fromEntries([...ends].map((t) => [t, 0]));
  branches.forEach((b) => {
    const [a, z] = terminals(b.id);
    const v = potential(a) - potential(z);
    voltage[b.id] = v;
    let i =
      b.kind === "source"
        ? x[free.length + sources.indexOf(b)]
        : b.kind === "capacitor"
          ? (b.value * (v - (previous[b.id] ?? b.initial ?? 0))) / dt
          : v / resistance(b);
    if (Math.abs(i) < 1e-12) i = 0;
    current[b.id] = i;
    if (b.kind === "capacitor") capacitor[b.id] = v;
    nodeBalance[find(a)] += i;
    nodeBalance[find(z)] -= i;
    injection[a] -= i;
    injection[z] += i;
  });
  // An ideal wire loop has no unique current split. Animate bridges only.
  const wireCurrent: Record<string, number | null> = {};
  for (const w of wires) {
    const visited = new Set<string>(),
      todo = [w.a];
    while (todo.length) {
      const v = todo.pop()!;
      if (visited.has(v)) continue;
      visited.add(v);
      for (const e of wires)
        if (e.id !== w.id) {
          if (e.a === v) todo.push(e.b);
          if (e.b === v) todo.push(e.a);
        }
    }
    wireCurrent[w.id] = visited.has(w.b)
      ? null
      : [...visited].reduce((sum, n) => sum + injection[n], 0);
  }
  return { voltage, current, capacitor, wireCurrent, nodeBalance };
}
