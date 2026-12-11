import { LAND_DOTS } from './landDots.js';

/* Small vector helpers for the route globe. */
const RAD = Math.PI / 180;

export function toVec(lon, lat) {
  const la = lat * RAD;
  const lo = lon * RAD;
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
}

/** Turn the globe to `yaw` (the longitude facing the viewer) and tip it by `tilt`. */
export function rotate(v, yaw, tilt) {
  const c = Math.cos(yaw);
  const s = Math.sin(yaw);
  const x1 = v[0] * c - v[2] * s;
  const z1 = v[0] * s + v[2] * c;
  const ct = Math.cos(tilt);
  const st = Math.sin(tilt);
  const y2 = v[1] * ct - z1 * st;
  const z2 = v[1] * st + z1 * ct;
  return [x1, y2, z2];
}

/** Great-circle interpolation between two unit vectors. */
export function slerp(a, b, u) {
  const d = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const w = Math.acos(d);
  if (w < 1e-5) return a;
  const s = Math.sin(w);
  const ka = Math.sin((1 - u) * w) / s;
  const kb = Math.sin(u * w) / s;
  return [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb];
}

/** Land dots as unit vectors (decoded once). */
let cache = null;
export function landDots() {
  if (cache) return cache;
  const bin = atob(LAND_DOTS);
  const buf = new Int16Array(bin.length / 2);
  for (let i = 0; i < buf.length; i++) buf[i] = (bin.charCodeAt(i * 2) | (bin.charCodeAt(i * 2 + 1) << 8)) << 16 >> 16;
  cache = [];
  for (let i = 0; i < buf.length; i += 2) cache.push(toVec(buf[i] / 10, buf[i + 1] / 10));
  return cache;
}

/** The sphere: a soft glow, a faint disc, and the land as dots that fade towards the limb. */
export function drawGlobe(ctx, dots, { cx, cy, r, yaw, tilt }, land, size, glow, disc) {
  const g = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.32);
  g.addColorStop(0, glow);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(cx - r * 1.4, cy - r * 1.4, r * 2.8, r * 2.8);
  const d = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
  d.addColorStop(0, disc[0]);
  d.addColorStop(1, disc[1]);
  ctx.fillStyle = d;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = land;
  for (let i = 0; i < dots.length; i++) {
    const p = rotate(dots[i], yaw, tilt);
    if (p[2] <= 0.02) continue;
    ctx.globalAlpha = 0.25 + 0.75 * Math.min(1, p[2] * 1.6);
    ctx.fillRect(cx + p[0] * r - size / 2, cy - p[1] * r - size / 2, size, size);
  }
  ctx.globalAlpha = 1;
}
