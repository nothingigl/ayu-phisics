import {test} from 'node:test';
import assert from 'node:assert/strict';
import {defaults,coilFlux,fluxGradient,induction,generator,fieldVector,centreField,AREA} from '../experiments/magnetism/model';
import {MagneticSimulation} from '../experiments/magnetism/runtime';
const close=(a:number,b:number,tolerance=1e-8)=>assert.ok(Math.abs(a-b)<=tolerance,`${a} != ${b}`);
test('axial flux derivative matches the analytic gradient',()=>{
 const p=defaults();for(const x of [-.6,-.2,-.05,0,.05,.2,.6])close((coilFlux(x+1e-6,p)-coilFlux(x-1e-6,p))/2e-6,fluxGradient(x,p),1e-9);
});
test('Faraday signals reverse on entry/exit, speed reversal and pole reversal; stationary EMF is zero',()=>{
 const p=defaults(),entry=induction(-.1,.3,p),exit=induction(.1,.3,p);
 close(entry.emf,-exit.emf);close(entry.emf,-induction(-.1,-.3,p).emf);close(entry.emf,-induction(-.1,.3,{...p,polarity:-1}).emf);
 close(induction(-.1,0,p).emf,0);close(induction(0,.3,p).emf,0);
 close(induction(-.1,.6,p).emf,entry.emf*2);
});
test('Lenz force opposes motion and mechanical power equals resistive power',()=>{
 for(const x of [-.2,-.1,.1,.2])for(const v of [-.5,.5]){
  const r=induction(x,v,defaults());assert.ok(r.force*v<0);close(-r.force*v,r.power);close(r.power,r.current*r.current*10);
 }
});
test('generator has quadrature flux and EMF with correct speed/turn/load scaling',()=>{
 const p=defaults(),maximum=generator(Math.PI/2,p);
 close(generator(0,p).flux,p.field*AREA);close(generator(0,p).emf,0);close(maximum.flux,0);
 close(generator(3*Math.PI/2,p).emf,-maximum.emf);
 close(generator(Math.PI/2,{...p,turns:200}).emf,2*maximum.emf);
 close(generator(Math.PI/2,{...p,omega:-45}).emf,-maximum.emf);
 close(generator(Math.PI/2,{...p,resistance:20}).current,maximum.current/2);
 close(generator(1,p,0).emf,0);
});
test('outside field arrows reverse with poles/current and vanish with zero current',()=>{
 const p=defaults(),field=fieldVector(-.5,0,0,0,p);assert.ok(field[0]<0);
 const reversed=fieldVector(-.5,0,0,0,{...p,polarity:-1});close(reversed[0],-field[0]);
 const off={...p,electromagnetic:true,current:0};assert.deepEqual(fieldVector(.2,.2,0,0,off),[0,0]);close(centreField(off),0);
 close(centreField({...p,current:2}),2*centreField(p));
 for(let x=-.8;x<=.8;x+=.04)for(let y=-.4;y<=.4;y+=.04)assert.ok(fieldVector(x,y,0,0,p).every(Number.isFinite));
});
test('fixed-step coil motion integrates Faraday flux change and energy balance',()=>{
 const s=new MagneticSimulation(20);s.start();const flux=s.flux;let integral=0;
 for(let i=0;i<80;i++){s.engine.advance(s.engine.dt);integral+=s.emf*s.engine.dt}
 close(integral,-s.p.turns*(s.flux-flux));assert.ok(s.energy>0);close(s.work,s.energy);
 s.pause();const snapshot=JSON.stringify({t:s.engine.s.t,x:s.x,e:s.energy,history:s.history});
 s.engine.advance(1);s.engine.frame(1e6);assert.equal(JSON.stringify({t:s.engine.s.t,x:s.x,e:s.energy,history:s.history}),snapshot);close(s.emf,0);
 s.reset();close(s.engine.s.t,0);close(s.energy,0);close(s.work,0);assert.equal(s.history.length,0);close(s.x,-.42);
});
test('manual motion works without auto, stops at target and never generates energy when idle',()=>{
 for(const id of [20,21] as const){const s=new MagneticSimulation(id);s.move(id===20?.2:90);assert.equal(s.automatic,false);
 for(let i=0;i<240;i++)s.engine.advance(s.engine.dt);
 close(id===20?s.x:s.angle,id===20?.2:90);assert.ok(s.energy>0);assert.equal(s.engine.running,false);close(s.emf,0);
 const energy=s.energy;s.set('field',.1);s.set('turns',150);s.set('polarity',-1);s.engine.advance(1);close(s.energy,energy);close(s.emf,0);
 }
});
test('generator energy is stable over many rotations and history remains bounded',()=>{
 const s=new MagneticSimulation(21);s.p.omega=90;s.start();const duration=40;
 for(let i=0;i<duration*120;i++)s.engine.advance(s.engine.dt);
 const amplitude=s.p.turns*s.p.field*AREA*Math.PI/2;
 close(s.energy,amplitude*amplitude/(2*s.p.resistance)*duration,1e-8);assert.ok(s.history.length<=240);close(s.work,s.energy);
 s.set('resistance',0);assert.equal(s.p.resistance,1);s.set('field',NaN);assert.ok(Number.isFinite(s.p.field));
});


test('starting auto from either manual end position has no displacement or EMF impulse',()=>{
 for(const target of [-.65,.65]){
  const s=new MagneticSimulation(20);s.move(target);for(let i=0;i<180;i++)s.engine.advance(s.engine.dt);
  const before=s.x;s.start();s.engine.advance(s.engine.dt);
  assert.ok(Math.abs(s.x-before)<=s.p.speed*s.engine.dt+1e-10);
  assert.ok(Math.abs(s.emf)<.02);
 }
});
