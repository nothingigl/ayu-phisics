import { Engine } from '../../simulation/Engine';
import { base } from '../../simulation/model';
import { AREA, defaults, coilFlux, generator, type MagneticId, type MagneticParams } from './model';
export class MagneticSimulation {
    p = defaults();
    x = -.42;
    y = 0;
    angle = 0;
    energy = 0;
    work = 0;
    emf = 0;
    current = 0;
    power = 0;
    flux = 0;
    history: [
        number,
        number
    ][] = [];
    engine: Engine;
    automatic = false;
    target: number | null = null;
    direction = 1;
    sample = 0;
    revision = 0;
    constructor(public id: MagneticId) {
        this.engine = new Engine({ id, params: [], init: () => base({}), step: (_s, _p, dt) => this.step(dt), resize() { }, dispose() { } });
        this.updateFlux();
    }
    updateFlux() { this.flux = this.id === 21 ? generator(this.angle * Math.PI / 180, this.p, 0).flux : coilFlux(this.x, this.p); }
    zero() { this.emf = this.current = this.power = 0; }
    pause() { this.engine.pause(); this.automatic = false; this.target = null; this.zero(); this.revision++; }
    start() { if (this.id === 19)
        return; this.target = null; this.automatic = true; this.engine.start(); this.revision++; }
    reset() { this.engine.reset(); this.x = -.42; this.y = 0; this.angle = 0; this.energy = this.work = 0; this.target = null; this.automatic = false; this.direction = 1; this.history = []; this.sample = 0; this.zero(); this.updateFlux(); this.revision++; }
    set(key: keyof MagneticParams, value: number | boolean) {
        if (typeof value === 'number' && !Number.isFinite(value))
            return;
        const ranges: Partial<Record<keyof MagneticParams, [
            number,
            number
        ]>> = { turns: [10, 400], field: [.005, .2], resistance: [1, 100], speed: [.05, .8], omega: [-180, 180], current: [-3, 3], polarity: [-1, 1] };
        if (typeof value === 'number') {
            const r = ranges[key];
            if (r)
                value = Math.max(r[0], Math.min(r[1], value));
            if (key === 'turns')
                value = Math.round(value);
        }
        this.p = { ...this.p, [key]: value };
        this.updateFlux();
        if (!this.engine.running)
            this.zero();
        this.revision++;
    }
    move(value: number, height = this.y) {
        if (!Number.isFinite(value + height))
            return;
        if (this.id === 19) {
            this.x = Math.max(-.65, Math.min(.65, value));
            this.y = Math.max(-.28, Math.min(.28, height));
            this.revision++;
            return;
        }
        if (this.automatic) {
            this.pause();
        }
        this.target = this.id === 21 ? ((value % 360) + 360) % 360 : Math.max(-.65, Math.min(.65, value));
        this.automatic = false;
        if (!this.engine.running)
            this.engine.start();
        this.revision++;
    }
    append(time: number) { this.history.push([time, this.emf]); if (this.history.length > 240)
        this.history.shift(); }
    step(dt: number) {
        const before = this.id === 21 ? this.angle * Math.PI / 180 : this.x;
        const oldFlux = this.flux;
        let reached = false;
        if (this.target !== null) {
            const current = this.id === 21 ? this.angle : this.x;
            const delta = this.id === 21 ? ((this.target - current + 540) % 360) - 180 : this.target - current;
            const change = Math.sign(delta) * Math.min(Math.abs(delta), (this.id === 21 ? 240 : 1.2) * dt);
            if (this.id === 21)
                this.angle = ((this.angle + change) % 360 + 360) % 360;
            else
                this.x += change;
            reached = Math.abs(delta - change) < 1e-9;
        }
        else if (this.automatic) {
            if (this.id === 21)
                this.angle = ((this.angle + this.p.omega * dt) % 360 + 360) % 360;
            else {
                this.x += this.direction * this.p.speed * dt;
                if (this.x > .65) {
                    this.x = 1.3 - this.x;
                    this.direction = -1;
                }
                if (this.x < -.65) {
                    this.x = -1.3 - this.x;
                    this.direction = 1;
                }
            }
        }
        else
            return;
        this.updateFlux();
        if (this.id === 20)
            this.emf = -this.p.turns * (this.flux - oldFlux) / dt;
        else {
            let delta = this.angle * Math.PI / 180 - before;
            if (delta > Math.PI)
                delta -= 2 * Math.PI;
            if (delta < -Math.PI)
                delta += 2 * Math.PI;
            this.emf = generator(before + delta / 2, this.p, delta / dt).emf;
        }
        this.current = this.emf / this.p.resistance;
        this.power = this.emf * this.current;
        this.energy += this.power * dt;
        this.work += this.power * dt;
        this.sample += dt;
        if (this.sample >= .05) {
            this.sample -= .05;
            this.append(this.engine.s.t + dt);
        }
        if (reached) {
            this.engine.pause();
            this.target = null;
            this.zero();
            this.append(this.engine.s.t + dt);
        }
        this.revision++;
    }
    dispose() { this.engine.dispose(); }
}
