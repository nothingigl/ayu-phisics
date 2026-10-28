export const MU0 = 4 * Math.PI * 1e-7;
export const AREA = .008;
export const WIDTH = .14;
export type MagneticId = 19 | 20 | 21;
export type MagneticParams = {
    turns: number;
    field: number;
    resistance: number;
    speed: number;
    omega: number;
    current: number;
    polarity: number;
    electromagnetic: boolean;
};
export const defaults = (): MagneticParams => ({ turns: 100, field: .08, resistance: 10, speed: .3, omega: 45, current: 1, polarity: 1, electromagnetic: false });
export function coilFlux(x: number, p: MagneticParams) {
    return p.polarity * p.field * AREA / (1 + (x / WIDTH) ** 2) ** 1.5;
}
export function fluxGradient(x: number, p: MagneticParams) {
    return -3 * p.polarity * p.field * AREA * x / (WIDTH * WIDTH) / (1 + (x / WIDTH) ** 2) ** 2.5;
}
export function generator(angle: number, p: MagneticParams, omega = p.omega * Math.PI / 180) {
    const flux = p.polarity * p.field * AREA * Math.cos(angle);
    const emf = p.turns * p.polarity * p.field * AREA * omega * Math.sin(angle);
    return { flux, emf, current: emf / p.resistance, power: emf * emf / p.resistance };
}
export function induction(x: number, velocity: number, p: MagneticParams) {
    const emf = -p.turns * fluxGradient(x, p) * velocity;
    const current = emf / p.resistance;
    return { flux: coilFlux(x, p), emf, current, power: emf * current, force: current * p.turns * fluxGradient(x, p) };
}
// Finite pole-pair approximation for directions outside a bar/coil; no monopoles are claimed.
export function fieldVector(x: number, y: number, cx: number, cy: number, p: MagneticParams): [
    number,
    number
] {
    const strength = p.polarity * (p.electromagnetic ? p.current * p.turns / 100 : 1);
    let bx = 0, by = 0;
    for (const [offset, sign] of [[-.13, 1], [.13, -1]]) {
        const dx = x - cx - offset, dy = y - cy;
        const r2 = dx * dx + dy * dy + .0025;
        const factor = sign * strength / Math.pow(r2, 1.5);
        bx += dx * factor;
        by += dy * factor;
    }
    return [bx, by];
}
export const centreField = (p: MagneticParams) => MU0 * p.turns * p.current * p.polarity / .24;
