import type { State, Values } from './model';
import { bodyPolygon, flowY, type Point } from '../rendering/geometry';
export type WakeProfile = {
    key: string;
    start: number;
    y: number;
    width: number;
    strength: number;
    length: number;
    drift: number;
    spacing: number;
};
export type Vortex = {
    x: number;
    y: number;
    core: number;
    spin: number;
    strength: number;
};
export type AirTracer = {
    x: number;
    y: number;
    lane: number;
    age: number;
    trail: Point[];
};
export type AirflowState = {
    profile: WakeProfile;
    ambient: AirTracer[];
    wake: AirTracer[];
    vortices: Vortex[];
    sample: number;
    distance: number;
};
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const airflowKey = (id: number, p: Values) => [id, p.shape, p.x, p.h, p.angle].join('/');
// These are bounded visual parameters, NOT measured aerodynamic coefficients.
export function wakeProfile(id: number, p: Values): WakeProfile {
    const poly = bodyPolygon(id, p), start = Math.max(...poly.map(v => v[0])) + .1;
    const rear = poly.filter(v => v[0] > start - .35);
    const y = rear.reduce((sum, v) => sum + v[1], 0) / rear.length;
    const height = Math.max(...poly.map(v => v[1])) - Math.min(...poly.map(v => v[1]));
    const angle = Math.abs(p.angle) * Math.PI / 180;
    const separation = smooth(10, 27, Math.abs(p.angle));
    const strength = id === 14 ? .12 + .95 * separation :
        p.shape === 0 ? .82 : p.shape === 1 ? .45 + .7 * Math.abs(Math.cos(angle)) :
            p.shape === 2 ? .12 + .8 * Math.sin(angle) ** 2 : .68 + .3 * Math.sin(angle) ** 2;
    const width = Math.max(.12, height * (id === 14 ? .12 + .22 * separation : p.shape === 2 ? .13 : .25));
    return { key: airflowKey(id, p), start, y, width, strength, length: 4 + strength * 5,
        drift: id === 14 ? -.22 * Math.sin(2 * p.angle * Math.PI / 180) * (1 - .65 * separation) : 0,
        spacing: 1.1 + height * .3 };
}
export const wakeWidth = (p: WakeProfile, d: number) => p.width + .13 * Math.max(0, d);
export const wakeCenter = (p: WakeProfile, d: number) => p.y + p.drift * Math.max(0, d) / (1 + Math.max(0, d) / 7);
export function wakeIntensity(p: WakeProfile, x: number, y: number) {
    const d = x - p.start;
    if (d <= 0)
        return 0;
    const width = wakeWidth(p, d), relative = (y - wakeCenter(p, d)) / width;
    return p.strength * smooth(0, .5, d) * Math.exp(-d / p.length) * Math.exp(-relative * relative);
}
export function wakeVortices(p: WakeProfile, flow: number, time: number): Vortex[] {
    return wakeVorticesAtDistance(p, Math.max(0, time) * flow * .48);
}
export function wakeVorticesAtDistance(p: WakeProfile, distance: number): Vortex[] {
    const clock = distance / p.spacing, phase = clock % 1;
    const result: Vortex[] = [];
    for (let i = 0; i < 9; i++) {
        const position = i + phase, d = position * p.spacing;
        if (d > p.length * 1.6)
            break;
        const spin = (Math.floor(clock) - i) % 2 === 0 ? -1 : 1;
        result.push({ x: p.start + d, y: wakeCenter(p, d) + spin * wakeWidth(p, d) * .6,
            core: .17 + d * .065, spin,
            strength: p.strength * (1 - Math.exp(-d / .4)) * Math.exp(-d / (p.length * .85)) });
    }
    return result;
}
// A regularised vortex field plus a recovering velocity deficit. No singular cores.
export function wakeVelocity(p: WakeProfile, vortices: Vortex[], x: number, y: number, flow: number): Point {
    const intensity = wakeIntensity(p, x, y);
    let u = flow * (.76 - .5 * intensity), v = p.drift * flow * .2 * intensity;
    for (const core of vortices) {
        const dx = x - core.x, dy = y - core.y;
        const factor = flow * .45 * core.strength * core.spin / (dx * dx + dy * dy + core.core * core.core);
        u -= dy * factor;
        v += dx * factor;
    }
    // Near-wake return flow is local; inlet and far field continue downstream.
    return [Math.max(-flow * .3, Math.min(flow * 1.6, u)), Math.max(-flow, Math.min(flow, v))];
}
function wakeSeed(i: number, p: WakeProfile, initial: boolean): AirTracer {
    const d = initial ? .18 + ((i * .61803398875) % 1) * Math.min(9, p.length) : .08 + (i % 5) * .035;
    const lane = 2 * ((i * .754877666) % 1) - 1;
    const x = p.start + d, y = wakeCenter(p, d) + lane * wakeWidth(p, d) * .9;
    return { x, y, lane, age: 0, trail: [] };
}
export function createAirflow(id: number, p: Values): AirflowState {
    const profile = wakeProfile(id, p);
    return { profile, sample: 0, distance: 0, vortices: wakeVortices(profile, p.flow, 0),
        ambient: Array.from({ length: 64 }, (_, i) => {
            const x = (i * .61803398875 % 1) * 20, lane = .3 + (i * .754877666 % 1) * 9.4;
            return { x, y: flowY(x, lane, id, p), lane, age: 0, trail: [] };
        }), wake: Array.from({ length: 48 }, (_, i) => wakeSeed(i, profile, true)) };
}
export function advanceAirflow(s: State, p: Values, dt: number, id: number) {
    if (!s.airflow || s.airflow.profile.key !== airflowKey(id, p))
        s.airflow = createAirflow(id, p);
    const air = s.airflow, profile = air.profile;
    air.distance += p.flow * .48 * dt;
    air.vortices = wakeVorticesAtDistance(profile, air.distance);
    air.sample += dt;
    const sample = air.sample >= 1 / 30;
    if (sample)
        air.sample -= 1 / 30;
    for (const tracer of air.ambient) {
        const deficit = wakeIntensity(profile, tracer.x, tracer.y);
        const speed = p.flow * (.72 - .35 * deficit);
        tracer.x += speed * dt;
        if (tracer.x > 20) {
            tracer.x -= 20;
            tracer.trail = [];
        }
        tracer.y = flowY(tracer.x, tracer.lane, id, p, air.distance / (.48 * Math.max(.1, p.flow)));
        if (sample) {
            tracer.trail.push([tracer.x, tracer.y]);
            if (tracer.trail.length > 10)
                tracer.trail.shift();
        }
    }
    air.wake.forEach((tracer, i) => {
        const a = wakeVelocity(profile, air.vortices, tracer.x, tracer.y, p.flow);
        const b = wakeVelocity(profile, air.vortices, tracer.x + a[0] * dt / 2, tracer.y + a[1] * dt / 2, p.flow);
        tracer.x += b[0] * dt;
        tracer.y += b[1] * dt;
        tracer.age += dt;
        if (tracer.x < profile.start + .02 || tracer.x > 20.3 || tracer.x > profile.start + profile.length * 1.7 || tracer.y < .15 || tracer.y > 9.85 || tracer.age > 18 / Math.max(1, p.flow) * 5) {
            Object.assign(tracer, wakeSeed(i, profile, false));
        }
        else if (sample) {
            tracer.trail.push([tracer.x, tracer.y]);
            if (tracer.trail.length > 16)
                tracer.trail.shift();
        }
    });
}
