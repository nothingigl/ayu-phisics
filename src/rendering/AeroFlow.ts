import type { Dictionary } from '../i18n';
import type { State, Values } from '../simulation/model';
import { createAirflow, airflowKey, wakeWidth, wakeCenter } from '../simulation/airflow';
import { flowY, type Point } from './geometry';
export function drawAeroFlow(c: CanvasRenderingContext2D, id: number, s: State, p: Values, scale: number, originX: number, originY: number, detail: number, color: (v: string) => string, t: Dictionary) {
    // Paused parameter edits receive a fresh preview; theme/resize never mutate state.
    const air = s.airflow?.profile.key === airflowKey(id, p) ? s.airflow : createAirflow(id, p);
    const profile = air.profile;
    const flowTime = air.distance / (.48 * Math.max(.1, p.flow));
    c.save();
    c.translate(originX, originY);
    c.scale(scale, -scale);
    const path = (points: Point[], stroke: string, width: number, alpha = 1) => {
        if (points.length < 2)
            return;
        c.beginPath();
        points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
        c.strokeStyle = stroke;
        c.lineWidth = width;
        c.globalAlpha = alpha;
        c.stroke();
        c.globalAlpha = 1;
    };
    const arrow = (x: number, y: number, dx: number, dy: number, size = .12) => {
        const a = Math.atan2(dy, dx);
        path([[x - size * Math.cos(a - .48), y - size * Math.sin(a - .48)], [x, y], [x - size * Math.cos(a + .48), y - size * Math.sin(a + .48)]], color('#507a77'), .027, .8);
    };
    // Translucent, bounded shear-layer envelope: tint denotes mixing, not dirt/smoke.
    for (const band of [1, .62]) {
        const top: Point[] = [], bottom: Point[] = [];
        const length = Math.min(20 - profile.start, profile.length * 1.5);
        for (let i = 0; i <= 48; i++) {
            const d = i / 48 * length;
            const grow = 1 - Math.exp(-d / .3);
            const width = wakeWidth(profile, d) * band * grow;
            const middle = wakeCenter(profile, d) + .08 * profile.strength * Math.sin(d * 1.8 - air.distance * 1.25) * grow;
            top.push([profile.start + d, middle + width]);
            bottom.unshift([profile.start + d, middle - width]);
        }
        const gradient = c.createLinearGradient(profile.start, 0, profile.start + length, 0);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(.12, color('#8db7aa'));
        gradient.addColorStop(1, 'transparent');
        c.beginPath();
        [...top, ...bottom].forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
        c.closePath();
        c.globalAlpha = .11 * profile.strength;
        c.fillStyle = gradient;
        c.fill();
        c.globalAlpha = 1;
    }
    const lanes = detail < 30 ? 12 : 18;
    for (let lane = 0; lane < lanes; lane++) {
        const base = .32 + lane * (9.36 / (lanes - 1));
        const points: Point[] = Array.from({ length: 141 }, (_, i) => { const x = i / 7; return [x, flowY(x, base, id, p, flowTime)]; });
        path(points, color('#89b9af'), .022, .55);
        // Repeated tangent arrows make the carrier-flow direction unambiguous.
        for (const x of [1.6, 5.2, 14.6, 18.4])
            if (lane % 3 === 0) {
                const y = flowY(x, base, id, p, s.t), next = flowY(x + .06, base, id, p, flowTime);
                arrow(x, y, .06, next - y, .13);
            }
    }
    const ambientCount = Math.min(64, Math.max(20, detail));
    for (let i = 0; i < ambientCount; i++) {
        const tracer = air.ambient[Math.floor(i * 64 / ambientCount)];
        path(tracer.trail, color('#3e9291'), .035, .65);
        c.beginPath();
        c.arc(tracer.x, tracer.y, .035, 0, Math.PI * 2);
        c.fillStyle = color('#3e9291');
        c.fill();
    }
    const wakeCount = Math.min(48, Math.max(18, Math.round(detail * .7)));
    for (let i = 0; i < wakeCount; i++) {
        const tracer = air.wake[Math.floor(i * 48 / wakeCount)], distance = tracer.x - profile.start;
        const fade = Math.max(0, Math.exp(-distance / (profile.length * .8))) * Math.min(1, profile.strength + .15);
        path(tracer.trail, color('#b38050'), .036, fade * .85);
        c.globalAlpha = fade * .8;
        c.fillStyle = color('#b38050');
        c.beginPath();
        c.arc(tracer.x, tracer.y, .029, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 1;
    }
    c.restore();
    // Screen-space labels stay legible on phones without affecting world geometry.
    c.fillStyle = color('#536e68');
    c.font = '12px system-ui';
    c.fillText(t.airDirection + ' → ' + p.flow + ' m/s', originX + 12, originY - 9.15 * scale);
    c.fillText(t.wakeLabel, originX + 12, originY - .45 * scale);
}
