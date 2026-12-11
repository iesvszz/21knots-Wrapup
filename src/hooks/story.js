import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './motion.js';

/*
 * Scroll stories — a section that holds the screen while it scrolls.
 *
 * `useStory(ref, draw)` hands `draw` the smoothed progress of a pinned
 * section (0 when its top meets the top of the screen, 1 when its end
 * arrives), plus how far it has come into view. One requestAnimationFrame
 * loop per section, ticked only while the section is near the viewport and
 * only while the smoothed value is still catching up. Nothing runs under
 * reduced motion.
 */

const clamp = (v, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);
export const clamp01 = clamp;
export const smooth = (u) => u * u * (3 - 2 * u);
export const easeOut = (u) => 1 - Math.pow(1 - u, 3);
export const easeInOut = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
/** Progress of t through [a, b], clamped. */
export const seg = (t, a, b) => clamp((t - a) / (b - a));

/* Time-based smoothing: the same feel at 60 Hz and 120 Hz. */
function follow(cur, target, dt, tau) {
  const next = cur + (target - cur) * (1 - Math.exp(-dt / tau));
  return Math.abs(target - next) < 2e-5 ? target : next;
}

/* Style writes only when the value changes. */
const cache = new WeakMap();
export function put(el, prop, value) {
  if (!el) return;
  let c = cache.get(el);
  if (!c) cache.set(el, (c = {}));
  if (c[prop] === value) return;
  c[prop] = value;
  el.style.setProperty(prop, value);
}

export function useStory(ref, draw, { disabled = false, tau = 0.09 } = {}) {
  const drawRef = useRef(draw);
  drawRef.current = draw;

  useEffect(() => {
    const el = ref.current;
    if (!el || disabled || prefersReducedMotion()) return;
    const stage = el.querySelector(':scope > .story-stage');
    let raf = 0;
    let last = 0;
    let active = false;
    const cur = { pin: -1, enter: -1 };

    const tick = (now) => {
      raf = 0;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const sh = stage ? stage.offsetHeight : vh;
      const target = {
        pin: clamp(-r.top / Math.max(1, r.height - sh)),
        enter: clamp((vh - r.top) / vh),
      };
      let moving = false;
      for (const k of ['pin', 'enter']) {
        cur[k] = cur[k] < 0 ? target[k] : follow(cur[k], target[k], dt, tau);
        if (cur[k] !== target[k]) moving = true;
      }
      drawRef.current({ ...cur, w: el.clientWidth, h: sh, now });
      if (moving && active) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const wake = () => {
      if (!raf && active) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting;
        if (active) wake();
      },
      { rootMargin: '50% 0px' },
    );
    io.observe(el);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      cancelAnimationFrame(raf);
    };
  }, [ref, disabled, tau]);
}
