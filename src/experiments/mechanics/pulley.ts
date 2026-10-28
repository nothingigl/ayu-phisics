import { Engine } from '../../simulation/Engine';
import { base, g } from '../../simulation/model';
/** Quasi-static ideal pulleys, massless inextensible rope, no friction. */
export function pulleyValues(mass: number, strands: 1 | 2, pull: number) {
  const m = Number.isFinite(mass) ? Math.max(1,Math.min(50,mass)) : 10;
  const n = strands === 2 ? 2 : 1;
  const s = Number.isFinite(pull) ? Math.max(0,Math.min(1.8*n,pull)) : 0;
  const height=s/n, force=m*g/n;
  return {mass:m,n,pull:s,height,force,weight:m*g,work:force*s,potential:m*g*height};
}
export class PulleySimulation {
  mass=10; strands:1|2=1; pull=0; speed=.3; revision=0;
  engine:Engine;
  constructor(){this.engine=new Engine({id:22,params:[],init:()=>base({x:0}),step:(s,_p,dt)=>{
    this.pull=Math.min(1.8*this.strands,this.pull+this.speed*dt);s.x=this.pull/this.strands;
    if(this.pull>=1.8*this.strands)s.ended=true;this.revision++;
  },resize(){},dispose(){}});}
  get values(){return pulleyValues(this.mass,this.strands,this.pull);}
  pause(){this.engine.pause();this.revision++;}
  reset(){this.engine.reset();this.pull=0;this.revision++;}
  configure(mass:number,strands:1|2){this.reset();this.mass=pulleyValues(mass,strands,0).mass;this.strands=strands;}
  move(pull:number){if(!Number.isFinite(pull))return;this.pause();this.pull=pulleyValues(this.mass,this.strands,pull).pull;this.engine.s.x=this.values.height;this.engine.s.ended=this.pull>=1.8*this.strands;this.revision++;}
  dispose(){this.engine.dispose();}
}
