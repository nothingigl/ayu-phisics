import type { PulleySimulation } from './pulley';
import type { ExtensionMessages } from '../../i18n/extension';
export function pulleyGeometry(sim:PulleySimulation){
 const moving=sim.strands===2,q=sim.pull;
 return {loadX:210,loadY:280-90*q,handleX:moving?330:310,handleY:240+90*sim.strands*q,cy:228-90*q};
}
export function pulleyViewport(width:number,height:number){
 const scale=Math.max(.01,Math.min(width/380,height/480));
 return {scale,x:width/2-260*scale,y:(height-480*scale)/2};
}
export function drawPulley(canvas:HTMLCanvasElement,sim:PulleySimulation,m:ExtensionMessages){
 const css=getComputedStyle(document.documentElement),color=(k:string)=>css.getPropertyValue('--scene-'+k).trim();
 const c=canvas.getContext('2d')!,r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5);
 const width=Math.max(1,Math.round(r.width*dpr)),height=Math.max(1,Math.round(r.height*dpr));
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
 c.setTransform(1,0,0,1,0,0);c.fillStyle=color('bg');c.fillRect(0,0,width,height);
 const view=pulleyViewport(r.width,r.height),k=view.scale;c.setTransform(dpr*k,0,0,dpr*k,dpr*view.x,dpr*view.y);
 const line=(x:number,y:number,X:number,Y:number,stroke=color('edge'),thickness=3)=>{c.strokeStyle=stroke;c.lineWidth=thickness;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();};
 const text=(s:string,x:number,y:number)=>{c.fillStyle=color('text');c.font=(14/Math.min(1,k))+'px system-ui';c.textAlign='center';c.fillText(s,x,y);};
 const wheel=(x:number,y:number,angle:number)=>{
  const metal=c.createLinearGradient(x-30,y-30,x+30,y+30);metal.addColorStop(0,color('fill'));metal.addColorStop(.5,color('edge'));metal.addColorStop(1,color('fill'));
  c.fillStyle=metal;c.strokeStyle=color('edge');c.lineWidth=3;c.beginPath();c.arc(x,y,30,0,Math.PI*2);c.fill();c.stroke();
  c.save();c.translate(x,y);c.rotate(angle);for(let i=0;i<4;i++){c.rotate(Math.PI/2);line(7,0,24,0,color('bg'),3);}c.restore();c.fillStyle=color('text');c.beginPath();c.arc(x,y,6,0,2*Math.PI);c.fill();
 };
 const q=pulleyGeometry(sim),moving=sim.strands===2;
 line(90,35,425,35,color('edge'),8);for(let x=100;x<430;x+=16)line(x,33,x+10,21,color('edge'),1);
 // A redirecting upper sheave and a genuinely moving lower sheave in the second mode.
 const upperX=moving?290:260,upperR=moving?40:50;
 const sheave=(x:number,y:number,r:number,angle:number)=>{c.save();c.translate(x,y);c.scale(r/30,r/30);wheel(0,0,angle);c.restore();};
 line(upperX,35,upperX,85,color('edge'),7);sheave(upperX,85,upperR,sim.pull*90*sim.strands/upperR);
 if(moving)sheave(210,q.cy,40,-sim.pull*90/40);
 c.strokeStyle=color('warmInk');c.lineWidth=4;c.lineCap='round';c.beginPath();
 if(moving){c.moveTo(170,35);c.lineTo(170,q.cy);c.arc(210,q.cy,40,Math.PI,0,true);c.lineTo(250,85);c.arc(290,85,40,Math.PI,2*Math.PI);c.lineTo(330,q.handleY);}
 else {c.moveTo(210,q.loadY);c.lineTo(210,85);c.arc(260,85,50,Math.PI,2*Math.PI);c.lineTo(310,q.handleY);}
 c.stroke();if(moving)line(210,q.cy,210,q.loadY,color('edge'),5);
 const load=(x:number,y:number,mass:number,label:string,fill:string)=>{
  c.fillStyle=fill;c.beginPath();c.roundRect(x-35,y,70,58,7);c.fill();
  c.strokeStyle=color('text');c.lineWidth=1;c.stroke();
  c.fillStyle=color('bg');c.font='bold '+(17/Math.min(1,k))+'px system-ui';c.textAlign='center';c.fillText(mass+' kg',x,y+35);
  c.font=(12/Math.min(1,k))+'px system-ui';c.fillText(label,x,y+16);
 };
 load(q.loadX,q.loadY,sim.mass,'m₁',color('teal'));load(q.handleX,q.handleY,sim.rightMass,'m₂',color('blue'));
 const forceArrow=(x:number,y:number,sign:number,label:string)=>{line(x,y,x,y+sign*30,color('text'),2);line(x,y+sign*30,x-5,y+sign*23,color('text'),2);line(x,y+sign*30,x+5,y+sign*23,color('text'),2);text(label,x+(x<260?-38:38),y+sign*18);};
 if(!sim.engine.s.ended){forceArrow(q.loadX-43,q.loadY+29,-1,moving?'2T':'T');forceArrow(q.handleX+43,q.handleY+29,-1,'T');}
 line(90,458,430,458,color('grid'),1);text('q = '+sim.pull.toFixed(2)+' m',145,442);
}
