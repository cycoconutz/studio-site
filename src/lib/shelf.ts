/*
 * Motion math for the showcase shelf. Translated from Apple's fluid interface
 * guidance: project momentum at release, snap to the nearest stop, hand the
 * release velocity to a critically damped spring, and resist past the edges.
 */

export const DEFAULT_DECELERATION = 0.998;

export type SpringState = { position: number; velocity: number };

export type SpringOptions = {
  /** How quickly the value reaches its target, in seconds. Not a duration. */
  response?: number;
  /** 1 is critically damped (no overshoot). Lower values bounce. */
  dampingRatio?: number;
};

export type MotionSample = { position: number; time: number };

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Exponential decay projection: where a flick would come to rest. */
export function project(initialVelocity: number, decelerationRate = DEFAULT_DECELERATION): number {
  const rate = clamp(decelerationRate, 0, 0.9999);
  return ((initialVelocity / 1000) * rate) / (1 - rate);
}

/** Progressive resistance past an edge instead of a hard stop. */
export function rubberband(overshoot: number, dimension: number, constant = 0.55): number {
  if (dimension <= 0 || overshoot === 0) return 0;
  const distance = Math.abs(overshoot);
  return Math.sign(overshoot) * ((distance * dimension * constant) / (dimension + constant * distance));
}

/** Index of the stop nearest to where the gesture is going, not where it ended. */
export function nearestStopIndex(
  position: number,
  velocity: number,
  stops: readonly number[],
  options: { reducedMotion?: boolean; decelerationRate?: number } = {}
): number {
  if (stops.length === 0) return 0;
  const projected = options.reducedMotion
    ? position
    : position + project(velocity, options.decelerationRate ?? DEFAULT_DECELERATION);
  let bestIndex = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (let index = 0; index < stops.length; index += 1) {
    const distance = Math.abs(projected - stops[index]);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  }
  return bestIndex;
}

/**
 * Velocity in units per second over the most recent window of samples.
 * A pointer that rested before release has no sample inside the window and
 * therefore no velocity, so the shelf snaps from rest instead of throwing.
 */
export function trackVelocity(samples: readonly MotionSample[], windowMs = 100): number {
  if (samples.length < 2) return 0;
  const last = samples[samples.length - 1];
  let first = last;
  for (let index = samples.length - 2; index >= 0; index -= 1) {
    if (last.time - samples[index].time <= windowMs) {
      first = samples[index];
    } else {
      break;
    }
  }
  const seconds = (last.time - first.time) / 1000;
  if (seconds <= 0) return 0;
  return (last.position - first.position) / seconds;
}

/**
 * Advance a unit-mass spring one frame from its current position and velocity.
 * Sub-stepped so large frame gaps stay stable. Returns the target exactly once
 * the spring has settled.
 */
export function advanceSpring(
  state: SpringState,
  target: number,
  dtSeconds: number,
  options: SpringOptions = {}
): SpringState {
  const response = options.response ?? 0.4;
  const dampingRatio = options.dampingRatio ?? 1;
  const omega = (2 * Math.PI) / response;
  const stiffness = omega * omega;
  const damping = 2 * dampingRatio * omega;

  let position = state.position;
  let velocity = state.velocity;
  let remaining = clamp(dtSeconds, 0, 0.1);
  const maxStep = 1 / 240;

  while (remaining > 0) {
    const step = Math.min(maxStep, remaining);
    const acceleration = -stiffness * (position - target) - damping * velocity;
    velocity += acceleration * step;
    position += velocity * step;
    remaining -= step;
  }

  if (Math.abs(position - target) < 0.05 && Math.abs(velocity) < 0.5) {
    return { position: target, velocity: 0 };
  }
  return { position, velocity };
}
