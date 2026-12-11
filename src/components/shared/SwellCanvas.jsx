import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../hooks/motion.js';

const TONES = {
  light: { line: '33,86,243', horizon: 'rgba(0,73,146,0.45)', min: 0.05, max: 0.38 },
  dark: { line: '157,184,255', horizon: 'rgba(157,184,255,0.55)', min: 0.05, max: 0.34 },
};

/**
 * SwellCanvas — fine lines rising and falling like an ocean swell seen in
 * perspective. Stand-in for footage until real hero / horizon video exists.
 * calm: 0 → 1 lowers amplitude and speed. horizon: 0 → 1 vertical position.
 */
export function SwellCanvas({ calm = 0, horizon = 0.42, lines = 44, tone = 'light', className = '', horizonLine = true }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    const c = TONES[tone] || TONES.light;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const speed = 1 - calm * 0.65;
    const amp = 1 - calm * 0.55;

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      const hy = h * horizon;
      const step = Math.max(6, w / 180);
      if (horizonLine) {
        ctx.strokeStyle = c.horizon;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, hy);
        ctx.lineTo(w, hy);
        ctx.stroke();
      }

      for (let i = 1; i <= lines; i++) {
        const z = i / lines;
        const depth = Math.pow(z, 1.9);
        const y0 = hy + depth * (h - hy) * 1.08;
        const a = (2 + depth * 24) * amp;
        const alpha = c.min + depth * (c.max - c.min);
        ctx.strokeStyle = `rgba(${c.line},${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.6 + depth * 0.8;
        ctx.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          const nx = x / w;
          const tt = t * 0.00022 * speed;
          const y =
            y0 +
            Math.sin(nx * (7 + z * 3) + tt * 3.1 + i * 0.35) * a * 0.55 +
            Math.sin(nx * (13 - z * 4) - tt * 2.3 + i * 0.9) * a * 0.3 +
            Math.sin(nx * 2.2 + tt * 1.2 + i * 0.12) * a * 0.45;
          x === -step ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(4000);
    };
    const loop = (t) => {
      if (visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [calm, horizon, lines, tone, horizonLine]);

  return <canvas ref={ref} className={`swell ${className}`} aria-hidden="true" />;
}
