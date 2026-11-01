import {Workspace,ControlsPanel,InstrumentPanel} from "../../components/Workspace";
import {useCompact} from "../../i18n/compact";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../../i18n";
import { useExtension } from "../../i18n/extension";
import { useTheme } from "../../app/Theme";
import { StudyShell, NumberControl } from "../../components/StudyShell";
import { drawOptics, type OpticalParams } from "./render";
import { imageFor } from "./model";
export default function OpticsLab({ id }: { id: 17 | 18 }) {
  const c=useCompact();
  const { t, lang } = useI18n(),
    { common: m } = useExtension(),
    { theme } = useTheme(),
    mirror = id === 17;
  const initial: OpticalParams = {
    negative: false,
    distance: 0.4,
    height: 0.12,
    focal: 0.2,
    screen: 0.4,
    rays: true,
  };
  const [p, setP] = useState(initial);
  const canvas = useRef<HTMLCanvasElement>(null),
    drag = useRef<{
      id: number;
      kind: "object" | "screen";
      dx: number;
      dy: number;
    } | null>(null);
  const live = useRef({ p, m, mirror });
  live.current = { p, m, mirror };
  const update = (key: keyof OpticalParams, value: number | boolean) =>
    setP((old) => ({ ...old, [key]: value }));
  useEffect(() => {
    const c = canvas.current!;
    const draw = () =>
      drawOptics(c, live.current.p, live.current.mirror, live.current.m);
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(c);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (canvas.current) drawOptics(canvas.current, p, mirror, m);
  }, [p, mirror, lang, theme, m]);
  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - b.left) / b.width - 0.5) * 2.2,
      y: (0.5 - (e.clientY - b.top) / b.height) * 1.2,
      b,
    };
  };
  const result = imageFor(p.focal * (p.negative ? -1 : 1), p.distance),
    ix = result.di === null ? null : mirror ? -result.di : result.di;
  const outside =
    ix !== null &&
    (Math.abs(ix) > 1.1 || Math.abs((result.m ?? 0) * p.height) > 0.58);
  return (
    <StudyShell id={id} formula="1/f = 1/do + 1/di; m = −di/do" notes={<><p>{m.rayLegend}</p><p>{m.signs}</p></>}>
      <Workspace className="science-grid optics-workspace">
        <section className="scene-panel">
          <canvas
            className="optics-canvas"
            ref={canvas}
            role="img"
            aria-label={useExtension().experiments[id].guide}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              const q = point(e);
              const object =
                Math.hypot(
                  ((q.x + p.distance) * q.b.width) / 2.2,
                  ((q.y - p.height) * q.b.height) / 1.2,
                ) <= 32;
              const screen =
                !mirror && (Math.abs(q.x - p.screen) * q.b.width) / 2.2 <= 26;
              if (!object && !screen) return;
              e.preventDefault();
              drag.current = {
                id: e.pointerId,
                kind: object ? "object" : "screen",
                dx: q.x - (object ? -p.distance : p.screen),
                dy: q.y - p.height,
              };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d || d.id !== e.pointerId) return;
              const q = point(e);
              if (d.kind === "screen")
                update("screen", Math.max(0.02, Math.min(1, q.x - d.dx)));
              else
                setP((old) => ({
                  ...old,
                  distance: Math.max(0.02, Math.min(1, -q.x + d.dx)),
                  height: Math.max(0.03, Math.min(0.25, q.y - d.dy)),
                }));
            }}
            onPointerUp={(e) => {
              drag.current = null;
              if (e.currentTarget.hasPointerCapture(e.pointerId))
                e.currentTarget.releasePointerCapture(e.pointerId);
            }}
            onPointerCancel={() => {
              drag.current = null;
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
          />
          <div className="transport">
            <button
              onClick={() => update("rays", !p.rays)}
              aria-pressed={p.rays}
            >
              {m.rays}
            </button>
            <button onClick={() => setP(initial)}>{t.reset}</button>
          </div>
          <div className="ray-legend"><span><i/> {c.realRay}</span><span><i className="dashed"/> {c.virtualRay}</span></div>
        </section>
        <div className="experiment-dashboard">
        <ControlsPanel>
          <label>
            {m.mode}
            <select
              aria-label={m.mode}
              value={p.negative ? "negative" : "positive"}
              onChange={(e) =>
                update("negative", e.target.value === "negative")
              }
            >
              <option value="positive">
                {mirror ? m.concave : m.converging}
              </option>
              <option value="negative">
                {mirror ? m.convex : m.diverging}
              </option>
            </select>
          </label>
          <NumberControl
            label={m.objectDistance}
            value={p.distance}
            min={0.02}
            max={1}
            step={0.01}
            unit="m"
            onChange={(v) => update("distance", v)}
          />
          <NumberControl
            label={m.objectHeight}
            value={p.height}
            min={0.03}
            max={0.25}
            step={0.01}
            unit="m"
            onChange={(v) => update("height", v)}
          />
          <NumberControl
            label={m.focal}
            value={p.focal}
            min={0.05}
            max={0.4}
            step={0.01}
            unit="m"
            onChange={(v) => update("focal", v)}
          />
          {!mirror && (
            <NumberControl
              label={m.screen}
              value={p.screen}
              min={0.02}
              max={1}
              step={0.01}
              unit="m"
              onChange={(v) => update("screen", v)}
            />
          )}
        </ControlsPanel>
      <InstrumentPanel>
        <div className="reading-grid">
          {[
            [m.objectDistance, p.distance + " m"],
            ["f", (p.focal * (p.negative ? -1 : 1)).toFixed(2) + " m"],
            [
              m.imageDistance,
              result.di === null ? "—" : result.di.toFixed(3) + " m",
            ],
            [m.magnification, result.m === null ? "—" : result.m.toFixed(3)],
          ].map(([key, val]) => (
            <div className="reading" key={key}>
              <span>{key}</span>
              <strong>{val}</strong>
            </div>
          ))}
        </div>
        <p>
          {result.infinite
            ? m.infinity
            : (result.real ? m.real : m.virtual) +
              " · " +
              ((result.m ?? 0) < 0 ? m.inverted : m.upright)}
        </p>
        {outside && <p role="status">{m.offscreen}</p>}
        {!mirror && (
          <p data-screen-status>
            {!result.real
              ? m.noScreen
              : Math.abs(p.screen - result.di!) <= 0.01000001
                ? m.focused
                : m.notFocused}
          </p>
        )}
      </InstrumentPanel>
        </div>
      </Workspace>


    </StudyShell>
  );
}
