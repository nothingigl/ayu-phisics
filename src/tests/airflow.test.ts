import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wakeProfile, wakeWidth, wakeIntensity, wakeVelocity, wakeVortices } from '../simulation/airflow';
import { bodyPolygon, inside } from '../rendering/geometry';
import { Engine } from '../simulation/Engine';
import tunnel from '../experiments/aerodynamics/13';
import wing from '../experiments/aerodynamics/14';
const settings = { x: 9, h: 5, angle: 0, shape: 0, flow: 8 };
test('blunt bodies have wider stronger wakes; wing separation grows smoothly', () => {
    const plate = wakeProfile(13, { ...settings, shape: 1 }), drop = wakeProfile(13, { ...settings, shape: 2 });
    assert.ok(plate.strength > drop.strength);
    assert.ok(wakeWidth(plate, 2) > wakeWidth(drop, 2));
    const low = wakeProfile(14, { ...settings, angle: 8 }), high = wakeProfile(14, { ...settings, angle: 35 });
    assert.ok(high.strength > low.strength * 2);
    assert.ok(high.width > low.width);
    for (let a = -30; a < 44; a += .2) {
        assert.ok(Math.abs(wakeProfile(14, { ...settings, angle: a + .2 }).strength - wakeProfile(14, { ...settings, angle: a }).strength) < .03);
    }
});
test('wake is downstream, fades with distance, has finite cores and downstream advection', () => {
    const profile = wakeProfile(13, settings);
    assert.equal(wakeIntensity(profile, profile.start - 1, profile.y), 0);
    assert.ok(wakeIntensity(profile, profile.start + 2, profile.y) > wakeIntensity(profile, profile.start + 30, profile.y));
    const first = wakeVortices(profile, 8, .1), later = wakeVortices(profile, 8, .2);
    assert.ok(later[0].x > first[0].x);
    assert.equal(first[0].spin, -first[1].spin);
    for (const core of first)
        assert.ok(wakeVelocity(profile, first, core.x, core.y, 8).every(Number.isFinite));
    const far = wakeVelocity(profile, first, profile.start + 100, profile.y, 8);
    assert.ok(Math.abs(far[0] - 8 * .76) < .03);
    const period = profile.spacing / (8 * .48);
    const before = wakeVortices(profile, 8, period - 1e-7), after = wakeVortices(profile, 8, period + 1e-7);
    assert.ok(Math.abs(before[0].x - after[1].x) < 1e-5);
    assert.equal(before[0].spin, after[1].spin);
});
test('advected particles and bounded trail segments stay outside moved and rotated solids', () => {
    for (const model of [tunnel, wing])
        for (const shape of [0, 1, 2, 3])
            for (const angle of [-60, -30, 0, 45, 60]) {
                const e = new Engine(model);
                e.set('shape', shape);
                e.set('angle', angle);
                e.set('flow', 20);
                e.set('x', 14);
                e.set('h', 3);
                const poly = bodyPolygon(model.id, e.p);
                e.start();
                for (let step = 0; step < 360; step++) {
                    e.advance(1 / 120);
                    if (step % 30 !== 0)
                        continue;
                    const air = e.s.airflow!;
                    assert.equal(air.ambient.length + air.wake.length, 112);
                    for (const particle of [...air.ambient, ...air.wake]) {
                        assert.ok(Number.isFinite(particle.x + particle.y));
                        assert.equal(inside([particle.x, particle.y], poly), false);
                        assert.ok(particle.trail.length <= 16);
                        for (let i = 1; i < particle.trail.length; i++) {
                            const a = particle.trail[i - 1], b = particle.trail[i];
                            for (const t of [.25, .5, .75])
                                assert.equal(inside([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], poly), false);
                        }
                    }
                }
            }
});
test('pause freezes all airflow particles and reset restores the complete initial preview', () => {
    const e = new Engine(tunnel), initial = JSON.stringify(e.s.airflow);
    e.start();
    for (let i = 0; i < 240; i++)
        e.advance(1 / 120);
    assert.notEqual(JSON.stringify(e.s.airflow), initial);
    e.pause();
    const paused = JSON.stringify(e.s);
    e.advance(1);
    e.frame(10000);
    assert.equal(JSON.stringify(e.s), paused);
    e.reset();
    assert.equal(e.s.t, 0);
    assert.equal(JSON.stringify(e.s.airflow), initial);
});
test('live speed changes advance existing vortices without relocating their history', () => {
    const e = new Engine(tunnel);
    e.start();
    for (let i = 0; i < 30; i++)
        e.advance(1 / 120);
    const before = e.s.airflow!.vortices[0].x;
    const history = JSON.stringify(e.s.airflow!.wake.map(p => p.trail));
    e.set('flow', 20);
    assert.equal(JSON.stringify(e.s.airflow!.wake.map(p => p.trail)), history);
    e.advance(1 / 120);
    assert.ok(Math.abs(e.s.airflow!.vortices[0].x - before - 20 * .48 / 120) < 1e-9);
});
