import {test} from 'node:test';
import assert from 'node:assert/strict';
import {solveCircuit,CircuitError} from '../experiments/electricity/solver';
import {preset} from '../experiments/electricity/presets';
import {CircuitSimulation} from '../experiments/electricity/runtime';
import {pulleyValues,PulleySimulation} from '../experiments/mechanics/pulley';
const near=(a:number,b:number,tol=1e-8)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
test('bulb and heater presets obey KCL, UI = I²R and open switch removes power',()=>{
 for(const mode of [5,6]){
  const c=preset(mode),load=c.parts.find(p=>p.kind==='lamp'||p.kind==='heater')!;
  const r=solveCircuit(c.parts,c.wires),expected=6/(12+load.value+.001);
  near(r.current[load.id],expected);near(r.voltage[load.id]*r.current[load.id],expected**2*load.value);
  Object.values(r.nodeBalance).forEach(x=>near(x,0));
  c.parts.find(p=>p.kind==='switch')!.closed=false;
  const off=solveCircuit(c.parts,c.wires);near(off.current[load.id],0);
 }
});
test('rheostat reduces load current and power; invalid load resistance is rejected',()=>{
 const c=preset(5),a=solveCircuit(c.parts,c.wires);
 c.parts.find(p=>p.kind==='rheostat')!.value=100;
 const b=solveCircuit(c.parts,c.wires);assert.ok(b.current.L<a.current.L);assert.ok(b.voltage.L*b.current.L<a.voltage.L*a.current.L);
 for(const kind of ['lamp','heater','rheostat'] as const){
  assert.throws(()=>solveCircuit([{id:'bad',kind,value:0}],[]),CircuitError);
  assert.throws(()=>solveCircuit([{id:'bad',kind,value:NaN}],[]),CircuitError);
 }
});
test('heater accumulates actual electrical energy; pause freezes and reset clears heat',()=>{
 const s=new CircuitSimulation(preset(6));s.engine.start();for(let i=0;i<120;i++)s.engine.advance(1/120);
 const power=s.result!.current.H*s.result!.voltage.H;near(s.heat.H,power);
 const time=s.engine.s.t,energy=s.heat.H;s.engine.pause();s.engine.advance(1/120);near(s.heat.H,energy);near(s.engine.s.t,time);
 s.reset();assert.deepEqual(s.heat,{});assert.equal(s.engine.s.t,0);assert.deepEqual(s.history,[]);
});
test('fixed and movable pulleys trade force for distance and conserve lifting work',()=>{
 for(const mass of [1,10,50])for(const n of [1,2] as const)for(const height of [0,.3,1.8]){
  const v=pulleyValues(mass,n,height*n);near(v.force*n,mass*9.81);near(v.height,height);near(v.work,v.potential);near(v.work,mass*9.81*height);
 }
 const a=pulleyValues(10,1,1),b=pulleyValues(10,2,2);near(a.height,b.height);near(a.force,2*b.force);near(a.work,b.work);
});
test('pulley lift uses fixed simulation time, stops at limit, and resets histories on mode change',()=>{
 const s=new PulleySimulation();s.configure(12,2);s.engine.start();for(let i=0;i<120;i++)s.engine.advance(1/120);near(s.pull,.3);near(s.values.height,.15);
 s.pause();const time=s.engine.s.t,pull=s.pull;s.engine.frame(200000);near(s.pull,pull);near(s.engine.s.t,time);
 s.engine.start();s.engine.frame(200000);near(s.pull,pull);
 for(let i=0;i<2000;i++)s.engine.advance(1/120);near(s.pull,3.6);assert.equal(s.engine.running,false);assert.ok(s.engine.s.history.length<=240);
 s.configure(20,1);near(s.pull,0);near(s.engine.s.t,0);assert.deepEqual(s.engine.s.history,[]);near(s.values.force,196.2);
});
test('pulley direct manipulation is bounded, pauses auto and rejects nonfinite input',()=>{
 const s=new PulleySimulation();s.engine.start();s.move(.8);assert.equal(s.engine.running,false);near(s.values.height,.8);
 s.move(NaN);near(s.pull,.8);s.move(999);near(s.pull,1.8);assert.equal(s.engine.s.ended,true);
 assert.ok(Number.isFinite(pulleyValues(NaN,2,Infinity).work));
 s.configure(0,2);near(s.mass,1);s.move(1);near(s.values.height,.5);
});
