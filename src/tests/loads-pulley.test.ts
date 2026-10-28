import {test} from 'node:test';
import assert from 'node:assert/strict';
import {solveCircuit,CircuitError} from '../experiments/electricity/solver';
import {preset} from '../experiments/electricity/presets';
import {CircuitSimulation} from '../experiments/electricity/runtime';
import {counterweightValues,PulleySimulation} from '../experiments/mechanics/pulley';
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
test('two-mass fixed pulley follows Atwood dynamics, balance and reversal',()=>{
 const v=counterweightValues(2,4,1);near(v.acceleration,9.81/3);near(v.tension,2*(9.81+v.acceleration));near(v.tension,4*(9.81-v.acceleration));
 near(counterweightValues(4,2,1).acceleration,-v.acceleration);near(counterweightValues(8,8,1).acceleration,0);
});
test('movable pulley obeys both Newton equations and the 2:1 constraint',()=>{
 const v=counterweightValues(10,7,2);near(v.leftSupport-10*9.81,10*v.acceleration);near(7*9.81-v.tension,7*v.rightAcceleration);near(v.rightAcceleration,2*v.acceleration);
 near(counterweightValues(14,7,2).acceleration,0);assert.ok(counterweightValues(10,10,2).acceleration>0);
});
test('exact fixed-step motion and total energy remain consistent before and at travel stop',()=>{
 for(const n of [1,2] as const)for(const pair of [[10,7],[7,10]]){
  const s=new PulleySimulation();s.configure(pair[0],n,pair[1]);s.engine.start();const a=s.values.acceleration;
  for(let i=0;i<24;i++)s.engine.advance(1/120);near(s.pull,.5*a*.2**2);near(s.velocity,a*.2);near(s.values.total,0);
  const time=s.engine.s.t,x=s.pull,v=s.velocity;s.pause();s.engine.frame(1e6);s.engine.advance(1);near(s.pull,x);near(s.velocity,v);near(s.engine.s.t,time);
  s.engine.start();s.engine.frame(1e6);near(s.pull,x);
  for(let i=0;i<1000;i++)s.engine.advance(1/120);near(Math.abs(s.pull),.8);near(s.velocity,0);assert.equal(s.engine.running,false);near(s.values.total,0);assert.ok(s.dissipated>0);
 }
});
test('direct manipulation and mass edits clear velocity, history and time without invented energy',()=>{
 const s=new PulleySimulation();s.configure(10,2,7);s.engine.start();for(let i=0;i<40;i++)s.engine.advance(1/120);assert.ok(s.engine.s.history.length>0);
 s.move(.4);assert.equal(s.engine.running,false);near(s.velocity,0);near(s.values.total,0);near(s.engine.s.t,0);assert.deepEqual(s.engine.s.history,[]);near(s.values.rightDisplacement,.8);
 s.move(NaN);near(s.pull,.4);s.move(999);near(s.pull,.8);s.configure(0,1,100);near(s.mass,1);near(s.rightMass,50);near(s.pull,0);
 assert.ok(Object.values(counterweightValues(NaN,Infinity,2)).every(Number.isFinite));
});
import {lampState} from '../rendering/lamp';
import {induction,defaults} from '../experiments/magnetism/model';
import {rotorPoint} from '../experiments/magnetism/geometry';
test('lamp has a true off state and visible low-power on state; induction lights for both current signs',()=>{
 for(const power of [0,-1,NaN,Infinity])assert.equal(lampState(power).on,false);
 const low=lampState(.0001),high=lampState(3);assert.ok(low.on&&low.visual>.35);assert.ok(high.visual>low.visual);near(lampState(0).visual,0);
 const p=defaults(),enter=induction(-.1,.3,p),leave=induction(.1,.3,p);assert.ok(enter.current*leave.current<0);near(lampState(enter.power,.002).brightness,lampState(leave.power,.002).brightness);assert.equal(lampState(induction(.1,0,p).power).on,false);
});
test('generator oblique winding is visible at zero angle, periodic and finite through full rotation',()=>{
 assert.ok(Math.abs(rotorPoint(0,.24,0)[0]-rotorPoint(0,-.24,0)[0])>.15);
 for(let degree=0;degree<=360;degree++){const angle=degree*Math.PI/180;for(const u of [-.24,.24])for(const y of [-.16,.16])assert.ok(rotorPoint(angle,u,y).every(Number.isFinite));}
 const a=rotorPoint(0,.24,.16),b=rotorPoint(2*Math.PI,.24,.16);near(a[0],b[0]);near(a[1],b[1]);
});
