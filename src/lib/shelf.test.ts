import { describe, expect, it } from 'vitest';
import {
  advanceSpring,
  clamp,
  nearestStopIndex,
  project,
  rubberband,
  trackVelocity,
} from './shelf';

describe('shelf motion math', () => {
  it('projects momentum with Apple exponential decay', () => {
    expect(project(0)).toBe(0);
    expect(project(1000, 0.998)).toBeCloseTo(499, 5);
    expect(project(-1000, 0.998)).toBeCloseTo(-499, 5);
    expect(project(1000, 0.99)).toBeCloseTo(99, 5);
    expect(Number.isFinite(project(1000, 1))).toBe(true);
  });

  it('resists progressively past an edge and stays signed', () => {
    expect(rubberband(0, 1000)).toBe(0);
    expect(rubberband(100, 1000)).toBeGreaterThan(0);
    expect(rubberband(100, 1000)).toBeLessThan(100);
    expect(rubberband(400, 1000)).toBeGreaterThan(rubberband(100, 1000));
    expect(rubberband(-100, 1000)).toBeCloseTo(-rubberband(100, 1000), 6);
    expect(rubberband(100, 0)).toBe(0);
    expect(rubberband(100000, 1000)).toBeLessThan(1000);
  });

  it('snaps to the stop nearest the projected landing point', () => {
    const stops = [0, 500, 1000];
    expect(nearestStopIndex(200, 0, stops)).toBe(0);
    expect(nearestStopIndex(260, 0, stops)).toBe(1);
    expect(nearestStopIndex(900, 0, stops)).toBe(2);
    // A fast flick throws the shelf forward even though the pointer stopped short.
    expect(nearestStopIndex(260, 1500, stops)).toBe(2);
    expect(nearestStopIndex(260, 1500, [])).toBe(0);
  });

  it('drops momentum when motion is reduced', () => {
    expect(nearestStopIndex(260, 1500, [0, 500, 1000], { reducedMotion: true })).toBe(1);
    expect(nearestStopIndex(200, 1500, [0, 500, 1000], { reducedMotion: true })).toBe(0);
  });

  it('measures velocity over the most recent window only', () => {
    expect(trackVelocity([])).toBe(0);
    expect(trackVelocity([{ position: 10, time: 100 }])).toBe(0);
    expect(
      trackVelocity([
        { position: 0, time: 0 },
        { position: 50, time: 50 },
        { position: 100, time: 100 },
      ])
    ).toBeCloseTo(1000, 5);
    expect(
      trackVelocity([
        { position: 0, time: 0 },
        { position: 550, time: 500 },
        { position: 600, time: 550 },
        { position: 650, time: 600 },
      ])
    ).toBeCloseTo(1000, 5);
    expect(
      trackVelocity([
        { position: 0, time: 1000 },
        { position: 50, time: 1000 },
      ])
    ).toBe(0);
    // A pointer that rested before release has no sample left inside the 100ms window.
    expect(
      trackVelocity([
        { position: 0, time: 0 },
        { position: 300, time: 120 },
        { position: 360, time: 180 },
        { position: 420, time: 240 },
        { position: 480, time: 380 },
      ])
    ).toBe(0);
    // Older samples outside the window are ignored even when newer ones exist.
    expect(
      trackVelocity([
        { position: 0, time: 0 },
        { position: 400, time: 200 },
        { position: 480, time: 320 },
        { position: 522, time: 380 },
        { position: 540, time: 400 },
      ])
    ).toBeCloseTo(750, 5);
  });

  it('settles a critically damped spring on the target without ending early', () => {
    let state = { position: 0, velocity: 0 };
    let frames = 0;
    for (let index = 0; index < 600; index += 1) {
      const next = advanceSpring(state, 100, 1 / 60, { response: 0.42, dampingRatio: 1 });
      frames += 1;
      // A critically damped spring released from rest never passes the target.
      expect(next.position).toBeLessThanOrEqual(100.000001);
      state = next;
      if (state.position === 100 && state.velocity === 0) break;
    }
    expect(state).toEqual({ position: 100, velocity: 0 });
    expect(frames).toBeLessThan(120);
  });

  it('starts from the live position and carries release velocity', () => {
    const fromRest = advanceSpring({ position: 40, velocity: 0 }, 100, 1 / 60);
    expect(fromRest.position).toBeGreaterThan(40);
    expect(fromRest.position).toBeLessThan(100);

    const thrown = advanceSpring({ position: 40, velocity: 800 }, 100, 1 / 60);
    expect(thrown.position).toBeGreaterThan(fromRest.position);

    // A frame gap is clamped so a backgrounded tab cannot explode the simulation.
    const longGap = advanceSpring({ position: 0, velocity: 0 }, 100, 5);
    expect(longGap.position).toBeLessThan(100);
    expect(longGap.position).toBeGreaterThan(0);
  });

  it('clamps helper values', () => {
    expect(clamp(5, 0, 3)).toBe(3);
    expect(clamp(-1, 0, 3)).toBe(0);
    expect(clamp(2, 0, 3)).toBe(2);
  });
});
