import { useEffect, useRef, useState } from 'react';

/* ------------------------------------------------------------------ */
/*  Reduced motion                                                     */
/* ------------------------------------------------------------------ */

const rmQuery = typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

export function prefersReducedMotion() {
  return !!rmQuery?.matches;
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion());
  useEffect(() => {
    if (!rmQuery) return;
    const on = () => setReduced(rmQuery.matches);
    rmQuery.addEventListener('change', on);
    return () => rmQuery.removeEventListener('change', on);
  }, []);
  return reduced;
}

export function useMediaQuery(query) {
  const get = () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false);
  const [match, setMatch] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

/* ------------------------------------------------------------------ */
/*  In view (IntersectionObserver)                                     */
/* ------------------------------------------------------------------ */

export function useInView({ threshold = 0.2, rootMargin = '0px 0px -8% 0px', once = true } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, once]);
  return [ref, inView];
}

/* ------------------------------------------------------------------ */
/*  One shared scroll/rAF loop                                         */
/*  Subscribers receive (scrollY, viewportHeight) once per frame,      */
/*  only while the page is actually scrolling or resizing.             */
/* ------------------------------------------------------------------ */

const subscribers = new Set();
let ticking = false;
let listening = false;

function frame() {
  ticking = false;
  const y = window.scrollY;
  const vh = window.innerHeight;
  subscribers.forEach((fn) => fn(y, vh));
}

function request() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(frame);
  }
}

function ensureListening() {
  if (listening) return;
  listening = true;
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
}

export function subscribeScroll(fn) {
  ensureListening();
  subscribers.add(fn);
  request();
  return () => subscribers.delete(fn);
}

/**
 * Writes the element's progress through the viewport (0 → 1) into a CSS
 * custom property, without React re-renders. 0 = element top at viewport
 * bottom, 1 = element bottom at viewport top.
 */
export function useScrollVar(varName = '--p', { disabled = false } = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || disabled || prefersReducedMotion()) return;
    return subscribeScroll((_, vh) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) return;
      const p = (vh - r.top) / (vh + r.height);
      el.style.setProperty(varName, Math.min(1, Math.max(0, p)).toFixed(4));
    });
  }, [varName, disabled]);
  return ref;
}

/* ------------------------------------------------------------------ */
/*  Count-up                                                           */
/* ------------------------------------------------------------------ */

export function useCountUp(target, start, duration = 1800) {
  const [value, setValue] = useState(prefersReducedMotion() ? target : 0);
  useEffect(() => {
    if (target == null) return;
    if (!start || prefersReducedMotion()) {
      if (prefersReducedMotion()) setValue(target);
      return;
    }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return value;
}
