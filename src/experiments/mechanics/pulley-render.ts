import type { PulleySimulation } from './pulley';
import type { ExtensionMessages } from '../../i18n/extension';
export function pulleyGeometry(sim:PulleySimulation){
 const h=sim.values.height, movable=sim.strands===2;
 return {loadX:movable?270:240,loadY:(movable?340:360)-55*h,handleX:movable?360:300,handleY:180+55*sim.pull,cy:300-55*h};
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
 line(90,42,425,42,color('edge'),8);for(let x=100;x<430;x+=16)line(x,40,x+10,28,color('edge'),1);
 line(moving?330:270,42,moving?330:270,85,color('edge'),7);
 wheel(moving?330:270,85,sim.pull*55/30);
 c.strokeStyle=color('warmInk');c.lineWidth=4;c.lineCap='round';c.beginPath();
 if(moving){wheel(270,q.cy,-sim.pull*55/60);c.beginPath();c.moveTo(240,42);c.lineTo(240,q.cy);c.arc(270,q.cy,30,Math.PI,0,true);c.lineTo(300,85);c.arc(330,85,30,Math.PI,2*Math.PI);c.lineTo(360,q.handleY);}
 else {c.moveTo(240,q.loadY-12);c.lineTo(240,85);c.arc(270,85,30,Math.PI,2*Math.PI);c.lineTo(300,q.handleY);}
 c.strokeStyle=color('warmInk');c.lineWidth=4;c.stroke();if(moving)line(270,q.cy,270,q.loadY-12,color('edge'),5);
 c.fillStyle=color('teal');c.beginPath();c.roundRect(q.loadX-35,q.loadY-12,70,58,7);c.fill();
 c.fillStyle=color('bg');c.font='bold '+(18/Math.min(1,k))+'px system-ui';c.textAlign='center';c.fillText(sim.mass+' kg',q.loadX,q.loadY+23);
 line(q.handleX-13,q.handleY,q.handleX+13,q.handleY,color('teal'),9);
 line(q.handleX,q.handleY+14,q.handleX,q.handleY+43,color('teal'),2);line(q.handleX,q.handleY+43,q.handleX-6,q.handleY+35,color('teal'),2);line(q.handleX,q.handleY+43,q.handleX+6,q.handleY+35,color('teal'),2);
 text('F = '+sim.values.force.toFixed(1)+' N',q.handleX+25,Math.min(450,q.handleY+67));
 text('h = '+sim.values.height.toFixed(2)+' m',125,q.loadY+15);
 line(90,420,430,420,color('grid'),1);text('s = '+sim.pull.toFixed(2)+' m',160,454);
}
