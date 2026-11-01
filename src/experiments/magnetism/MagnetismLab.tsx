import {Workspace,ControlsPanel,InstrumentPanel} from "../../components/Workspace";
import {lampState} from "../../rendering/lamp";
import { useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '../../i18n';
import { useExtension } from '../../i18n/extension';
import { useTheme } from '../../app/Theme';
import { StudyShell, NumberControl, Plot } from '../../components/StudyShell';
import { MagneticSimulation } from './runtime';
import { MagneticRenderer } from './render';
import { centreField, generator, type MagneticId, type MagneticParams } from './model';
export default function MagnetismLab({ id }: {
    id: MagneticId;
}) {
    const { t, lang } = useI18n(), { common: m, experiments: copy } = useExtension(), { theme } = useTheme();
    const [sim] = useState(() => new MagneticSimulation(id));
    const [, update] = useState(0), [error, setError] = useState(false);
    const canvas = useRef<HTMLCanvasElement>(null), renderer = useRef<MagneticRenderer | null>(null);
    const drag = useRef<{
        id: number;
        dx: number;
        dy: number;
        angle: number;
    } | null>(null);
    const live = useRef(m);
    live.current = m;
    const refresh = () => update(n => n + 1);
    useEffect(() => {
        const r = new MagneticRenderer(canvas.current!);
        renderer.current = r;
        let active = true, frame = 0, lastPaint = 0, lastUI = 0, painted = -1;
        const draw = () => { r.draw(sim, live.current); painted = sim.revision; };
        const resize = () => { r.resize(); draw(); };
        const observer = new ResizeObserver(resize);
        observer.observe(canvas.current!);
        draw();
        const tick = (now: number) => {
            if (!active)
                return;
            try {
                const running = sim.engine.running;
                sim.engine.frame(now);
                if (sim.revision !== painted && now - lastPaint >= 1000 / 30) {
                    draw();
                    lastPaint = now;
                }
                if ((sim.engine.running && now - lastUI >= 125) || (running && !sim.engine.running)) {
                    refresh();
                    lastUI = now;
                }
            }
            catch {
                sim.pause();
                setError(true);
                return;
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        const visibility = () => { if (document.hidden) {
            sim.pause();
            draw();
            refresh();
        } };
        document.addEventListener('visibilitychange', visibility);
        return () => { active = false; cancelAnimationFrame(frame); observer.disconnect(); document.removeEventListener('visibilitychange', visibility); sim.dispose(); r.dispose(); renderer.current = null; };
    }, [sim]);
    useEffect(() => { const r = renderer.current; if (r) {
        r.resize();
        r.draw(sim, m);
    } }, [theme, lang, m, sim]);
    const action = (fn: () => void) => { fn(); renderer.current?.draw(sim, m); refresh(); };
    const set = (key: keyof MagneticParams, value: number | boolean) => action(() => sim.set(key, value));
    const position = (value: number) => action(() => sim.move(value));
    const cancel = (e: React.PointerEvent<HTMLCanvasElement>) => {
        if (drag.current?.id !== e.pointerId)
            return;
        if (e.currentTarget.hasPointerCapture(e.pointerId))
            e.currentTarget.releasePointerCapture(e.pointerId);
        drag.current = null;
        if (e.type === 'pointercancel')
            action(() => sim.pause());
    };
    const controls = (label: string, value: number, min: number, max: number, step: number, unit: string, onChange: (v: number) => void) => <NumberControl label={label} value={value} min={min} max={max} step={step} unit={unit} onChange={onChange}/>;
    const entries: [
        string,
        number,
        string
    ][] = id === 19 ? [[m.magnetPosition,sim.x,'m'],[m.blockHeight,sim.y,'m'],...(sim.p.electromagnetic ? [[m.centreField + ' |B|', Math.abs(centreField(sim.p)) * 1000, 'mT']] as [string,number,string][] : [])] : [
        [m.flux, sim.flux * 1000, 'mWb'], [m.emf, sim.emf, 'V'], [m.loadCurrent, sim.current, 'A'], [m.power, sim.power, 'W'], [m.loadEnergy, sim.energy, 'J'], [m.mechanicalWork, sim.work, 'J']
    ];
    const theory = useMemo<[
        number,
        number
    ][]>(() => Array.from({ length: 121 }, (_, i) => [i * 3, generator(i * 3 * Math.PI / 180, sim.p).emf]), [sim.p.turns, sim.p.field, sim.p.omega, sim.p.polarity, sim.p.resistance]);
    const curve = id === 21 ? theory : sim.history;
    return <StudyShell id={id} formula={id === 19 ? 'B ≈ μ₀NI/L' : id === 20 ? 'ε = −N·dΦ/dt; I = ε/R; P = ε²/R; Wmech = Eload' : 'Φ = BA·cos θ; ε = NBAω·sin θ; I = ε/R'} notes={<><p>{m.manualGuide}</p><p>{id===19?m.fieldGuide:m.energyGuide}</p><p>{id===19?m.fieldLimits:m.apparatusNote}</p>{id!==19&&<p>{id===20?m.inductionLampNote:m.generatorLampNote} {m.lampIndicatorNote}</p>}{id===21&&<><p>{m.angleConvention}</p><p>{m.rotorCaption}</p></>}<p>{m.resetNote}</p></>}>

  {error ? <div role="alert" className="notice">{t.error}<button onClick={() => location.reload()}>{t.retry}</button></div> : <>
  <Workspace className="science-grid magnetic-grid">
   <section className="scene-panel magnetic-scene">
    <canvas ref={canvas} className="magnetic-canvas" role="img" tabIndex={0} aria-label={copy[id].guide} onPointerDown={e => {
                if (e.button !== 0 || !renderer.current)
                    return;
                const r = renderer.current, q = r.point(e.clientX, e.clientY), cx = id === 21 ? 0 : sim.x, cy = id === 21 ? 0 : sim.y;
                const hit = id === 21 ? Math.hypot(q.x, q.y) < Math.max(.3, 30 / r.scale) : Math.abs(q.x - cx) < Math.max(.17, 24 / r.scale) && Math.abs(q.y - cy) < Math.max(.1, 24 / r.scale);
                if (!hit)
                    return;
                e.preventDefault();
                action(() => sim.pause());
                drag.current = { id: e.pointerId, dx: q.x - cx, dy: q.y - cy, angle: sim.angle - Math.atan2(q.y, q.x) * 180 / Math.PI };
                e.currentTarget.setPointerCapture(e.pointerId);
            }} onPointerMove={e => {
                const d = drag.current, r = renderer.current;
                if (!d || d.id !== e.pointerId || !r)
                    return;
                e.preventDefault();
                const q = r.point(e.clientX, e.clientY);
                action(() => sim.move(id === 21 ? Math.atan2(q.y, q.x) * 180 / Math.PI + d.angle : q.x - d.dx, id === 19 ? q.y - d.dy : 0));
            }} onPointerUp={cancel} onPointerCancel={cancel} onKeyDown={e => {
                if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key))
                    return;
                e.preventDefault();
                const sign = e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 1;
                action(() => sim.move(id === 21 ? sim.angle + sign * 5 : sim.x + ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') ? sign * .02 : 0), id === 19 ? sim.y + ((e.key === 'ArrowUp' || e.key === 'ArrowDown') ? sign * .02 : 0) : 0));
            }}/>

    <div className="science-toolbar magnetic-transport">
     {id !== 19 && <button className="primary" onClick={() => action(() => sim.engine.running ? sim.pause() : sim.start())}>{sim.engine.running ? t.pause : t.start}</button>}
     <button className="button" onClick={() => action(() => sim.reset())}>{t.reset}</button>
    </div>
    {id !== 19 && <div><p className="timer">t = {sim.engine.s.t.toFixed(2)} s</p><p className="control-help">{sim.engine.running ? (sim.automatic ? m.autoMotion : m.manualMotion) : t.ready}</p></div>}

   </section>
   <div className="experiment-dashboard">
   <ControlsPanel className="magnetic-controls">
    {id === 19 && <div className="science-toolbar" role="group" aria-label={m.mode}>{[false, true].map(value => <button key={String(value)} aria-pressed={sim.p.electromagnetic === value} className={sim.p.electromagnetic === value ? 'primary' : ''} onClick={() => set('electromagnetic', value)}>{value ? m.electromagnet : m.permanent}</button>)}</div>}
    {id !== 21 && controls(m.magnetPosition, Number(sim.x.toFixed(3)), -.65, .65, .01, 'm', position)}
    {id === 19 && controls(m.blockHeight, Number(sim.y.toFixed(3)), -.28, .28, .01, 'm', value => action(() => sim.move(sim.x, value)))}
    {id !== 21 && <button className="button" onClick={() => set('polarity', -sim.p.polarity)}>{m.swapPoles}</button>}
    {(id !== 19 || sim.p.electromagnetic) && controls(m.turns, sim.p.turns, 10, 400, 1, '', value => set('turns', value))}
    {id === 19 && sim.p.electromagnetic && controls(m.coilCurrent, sim.p.current, -3, 3, .1, 'A', value => set('current', value))}
    {id === 20 && controls(m.travelSpeed, sim.p.speed, .05, .8, .05, 'm/s', value => set('speed', value))}
    {id === 21 && controls(m.angularSpeed, sim.p.omega, -180, 180, 5, '°/s', value => set('omega', value))}
    {id !== 19 && controls(m.fieldStrength, sim.p.field, .005, .2, .005, 'T', value => set('field', value))}
    {id !== 19 && controls(m.loadResistance + ' · ' + m.lamp, sim.p.resistance, 1, 100, 1, 'Ω', value => set('resistance', value))}
    {id === 21 && controls(m.frameAngle, Number(sim.angle.toFixed(1)), 0, 360, 1, '°', position)}
    {id === 19 ? (sim.p.electromagnetic && <p className="control-help">L = 0.24 m</p>) : <p className="control-help">A = 0.008 m²</p>}
   </ControlsPanel>
   <InstrumentPanel>
    {id !== 19 && <div className={"lamp-status induction-lamp-status "+(lampState(sim.power,.002).on?'is-on':'is-off')} data-lamp-state={lampState(sim.power,.002).on?'on':'off'}>{m.lamp}: {lampState(sim.power,.002).on?'◉ '+m.lampOn:'○ '+m.lampOff}</div>}

    {!!entries.length && <div className="reading-grid magnetic-readings">{entries.map(([label, value, unit]) => <div className="reading" key={label}><span>{label}</span><strong data-measure={label}>{value.toFixed(4)} <small>{unit}</small></strong></div>)}</div>}
   </InstrumentPanel>
   </div>
  </Workspace>
  {id !== 19 && <>
   <Plot points={curve} label={id === 21 ? m.emfAngle : m.emfTime} xLabel={id === 21 ? '°' : m.seconds} unit="V" marker={id === 21 && sim.engine.running && sim.automatic ? [sim.angle, generator(sim.angle * Math.PI / 180, sim.p).emf] : undefined}/>
  </>}

  </>}
 </StudyShell>;
}
