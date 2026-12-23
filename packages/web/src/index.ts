import {
  AETHER_SPRINGS,
  SpringConfig,
  stepSpring,
  clamp,
} from '../../../core-math/ts/spring';

export type SpringPreset = keyof typeof AETHER_SPRINGS;

export interface AnimateOptions {
  from: number;
  to: number;
  preset?: SpringPreset;
  config?: SpringConfig;
  onUpdate: (value: number) => void;
  onComplete?: () => void;
}

/**
 * Runs a rAF-driven spring animation using AetherMotion's shared physics solver.
 * Returns a cancel function.
 */
export function animateSpring(options: AnimateOptions): () => void {
  const config =
    options.config ?? AETHER_SPRINGS[options.preset ?? 'snappy'];
  let value = options.from;
  let velocity = 0;
  let lastTime = performance.now();
  let rafId = 0;
  let cancelled = false;

  const tick = (now: number) => {
    if (cancelled) return;
    const dt = (now - lastTime) / 1000;
    lastTime = now;

    const next = stepSpring(value, options.to, velocity, dt, config);
    value = next.value;
    velocity = next.velocity;
    options.onUpdate(value);

    if (next.settled) {
      options.onComplete?.();
      return;
    }
    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);
  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
  };
}

/**
 * Attaches GPU-accelerated 3D perspective tilt + dynamic glare to any DOM element.
 */
export function attachTilt3D(
  el: HTMLElement,
  maxDeg = 12,
  perspective = 900
): () => void {
  el.style.transformStyle = 'preserve-3d';
  el.style.willChange = 'transform';

  const onMove = (e: PointerEvent) => {
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const rotY = clamp(nx * maxDeg, -maxDeg, maxDeg);
    const rotX = clamp(-ny * maxDeg, -maxDeg, maxDeg);
    el.style.transition = 'transform 80ms ease-out';
    el.style.transform = `perspective(${perspective}px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02,1.02,1.02)`;
  };

  const onLeave = () => {
    el.style.transition = 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)`;
  };

  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerleave', onLeave);
  return () => {
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerleave', onLeave);
  };
}

/**
 * Attaches magnetic cursor pull to buttons or floating action elements.
 */
export function attachMagnetic(el: HTMLElement, strength = 0.35): () => void {
  el.style.willChange = 'transform';

  const onMove = (e: PointerEvent) => {
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transition = 'transform 100ms ease-out';
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };

  const onLeave = () => {
    el.style.transition = 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerleave', onLeave);
  return () => {
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerleave', onLeave);
  };
}

/**
 * Staggers children into view using WAAPI for compositor-thread performance.
 */
export function staggerReveal(
  elements: Iterable<HTMLElement>,
  staggerMs = 45,
  yOffset = 20
): void {
  let index = 0;
  for (const el of elements) {
    el.animate(
      [
        { opacity: 0, transform: `translate3d(0, ${yOffset}px, 0) scale(0.96)` },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
      ],
      {
        duration: 420,
        delay: index * staggerMs,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'both',
      }
    );
    index++;
  }
}

/**
 * Animates an SVG path stroke draw-in from 0% to 100%.
 */
export function drawSvgPath(
  path: SVGGeometryElement,
  durationMs = 900,
  delayMs = 0
): Animation {
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;
  return path.animate(
    [{ strokeDashoffset: length }, { strokeDashoffset: 0 }],
    {
      duration: durationMs,
      delay: delayMs,
      easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
      fill: 'forwards',
    }
  );
}
