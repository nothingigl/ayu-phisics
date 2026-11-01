import {Workspace,ControlsPanel} from "../../components/Workspace";
import {useCompact} from "../../i18n/compact";
import {lampState} from "../../rendering/lamp";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../../i18n";
import { useExtension } from "../../i18n/extension";
import { StudyShell, NumberControl, Plot } from "../../components/StudyShell";
import { Board, terminalPoint, type BoardHandle } from "./Board";
import { preset, type Circuit, type Part } from "./presets";
import { CircuitSimulation } from "./runtime";
import { CircuitError, terminals, type Kind } from "./solver";
export default function CircuitLab() {
  const c=useCompact();
  const [zoom,setZoom]=useState<number|null>(null);
  const { t } = useI18n(),
    { common: m } = useExtension();
  const [circuit, setCircuit] = useState<Circuit>(() => preset(0)),
    [chosen, setChosen] = useState(0),
    [selected, setSelected] = useState<string | null>("R1"),
    [adding, setAdding] = useState<Kind | null>(null),
    [placing, setPlacing] = useState(false),
    [pending, setPending] = useState<string | null>(null),
    [from, setFrom] = useState(""),
    [to, setTo] = useState(""),
    [error, setError] = useState<string | null>(null),
    [, render] = useState(0);
  const runtime = useRef<CircuitSimulation | null>(null);
  if (!runtime.current) runtime.current = new CircuitSimulation(circuit);
  const sim = runtime.current,
    board = useRef<BoardHandle>(null),
    viewport = useRef<HTMLDivElement>(null),
    counter = useRef(1);
  const refresh = () => render((v) => v + 1),
    pause = () => {
      sim.engine.pause();
      refresh();
    };
  useEffect(() => {
    let lastSolution = sim.result;
    let frame = 0,
      active = true,
      lastPaint = 0,
      lastUi = 0;
    const tick = (now: number) => {
      if (!active) return;
      try {
        sim.engine.frame(now);
      } catch (e) {
        sim.engine.pause();
        setError(e instanceof CircuitError ? e.code : "invalidCircuit");
      }
      if (
        now - lastPaint >= 33 &&
        (sim.engine.running || sim.result !== lastSolution)
      ) {
        board.current?.draw(sim.engine.s.t, sim.result);
        lastPaint = now;
        lastSolution = sim.result;
      }
      if (sim.engine.running && now - lastUi >= 125) {
        refresh();
        lastUi = now;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const hidden = () => {
      if (document.hidden) {
        sim.engine.pause();
        refresh();
      }
    };
    document.addEventListener("visibilitychange", hidden);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", hidden);
      sim.engine.dispose();
    };
  }, [sim]);
  const edit = (next: Circuit) => {
    sim.reset(next);
    setCircuit(next);
    board.current?.draw(0,null);
    setError(null);
    setPending(null);
    setFrom("");
    setTo("");
    refresh();
  };
  const move = (id: string, x: number, y: number) => {
    sim.engine.pause();
    const next = {
      ...sim.circuit,
      parts: sim.circuit.parts.map((p) =>
        p.id === id
          ? {
              ...p,
              x: Math.round(Math.max(70, Math.min(650, x))*10)/10,
              y: Math.round(Math.max(70, Math.min(450, y))*10)/10,
            }
          : p,
      ),
    };
    sim.circuit = next;
    setCircuit(next);
  };
  const connect = (a: string, b: string) => {
    if (
      !a ||
      !b ||
      a === b ||
      circuit.wires.some(
        (w) => (w.a === a && w.b === b) || (w.a === b && w.b === a),
      )
    )
      return;
    if (circuit.wires.length >= 48) {
      setError("tooLarge");
      return;
    }
    edit({
      ...circuit,
      wires: [...circuit.wires, { id: "wire" + counter.current++, a, b }],
    });
  };
  const addAt = (x: number, y: number) => {
    if (!adding) return;
    if (circuit.parts.length >= 24) {
      setError("tooLarge");
      return;
    }
    const id = "E" + counter.current++;
    const p: Part = {
      id,
      kind: adding,
      x: Math.max(70, Math.min(650, x)),
      y: Math.max(70, Math.min(450, y)),
      rotation: 0,
      value: adding === "source" ? 6 : adding === "capacitor" ? 0.001 : ["lamp", "rheostat", "heater"].includes(adding) ? 12 : 1000,
      initial: 0,
      closed: true,
    };
    edit({ ...circuit, parts: [...circuit.parts, p] });
    setSelected(id);
    setAdding(null);
  };
  const part = circuit.parts.find((p) => p.id === selected),
    wire = circuit.wires.find((w) => w.id === selected),
    ends = circuit.parts.flatMap((p) => terminals(p.id));
  const parameter = (
    key: "value" | "initial" | "closed",
    value: number | boolean,
  ) =>
    edit({
      ...circuit,
      parts: circuit.parts.map((p) =>
        p.id === selected ? { ...p, [key]: value } : p,
      ),
    });
  const result = sim.result;
  return (
    <StudyShell id={15} compactInfo formula="ΣI = 0; ΣU = 0; I = U/R; q = CU; I = C·dU/dt" notes={<><p>{m.topologyReset}</p><p>{m.loadModel} {m.lampIndicatorNote}</p><p>{m.boardHint}</p><p>{m.currentNote}</p></>}>
      <Workspace className="science-grid circuit-workspace">
        <section className="scene-panel circuit-scene">
          <div className={"board-viewport"+(zoom===null?" is-fit":"")} ref={viewport}>
            <Board
              ref={board}
              zoom={zoom}
              circuit={circuit}
              selected={selected}
              pending={pending}
              onPause={pause}
              onSelect={(id) => {
                setSelected(id);
                setPlacing(false);
              }}
              onMove={move}
              onTerminal={(term) => {
                if (pending) {
                  connect(pending, term);
                  setPending(null);
                } else setPending(term);
              }}
              onPlace={(x, y) => {
                if (adding) addAt(x, y);
                else if (placing && selected) {
                  move(selected, x, y);
                  setPlacing(false);
                } else {
                  const hit = circuit.wires.find((w) => {
                    const a = terminalPoint(
                        circuit.parts.find((p) => w.a.startsWith(p.id + ":"))!,
                        w.a,
                      ),
                      b = terminalPoint(
                        circuit.parts.find((p) => w.b.startsWith(p.id + ":"))!,
                        w.b,
                      );
                    const horizontal =
                      Math.abs(y - a[1]) <= 22 &&
                      x >= Math.min(a[0], b[0]) - 22 &&
                      x <= Math.max(a[0], b[0]) + 22;
                    const vertical =
                      Math.abs(x - b[0]) <= 22 &&
                      y >= Math.min(a[1], b[1]) - 22 &&
                      y <= Math.max(a[1], b[1]) + 22;
                    return horizontal || vertical;
                  });
                  if (hit) setSelected(hit.id);
                }
              }}
            />
          </div>
      <div className="science-toolbar circuit-transport">

        <button
          className="primary"
          disabled={!circuit.parts.length}
          onClick={() => {
            if (sim.engine.running) pause();
            else {
              setError(null);
              sim.engine.start();
              refresh();
            }
          }}
        >
          {sim.engine.running ? t.pause : t.start}
        </button>
        <button
          onClick={() => {
            sim.reset();
            setError(null);
            refresh();
          }}
        >
          {t.reset}
        </button>
        <button
          onClick={() => {
            edit({ parts: [], wires: [] });
            setSelected(null);
            setAdding(null);
          }}
        >
          {m.clear}
        </button>
        <span className="timer">t = {sim.engine.s.t.toFixed(2)} s</span>
      </div>
      {error && (
        <p role="alert" className="notice">
          {m[error as "invalidCircuit"] || m.invalidCircuit}
        </p>
      )}
          <div className="science-toolbar board-navigation">
            <button aria-label={c.zoomOut} onClick={()=>setZoom(Math.max(.4,(board.current?.scale()??1)*.8))}>−</button>
            <button aria-label={c.zoomIn} onClick={()=>setZoom(Math.min(2,(board.current?.scale()??1)*1.25))}>+</button>
            <button
              aria-label={m.viewReset + " ←"}
              onClick={() =>
                (viewport.current!.scrollLeft = Math.max(
                  0,
                  viewport.current!.scrollLeft - 200,
                ))
              }
            >
              ←
            </button>
            <button
              onClick={() => {setZoom(null);viewport.current!.scrollTo({ left: 0, top: 0 });}}
            >
              {c.fitScene}
            </button>
            <button
              aria-label={m.viewReset + " →"}
              onClick={() => (viewport.current!.scrollLeft += 200)}
            >
              →
            </button>
          </div>

        </section>
        <div className="circuit-dashboard">
        <ControlsPanel className="circuit-controls">
          <div className="workspace-setup">
        <label>
          {m.preset}
          <select
            aria-label={m.preset}
            value={chosen}
            onChange={(e) => {
              const n = +e.target.value;
              setChosen(n);
              edit(preset(n));
              setSelected("R1");
              setAdding(null);
            }}
          >
            {[m.simple, m.series, m.parallel, m.charge, m.discharge, m.lampPreset, m.heaterPreset].map(
              (label, i) => (
                <option key={i} value={i}>
                  {label}
                </option>
              ),
            )}
          </select>
        </label>      <p className="compact-hint">↺ {c.resetHint}</p>
      <div className="component-palette" role="group" aria-label={m.add}>
        {(
          [
            "source",
            "resistor",
            "capacitor",
            "switch",
            "ammeter",
            "voltmeter",
            "lamp",
            "rheostat",
            "heater",
          ] as Kind[]
        ).map((kind) => (
          <button
            key={kind}
            aria-pressed={adding === kind}
            onClick={() => {
              pause();
              setAdding(kind);
              setPlacing(false);
            }}
          >
            + {m[kind]}
          </button>
        ))}
        <button disabled={!adding} onClick={() => addAt(360, 260)}>
          {m.add}
        </button>
      </div>
      <p>
        {adding
          ? m[adding] + " · " + m.moveHint
          : placing
            ? m.moveHint
            : ""}
      </p>
          </div>

          <label>
            {m.selected}
            <select
              aria-label={m.selected}
              value={selected ?? ""}
              onChange={(e) => setSelected(e.target.value || null)}
            >
              <option value="">{m.none}</option>
              {circuit.parts.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.id} · {m[p.kind]}
                </option>
              ))}
              {circuit.wires.map((w) => (
                <option key={w.id} value={w.id}>
                  {m.wire} {w.a} → {w.b}
                </option>
              ))}
            </select>
          </label>
          <div className="science-toolbar">
            <button
              disabled={!part}
              onClick={() => {
                pause();
                setPlacing(true);
                setAdding(null);
              }}
            >
              {m.place}
            </button>
            <button
              disabled={!part}
              onClick={() => {
                pause();
                const next = {
                  ...circuit,
                  parts: circuit.parts.map((p) =>
                    p.id === selected
                      ? { ...p, rotation: (p.rotation + 90) % 360 }
                      : p,
                  ),
                };
                sim.circuit = next;
                setCircuit(next);
              }}
            >
              {m.rotate}
            </button>
            <button
              disabled={!part && !wire}
              onClick={() => {
                edit({
                  parts: circuit.parts.filter((p) => p.id !== selected),
                  wires: circuit.wires.filter(
                    (w) =>
                      w.id !== selected &&
                      !w.a.startsWith(selected + ":") &&
                      !w.b.startsWith(selected + ":"),
                  ),
                });
                setSelected(null);
              }}
            >
              {m.remove}
            </button>
          </div>
          {part && (
            <div className="circuit-parameters">
              {["source", "resistor", "capacitor", "lamp", "rheostat", "heater"].includes(part.kind) && (
                <NumberControl
                  label={m.value}
                  value={part.value}
                  min={
                    part.kind === "source"
                      ? -24
                      : part.kind === "capacitor"
                        ? 1e-6
                        : 1
                  }
                  max={
                    part.kind === "source"
                      ? 24
                      : part.kind === "capacitor"
                        ? 0.01
                        : 1e6
                  }
                  step={part.kind === "capacitor" ? 0.0001 : 1}
                  unit={
                    part.kind === "source"
                      ? "V"
                      : part.kind === "capacitor"
                        ? "F"
                        : "Ω"
                  }
                  onChange={(v) => parameter("value", v)}
                />
              )}
              <NumberControl
                label={m.xPosition}
                value={part.x}
                min={70}
                max={650}
                onChange={(v) => move(part.id, v, part.y)}
              />
              <NumberControl
                label={m.yPosition}
                value={part.y}
                min={70}
                max={450}
                onChange={(v) => move(part.id, part.x, v)}
              />
              {part.kind === "capacitor" && (
                <NumberControl
                  label={m.initialU}
                  value={part.initial ?? 0}
                  min={-24}
                  max={24}
                  unit="V"
                  onChange={(v) => parameter("initial", v)}
                />
              )}
              {part.kind === "switch" && (
                <label className="check-control">
                  <input
                    type="checkbox"
                    checked={part.closed}
                    onChange={(e) => parameter("closed", e.target.checked)}
                  />
                  {m.closed}
                </label>
              )}
            </div>
          )}
          <label>
            {m.from}
            <select
              aria-label={m.from}
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            >
              <option value="">{m.none}</option>
              {ends.map((end) => (
                <option key={end}>{end}</option>
              ))}
            </select>
          </label>
          <label>
            {m.to}
            <select
              aria-label={m.to}
              value={to}
              onChange={(e) => setTo(e.target.value)}
            >
              <option value="">{m.none}</option>
              {ends.map((end) => (
                <option key={end}>{end}</option>
              ))}
            </select>
          </label>
          <button
            disabled={!from || !to || from === to}
            onClick={() => connect(from, to)}
          >
            {m.connect}
          </button>
        </ControlsPanel>
      <aside className="circuit-indicators" aria-labelledby="circuit-indicators-title">
        <h2 id="circuit-indicators-title">{c.indicators}</h2>
        <div className="reading-grid">
          {circuit.parts
            .filter(
              (p) =>
                ["ammeter", "voltmeter", "capacitor", "lamp", "rheostat", "heater"].includes(p.kind) ||
                p.id === selected,
            )
            .map((p) => (
              <div className="reading" key={p.id}>
                <span>
                  {p.id} · {m[p.kind]}
                </span>
                <strong>
                  {m.voltage}:{" "}
                  {p.kind === "capacitor"
                    ? (sim.voltage[p.id] ?? 0).toFixed(4)
                    : result
                      ? result.voltage[p.id].toFixed(4)
                      : "—"}{" "}
                  V
                </strong>
                <strong>
                  {m.current}:{" "}
                  {result ? result.current[p.id].toPrecision(4) : "—"} A
                </strong>
                {["lamp", "heater", "rheostat"].includes(p.kind) && <>
                  <strong>{m.power}: {result ? Math.max(0,result.voltage[p.id]*result.current[p.id]).toFixed(4) : "—"} W</strong>
                  <strong>{m.heatEnergy}: {(sim.heat[p.id] ?? 0).toFixed(4)} J</strong>
                  {p.kind === "lamp" && <span className={"lamp-status "+(lampState(result ? result.voltage[p.id]*result.current[p.id] : 0).on?"is-on":"is-off")} data-lamp-state={lampState(result ? result.voltage[p.id]*result.current[p.id] : 0).on?"on":"off"}>{lampState(result ? result.voltage[p.id]*result.current[p.id] : 0).on?"◉ "+m.lampOn:"○ "+m.lampOff}</span>}
                  {p.kind === "lamp" && <span>{m.brightness}: {result ? Math.round(100 * Math.min(1, Math.abs(result.voltage[p.id]*result.current[p.id])/3)) : 0}%</span>}
                </>}
                {p.kind === "capacitor" && (
                  <strong>
                    {m.chargeQ}:{" "}
                    {(p.value * (sim.voltage[p.id] ?? 0)).toPrecision(4)} C
                  </strong>
                )}
              </div>
            ))}
        </div>
      </aside>
        </div>
      </Workspace>
      {circuit.parts.some((p) => p.kind === "capacitor") && (
        <Plot
          label={
            (circuit.parts.find((p) => p.kind === "capacitor")?.id ?? "") +
            " · Uc(t)"
          }
          xLabel="t / s"
          unit="V"
          points={sim.history}
        />
      )}
    </StudyShell>
  );
}
