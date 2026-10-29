import {boardView,boardWorld} from "./geometry";
import {drawLamp,lampState} from "../../rendering/lamp";
import { forwardRef, useEffect, useLayoutEffect, useImperativeHandle, useRef, useState } from "react";
import { useTheme } from "../../app/Theme";
import { useExtension } from "../../i18n/extension";
import type { Circuit, Part } from "./presets";
import type { Solution } from "./solver";
export function terminalPoint(p: Part, end: string): [number, number] {
  const a = (p.rotation * Math.PI) / 180,
    sign = end.endsWith(":a") ? -1 : 1;
  return [p.x + Math.cos(a) * 62 * sign, p.y + Math.sin(a) * 62 * sign];
}
export interface BoardHandle {
  draw: (time: number, result: Solution | null) => void;
  scale: () => number;
}
export const Board = forwardRef<
  BoardHandle,
  {
    readOnly?: boolean;
    zoom?: number | null;
    circuit: Circuit;
    selected: string | null;
    pending: string | null;
    onSelect: (id: string) => void;
    onTerminal: (id: string) => void;
    onPlace: (x: number, y: number) => void;
    onMove: (id: string, x: number, y: number) => void;
    onPause: () => void;
  }
>(
  (
    {
      readOnly,
      zoom = null,
      circuit,
      selected,
      pending,
      onSelect,
      onTerminal,
      onPlace,
      onMove,
      onPause,
    },
    ref,
  ) => {
    const [view,setView]=useState(()=>boardView(720,520));
    const viewRef=useRef(view),boardRoot=useRef<HTMLDivElement>(null);
    const canvas = useRef<HTMLCanvasElement>(null),
      { theme } = useTheme(),
      { common: m } = useExtension(),
      drag = useRef<{
        id: string;
        pointer: number;
        dx: number;
        dy: number;
      } | null>(null),
      last = useRef<{ time: number; result: Solution | null }>({
        time: 0,
        result: null,
      });
    const palette = useRef<Record<string, string>>({});
    const draw = (time: number, result: Solution | null) => {
      last.current = { time, result };
      const c = canvas.current?.getContext("2d");
      if (!c) return;
      const colors = palette.current;
      const v=viewRef.current,dpr=Math.min(devicePixelRatio||1,1.5);
      const width=Math.max(1,Math.round(v.width*dpr)),height=Math.max(1,Math.round(v.height*dpr));
      if(c.canvas.width!==width||c.canvas.height!==height){c.canvas.width=width;c.canvas.height=height;}
      c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle=colors.bg;c.fillRect(0,0,v.width,v.height);
      c.strokeStyle=colors.grid;c.lineWidth=1;const spacing=Math.max(16,40*v.scale);
      for(let x=(v.offsetX%spacing<2?v.offsetX%spacing+spacing:v.offsetX%spacing);x<v.width;x+=spacing){c.beginPath();c.moveTo(x,0);c.lineTo(x,v.height);c.stroke();}
      for(let y=(v.offsetY%spacing<2?v.offsetY%spacing+spacing:v.offsetY%spacing);y<v.height;y+=spacing){c.beginPath();c.moveTo(0,y);c.lineTo(v.width,y);c.stroke();}
      c.setTransform(dpr*v.scale,0,0,dpr*v.scale,dpr*v.offsetX,dpr*v.offsetY);
      const point = (term: string) => {
        const part = circuit.parts.find((p) => term.startsWith(p.id + ":"));
        return part ? terminalPoint(part, term) : ([0, 0] as [number, number]);
      };
      for (const wire of circuit.wires) {
        const a = point(wire.a),
          b = point(wire.b);
        c.strokeStyle = selected === wire.id ? colors.warmInk : colors.edge;
        c.lineWidth = selected === wire.id ? 4 : 2;
        c.beginPath();
        c.moveTo(...a);
        c.lineTo(b[0], a[1]);
        c.lineTo(...b);
        c.stroke();
        const I = result?.wireCurrent[wire.id];
        if (I !== null && I !== undefined && Math.abs(I) > 1e-9) {
          const len = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]);
          for (let j = 0; j < 4; j++) {
            const phase = (((j / 4 + time * 0.3 * Math.sign(I)) % 1) + 1) % 1,
              dist = phase * len,
              dx = Math.abs(b[0] - a[0]);
            const x = dist < dx ? a[0] + Math.sign(b[0] - a[0]) * dist : b[0],
              y =
                dist < dx ? a[1] : a[1] + Math.sign(b[1] - a[1]) * (dist - dx);
            c.fillStyle = colors.teal;
            c.beginPath();
            c.arc(x, y, 3, 0, Math.PI * 2);
            c.fill();
          }
        }
      }
      for (const p of circuit.parts) {
        c.save();
        c.translate(p.x, p.y);
        c.rotate((p.rotation * Math.PI) / 180);
        c.strokeStyle = selected === p.id ? colors.warmInk : colors.edge;
        c.fillStyle = colors.fill;
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(-62, 0);
        c.lineTo(-28, 0);
        c.moveTo(28, 0);
        c.lineTo(62, 0);
        c.stroke();
        c.beginPath();
        if (p.kind === "lamp") {
          const power=result ? result.voltage[p.id]*result.current[p.id] : 0;
          drawLamp(c,0,0,26,power,colors);
        } else if (p.kind === "heater") {
          c.rect(-28,-20,56,40);c.fill();c.stroke();c.beginPath();
          for(let i=0;i<=8;i++) { const x=-24+i*6,y=i===0||i===8?0:(i%2?12:-12);if(i===0)c.moveTo(x,y);else c.lineTo(x,y); } c.stroke();
        } else if (p.kind === "resistor" || p.kind === "rheostat") {
          c.rect(-28, -13, 56, 26);
          c.fill();
          c.stroke();
          if(p.kind==="rheostat") {c.beginPath();c.moveTo(-18,29);c.lineTo(19,-28);c.lineTo(9,-23);c.moveTo(19,-28);c.lineTo(18,-17);c.stroke();}
        } else if (p.kind === "capacitor") {
          c.moveTo(-6, -24);
          c.lineTo(-6, 24);
          c.moveTo(6, -24);
          c.lineTo(6, 24);
          c.moveTo(-28, 0);
          c.lineTo(-6, 0);
          c.moveTo(6, 0);
          c.lineTo(28, 0);
          c.stroke();
        } else if (p.kind === "switch") {
          c.moveTo(-28, 0);
          c.lineTo(28, p.closed ? 0 : -25);
          c.stroke();
        } else {
          c.arc(0, 0, 27, 0, Math.PI * 2);
          c.fill();
          c.stroke();
          c.fillStyle = colors.text;
          c.font = "20px system-ui";
          c.textAlign = "center";
          c.rotate((-p.rotation * Math.PI) / 180);
          c.fillText(
            p.kind === "source" ? "±" : p.kind === "ammeter" ? "A" : "V",
            0,
            7,
          );
        }
        c.restore();
        c.fillStyle = colors.text;
        c.font = "13px system-ui";
        c.textAlign = "center";
        c.fillText(p.id + " · " + m[p.kind], p.x, p.y + 52);
        if(p.kind === "lamp"){
          const on=lampState(result ? result.voltage[p.id]*result.current[p.id] : 0).on;
          c.font="bold 13px system-ui";c.fillStyle=colors.bg;c.fillRect(p.x-50,p.y+58,100,21);c.fillStyle=colors.text;c.fillText(on?m.lampOn:m.lampOff,p.x,p.y+73);
        }
        c.fillText("+", ...point(p.id + ":a"));
        c.fillText("−", ...point(p.id + ":b"));
      }
    };
    const drawRef=useRef(draw);drawRef.current=draw;
    useImperativeHandle(ref, () => ({ draw,scale:()=>viewRef.current.scale }));
    useLayoutEffect(()=>{
      const parent=boardRoot.current!.parentElement!;
      const resize=()=>{const rect=parent.getBoundingClientRect();const next=boardView(zoom===null?rect.width:parent.clientWidth,zoom===null?rect.height:parent.clientHeight,zoom);viewRef.current=next;setView(old=>Object.keys(next).every(key=>old[key as keyof typeof old]===next[key as keyof typeof next])?old:next);drawRef.current(last.current.time,last.current.result);};
      const observer=new ResizeObserver(resize);observer.observe(parent);resize();return()=>observer.disconnect();
    },[zoom]);
    useEffect(() => {
      const css = getComputedStyle(document.documentElement);
      palette.current = Object.fromEntries(
        ["bg", "grid", "edge", "fill", "text", "warmInk", "teal"].map((k) => [
          k,
          css.getPropertyValue("--scene-" + k).trim(),
        ]),
      );
      draw(last.current.time, last.current.result);
    }, [theme, circuit, selected, m]);
    const release = (e: React.PointerEvent<HTMLElement>) => {
      drag.current = null;
      if (e.currentTarget.hasPointerCapture(e.pointerId))
        e.currentTarget.releasePointerCapture(e.pointerId);
    };
    return (
      <div
        ref={boardRoot}
        className="circuit-board"
        style={{width:view.width,height:view.height}}
        data-scale={view.scale} data-offset-x={view.offsetX} data-offset-y={view.offsetY}
        onPointerDown={(e) => {
          if (e.target !== e.currentTarget && e.target !== canvas.current)
            return;
          const r = e.currentTarget.getBoundingClientRect();
          const [x,y]=boardWorld(viewRef.current,e.clientX-r.left,e.clientY-r.top);onPlace(x,y);
        }}
      >
        <canvas ref={canvas} role="img" aria-label={m.boardHint} />
        {!readOnly &&
          circuit.parts.map((p) => (
            <div key={p.id}>
              <button
                className="part-target"
                style={{ left: view.offsetX+p.x*view.scale, top: view.offsetY+p.y*view.scale,width:Math.max(44,82*view.scale),height:Math.max(44,54*view.scale) }}
                aria-label={p.id + " " + m[p.kind]}
                aria-pressed={selected === p.id}
                onClick={() => onSelect(p.id)}
                onPointerDown={(e) => {
                  if (e.button !== 0) return;
                  e.stopPropagation();
                  onPause();
                  onSelect(p.id);
                  const r =
                    e.currentTarget.parentElement!.parentElement!.getBoundingClientRect();
                  const [x,y]=boardWorld(viewRef.current,e.clientX-r.left,e.clientY-r.top);
                  drag.current = {
                    id: p.id,
                    pointer: e.pointerId,
                    dx: x - p.x,
                    dy: y - p.y,
                  };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  const d = drag.current;
                  if (!d || d.pointer !== e.pointerId) return;
                  const r =
                    e.currentTarget.parentElement!.parentElement!.getBoundingClientRect();
                  const [x,y]=boardWorld(viewRef.current,e.clientX-r.left,e.clientY-r.top);
                  onMove(d.id,x-d.dx,y-d.dy);
                }}
                onPointerUp={release}
                onPointerCancel={release}
                onLostPointerCapture={() => {
                  drag.current = null;
                }}
              >
                <span className="sr-only">{p.id + " " + m[p.kind]}</span>
              </button>
              {["a", "b"].map((end) => {
                const term = p.id + ":" + end,
                  [x, y] = terminalPoint(p, term);
                return (
                  <button
                    className={
                      "terminal-target" + (pending === term ? " pending" : "")
                    }
                    style={{ left: view.offsetX+x*view.scale, top: view.offsetY+y*view.scale }}
                    key={term}
                    aria-label={
                      p.id + " " + m.terminal + " " + (end === "a" ? "+" : "−")
                    }
                    onClick={(e) => {
                      e.stopPropagation();
                      onTerminal(term);
                    }}
                  >
                    <span aria-hidden="true">{end === "a" ? "+" : "−"}</span>
                  </button>
                );
              })}
            </div>
          ))}
      </div>
    );
  },
);
