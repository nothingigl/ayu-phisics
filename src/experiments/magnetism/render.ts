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
    magnet(sim: MagneticSimulation) {
        const c = this.c, w = .26 * this.scale, h = .12 * this.scale, x = this.X(sim.x) - w / 2, y = this.Y(sim.y) - h / 2;
        const positive = sim.p.polarity > 0;
        c.fillStyle = positive ? '#b23d55' : '#295fa5';
        c.beginPath();
        c.roundRect(x, y, w / 2, h, 5);
        c.fill();
        c.fillStyle = positive ? '#295fa5' : '#b23d55';
        c.beginPath();
        c.roundRect(x + w / 2, y, w / 2, h, 5);
        c.fill();
        c.font = Math.max(14, Math.min(24, h * .5)) + 'px system-ui';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = '#fff';
        c.fillText(positive ? 'N' : 'S', x + w / 4, y + h / 2);
        c.fillText(positive ? 'S' : 'N', x + w * .75, y + h / 2);
        c.textBaseline = 'alphabetic';
    }
    coil(x: number, y: number, front = false) { const c = this.c; c.strokeStyle = this.colors.warmInk; c.lineWidth = Math.max(2, this.scale * .007); for (let i = 0; i < 8; i++) {
        c.beginPath();
        c.ellipse(this.X(x + (i - 3.5) * .021), this.Y(y), .034 * this.scale, .16 * this.scale, 0, front ? Math.PI / 2 : 0, front ? Math.PI * 1.5 : Math.PI * 2);
        c.stroke();
    } }
    draw(sim: MagneticSimulation, m: ExtensionMessages) {
        const c = this.c;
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
            this.line([[-.08, -.16], [-.08, -.29], [.61, -.29], [.61, 0], [.1, 0]], this.colors.warmInk, 3);
            c.fillStyle = this.colors.bg;
            c.strokeStyle = this.colors.warmInk;
            c.lineWidth = 3;
            c.beginPath();
            c.arc(this.X(.61), this.Y(-.17), Math.max(14, .044 * this.scale), 0, 2 * Math.PI);
            c.fill();
            c.stroke();
            const needle = Math.max(-1, Math.min(1, sim.emf * 3));
            this.line([[.61, -.17], [.61 + needle * .025, -.135]], this.colors.blue, 2);
            this.coil(0, 0);
            this.magnet(sim);
            this.coil(0, 0, true);
            this.text(m.coil + ' · N = ' + sim.p.turns, 0, .23);
            this.text(sim.p.resistance + ' Ω', .6, -.36);
        }
        else {
            for (const [x, label, fill] of [[-.67, sim.p.polarity > 0 ? 'N' : 'S', '#b23d55'], [.67, sim.p.polarity > 0 ? 'S' : 'N', '#295fa5']] as const) {
                c.fillStyle = fill;
                c.beginPath();
                c.roundRect(this.X(x - .07), this.Y(.21), .14 * this.scale, .42 * this.scale, 6);
                c.fill();
                this.text(label, x, 0, 'center', '#fff');
            }
            for (const y of [-.1, 0, .1])
                this.arrow(sim.p.polarity > 0 ? -.5 : .5, y, sim.p.polarity * .95, 0);
            const a = sim.angle * Math.PI / 180, points = [[-.16, -.12], [.16, -.12], [.16, .12], [-.16, .12], [-.16, -.12]].map(([x, y]) => [x * Math.sin(a) + y * Math.cos(a), x * Math.cos(a) - y * Math.sin(a)]);
            this.line(points, this.colors.warmInk, 5);
            this.arrow(0, 0, .25 * Math.cos(a), .25 * Math.sin(a), this.colors.blue);
            c.beginPath();c.arc(this.X(.25*Math.cos(a)),this.Y(.25*Math.sin(a)),6,0,2*Math.PI);c.fillStyle=this.colors.blue;c.fill();
            this.text('n',.3*Math.cos(a),.3*Math.sin(a),'center',this.colors.blue);
            this.line([[0, -.2], [0, -.31], [.36, -.31]], this.colors.edge, 2);
            this.text('θ = ' + sim.angle.toFixed(1) + '°', 0, -.37);
        }
        c.restore();
        c.fillStyle = this.colors.text;
        c.textAlign = 'left';
        c.font = '12px system-ui';
        c.fillText(sim.id === 19 ? m.northSouth : m.schematic, 16, this.h - 16);
    }
    dispose() { this.background.width = this.background.height = 0; }
}
