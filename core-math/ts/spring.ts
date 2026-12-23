export interface SpringConfig {
  stiffness: number;
  damping: number;
  mass: number;
}

export interface SpringState {
  value: number;
  velocity: number;
  settled: boolean;
}

export const AETHER_SPRINGS: Record<string, SpringConfig> = {
  snappy: { stiffness: 420, damping: 30, mass: 1.0 },
  bouncy: { stiffness: 300, damping: 15, mass: 1.0 },
  smooth: { stiffness: 200, damping: 26, mass: 1.0 },
  heavy: { stiffness: 180, damping: 28, mass: 1.8 },
  gentle: { stiffness: 120, damping: 20, mass: 1.0 },
};

/**
 * Advances a damped harmonic oscillator by `dt` seconds.
 * Shared math specification across Web, Android, and Windows Desktop.
 */
export function stepSpring(
  current: number,
  target: number,
  velocity: number,
  dt: number,
  config: SpringConfig,
  precision = 0.001
): SpringState {
  const clampedDt = Math.min(dt, 0.064); // Cap frame delta for tab-switch safety
  const displacement = current - target;
  const springForce = -config.stiffness * displacement;
  const dampingForce = -config.damping * velocity;
  const acceleration = (springForce + dampingForce) / config.mass;

  const nextVelocity = velocity + acceleration * clampedDt;
  const nextValue = current + nextVelocity * clampedDt;

  const isSettled =
    Math.abs(nextVelocity) < precision &&
    Math.abs(target - nextValue) < precision;

  if (isSettled) {
    return { value: target, velocity: 0, settled: true };
  }

  return { value: nextValue, velocity: nextVelocity, settled: false };
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}

export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}
