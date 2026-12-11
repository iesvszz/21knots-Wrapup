import { useEffect, useRef, useState } from 'react';
import { drawGlobe, landDots, rotate, slerp, toVec } from './globe.js';

/*
 * Route globe — adapted from the "Route Globe" component.
 * A dotted globe with light beams from one hub. Each route lifts off the
 * surface on a great circle; a comet runs along it and the destination pulses
 * when it lands. Ports where we worked carry a small vessel. Drag to spin;
 * point at a place to read it; it turns slowly on its own when left alone.
 * Draws only while on screen; one still frame under reduced motion.
 */
export function RouteGlobe({ hub, places, theme, label }) {
  const host = useRef(null);
  const canvas = useRef(null);
  const [hover, setHover] = useState(null);

  useEffect(() => {
    const el = host.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext('2d');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dots = landDots();
    const H = toVec(hub.lon, hub.lat);
    const routes = places.map((p, i) => ({ p, v: toVec(p.lon, p.lat), offset: i / places.length }));
    const RAD = Math.PI / 180;
    const st = { yaw: (hub.lon + 18) * RAD, tilt: 16 * RAD, vy: 0, vt: 0, drag: false, px: 0, py: 0, last: 0, idle: 0 };
    let W = 0;
    let Hh = 0;
    let dpr = 1;
    let raf = 0;
    let alive = true;
    let visible = false;
    const t0 = performance.now();
    const pins = [];

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = el.clientWidth;
      Hh = el.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(Hh * dpr);
    };
    const project = (v, lift, r, cx, cy) => {
      const [x, y, z] = rotate(v, st.yaw, st.tilt);
      return { x: cx + x * r * lift, y: cy - y * r * lift, z };
    };

    // A small container ship, side on, for the ports.
    const vessel = (x, y, s) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.fillStyle = theme.vessel;
      ctx.beginPath();
      ctx.moveTo(-11, -1);
      ctx.lineTo(11, -1);
      ctx.lineTo(8, 4);
      ctx.lineTo(-9, 4);
      ctx.closePath();
      ctx.fill();
      const boxes = ['#e4643f', '#8fd0dc', '#f2b84b', '#ffffff', '#0a849e'];
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = boxes[i];
        ctx.fillRect(-7 + i * 3.2, -4.2, 2.8, 3);
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-10, -7, 2.6, 6);
      ctx.restore();
    };

    const draw = (now) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, Hh);
      const r = Math.min(W, Hh) * 0.42;
      const cx = W / 2;
      const cy = Hh / 2;
      drawGlobe(ctx, dots, { cx, cy, r, yaw: st.yaw, tilt: st.tilt }, theme.land, Math.max(1.5, r / 170), theme.glow, theme.disc);
      const t = (now - t0) / 1000;
      pins.length = 0;
      const ships = [];
      ctx.lineCap = 'round';
      for (const rt of routes) {
        const ang = Math.acos(Math.max(-1, Math.min(1, H[0] * rt.v[0] + H[1] * rt.v[1] + H[2] * rt.v[2])));
        const height = 0.05 + ang * 0.13;
        const pts = [];
        for (let k = 0; k <= 48; k++) {
          const u = k / 48;
          pts.push(project(slerp(H, rt.v, u), 1 + Math.sin(Math.PI * u) * height, r, cx, cy));
        }
        const col = rt.p.kind === 'port' ? theme.arc : theme.arc2;
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.2;
        // the route, batched: one stroke for the part in front, one for the part behind
        for (const back of [false, true]) {
          ctx.globalAlpha = back ? 0.05 : 0.4;
          ctx.beginPath();
          for (let k = 0; k < 48; k++) {
            const a = pts[k];
            const b = pts[k + 1];
            if ((a.z < 0 && Math.hypot(a.x - cx, a.y - cy) < r) !== back) continue;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
          ctx.stroke();
        }
        // the beam: a bright head with a fading tail
        const cycle = 3.8;
        const ph = reduced ? 0.999 : (t / cycle + rt.offset) % 1;
        const run = Math.min(1, ph / 0.7);
        const head = Math.floor(run * 48);
        for (let k = Math.max(0, head - 12); k < head; k++) {
          const a = pts[k];
          const b = pts[k + 1];
          if (a.z < 0 && Math.hypot(a.x - cx, a.y - cy) < r) continue;
          ctx.globalAlpha = (1 - (head - k) / 12) * 0.95;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        const end = pts[48];
        const front = end.z > 0;
        pins.push({ p: rt.p, x: end.x, y: end.y, front });
        if (front) {
          ctx.globalAlpha = 1;
          // one vessel per cluster, so close ports don't pile their ships up
          if (rt.p.kind === 'port' && ships.every(([x, y]) => Math.hypot(x - end.x, y - end.y) > 26)) {
            ships.push([end.x, end.y]);
            vessel(end.x, end.y - 8, Math.max(0.8, r / 260));
          }
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(end.x, end.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
          if (ph > 0.7) {
            const k = (ph - 0.7) / 0.3;
            ctx.globalAlpha = 1 - k;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(end.x, end.y, 3 + k * 18, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      }
      // the hub
      const h = project(H, 1, r, cx, cy);
      if (h.z > 0) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = theme.text;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3);
        ctx.strokeStyle = theme.text;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(h.x, h.y, 10, 0, Math.PI * 2);
        ctx.stroke();
        pins.push({ p: hub, x: h.x, y: h.y, front: true });
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      raf = 0;
      if (!alive || !visible || document.hidden) return;
      const dt = st.last ? Math.min(0.05, (now - st.last) / 1000) : 0.016;
      st.last = now;
      if (!st.drag) {
        st.yaw += st.vy * dt;
        st.tilt += st.vt * dt;
        st.vy *= Math.pow(0.05, dt);
        st.vt *= Math.pow(0.05, dt);
        if (now - st.idle > 2500) st.yaw += dt * 0.08;
        st.tilt = Math.max(-0.9, Math.min(0.9, st.tilt + (16 * RAD - st.tilt) * Math.min(1, dt * 0.4)));
      }
      draw(now);
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (reduced) return draw(performance.now());
      if (!raf && alive) {
        st.last = 0;
        raf = requestAnimationFrame(tick);
      }
    };
    const onDown = (e) => {
      cv.setPointerCapture(e.pointerId);
      st.drag = true;
      st.px = e.clientX;
      st.py = e.clientY;
      st.vy = st.vt = 0;
      el.dataset.dragging = '';
    };
    const onMove = (e) => {
      if (st.drag) {
        const r = Math.min(W, Hh) * 0.42;
        const dx = e.clientX - st.px;
        const dy = e.clientY - st.py;
        st.px = e.clientX;
        st.py = e.clientY;
        st.yaw -= dx / r;
        st.tilt = Math.max(-0.9, Math.min(0.9, st.tilt + dy / r));
        st.vy = (-dx / r) * 30;
        st.vt = (dy / r) * 30;
        st.idle = performance.now();
        if (reduced) draw(performance.now());
        setHover(null);
        return;
      }
      const b = cv.getBoundingClientRect();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;
      const near = pins
        .filter((p) => p.front)
        .map((p) => ({ ...p, d: Math.hypot(p.x - x, p.y - y) }))
        .sort((a, c) => a.d - c.d)[0];
      setHover(near && near.d < 20 ? { p: near.p, x: near.x, y: near.y } : null);
    };
    const onUp = () => {
      st.drag = false;
      st.idle = performance.now();
      delete el.dataset.dragging;
    };
    const onLeave = () => setHover(null);
    cv.addEventListener('pointerdown', onDown);
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerup', onUp);
    cv.addEventListener('pointercancel', onUp);
    cv.addEventListener('pointerleave', onLeave);
    const ro = new ResizeObserver(() => {
      size();
      draw(performance.now());
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(el);
    const onVis = () => !document.hidden && start();
    document.addEventListener('visibilitychange', onVis);
    size();
    draw(performance.now());
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      cv.removeEventListener('pointerdown', onDown);
      cv.removeEventListener('pointermove', onMove);
      cv.removeEventListener('pointerup', onUp);
      cv.removeEventListener('pointercancel', onUp);
      cv.removeEventListener('pointerleave', onLeave);
    };
  }, [hub, places, theme]);

  return (
    <div ref={host} className="rg">
      <canvas ref={canvas} className="rg__canvas" role="img" aria-label={label} />
      {hover && (
        <div className="rg__tip" style={{ left: hover.x, top: hover.y }} aria-hidden="true">
          <strong>{hover.p.name}</strong>
          {hover.p.note && <span>{hover.p.note}</span>}
        </div>
      )}
      <ul className="sr-only">
        {places.map((p) => (
          <li key={p.name}>
            {hub.name} to {p.name}
            {p.note ? `, ${p.note}` : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}
