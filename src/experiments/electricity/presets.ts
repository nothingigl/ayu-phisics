import type { Branch, Kind, Wire } from "./solver";
export interface Part extends Branch {
  x: number;
  y: number;
  rotation: number;
}
export interface Circuit {
  parts: Part[];
  wires: Wire[];
}
export function preset(mode: number): Circuit {
  const part = (
    id: string,
    kind: Kind,
    value: number,
    x: number,
    y: number,
    rotation = 0,
    initial = 0,
  ): Part => ({ id, kind, value, x, y, rotation, initial, closed: true });
  let parts: Part[], edges: [string, string][];
  if (mode === 5 || mode === 6) {
    parts = [part("V", "source", 6, 120, 260, 90), part("R1", "rheostat", 12, 340, 140), part(mode === 5 ? "L" : "H", mode === 5 ? "lamp" : "heater", mode === 5 ? 12 : 24, 550, 300, 90), part("S", "switch", 1, 340, 410)];
    edges = [["V:a","R1:a"],["R1:b",parts[2].id+":a"],[parts[2].id+":b","S:b"],["S:a","V:b"]];
  } else if (mode === 2) {
    parts = [
      part("V", "source", 6, 120, 260, 90),
      part("R1", "resistor", 1000, 340, 260, 90),
      part("R2", "resistor", 2000, 550, 260, 90),
    ];
    edges = [
      ["V:a", "R1:a"],
      ["R1:a", "R2:a"],
      ["V:b", "R1:b"],
      ["R1:b", "R2:b"],
    ];
  } else if (mode >= 3) {
    parts = [
      ...(mode === 3 ? [part("V", "source", 6, 120, 260, 90)] : []),
      part("R1", "resistor", 1000, 340, 140),
      part("C", "capacitor", 0.001, 550, 260, 90, mode === 4 ? 6 : 0),
      part("S", "switch", 1, 340, 400),
    ];
    edges =
      mode === 3
        ? [
            ["V:a", "R1:a"],
            ["R1:b", "C:a"],
            ["C:b", "S:b"],
            ["S:a", "V:b"],
          ]
        : [
            ["C:a", "R1:b"],
            ["R1:a", "S:a"],
            ["S:b", "C:b"],
          ];
  } else {
    parts = [
      part("V", "source", 6, 120, 260, 90),
      part("R1", "resistor", 1000, 340, 140),
      part(
        mode === 1 ? "R2" : "S",
        mode === 1 ? "resistor" : "switch",
        mode === 1 ? 2000 : 1,
        550,
        320,
        90,
      ),
    ];
    edges = [
      ["V:a", "R1:a"],
      ["R1:b", parts[2].id + ":a"],
      [parts[2].id + ":b", "V:b"],
    ];
  }
  return { parts, wires: edges.map(([a, b], i) => ({ id: "w" + i, a, b })) };
}
