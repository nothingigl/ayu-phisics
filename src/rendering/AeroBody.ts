import type { Values } from '../simulation/model';
import { bodyPolygon } from './geometry';

// Cache the material illustration; animation frames only place this small sprite.
// Its clipping contour is the same contour used by the airflow envelope.
export class AeroBody {
  private sprite = document.createElement('canvas');
  private key = '';
  draw(c: CanvasRenderingContext2D, id: number, p: Values, scale: number,
    dpr: number, x: number, y: number, color: (value: string) => string) {
    const shape = id === 14 ? 4 : p.shape;
    const edge = color('#397374'), light = color('#f5c18e');
    const key = [shape, scale, dpr, edge, light].join('/');
    const size = 6 * scale;
    if (key !== this.key) {
      this.key = key;
      this.sprite.width = this.sprite.height = Math.ceil(size * dpr);
      const g = this.sprite.getContext('2d')!;
      g.setTransform(scale * dpr, 0, 0, -scale * dpr, size * dpr / 2, size * dpr / 2);
      const contour = bodyPolygon(id, { ...p, x: 0, h: 0, angle: 0 })
        .map(([a,b]) => [a - (id === 14 ? 10 : 0), b - (id === 14 ? 5 : 0)]);
      const path = new Path2D();
      contour.forEach(([a,b],i) => i ? path.lineTo(a,b) : path.moveTo(a,b));
      path.closePath();
      const gradient = (stops: [number,string][]) => {
        const v = g.createLinearGradient(0,1.6,0,-1.6);
        stops.forEach(([at,tint]) => v.addColorStop(at,tint)); return v;
      };
      const metal = gradient([[0,'#ecf2ec'],[0.3,'#afc1b8'],[0.49,'#dbe5df'],[0.74,'#7c9588'],[1,'#536e62']]);
      const paint = gradient([[0,'#c4dbd1'],[0.3,'#71a294'],[0.52,'#46796d'],[0.8,'#31594f'],[1,'#23433b']]);
      const line = (pts: number[][], tint: string, width = .025) => {
        g.beginPath(); pts.forEach(([a,b],i) => i ? g.lineTo(a,b) : g.moveTo(a,b));
        g.strokeStyle=tint; g.lineWidth=width; g.stroke();
      };
      const disk = (a:number,b:number,r:number,fill:string) => {
        g.beginPath();g.arc(a,b,r,0,Math.PI*2);g.fillStyle=fill;g.fill();
      };
      g.fillStyle = shape === 3 ? paint : metal;
      g.fill(path);
      g.save();g.clip(path);
      if (shape === 0) {
        const round = g.createRadialGradient(-.4,.5,.03,0,0,1.2);
        round.addColorStop(0,'#eff5ef');round.addColorStop(.55,'#adc1b5');round.addColorStop(.86,'#6c8979');round.addColorStop(1,'#3d5d4b');
        g.fillStyle=round;g.fillRect(-1.2,-1.2,2.4,2.4);
        g.beginPath();g.arc(0,0,1.03,0,Math.PI*2);g.strokeStyle='#e0ebe1';g.lineWidth=.035;g.stroke();
        g.beginPath();g.ellipse(-.29,.38,.57,.33,-.4,0,Math.PI*2);g.fillStyle='#ffffff22';g.fill();
        disk(0,0,.14,'#718d7d');disk(-.025,.03,.085,'#c3d2c7');
      } else if (shape === 1) {
        g.fillStyle='#567064';g.fillRect(.065,-1.5,.085,3);
        line([[-.08,-1.43],[-.08,1.43]],'#f2f6f0',.028);
        for(const b of [-1.2,-.6,0,.6,1.2]) {
          disk(-.005,b,.052,'#496558');disk(-.012,b+.012,.025,'#d3e0d6');
          line([[-.024,b],[.018,b]],'#557063',.016);
        }
      } else if (shape === 3) {
        // The tyres stay inside the aerodynamic silhouette, including while rotated.
        for(const a of [-1.2,1.2]) {
          disk(a,-.35,.37,'#25332e');disk(a,-.35,.255,'#94aa9f');disk(a,-.35,.17,'#465e53');
          for(let j=0;j<6;j++){const t=j*Math.PI/3;line([[a,-.35],[a+.21*Math.cos(t),-.35+.21*Math.sin(t)]],'#d8e3da',.035)}
          disk(a,-.35,.065,'#c1d1c7');
        }
        const glass = gradient([[0,'#a5c6ca'],[.45,'#456875'],[1,'#263e49']]);
        g.fillStyle=glass;g.beginPath();g.moveTo(-1.12,.38);g.lineTo(-.72,.89);g.lineTo(.24,.89);g.lineTo(.75,.38);g.closePath();g.fill();
        line([[-.31,.9],[-.31,.38]],'#b6d0c3',.07);
        line([[-1.09,.47],[-.7,.82],[-.4,.82]],'#d5e5df',.028);
        line([[-.26,.3],[-.24,-.17],[.63,-.17],[.68,.26]],'#234b40',.023);
        line([[-1.7,.21],[-1.18,.2]],'#9ec1ad',.035);
        line([[.87,.27],[1.64,.17]],'#b3cfbc',.035);
        line([[-.9,.29],[-.72,.29]],'#d3ddd1',.04);
        g.fillStyle='#e8dec0';g.fillRect(-1.86,-.01,.16,.13);
        g.fillStyle='#ad6859';g.fillRect(1.7,.02,.16,.13);
        line([[-1.85,-.22],[-1.55,-.22]],'#263d32',.055);
        line([[1.55,-.22],[1.88,-.22]],'#263d32',.055);
      } else {
        // Curved highlight and shallow panel seams suggest a manufactured skin.
        g.beginPath();g.moveTo(-1.7,.12);g.bezierCurveTo(-1.2,.55,-.25,.49,1.45,.06);
        g.strokeStyle='#f1f6efbb';g.lineWidth=.045;g.stroke();
        g.beginPath();g.moveTo(-1.55,-.08);g.bezierCurveTo(-.6,-.13,.65,-.02,1.7,.0);
        g.strokeStyle='#48695c';g.lineWidth=.02;g.stroke();
        if(shape === 4) {
          for(const a of [-1.15,-.35,.5,1.2]) {
            line([[a,-.2],[a,.6]],'#678477',.018);
            for(const b of [.03,.16])disk(a-.05,b,.022,'#edf3e9');
          }
          line([[-1.8,0],[1.85,0]],'#7b9588',.016);
        } else {
          line([[-.82,-.76],[-.82,.76]],'#839f90',.02);
        }
      }
      g.restore();
      g.strokeStyle=edge;g.lineWidth=.045;g.stroke(path);
    }
    c.save();c.translate(x,y);c.rotate((id === 14 ? 1 : -1)*p.angle*Math.PI/180);
    c.drawImage(this.sprite,-size/2,-size/2,size,size);c.restore();
  }
  dispose(){this.sprite.width=this.sprite.height=0;this.key='';}
}
