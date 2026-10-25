import { useMemo, useState } from "react";
import { useI18n } from "../../i18n";
import { useExtension } from "../../i18n/extension";
import { StudyShell, NumberControl, Plot } from "../../components/StudyShell";
import { Board } from "./Board";
import { preset } from "./presets";
import { solveCircuit } from "./solver";
export default function OhmLab() {
  const { t } = useI18n(),
    { common: m } = useExtension();
  const [mode, setMode] = useState(0),
    [voltage, setVoltage] = useState(6),
    [r1, setR1] = useState(1000),
    [r2, setR2] = useState(2000),
    [points, setPoints] = useState<[number, number][]>([]);
  const circuit = useMemo(() => {
    const c = preset(mode);
    if (mode === 0) {
      c.parts = c.parts.filter((p) => p.kind !== "switch");
      c.wires = [
        { id: "a", a: "V:a", b: "R1:a" },
        { id: "b", a: "R1:b", b: "V:b" },
      ];
    }
    c.parts = c.parts.map((p) => ({
      ...p,
      value:
        p.id === "V"
          ? voltage
          : p.id === "R1"
            ? r1
            : p.id === "R2"
              ? r2
              : p.value,
    }));
    return c;
  }, [mode, voltage, r1, r2]);
  const result = solveCircuit(circuit.parts, circuit.wires),
    I = -result.current.V,
    req = mode === 0 ? r1 : mode === 1 ? r1 + r2 : 1 / (1 / r1 + 1 / r2);
  const measure = (v = voltage) => {
    const c = {
        ...circuit,
        parts: circuit.parts.map((p) =>
          p.id === "V" ? { ...p, value: v } : p,
        ),
      },
      res = solveCircuit(c.parts, c.wires);
    setPoints((p) =>
      [...p, [v, -res.current.V] as [number, number]].slice(-80),
    );
  };
  return (
    <StudyShell
      id={16}
      formula="I = U/R; Rseries = R1 + R2; 1/Rparallel = 1/R1 + 1/R2; P = UI"
    >
      <div className="science-grid">
        <section>
          <div className="board-viewport">
            <Board
              readOnly
              circuit={circuit}
              selected={null}
              pending={null}
              onSelect={() => {}}
              onTerminal={() => {}}
              onPlace={() => {}}
              onMove={() => {}}
              onPause={() => {}}
            />
          </div>
          <div className="science-toolbar">
            <button className="primary" onClick={() => measure()}>
              {m.measure}
            </button>
            <button
              onClick={() => {
                const v = Math.min(24, voltage + 1);
                setVoltage(v);
                measure(v);
              }}
            >
              {m.stepMeasure}
            </button>
            <button
              onClick={() => {
                setVoltage(6);
                setR1(1000);
                setR2(2000);
                setMode(0);
                setPoints([]);
              }}
            >
              {t.reset}
            </button>
          </div>
          <p>{m.measurementHint}</p>
          <Plot label="I(U)" xLabel="U / V" unit="A" points={points} />
        </section>
        <aside className="controls-panel">
          <label>
            {m.mode}
            <select
              aria-label={m.mode}
              value={mode}
              onChange={(e) => {
                setMode(+e.target.value);
                setPoints([]);
              }}
            >
              {[m.one, m.series, m.parallel].map((label, i) => (
                <option key={i} value={i}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <NumberControl
            label={m.voltage}
            value={voltage}
            min={-24}
            max={24}
            step={0.5}
            unit="V"
            onChange={setVoltage}
          />
          <NumberControl
            label="R1"
            value={r1}
            min={1}
            max={100000}
            step={10}
            unit="Ω"
            onChange={(v) => {
              setR1(v);
              setPoints([]);
            }}
          />
          {mode > 0 && (
            <NumberControl
              label="R2"
              value={r2}
              min={1}
              max={100000}
              step={10}
              unit="Ω"
              onChange={(v) => {
                setR2(v);
                setPoints([]);
              }}
            />
          )}
        </aside>
      </div>
      <section className="readings">
        <h2>{t.measurements}</h2>
        <div className="reading-grid">
          {[
            [m.totalCurrent, I, "A"],
            [m.equivalent, req, "Ω"],
            [m.power, voltage * I, "W"],
            ...circuit.parts
              .filter((p) => p.kind === "resistor")
              .flatMap((p) => [
                [p.id + " · " + m.current, result.current[p.id], "A"],
                [p.id + " · " + m.voltage, result.voltage[p.id], "V"],
              ]),
          ].map(([key, v, u]) => (
            <div className="reading" key={key as string}>
              <span>{key}</span>
              <strong>
                {(v as number).toPrecision(5)} {u}
              </strong>
            </div>
          ))}
        </div>
      </section>
    </StudyShell>
  );
}
