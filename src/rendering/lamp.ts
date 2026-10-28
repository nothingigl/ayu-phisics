/** Electrical power is unchanged; the contrast boost is an explicitly illustrative display curve. */
export function lampState(power:number,ratedPower=3){
 const safe=Number.isFinite(power)?Math.max(0,power):0;
 const on=safe>1e-9,brightness=Math.min(1,safe/Math.max(1e-9,ratedPower));
 return {on,brightness,visual:on?.38+.62*Math.pow(brightness,.35):0,power:safe};
}
export function drawLamp(c:CanvasRenderingContext2D,x:number,y:number,r:number,power:number,colors:Record<string,string>,ratedPower=3){
 const state=lampState(power,ratedPower);c.save();c.translate(x,y);
 if(state.on){
  const glow=c.createRadialGradient(0,0,r*.3,0,0,r*2);glow.addColorStop(0,`rgba(255,196,55,${.35*state.visual})`);glow.addColorStop(1,'rgba(255,196,55,0)');
  c.fillStyle=glow;c.beginPath();c.arc(0,0,r*2,0,Math.PI*2);c.fill();
 }
 c.fillStyle=state.on?`rgb(255,${Math.round(181+65*state.visual)},${Math.round(66+94*state.visual)})`:colors.fill||colors.bg;c.strokeStyle=state.on?'#8b5615':colors.edge;c.lineWidth=2;
 c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();c.stroke();
 c.strokeStyle=state.on?'#6e4311':colors.text;c.lineWidth=state.on?3:2;c.beginPath();c.moveTo(-r*.55,-r*.5);c.lineTo(r*.55,r*.5);c.moveTo(-r*.55,r*.5);c.lineTo(r*.55,-r*.5);c.stroke();
 if(state.on){c.strokeStyle=colors.text;c.lineWidth=2;c.globalAlpha=.5+.5*state.visual;for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.moveTo(Math.cos(a)*r*1.28,Math.sin(a)*r*1.28);c.lineTo(Math.cos(a)*r*1.65,Math.sin(a)*r*1.65);c.stroke();}}
 c.restore();return state;
}
