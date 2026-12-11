import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { voyageIntro, voyageMonths } from '../../data/voyage.js';
import { useMediaQuery, useReducedMotion } from '../../hooks/motion.js';
import { clamp01, put, smooth, useStory } from '../../hooks/story.js';
import oceanTile from '../../assets/voyage/ocean.webp';
import { VesselTop } from './VesselTop.jsx';
import './Timeline.css';

/*
 * The 2026 voyage — a container ship sailing the year, seen from directly above.
 *
 * Adapted from the "taxiing jet" pattern: the section holds the screen while
 * it scrolls, and the sea moves under a ship that stays in place. It follows
 * the charted course between red and green channel buoys, past twelve month
 * marks painted on the water — each lighting its month in the glass panel —
 * then picks up speed over the 2027 line. The wake trails behind the stern
 * and settles when you stop scrolling. Navigation lights glow at the bridge
 * wings. On phones the course runs down the middle; under reduced motion it
 * is one still frame with every month listed.
 */

const VOY = {
  ground: 620, // height of the sea in stage units (the stage is 100)
  shipY: 38, // where the ship sits on the stage
  stations: voyageMonths.map((_, i) => 80 + i * 34.5),
  finish: 500,
};

/* The charted course: gentle bends through the year, straight over the line. */
function courseX(y, narrow) {
  const base = narrow ? 50 : 64;
  const amp = narrow ? 8 : 6;
  const settle = 1 - smooth(clamp01((y - 440) / 60));
  return base + amp * Math.sin((y - 28) / 62) * settle * smooth(clamp01((y - 20) / 50));
}

/* Where the ship is for a scroll progress: steady, then faster over the line. */
function courseY(p) {
  return 28 + 500 * (0.76 * p + 0.24 * p * p * p * p);
}

function Mask({ children }) {
  return (
    <span className="vy-mline">
      <span className="vy-min" data-m>
        {children}
      </span>
    </span>
  );
}

