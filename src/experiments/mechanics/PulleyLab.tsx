import {Workspace,ControlsPanel,InstrumentPanel} from "../../components/Workspace";
import {useCompact} from "../../i18n/compact";
import {useEffect,useRef,useState} from 'react';
import {useI18n} from '../../i18n';
import {useExtension} from '../../i18n/extension';
import {useTheme} from '../../app/Theme';
import {StudyShell,NumberControl,Plot} from '../../components/StudyShell';
import {PulleySimulation} from './pulley';
import {drawPulley,pulleyGeometry,pulleyViewport} from './pulley-render';
export default function PulleyLab(){
 const c=useCompact();
 const {t,lang}=useI18n(),{common:m,experiments:copy}=useExtension(),{theme}=useTheme();
 const [sim]=useState(()=>new PulleySimulation()),[,update]=useState(0);
 const canvas=useRef<HTMLCanvasElement>(null),live=useRef(m),drag=useRef<{id:number,y:number,pull:number,load:boolean}|null>(null);
 live.current=m;
 const refresh=()=>update(v=>v+1);
 const draw=()=>{if(canvas.current)drawPulley(canvas.current,sim,live.current);};
 const act=(fn:()=>void)=>{fn();draw();refresh();};
 useEffect(()=>{
  let frame=0,lastPaint=0,lastUI=0,painted=-1;const resize=()=>{draw();painted=sim.revision;};const observer=new ResizeObserver(resize);observer.observe(canvas.current!);resize();
  const tick=(now:number)=>{const running=sim.engine.running;sim.engine.frame(now);if(sim.revision!==painted&&now-lastPaint>=33){draw();painted=sim.revision;lastPaint=now;}if((now-lastUI>=125&&running)||(running&&!sim.engine.running)){refresh();lastUI=now;}frame=requestAnimationFrame(tick);};frame=requestAnimationFrame(tick);
  const hidden=()=>{if(document.hidden)act(()=>sim.pause());};document.addEventListener('visibilitychange',hidden);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();document.removeEventListener('visibilitychange',hidden);sim.dispose();};
 },[sim]);
 useEffect(draw,[theme,lang,sim]);
 const point=(e:React.PointerEvent<HTMLCanvasElement>)=>{const b=e.currentTarget.getBoundingClientRect();const v=pulleyViewport(b.width,b.height);return{x:(e.clientX-b.left-v.x)/v.scale,y:(e.clientY-b.top-v.y)/v.scale,b,scale:v.scale};};
 const release=(e:React.PointerEvent<HTMLCanvasElement>)=>{if(drag.current?.id!==e.pointerId)return;drag.current=null;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId);};
 const v=sim.values;
 const entries:[string,number,string][]=[[m.pulleyAcceleration,v.acceleration,'m/s²'],[m.ropeTension,v.tension,'N'],[m.leftSupport,v.leftSupport,'N'],[m.leftSpeed,sim.velocity,'m/s'],[m.rightTravel,v.rightDisplacement,'m'],[m.kineticLabel,v.kinetic,'J'],[m.potentialChange,v.potential,'J'],[m.stopLoss,sim.dissipated,'J']];
 return <StudyShell id={22} formula="a₁ = (nm₂ − m₁)g/(m₁ + n²m₂); a₂ = na₁; T = m₂(g − na₁)" notes={<><p>{m.pulleyGuide}</p><p>{m.pulleyLimit}</p><p>{m.massReset}</p><p>{m.pulleyStopped}</p></>}>
  <Workspace className="science-grid pulley-grid">
   <section className="scene-panel pulley-scene">
    <canvas ref={canvas} className="pulley-canvas" role="img" tabIndex={0} aria-label={copy[22].guide}
      onPointerDown={e=>{if(e.button!==0)return;const p=point(e),q=pulleyGeometry(sim),hitWidth=Math.max(30,22/p.scale),hitHeight=Math.max(26,22/p.scale);const load=Math.abs(p.x-q.loadX)<Math.max(38,hitWidth)&&p.y>q.loadY-8&&p.y<q.loadY+65;const handle=Math.abs(p.x-q.handleX)<hitWidth&&p.y>q.handleY-8&&p.y<q.handleY+65;if(!load&&!handle)return;e.preventDefault();act(()=>sim.pause());drag.current={id:e.pointerId,y:p.y,pull:sim.pull,load};e.currentTarget.setPointerCapture(e.pointerId);}}
      onPointerMove={e=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;e.preventDefault();const dy=(point(e).y-d.y)/90;act(()=>sim.move(d.pull+dy*(d.load?-1:1/sim.strands)));}}
      onPointerUp={release} onPointerCancel={release} onLostPointerCapture={()=>{drag.current=null;}}
      onKeyDown={e=>{if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();act(()=>sim.move(sim.pull+(['ArrowUp','ArrowRight'].includes(e.key)?.05:-.05)));}}/>

    <div className="science-toolbar"><button className="primary pulley-start" disabled={sim.engine.s.ended} onClick={()=>act(()=>sim.engine.running?sim.pause():sim.engine.start())}>{sim.engine.running?t.pause:t.start}</button><button onClick={()=>act(()=>sim.reset())}>{t.reset}</button></div>
    <p className="control-help">{sim.engine.s.ended ? c.stopped : c.resetHint}</p>
    <p className="timer">t = {sim.engine.s.t.toFixed(2)} s</p>

   </section>
   <div className="experiment-dashboard">
   <ControlsPanel>
    <div className="science-toolbar" role="group" aria-label={m.mode}>{([1,2] as const).map(n=><button key={n} className={n===sim.strands?'primary':''} aria-pressed={n===sim.strands} onClick={()=>act(()=>sim.configure(sim.mass,n))}>{n===1?m.fixedPulley:m.movingPulley}</button>)}</div>
    <NumberControl label={m.leftMass} value={sim.mass} min={1} max={50} unit="kg" onChange={mass=>act(()=>sim.configure(mass,sim.strands))}/>
    <NumberControl label={m.rightMass} value={sim.rightMass} min={1} max={50} unit="kg" onChange={mass=>act(()=>sim.configure(sim.mass,sim.strands,mass))}/>
    <NumberControl label={m.leftPosition} value={Number(sim.pull.toFixed(3))} min={-.8} max={.8} step={.01} unit="m" onChange={pull=>act(()=>sim.move(pull))}/>
   </ControlsPanel>
   <InstrumentPanel>
  <div className="reading-grid pulley-readings">{entries.map(([label,value,unit])=><div className="reading" key={label}><span>{label}</span><strong data-measure={label}>{sim.engine.s.ended && [m.pulleyAcceleration,m.ropeTension,m.leftSupport].includes(label) ? '—' : value.toFixed(2)} {unit}</strong></div>)}</div>
   </InstrumentPanel>
   </div>
  </Workspace>


  <Plot label={m.pulleyGraph} points={sim.engine.s.history} xLabel="t / s" unit="m"/>
 </StudyShell>;
}
