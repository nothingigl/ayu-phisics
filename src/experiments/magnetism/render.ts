import { fieldVector } from './model';
import type { MagneticSimulation } from './runtime';
import type { ExtensionMessages } from '../../i18n/extension';
export class MagneticRenderer {
    c: CanvasRenderingContext2D;
    w = 800;
    h = 450;
    scale = 400;
    colors: Record<string, string> = {};
    background = document.createElement('canvas');
    constructor(public canvas: HTMLCanvasElement) { this.c = canvas.getContext('2d')!; this.resize(); }
    resize() {
        const r = this.canvas.getBoundingClientRect();
        this.w = Math.max(1, r.width);
        this.h = Math.max(1, r.height);
        this.scale = this.w / 1.8;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        this.canvas.width = Math.round(this.w * dpr);
        this.canvas.height = Math.round(this.h * dpr);
        this.background.width = this.canvas.width;
        this.background.height = this.canvas.height;
        const css = getComputedStyle(document.documentElement);
        for (const key of ['bg', 'text', 'grid', 'edge', 'teal', 'warmInk', 'blue', 'flow', 'handle'])
            this.colors[key] = css.getPropertyValue('--scene-' + key).trim();
        const b = this.background.getContext('2d')!;
        b.fillStyle = this.colors.bg;
        b.fillRect(0, 0, this.background.width, this.background.height);
    }
    X(x: number) { return this.w / 2 + x * this.scale; }
    Y(y: number) { return this.h / 2 - y * this.scale; }
    point(clientX: number, clientY: number) { const b = this.canvas.getBoundingClientRect(); return { x: (clientX - b.left - this.w / 2) / this.scale, y: (this.h / 2 - clientY + b.top) / this.scale }; }
    line(points: number[][], color = this.colors.edge, width = 1.5, dash: number[] = []) { const c = this.c; c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(this.X(x), this.Y(y)) : c.moveTo(this.X(x), this.Y(y))); c.strokeStyle = color; c.lineWidth = width; c.setLineDash(dash); c.stroke(); c.setLineDash([]); }
    arrow(x: number, y: number, dx: number, dy: number, color = this.colors.teal) { const c = this.c, px = this.X(x), py = this.Y(y), qx = this.X(x + dx), qy = this.Y(y + dy), a = Math.atan2(qy - py, qx - px); c.strokeStyle = color; c.lineWidth = 1.6; c.beginPath(); c.moveTo(px, py); c.lineTo(qx, qy); c.lineTo(qx - 5 * Math.cos(a - .55), qy - 5 * Math.sin(a - .55)); c.moveTo(qx, qy); c.lineTo(qx - 5 * Math.cos(a + .55), qy - 5 * Math.sin(a + .55)); c.stroke(); }
    text(text: string, x: number, y: number, align: CanvasTextAlign = 'center', color = this.colors.text) { const c = this.c; c.font = '14px system-ui'; c.textAlign = align; c.fillStyle = color; c.fillText(text, this.X(x), this.Y(y)); }
    plate(x:number,y:number,w:number,h:number,fill=this.colors.edge){
        const c=this.c;c.fillStyle=fill;c.beginPath();c.roundRect(this.X(x),this.Y(y),w*this.scale,h*this.scale,Math.min(5,.015*this.scale));c.fill();
    }
    magnet(sim: MagneticSimulation) {
        const c=this.c,w=.26*this.scale,h=.12*this.scale,x=this.X(sim.x)-w/2,y=this.Y(sim.y)-h/2,positive=sim.p.polarity>0;
        c.save();
        c.fillStyle=this.colors.edge;c.beginPath();c.roundRect(x-1,y-1,w+2,h+7,5);c.fill();
        for(let i=0;i<2;i++){
            const north=(i===0)===positive,gradient=c.createLinearGradient(0,y,0,y+h);
            gradient.addColorStop(0,north?'#c96675':'#5c8cca');gradient.addColorStop(.3,north?'#b43c54':'#2e65a9');gradient.addColorStop(1,north?'#7f293c':'#214779');
            c.fillStyle=gradient;c.beginPath();c.roundRect(x+i*w/2,y,w/2,h,4);c.fill();
        }
        c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1;c.beginPath();c.moveTo(x+5,y+3);c.lineTo(x+w-5,y+3);c.stroke();
        c.font=Math.max(14,Math.min(24,h*.5))+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';
        c.fillText(positive?'N':'S',x+w/4,y+h/2);c.fillText(positive?'S':'N',x+w*.75,y+h/2);c.restore();
    }
    coil(x:number,y:number,front=false){
        const c=this.c;
        if(!front){
            // Open insulating bobbin: the bore stays visible around the moving magnet.
            for(const end of [-.1,.1]){
                c.strokeStyle=this.colors.edge;c.lineWidth=Math.max(4,this.scale*.014);c.beginPath();c.ellipse(this.X(x+end),this.Y(y),.039*this.scale,.175*this.scale,0,0,2*Math.PI);c.stroke();
            }
        }
        for(let i=0;i<12;i++){
            const cx=this.X(x+(i-5.5)*.014),cy=this.Y(y),rx=.034*this.scale,ry=.16*this.scale;
            const copper=c.createLinearGradient(cx-rx,cy-ry,cx+rx,cy+ry);copper.addColorStop(0,'#b6743f');copper.addColorStop(.25,'#e2a76e');copper.addColorStop(.55,'#855027');copper.addColorStop(.8,'#c98b51');copper.addColorStop(1,'#8f542e');
            c.strokeStyle=copper;c.lineWidth=Math.max(2,this.scale*.006);c.beginPath();c.ellipse(cx,cy,rx,ry,0,front?Math.PI/2:-Math.PI/2,front?Math.PI*1.5:Math.PI/2);c.stroke();
        }
    }
    meter(x:number,y:number,value:number){
        const c=this.c,r=Math.max(16,.047*this.scale),cx=this.X(x),cy=this.Y(y);
        c.fillStyle=this.colors.bg;c.strokeStyle=this.colors.edge;c.lineWidth=3;c.beginPath();c.arc(cx,cy,r,0,2*Math.PI);c.fill();c.stroke();
        c.lineWidth=1;c.strokeStyle=this.colors.edge;
        for(let i=0;i<=6;i++){const a=Math.PI+(i/6)*Math.PI;c.beginPath();c.moveTo(cx+Math.cos(a)*r*.68,cy+Math.sin(a)*r*.68);c.lineTo(cx+Math.cos(a)*r*.82,cy+Math.sin(a)*r*.82);c.stroke();}
        const angle=-Math.PI/2+Math.max(-1,Math.min(1,value))*1.1;c.strokeStyle=this.colors.blue;c.lineWidth=2;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(angle)*r*.66,cy+Math.sin(angle)*r*.66);c.stroke();c.fillStyle=this.colors.blue;c.beginPath();c.arc(cx,cy,2,0,2*Math.PI);c.fill();
    }
    apparatusBase(){
        const c=this.c;
        this.plate(-.76,-.39,1.5,.055,this.colors.edge);
        for(const x of [-.69,.65]){c.fillStyle=this.colors.bg;c.beginPath();c.arc(this.X(x),this.Y(-.415),2.5,0,Math.PI*2);c.fill();}
    }
    draw(sim: MagneticSimulation, m: ExtensionMessages) {
        const c = this.c;
        this.scale = sim.id === 19 ? this.w / 1.8 : Math.max(1, Math.min(this.w / 1.8, (this.h - 70) / .98));
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.drawImage(this.background, 0, 0);
        c.setTransform(this.canvas.width / this.w, 0, 0, this.canvas.height / this.h, 0, 0);
        c.save();
        c.beginPath();
        c.rect(0, 0, this.w, this.h);
        c.clip();
        this.line([[-.8, 0], [.8, 0]], this.colors.edge, 1, [5, 7]);
        if (sim.id === 19) {
            const step = this.w < 500 ? 36 : 40;
            for (let py = 38; py < this.h - 40; py += step)
                for (let px = 28; px < this.w - 20; px += step) {
                    const x = (px - this.w / 2) / this.scale, y = (this.h / 2 - py) / this.scale;
                    if (Math.abs(x - sim.x) < .17 && Math.abs(y - sim.y) < .19)
                        continue;
                    const [bx, by] = fieldVector(x, y, sim.x, sim.y, sim.p), n = Math.hypot(bx, by);
                    if (n < 1e-8)
                        continue;
                    this.arrow(x, y, bx / n * 12 / this.scale, by / n * 12 / this.scale);
                }
            if (sim.p.electromagnetic) {
                this.coil(sim.x, sim.y);
                const sign = sim.p.current * sim.p.polarity;
                this.text(sign === 0 ? '—' : sign > 0 ? 'N' : 'S', sim.x - .13, sim.y + .21);
                this.text(sign === 0 ? '—' : sign > 0 ? 'S' : 'N', sim.x + .13, sim.y + .21);
            }
            else
                this.magnet(sim);
        }
        else if (sim.id === 20) {
            this.apparatusBase();
            // Linear guide, bushings and coil feet; depth ordering lets the bar pass through the bore.
            this.line([[-.76,-.09],[.75,-.09]],this.colors.edge,4);
            for(const x of [-.09,.09])this.plate(x-.014,-.17,.028,.22,this.colors.edge);
            this.line([[-.085,-.16],[-.085,-.30],[.61,-.30],[.61,-.14],[.10,-.14]],this.colors.warmInk,3);
            this.coil(0,0);
            this.magnet(sim);
            this.coil(0,0,true);
            this.plate(-.12,-.16,.24,.025,this.colors.edge);
            this.meter(.61,-.19,sim.emf*3);
            this.text(m.coil+' · N = '+sim.p.turns,0,.23);
            this.text(sim.p.resistance+' Ω',.60,-.36);
            this.text('I',.61,-.19-.025,'center',this.colors.blue);
            if(Math.abs(sim.current)>1e-6){
                const sign=Math.sign(sim.current);
                this.arrow(.29-sign*.065,-.30,sign*.13,0,this.colors.teal);
            }
            // Graduated guide is illustrative; numerical position is authoritative.
            for(let i=-6;i<=6;i++)this.line([[i*.1,-.105],[i*.1,-.12]],this.colors.edge,1);
        }
        else {
            this.apparatusBase();
            for(const [x,label,north] of [[-.67,sim.p.polarity>0?'N':'S',true],[.67,sim.p.polarity>0?'S':'N',false]] as const){
                this.plate(x-.075,-.22,.15,.17,this.colors.edge);
                const g=c.createLinearGradient(this.X(x-.08),0,this.X(x+.08),0);
                g.addColorStop(0,north?'#812d3e':'#244a7c');g.addColorStop(.4,north?'#c45468':'#477bb9');g.addColorStop(1,north?'#a6344c':'#295b96');
                c.fillStyle=g;c.beginPath();c.roundRect(this.X(x-.08),this.Y(.23),.16*this.scale,.45*this.scale,6);c.fill();
                this.text(label,x,.015,'center','#fff');
            }
            for(const y of [-.12,0,.12])this.arrow(sim.p.polarity>0?-.5:.5,y,sim.p.polarity*.95,0);
            // Vertical shaft and rotating frame in perspective. At zero angle the frame is edge-on.
            this.line([[0,.29],[0,-.33]],this.colors.edge,7);
            const a=sim.angle*Math.PI/180;
            const frame=[[-.21,-.16],[.21,-.16],[.21,.16],[-.21,.16],[-.21,-.16]];
            for(let turn=0;turn<4;turn++){
                const inset=1-turn*.05;
                const points=frame.map(([u,v])=>[u*inset*Math.sin(a),v*inset+.20*u*Math.cos(a)]);
                this.line(points,this.colors.warmInk,Math.max(1.5,this.scale*.006));
            }
            // Two independent slip rings with brushes keep the alternating connection (not a split-ring commutator).
            for(const [y,x] of [[-.235,-.055],[-.28,.055]]){
                c.strokeStyle=this.colors.warmInk;c.lineWidth=4;c.beginPath();c.ellipse(this.X(0),this.Y(y),.042*this.scale,.014*this.scale,0,0,2*Math.PI);c.stroke();
                this.plate(x-.012,y+.01,.024,.03,this.colors.edge);
                const wire = x < 0 ? [[x,y],[-.12,y],[-.12,-.19],[.55,-.19],[.55,-.21]] : [[x,y],[x,-.36],[.55,-.36],[.55,-.304]];
                this.line(wire,this.colors.warmInk,2);
            }
            this.plate(.25,-.344,.12,.032,this.colors.bg);
            this.line([[.25,-.344],[.37,-.344],[.37,-.376],[.25,-.376],[.25,-.344]],this.colors.warmInk,2);
            this.meter(.55,-.257,sim.emf*3);
            this.text(m.loadLabel+' · '+sim.p.resistance+' Ω',.43,-.505);
            this.arrow(0,0,.25*Math.cos(a),.25*Math.sin(a),this.colors.blue);
            c.beginPath();c.arc(this.X(.25*Math.cos(a)),this.Y(.25*Math.sin(a)),6,0,2*Math.PI);c.fillStyle=this.colors.blue;c.fill();
            this.text('n',.30*Math.cos(a),.30*Math.sin(a),'center',this.colors.blue);
            this.text('θ = '+sim.angle.toFixed(1)+'°',-.36,-.32);
            this.plate(-.06,.31,.12,.045,this.colors.edge);
            this.text(m.shaft,0,.37);
        }
        c.restore();
        c.fillStyle = this.colors.text;
        c.textAlign = 'left';
        c.font = '12px system-ui';
        c.fillText(sim.id === 19 ? m.northSouth : m.schematic, 16, this.h - 16);
    }
    dispose() { this.background.width = this.background.height = 0; }
}