function Accent({ text }) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') ? (
      <em key={i} className="vy-accent">
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function Timeline() {
  const reduced = useReducedMotion();
  const narrow = useMediaQuery('(max-width: 640px), (max-aspect-ratio: 4/5)');
  const ref = useRef(null);
  const ground = useRef(null);
  const ship = useRef(null);
  const shadow = useRef(null);
  const foam = useRef(null);
  const sim = useRef(null);
  const photos = useRef([]);
  const trail = useRef(null);
  const list = useRef(null);
  const items = useRef([]);
  const ticks = useRef([]);
  const last = useRef({ p: 0, t: 0, v: 0, active: -1 });
  const [still, setStill] = useState(false);
  useEffect(() => setStill(reduced), [reduced]);

  const draw = (p, w, h, dt = 1 / 60) => {
    const y = courseY(p);
    const x = courseX(y, narrow);
    const dx = ((courseX(y + 2, narrow) - courseX(y - 2, narrow)) / 100) * w;
    const dy = (4 / 100) * h;
    const angle = 180 - (Math.atan2(dx, dy) * 180) / Math.PI;

    put(ground.current, 'transform', `translate3d(0, ${((-(y - VOY.shipY) / VOY.ground) * 100).toFixed(3)}%, 0)`);
    const place = `translate3d(${x.toFixed(3)}vw, 0, 0)`;
    put(ship.current, 'transform', `${place} translate(-50%, -50%) rotate(${angle.toFixed(2)}deg)`);
    // Low sun from the upper right: the shadow falls a little down and left on the water.
    const off = h * 0.018;
    put(shadow.current, 'transform', `${place} translate(-50%, -50%) translate(${(-off * 0.9).toFixed(1)}px, ${(off * 0.8).toFixed(1)}px) rotate(${angle.toFixed(2)}deg)`);

    // Waves peel off both sides of the bow and the stern as the ship moves.
    if (sim.current) sim.current.move({ y, x: (x / 100) * w, angle, w, h });

    // The trail left on the water, drawn up to the ship.
    put(trail.current, 'stroke-dasharray', `${clamp01((y - 20) / (VOY.finish + 40)).toFixed(4)} 2`);

    // A month lights up as the ship reaches its mark; January is there from the start.
    const active = Math.max(0, VOY.stations.reduce((n, s) => (y >= s - 8 ? n + 1 : n), 0) - 1);
    const L = last.current;
    if (active !== L.active) {
      L.active = active;
      items.current.forEach((li, i) => {
        if (!li) return;
        li.classList.toggle('is-now', i === active);
        li.classList.toggle('is-on', i < active);
      });
      ticks.current.forEach((t, i) => t && t.classList.toggle('is-on', i <= active));
      photos.current.forEach((im, i) => im && im.classList.toggle('is-now', i === active));
      const li = items.current[active];
      if (li && list.current && !narrow) {
        const first = items.current[0];
        put(list.current, 'transform', `translate3d(0, ${(-(li.offsetTop - first.offsetTop) + (li.offsetHeight + 18) * (active > 0 ? 1 : 0)).toFixed(1)}px, 0)`);
      }
    }
  };

  /* ---------- Waves: foam particles that live on the water ----------
     Each particle is pinned to the sea (it moves with the water as the sea
     scrolls under the ship) and drifts outward from the hull, so a V of
     breaking crests opens behind the bow on both sides, with churned water
     behind the stern. It animates only while there is foam on the water. */
  useEffect(() => {
    const cv = foam.current;
    const shipEl = ship.current;
    if (!cv || !shipEl || still) return;
    const ctx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let L = 0;
    const size = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      L = shipEl.offsetHeight;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(cv);

    // A soft foam sprite, drawn once.
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = 32;
    const sg = sprite.getContext('2d');
    const grad = sg.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(240,250,252,1)');
    grad.addColorStop(0.45, 'rgba(225,242,246,0.55)');
    grad.addColorStop(1, 'rgba(225,242,246,0)');
    sg.fillStyle = grad;
    sg.fillRect(0, 0, 32, 32);

    const P = [];
    const MAX = 1800;
    const state = { y: null, x: 0, angle: 180, raf: 0, last: 0 };
    const shipCy = () => H * (narrow ? 0.46 : 0.38);

    const spawn = (px, py, vx, vy, life, r, a) => {
      if (P.length >= MAX) P.shift();
      // py is a screen position now; store it in sea units so it travels with the water
      const k = Math.max(0.4, Math.min(1.15, L / 480)); // foam scales with the hull
      P.push({ x: px, wy: state.y + ((py - shipCy()) / H) * 100, vx: vx * k, vy: vy * k, t: 0, life, r: r * k, a });
    };

    const frame = (now) => {
      state.raf = 0;
      const dt = state.last ? Math.min(0.05, (now - state.last) / 1000) : 1 / 60;
      state.last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const cy = shipCy();
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i];
        p.t += dt;
        if (p.t >= p.life) {
          P.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.wy += ((p.vy * dt) / H) * 100;
        p.vx *= Math.pow(0.35, dt);
        p.vy *= Math.pow(0.35, dt);
        const sy = cy + ((p.wy - state.y) / 100) * H;
        if (sy < -40 || sy > H + 40) continue;
        const k = p.t / p.life;
        const rr = p.r * (1 + k * 1.8);
        ctx.globalAlpha = p.a * Math.pow(1 - k, 1.6);
        ctx.drawImage(sprite, p.x - rr, sy - rr, rr * 2, rr * 2);
      }
      ctx.globalAlpha = 1;
      if (P.length) state.raf = requestAnimationFrame(frame);
      else state.last = 0;
    };
    const kick = () => {
      if (!state.raf) state.raf = requestAnimationFrame(frame);
    };

    sim.current = {
      move({ y, x, angle }) {
        if (state.y == null) {
          state.y = y;
          return;
        }
        const dUnits = y - state.y;
        state.y = y;
        state.x = x;
        state.angle = angle;
        const dPx = Math.abs(dUnits) * (H / 100);
        if (dPx < 0.3) return;
        const a = (angle * Math.PI) / 180;
        const fx = Math.sin(a);
        const fy = -Math.cos(a); // forward (bow direction) on screen
        const nx = Math.cos(a);
        const ny = Math.sin(a); // to one side
        const cy = shipCy();
        const beam = (L * 104) / 660;
        const speed = Math.min(1, dPx / 14);
        const steps = Math.min(14, Math.ceil(dPx / 2.2));
        for (let s = 0; s < steps; s++) {
          for (const side of [-1, 1]) {
            // bow shoulder: the main breaking crest
            const along = L * (0.4 - Math.random() * 0.06);
            const bx = x + fx * along + side * nx * beam * (0.42 + Math.random() * 0.1);
            const by = cy + fy * along + side * ny * beam * (0.42 + Math.random() * 0.1);
            const out = 26 + Math.random() * 34 + speed * 40;
            spawn(bx, by, side * nx * out - fx * 6, side * ny * out - fy * 6, 2.6 + Math.random() * 1.6, 2.2 + Math.random() * 2.6, 0.55 + speed * 0.35);
            // shoulder and quarter waves along the hull
            if (Math.random() < 0.55) {
              const al = L * (0.05 - Math.random() * 0.4);
              spawn(x + fx * al + side * nx * beam * 0.55, cy + fy * al + side * ny * beam * 0.55, side * nx * (12 + Math.random() * 16), side * ny * (12 + Math.random() * 16), 1.8 + Math.random(), 1.6 + Math.random() * 1.8, 0.35 + speed * 0.25);
            }
          }
          // stern wash: churned water behind the propeller
          const st = L * 0.5;
          const j = (Math.random() - 0.5) * beam * 0.7;
          spawn(x - fx * st + nx * j, cy - fy * st + ny * j, (Math.random() - 0.5) * 18, (Math.random() - 0.5) * 18, 2.4 + Math.random() * 1.6, 3 + Math.random() * 4, 0.4 + speed * 0.3);
        }
        kick();
      },
    };
    return () => {
      ro.disconnect();
      cancelAnimationFrame(state.raf);
      sim.current = null;
    };
  }, [still, narrow]);

  useStory(
    ref,
    ({ pin, enter, w, h, now }) => {
      const L = last.current;
      const dt = L.t ? Math.min(0.1, (now - L.t) / 1000) : 1 / 60;
      L.t = now;
      // Header lines rise out of their masks as the section arrives.
      const root = ref.current;
      root.querySelectorAll('[data-m]').forEach((el, i) => {
        const e = 1 - Math.pow(1 - clamp01((enter - 0.3 - i * 0.05) / 0.32), 4);
        put(el, 'transform', e > 0.999 ? 'none' : `translate3d(0, ${((1 - e) * 112).toFixed(2)}%, 0)`);
        put(el, 'opacity', Math.pow(e, 0.6).toFixed(3));
      });
      root.querySelectorAll('[data-f]').forEach((el, i) => {
        const e = 1 - Math.pow(1 - clamp01((enter - 0.45 - i * 0.05) / 0.35), 4);
        put(el, 'opacity', e.toFixed(3));
        put(el, 'transform', e > 0.999 ? 'none' : `translate3d(0, ${((1 - e) * 18).toFixed(2)}px, 0)`);
      });
      draw(pin, w, h, dt);
    },
    { disabled: still },
  );

  // Reduced motion: one still frame, mid-way, with every month shown.
  useEffect(() => {
    if (!still || !ref.current) return;
    draw(0.42, ref.current.clientWidth, window.innerHeight);
    items.current.forEach((li) => li && li.classList.add('is-on'));
    ticks.current.forEach((t) => t && t.classList.add('is-on'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still, narrow]);

  const at = (y) => `${((y / VOY.ground) * 100).toFixed(4)}%`;
  const line = useMemo(() => {
    const pts = [];
    for (let y = 0; y <= VOY.finish + 40; y += 2) pts.push(`${courseX(y, narrow).toFixed(3)},${y}`);
    return pts.join(' ');
  }, [narrow]);
  const buoys = useMemo(() => {
    const b = [];
    for (let y = 14; y < VOY.finish - 10; y += 23) b.push([y, courseX(y, narrow)]);
    return b;
  }, [narrow]);
  const fx = courseX(VOY.finish, narrow);
  const gap = narrow ? 30 : 15;

  return (
    <section id="timeline" className={`vy ${still ? 'vy--still' : ''}`} ref={ref} aria-labelledby="timeline-title" style={{ '--ocean': `url(${oceanTile})` }}>
      <div className="story-stage vy-stage">
        <div className="vy-sea" ref={ground} aria-hidden="true">
          <svg className="vy-paint" viewBox={`0 0 100 ${VOY.ground}`} preserveAspectRatio="none">
            <polyline className="vy-trail" ref={trail} pathLength="1" points={line} />
            <polyline className="vy-route" points={line} />
          </svg>
          {buoys.map(([y, x], i) => (
            <Fragment key={i}>
              <span className="vy-buoy vy-buoy--port" style={{ top: at(y), left: `calc(${x}% - ${gap}vmin)`, animationDelay: `${(i % 5) * 0.37}s` }} />
              <span className="vy-buoy vy-buoy--star" style={{ top: at(y), left: `calc(${x}% + ${gap}vmin)`, animationDelay: `${(i % 4) * 0.41 + 0.2}s` }} />
            </Fragment>
          ))}
          {VOY.stations.map((y, i) => (
            <span key={y} className="vy-mark" style={{ top: at(y), left: `calc(${courseX(y, narrow)}% + ${narrow ? 8 : 10}vmin)` }}>
              <small>{voyageMonths[i].n}</small>
              {voyageMonths[i].month}
            </span>
          ))}
          <div className="vy-finish" style={{ top: at(VOY.finish), left: `${fx - (narrow ? 34 : 17)}%`, right: `${100 - fx - (narrow ? 34 : 17)}%` }}>
            <span className="vy-finish__light" />
            <span className="vy-finish__line" />
            <span className="vy-finish__light" />
            <span className="vy-finish__year">
              <span>{voyageIntro.end.slice(0, 2)}</span>
              <span>{voyageIntro.end.slice(2)}</span>
            </span>
          </div>
        </div>
        <div className="vy-swell" aria-hidden="true" />
        <canvas className="vy-foam" ref={foam} aria-hidden="true" />
        <div className="vy-shade" aria-hidden="true" />

        <div className="vy-ship vy-ship--shadow" ref={shadow} aria-hidden="true">
          <VesselTop shadow className="vy-svg" />
        </div>
        <div className="vy-ship" ref={ship} aria-hidden="true">
          <VesselTop className="vy-svg" />
          <span className="vy-light vy-light--port" />
          <span className="vy-light vy-light--star" />
          <span className="vy-light vy-light--mast" />
          <span className="vy-light vy-light--aft" />
        </div>

        <div className="vy-copy">
          <div className="vy-glass vy-glass--head">
            <p className="vy-label" data-f>
              {voyageIntro.label}
            </p>
            <h2 className="vy-h" id="timeline-title">
              {voyageIntro.title.map((t) => (
                <Mask key={t}>
                  <Accent text={t} />
                </Mask>
              ))}
            </h2>
            {!narrow && (
              <ol className="vy-rail" aria-hidden="true" data-f>
                {voyageMonths.map((m, i) => (
                  <li
                    key={m.id}
                    ref={(el) => {
                      ticks.current[i] = el;
                    }}
                  >
                    {m.month.slice(0, 1)}
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div className="vy-glass vy-glass--steps" data-f>
            <div className="vy-window">
              <ol className="vy-steps" ref={list}>
                {voyageMonths.map((m, i) => (
                  <li
                    key={m.id}
                                        ref={(el) => {
                      items.current[i] = el;
                    }}
                  >
                    <h3>
                      <span>{m.n}</span>
                      {m.month}
                    </h3>
                    <p className="vy-count">
                      <b className="num">{m.total}</b>
                      <span>
                        projects{m.soFar ? ' so far' : ''}
                        <small>
                          {m.design} design · {m.technical} technical
                        </small>
                      </span>
                    </p>
                    <ul className="vy-tags" aria-label={`${m.month} by domain`}>
                      {m.tags.map(([n, label]) => (
                        <li key={label}>
                          <b className="num">{n}</b> {label}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
