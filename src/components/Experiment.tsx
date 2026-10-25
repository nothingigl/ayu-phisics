import { useExtension } from "../i18n/extension";
import { canonicalExperiment } from "../experiments/routes";
import { useTheme } from "../app/Theme";
import { Accordion } from "./Accordion";
import { FavoriteButton } from "./FavoriteButton";
import {
  shortTitles,
  summaries,
  relatedExperiments,
} from "../experiments/reading";
import { RealLifeApplications } from "./RealLifeApplications";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../i18n";
import {
  titles,
  descriptions,
  formulas,
  experiments,
  explanations,
  dragInstructions,
} from "../experiments/catalog";
import { loadModel } from "../experiments/load";
import { Engine } from "../simulation/Engine";
import { g, type Model, type State } from "../simulation/model";
import { Renderer, handles, type Handle } from "../rendering/Renderer";
export default function Experiment({
  id: canonicalId,
  route,
}: {
  id: number;
  route?: string;
}) {
  const { common: m } = useExtension();
  const mode = new URLSearchParams(route?.split("?")[1]).get("mode");
  const id =
    canonicalId === 1
      ? mode === "accelerated"
        ? 2
        : mode === "force"
          ? 5
          : 1
      : canonicalId === 13 && mode === "wing"
        ? 14
        : canonicalId;
  const { t } = useI18n();
  const [model, setModel] = useState<Model>();
  const [error, setError] = useState(false);
  useEffect(() => {
    let active = true;
    setModel(undefined);
    setError(false);
    loadModel(id)
      .then((m) => {
        if (active) setModel(m);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, [id]);
  if (error)
    return (
      <div className="empty" role="alert">
        {t.error}
        <button onClick={() => location.reload()}>{t.retry}</button>
      </div>
    );
  return model && model.id === id ? (
    <>
      <div className="mode-bar">
        <div className="science-toolbar" role="group" aria-label={m.mode}>
          {(canonicalId === 1
            ? [
                ["uniform", m.uniform],
                ["accelerated", m.accelerated],
                ["force", m.forceMode],
              ]
            : canonicalId === 13
              ? [
                  ["shapes", m.shapes],
                  ["wing", m.wing],
                ]
              : []
          ).map(([value, label]) => (
            <a
              className={
                "button " +
                ((mode || (canonicalId === 1 ? "uniform" : "shapes")) === value
                  ? "primary"
                  : "")
              }
              aria-current={
                (mode || (canonicalId === 1 ? "uniform" : "shapes")) === value
                  ? "page"
                  : undefined
              }
              href={"#/experiment/" + canonicalId + "?mode=" + value}
              key={value}
            >
              {label}
            </a>
          ))}
        </div>
        {[1, 13].includes(canonicalId) && <p>{m.modeReset}</p>}
      </div>
      <Lab key={id} model={model} />
    </>
  ) : (
    <div className="empty" role="status">
      {t.loading}
    </div>
  );
}
function Lab({ model }: { model: Model }) {
  const { theme } = useTheme();
  const { lang, t } = useI18n(),
    id = model.id;
  const [engine] = useState(() => new Engine(model));
  const [snap, setSnap] = useState(() => ({ ...engine.s }));
  const [revision, setRevision] = useState(0);
  const [quality, setQuality] = useState("auto");
  const [error, setError] = useState(false);
  const [hidden, setHidden] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null),
    renderer = useRef<Renderer | null>(null),
    dirty = useRef(true),
    live = useRef({ t, quality }),
    drag = useRef<{
      handle: Handle;
      dx: number;
      dy: number;
      pointer: number;
    } | null>(null);
  live.current = { t, quality };
  const refresh = () => {
    setSnap({ ...engine.s, history: [...engine.s.history] });
    setRevision((v) => v + 1);
    dirty.current = true;
  };
  useEffect(() => {
    dirty.current = true;
  }, [lang, revision, quality]);
  useEffect(() => {
    renderer.current?.updateTheme();
    dirty.current = true;
  }, [theme]);
  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const r = new Renderer(element);
    renderer.current = r;
    const resize = () => {
      if (!element.isConnected) return;
      const rect = element.getBoundingClientRect();
      r.resize(rect.width, rect.height, live.current.quality);
      model.resize();
      dirty.current = true;
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    let disposed = false;
    let raf = 0,
      lastPaint = 0,
      lastMeasure = 0,
      lastFrame = 0,
      average = 16,
      detail = 64;
    const tick = (now: number) => {
      if (disposed) return;
      try {
        if (engine.running && lastFrame)
          average = average * 0.96 + (now - lastFrame) * 0.04;
        lastFrame = now;
        const wasRunning = engine.running;
        engine.frame(now);
        if (wasRunning && !engine.running) dirty.current = true;
        const q = live.current.quality;
        detail = q === "low" ? 24 : q === "high" ? 80 : average > 25 ? 28 : 60;
        const interval = q === "low" ? 1000 / 30 : 0;
        if (
          (engine.running || dirty.current) &&
          now - lastPaint >= interval - 0.5
        ) {
          r.draw(id, engine.s, engine.p, live.current.t, detail);
          lastPaint = now;
          dirty.current = false;
        }
        if (
          (engine.running && now - lastMeasure > 120) ||
          (wasRunning && !engine.running)
        ) {
          setSnap({ ...engine.s, history: [...engine.s.history] });
          lastMeasure = now;
        }
      } catch (error) {
        console.error(error);
        engine.pause();
        setError(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const visibility = () => {
      if (document.hidden) {
        engine.pause();
        setHidden(true);
        dirty.current = true;
        setSnap({ ...engine.s });
      }
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      engine.dispose();
      r.dispose();
      renderer.current = null;
    };
  }, [engine, id, model]);
  useEffect(() => {
    if (renderer.current && canvas.current) {
      const { width, height } = canvas.current.getBoundingClientRect();
      renderer.current.resize(width, height, quality);
      dirty.current = true;
    }
  }, [quality]);
  const change = (key: string, value: number) => {
    engine.set(key, value);
    refresh();
  };
  function down(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!renderer.current || e.button !== 0) return;
    const [x, y] = renderer.current.world(e.clientX, e.clientY);
    const hs = handles(id, engine.s, engine.p);
    const hit = hs
      .map((handle) => ({
        handle,
        distance: Math.hypot(handle.x - x, handle.y - y),
      }))
      .sort((a, b) => a.distance - b.distance)[0];
    if (!hit || hit.distance > Math.max(0.6, 25 / renderer.current.scale))
      return;
    e.preventDefault();
    engine.pause();
    drag.current = {
      handle: hit.handle,
      dx: x - hit.handle.x,
      dy: y - hit.handle.y,
      pointer: e.pointerId,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    refresh();
  }
  function move(e: React.PointerEvent<HTMLCanvasElement>) {
    const d = drag.current,
      r = renderer.current;
    if (!d || !r || d.pointer !== e.pointerId) return;
    let [x, y] = r.world(e.clientX, e.clientY);
    x -= d.dx;
    y -= d.dy;
    engine.reset();
    const key = d.handle.key;
    if (id === 4 && key === "launch") {
      engine.set("x", x);
      engine.set("h", y);
    } else if (id === 13) {
      engine.set("x", x);
      engine.set("h", y);
    } else if (id === 3) engine.set("h", y);
    else if (id === 6 && key === "angle")
      engine.set("angle", (Math.atan2(7 - y, 12) * 180) / Math.PI);
    else if (id === 6) engine.set("x", x - 2);
    else if (id === 9)
      engine.set("angle", (Math.atan2(x - 10, 8 - y) * 180) / Math.PI);
    else if (id === 4)
      engine.set(
        "angle",
        (Math.atan2(y - engine.p.h, x - engine.p.x) * 180) / Math.PI,
      );
    else if (id === 14)
      engine.set("angle", (Math.atan2(y - 5, 10 - x) * 180) / Math.PI);
    else if (id === 10) engine.set("extension", x - 10);
    else if (id === 11) engine.set("r", y - 5);
    else if (id === 12) engine.set(key, y);
    else engine.set(key, x);
    refresh();
  }
  function release(e: React.PointerEvent<HTMLCanvasElement>) {
    if (drag.current?.pointer === e.pointerId) {
      drag.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId))
        e.currentTarget.releasePointerCapture(e.pointerId);
      refresh();
    }
  }
  const p = engine.p,
    s = snap;
  const cat = experiments.find(
    (e) => e.id === canonicalExperiment(id),
  )!.category;
  const status = s.ended
    ? t.ended
    : engine.running
      ? t.running
      : s.t > 0
        ? t.paused
        : t.ready;
  const items: [string, number, string][] = [[t.time, s.t, "s"]];
  if (id <= 2 || id === 5 || id === 7)
    items.push([t.position, s.x, "m"], [t.velocity, s.v, "m/s"]);
  if (id === 1) items.push([t.acceleration, 0, "m/s²"]);
  if (id === 2) items.push([t.acceleration, p.a, "m/s²"]);
  if (id === 3) items.push([t.height, s.y, "m"], [t.velocity, s.v, "m/s"]);
  if (id === 4)
    items.push(
      [t.height, s.y, "m"],
      [t.velocity, Math.hypot(s.v, s.vy), "m/s"],
    );
  if (id === 5) items.push([t.acceleration, p.f / p.m, "m/s²"]);
  if (id === 6) items.push([t.velocity, s.v, "m/s"]);
  if (id === 7) items.push([t.momentum, p.m * s.v + p.m2 * s.v2, "kg·m/s"]);
  if (id === 8)
    items.push(
      [t.kinetic, 0.5 * p.m * s.v * s.v, "J"],
      [t.potential, p.m * g * (s.y - 1), "J"],
      [t.total, 0.5 * p.m * s.v * s.v + p.m * g * (s.y - 1), "J"],
    );
  if (id === 9)
    items.push(
      [t.angle, (s.theta * 180) / Math.PI, "°"],
      [t.period, 2 * Math.PI * Math.sqrt(p.L / g), "s"],
    );
  if (id === 10)
    items.push(
      [t.displacement, s.x - 10, "m"],
      [t.force, -p.k * (s.x - 10), "N"],
    );
  if (id === 11 || id === 12)
    items.push([t.density, [998, 920, 1260][p.fluid], "kg/m³"]);
  if (id === 12)
    items.push(
      [t.level, s.level, "m"],
      [t.velocity, Math.sqrt(2 * g * Math.max(0, s.level - p.hole)), "m/s"],
    );
  return (
    <main className="lab-page">
      <a className="back" href="#/experiments">
        ← {t.back}
      </a>
      <div className="lab-heading">
        <div>
          <span className={`eyebrow ${cat}`}>
            {t[cat]} / {String(id).padStart(2, "0")}
          </span>
          <h1>{titles[lang][canonicalExperiment(id) - 1]}</h1>
          <p>{descriptions[lang][id - 1]}</p>
        </div>
        <div className="lab-actions">
          <FavoriteButton id={canonicalExperiment(id)} />
          <label className="quality">
            {t.quality}
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
            >
              <option value="auto">{t.auto}</option>
              <option value="low">{t.low}</option>
              <option value="high">{t.high}</option>
            </select>
          </label>
        </div>
      </div>
      <div className="lab-grid">
        <section className="experiment-main">
          <div className="scene-panel">
            <div className="scene-top">
              <span className="status">
                <i className={engine.running ? "active" : ""} />
                {status}
              </span>
              <span>{t.units}</span>
            </div>
            {error ? (
              <div className="empty" role="alert">
                {t.error}
                <button onClick={() => location.reload()}>{t.retry}</button>
              </div>
            ) : (
              <canvas
                ref={canvas}
                role="img"
                aria-label={`${t.canvas}: ${titles[lang][id - 1]}. ${descriptions[lang][id - 1]}`}
                onPointerDown={down}
                onPointerMove={move}
                onPointerUp={release}
                onPointerCancel={release}
                onLostPointerCapture={() => {
                  drag.current = null;
                }}
              />
            )}
            <div className="transport">
              <button
                className="primary"
                disabled={s.ended || error}
                onClick={() => {
                  setHidden(false);
                  engine.running ? engine.pause() : engine.start();
                  refresh();
                }}
              >
                {engine.running ? "Ⅱ" : "▷"}{" "}
                {engine.running ? t.pause : t.start}
              </button>
              <button
                onClick={() => {
                  engine.reset();
                  setHidden(false);
                  refresh();
                }}
              >
                ↺ {id === 12 ? t.refill : t.reset}
              </button>
              <span className="timer">t = {s.t.toFixed(2)} s</span>
            </div>
          </div>
          <p className="scene-instruction">
            <strong>{t.drag}</strong> {dragInstructions[lang][id - 1]}
          </p>
          {id >= 13 && <p className="model-note aero-flow-note">{t.wakeNote}</p>}
          {hidden && (
            <p className="notice" role="status">
              {t.hidden}
            </p>
          )}
          <div className="readings">
            <h2>{t.measurements}</h2>
            <div className="reading-grid">
              {items.map(([label, value, unit]) => (
                <div className="reading" key={label}>
                  <span>{label}</span>
                  <strong>
                    {Number.isFinite(value) ? value.toFixed(2) : "—"}{" "}
                    <small>{unit}</small>
                  </strong>
                </div>
              ))}
            </div>
            {id === 6 && <p>{Math.abs(s.v) < 0.001 ? t.stopped : t.sliding}</p>}
          </div>
          {[1, 2, 5, 9, 10].includes(id) && (
            <Graph
              history={s.history}
              label={
                id === 2 || id === 5
                  ? t.velocity
                  : id === 9
                    ? t.angle
                    : id === 10
                      ? t.displacement
                      : t.position
              }
              unit={id === 2 || id === 5 ? "m/s" : id === 9 ? "°" : "m"}
            />
          )}
        </section>
        <aside className="controls-panel">
          <span className="eyebrow">{t.parameters}</span>
          <p className="control-help">{t.restartNote}</p>
          {([false, true] as const).map((isLive) => {
            const group = model.params.filter((def) => !!def.live === isLive);
            return group.length > 0 ? (
              <fieldset className="parameter-group" key={String(isLive)}>
                <legend>{isLive ? t.liveGroup : t.initialGroup}</legend>
                {group.map((def) => (
                  <div className="parameter" key={def.key}>
                    <label htmlFor={`param-${def.key}`}>
                      {t[def.label]} <span>{def.unit}</span>
                    </label>
                    {def.options ? (
                      <select
                        id={`param-${def.key}`}
                        disabled={!def.live && s.t > 0}
                        value={p[def.key]}
                        onChange={(e) =>
                          change(def.key, Number(e.target.value))
                        }
                      >
                        {def.options.map((opt, i) => (
                          <option key={opt} value={i}>
                            {t[opt]}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <>
                        <div className="number-wrap">
                          <input
                            id={`param-${def.key}`}
                            type="number"
                            min={def.min}
                            max={def.max}
                            step={def.step}
                            value={Math.round(p[def.key] * 1000) / 1000}
                            disabled={!def.live && s.t > 0}
                            onChange={(e) => {
                              if (e.target.value !== "")
                                change(def.key, e.target.valueAsNumber);
                            }}
                          />
                          <span>{def.unit}</span>
                        </div>
                        <input
                          aria-label={`${t[def.label]} ${def.unit}`}
                          type="range"
                          min={def.min}
                          max={def.max}
                          step={def.step}
                          value={p[def.key]}
                          disabled={!def.live && s.t > 0}
                          onChange={(e) =>
                            change(def.key, Number(e.target.value))
                          }
                        />
                      </>
                    )}
                    <small>
                      {def.live
                        ? t.live
                        : s.t > 0
                          ? t.initial
                          : `${def.min} – ${def.max} ${def.unit}`}
                    </small>
                  </div>
                ))}
              </fieldset>
            ) : null;
          })}
          <div className="model-note">
            {id >= 13
              ? t.qualitative
              : id >= 11
                ? t.ideal
                : id === 9
                  ? t.smallAngle
                  : id === 6
                    ? t.staticFriction
                    : [3, 4].includes(id)
                      ? t.noAir
                      : t.units}
          </div>
        </aside>
      </div>
      <section className="lab-summary">
        <h2>{t.quickSummary}</h2>
        <p>{summaries[lang][id - 1]}</p>
      </section>
      <div className="lab-notes">
        <Accordion className="drag-instruction" title={t.drag}>
          <div className="instruction-content">
            <p>{t.dragHint}</p>
            <small>{t.keyboard}</small>
          </div>
        </Accordion>
        <Accordion className="explanation" title={t.howItWorks}>
          <p>{explanations[lang][id - 1]}</p>
          {id === 9 && <p>{t.smallAngle}</p>}
          {id === 6 && <p>{t.staticFriction}</p>}
          {[3, 4].includes(id) && <p>{t.noAir}</p>}
          {id >= 11 && id <= 12 && (
            <>
              <p>{t.ideal}</p>
              <p>{t.densityNote}</p>
            </>
          )}
          {id >= 13 && <p>{t.qualitative}</p>}
        </Accordion>
        {formulas[id - 1] && (
          <Accordion className="formula-details" title={t.formulaHeading}>
            <div className="formula">{formulas[id - 1]}</div>
            {id === 5 && (
              <p>
                F = {p.m.toFixed(1)} × {(p.f / p.m).toFixed(2)} ={" "}
                {p.f.toFixed(1)} N
              </p>
            )}
          </Accordion>
        )}
      </div>
      {[2, 5].includes(id) && (
        <Graph
          history={s.trail.map((point, i) => [
            s.history[i]?.[0] ?? 0,
            point[0],
          ])}
          label={t.position}
          unit="m"
        />
      )}
      <RealLifeApplications experimentId={id} />
      <section className="next-lab">
        <h2>{t.relatedExperiments}</h2>
        <div className="related-experiment-links">
          {relatedExperiments[id - 1].map((other) => (
            <a href={`#/experiment/${other}`} key={other}>
              <span className="related-title">
                {shortTitles[lang][other - 1]}
              </span>
              <span aria-hidden="true">→</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
function Graph({
  history,
  label,
  unit,
}: {
  history: State["history"];
  label: string;
  unit: string;
}) {
  const { t } = useI18n();
  let min = Math.min(0, ...history.map((v) => v[1])),
    max = Math.max(1, ...history.map((v) => v[1]));
  if (max - min < 0.01) max = min + 1;
  const start = history[0]?.[0] ?? 0,
    end = Math.max(start + 1, history.at(-1)?.[0] ?? 1);
  const points = history
    .map(
      ([x, y]) =>
        `${48 + ((x - start) / (end - start)) * 520},${145 - ((y - min) / (max - min)) * 115}`,
    )
    .join(" ");
  return (
    <section className="graph-panel">
      <h2>
        {t.graph}{" "}
        <span>
          {label} ({unit})
        </span>
      </h2>
      {history.length < 2 ? (
        <p>{t.graphEmpty}</p>
      ) : (
        <svg
          viewBox="0 0 600 180"
          role="img"
          aria-label={`${label} (${unit}) / ${t.time} (s)`}
        >
          <path d="M48 20V145H570" fill="none" stroke="var(--scene-edge)" />
          {[0, 0.5, 1].map((f) => (
            <g key={f}>
              <path d={`M48 ${145 - f * 115}H570`} stroke="var(--scene-grid)" />
              <text x="5" y={149 - f * 115}>
                {(min + f * (max - min)).toFixed(1)}
              </text>
            </g>
          ))}
          <polyline
            points={points}
            fill="none"
            stroke="var(--scene-teal)"
            strokeWidth="2.5"
          />
          <text x="48" y="167">
            {start.toFixed(1)}
          </text>
          <text x="510" y="167">
            {end.toFixed(1)} s
          </text>
        </svg>
      )}
    </section>
  );
}
