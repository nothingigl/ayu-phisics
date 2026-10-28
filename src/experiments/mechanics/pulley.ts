import { Engine } from '../../simulation/Engine';
import { base, g } from '../../simulation/model';
const mass=(value:number)=>Number.isFinite(value)?Math.max(1,Math.min(50,value)):10;
/** q is left load displacement upward; right load moves n*q downward. */
export function counterweightValues(left:number,right:number,strands:1|2){
 const m1=mass(left),m2=mass(right),n=strands===2?2:1;
 const inertia=m1+n*n*m2,acceleration=(n*m2-m1)*g/inertia;
 const tension=m2*(g-n*acceleration);
 return {m1,m2,n,inertia,acceleration,tension,leftSupport:n*tension,rightAcceleration:n*acceleration};
}
export class PulleySimulation {
 mass=10; rightMass=7; strands:1|2=1; pull=0; origin=0; velocity=0; dissipated=0; revision=0;
 engine:Engine;
 constructor(){this.engine=new Engine({id:22,params:[],init:()=>base({x:0}),step:(s,_p,dt)=>{
  const {acceleration:a,inertia}=this.values;
  const next=this.pull+this.velocity*dt+.5*a*dt*dt;
  if(next>=.8||next<=-.8){
   const limit=next>=.8?.8:-.8;
   const impactSpeedSquared=Math.max(0,this.velocity*this.velocity+2*a*(limit-this.pull));
   this.dissipated+=.5*inertia*impactSpeedSquared;this.pull=limit;this.velocity=0;s.ended=true;
  } else {this.pull=next;this.velocity+=a*dt;}
  s.x=this.pull;s.v=this.velocity;this.revision++;
 },resize(){},dispose(){}});}
 get values(){
  const v=counterweightValues(this.mass,this.rightMass,this.strands);
  const kinetic=.5*v.inertia*this.velocity**2,potential=(v.m1-v.n*v.m2)*g*(this.pull-this.origin);
  return {...v,height:this.pull,rightDisplacement:this.strands*this.pull,kinetic,potential,total:kinetic+potential+this.dissipated};
 }
 pause(){this.engine.pause();this.revision++;}
 reset(){this.engine.reset();this.pull=this.origin=this.velocity=this.dissipated=0;this.revision++;}
 configure(left:number,strands:1|2,right=this.rightMass){this.reset();this.mass=mass(left);this.rightMass=mass(right);this.strands=strands;}
 move(position:number){
  if(!Number.isFinite(position))return;
  this.reset();this.pull=Math.max(-.8,Math.min(.8,position));this.origin=this.pull;this.engine.s.x=this.pull;this.revision++;
 }
 dispose(){this.engine.dispose();}
}
