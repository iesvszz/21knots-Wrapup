import { useEffect, useRef } from 'react';
import { clients, clientsIntro } from '../../data/clients.js';
import { Badge } from '../ui/primitives.jsx';
import { BlurText } from '../ui/BlurFade.jsx';
import { useReducedMotion } from '../../hooks/motion.js';
import './HaloClients.css';

/*
 * Halo Clients — adapted from the "Halo Ring Hero" component.
 *
 * Scroll-driven instead of timed, so it reads as part of the story:
 *   1. the client logos assemble into a ring, card by card, while a counter rolls up
 *   2. the view dives over the near wall until you stand inside the ring
 *   3. the panel frames itself and the headline and client count settle in
 * The ring keeps turning while it is on screen; drag it to spin it.
 *
 * Rebuilt for this site without three.js / WebGL: the ring is plain CSS 3D, so the
 * logos stay real, sharp <img> elements, there is no 3D library in the bundle, and
 * the animation loop only runs while the section is on screen.
 */

// #region timeline — scroll progress 0..1 through the pinned section
const S = {
  build: [0.03, 0.36],
  pop: 0.05,
  sky: [0.34, 0.5],
  introOut: [0.36, 0.46],
  countOut: [0.48, 0.55],
  dive: [0.38, 0.7],
  frame: [0.68, 0.8],
  line1: [0.74, 0.84],
  line2: [0.78, 0.88],
  stat: [0.8, 0.94],
};
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const span = (t, ab) => clamp01((t - ab[0]) / (ab[1] - ab[0]));
const lerp = (a, b, k) => a + (b - a) * k;
const easeOut3 = (x) => 1 - Math.pow(1 - x, 3);
const easeInOut3 = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOutBack = (x) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);

/* The first quarter of the ring lands fast, the back fills evenly, the last quarter closes quickly. */
const KNOTS = [
  [0, 0],
  [0.4, 0.2],
  [0.8, 0.75],
  [1, 1],
];
function cardStart(k, n) {
  const f = n <= 1 ? 0 : k / (n - 1);
  for (let i = 1; i < KNOTS.length; i++) {
    const [f0, t0] = KNOTS[i - 1];
    const [f1, t1] = KNOTS[i];
    if (f <= f1) return lerp(S.build[0], S.build[1] - S.pop, lerp(t0, t1, (f - f0) / (f1 - f0)));
  }
  return S.build[1] - S.pop;
}

/** Odometer wheel position (0..10) for decimal place `place` of a continuous count. */
function odometer(c, place) {
  const unit = Math.pow(10, place);
  const whole = Math.floor(c / unit);
  const carry = Math.max(0, (c % unit) - (unit - 1));
  return (whole % 10) + carry;
}
// #endregion

function layoutFor(W, H, n) {
  const compact = W < 700;
  const cardW = compact
    ? Math.max(110, Math.min(150, W * 0.19, H * 0.26))
    : Math.max(150, Math.min(230, W * 0.135, H * 0.22));
  const cardH = Math.round(cardW * 0.76);
  const gap = cardW * 0.1;
  const R = (n * (cardW + gap)) / (2 * Math.PI);
  const P = compact ? Math.max(380, Math.min(W * 1.0, H * 1.1)) : Math.max(560, Math.min(W * 0.4, H * 0.75)); // perspective: smaller = wider lens
  // outside: the whole ring fits ~70% (desktop) / 92% (phone) of the width
  const D = (2 * R * P) / ((compact ? 0.95 : 0.7) * W) + R * 0.35;
  const outside = { tz: P - D, ty: compact ? -H * 0.02 : H * 0.02, tilt: 14, roll: -3 };
  // inside: between the centre and the far wall, so the far wall is large and the sides sweep past
  const inside = { tz: P + R * (compact ? 0.18 : 0.2), ty: -H * (compact ? 0.14 : 0.17), tilt: -7, roll: 0 };
  return { W, H, compact, cardW, cardH, R, P, outside, inside, n };
}

export function HaloClients() {
  const reduced = useReducedMotion();
  const n = clients.length;
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const sceneRef = useRef(null);
  const ringRef = useRef(null);
  const skyRef = useRef(null);
  const introRef = useRef(null);
  const countRef = useRef(null);
  const barRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const stage = stageRef.current;
    const scene = sceneRef.current;
    const ring = ringRef.current;
    const cards = cardRefs.current;
    const cols = Array.from((countRef.current?.querySelectorAll.bind(countRef.current) ?? (() => []))('[data-col]'));
    const lines = Array.from(barRef.current.querySelectorAll('[data-line]'));
    const statNum = null;
    const statEl = barRef.current.querySelector('.halo__stat');
    const hint = barRef.current.querySelector('.halo__hint');
    const slot = (Math.PI * 2) / n;

    let L = null;
    const measure = () => {
      const r = stage.getBoundingClientRect();
      L = layoutFor(r.width, r.height, n);
      scene.style.perspective = `${L.P.toFixed(0)}px`;
      stage.style.setProperty('--card-w', `${L.cardW.toFixed(1)}px`);
      stage.style.setProperty('--card-h', `${L.cardH}px`);
      cards.forEach((el, k) => {
        el.dataset.base = `rotateY(${(k * slot).toFixed(5)}rad) translateZ(${L.R.toFixed(1)}px) rotateY(180deg)`;
        el.dataset.pop = '';
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);

    // ---- drag to spin (horizontal only; vertical swipes still scroll) ----
    let drag = 0;
    let vel = 0;
    let dragging = false;
    let lastX = 0;
    let lastT = 0;
    let live = false;
    const onDown = (e) => {
      if (!live) return;
      dragging = true;
      lastX = e.clientX;
      lastT = performance.now();
      vel = 0;
      scene.setPointerCapture(e.pointerId);
      scene.dataset.drag = '';
    };
    const onMove = (e) => {
      if (!dragging) return;
      const now = performance.now();
      const d = ((e.clientX - lastX) / Math.max(320, L.W)) * 2.4;
      drag += d;
      vel = d / Math.max(8, now - lastT);
      lastX = e.clientX;
      lastT = now;
    };
    const onUp = (e) => {
      if (!dragging) return;
      dragging = false;
      delete scene.dataset.drag;
      if (scene.hasPointerCapture(e.pointerId)) scene.releasePointerCapture(e.pointerId);
    };
    scene.addEventListener('pointerdown', onDown);
    scene.addEventListener('pointermove', onMove);
    scene.addEventListener('pointerup', onUp);
    scene.addEventListener('pointercancel', onUp);

    // ---- the loop: only while the section is on screen ----
    let raf = 0;
    let visible = false;
    let last = performance.now();
    let spin = 0;
    let startAt = -1;
    const PLAY_MS = 7000;
    const cache = cards.map(() => ({ t: '', o: '' }));

    const draw = () => {
      raf = 0;
      if (!L) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // plays on its own once the section is on screen (no longer tied to scrolling)
      const r = section.getBoundingClientRect();
      if (startAt < 0 && r.top < L.H * 0.35 && r.bottom > L.H * 0.65) startAt = now;
      const p = startAt < 0 ? 0 : clamp01((now - startAt) / PLAY_MS);

      // build + counter
      let shown = 0;
      // dive
      const s = easeInOut3(span(p, S.dive));
      const drop = Math.pow(s, 1.6);
      const tz = lerp(L.outside.tz, L.inside.tz, s);
      const ty = lerp(L.outside.ty, L.inside.ty, drop);
      const tilt = lerp(L.outside.tilt, L.inside.tilt, Math.pow(s, 0.8));
      const roll = lerp(L.outside.roll, L.inside.roll, s);

      // yaw: slow idle spin, a little extra from scrolling, plus drag with inertia
      const speed = slot / (p > S.dive[1] ? 1.1 : 1.7);
      spin += speed * dt;
      if (!dragging) {
        drag += vel * dt * 1000;
        vel *= Math.pow(0.0025, dt);
      }
      const yaw = spin + p * 1.2 + drag;
      ring.style.transform = `translate3d(0,${ty.toFixed(1)}px,${tz.toFixed(1)}px) rotateX(${(-tilt).toFixed(2)}deg) rotateZ(${roll.toFixed(2)}deg) rotateY(${yaw.toFixed(4)}rad)`;

      for (let k = 0; k < cards.length; k++) {
        const el = cards[k];
        const pk = clamp01((p - cardStart(k, n)) / S.pop);
        shown += pk;
        // world z of this card (tilt ignored — it is ~0 by the time culling matters)
        const phi = k * slot + yaw;
        const z = tz + L.R * Math.cos(phi);
        // fade cards that approach or pass the camera plane (the near wall during and after the dive)
        const near = clamp01((L.P - L.cardW * 0.6 - z) / (L.cardW * 1.6));
        const op = pk <= 0 ? 0 : Math.min(1, pk * 3) * near;
        const sc = pk >= 1 ? 1 : lerp(0.55, 1, easeOutBack(pk));
        const t = pk >= 1 ? el.dataset.base : `${el.dataset.base} translateY(${((1 - easeOut3(pk)) * 14).toFixed(1)}px) scale(${sc.toFixed(3)})`;
        const o = op.toFixed(2);
        if (cache[k].t !== t) {
          el.style.transform = t;
          cache[k].t = t;
        }
        if (cache[k].o !== o) {
          el.style.opacity = o;
          el.style.visibility = op <= 0.01 ? 'hidden' : 'visible';
          cache[k].o = o;
        }
      }

      // counter: rolls with the cards as they land
      const count = shown;
      const cIn = easeOut3(span(p, [0.0, 0.06]));
      const cOut = span(p, S.countOut);
      if (countRef.current) countRef.current.style.opacity = (cIn * (1 - cOut)).toFixed(3);
      if (countRef.current) countRef.current.style.transform = `translateY(${((1 - cIn) * 30 - cOut * 12).toFixed(1)}px)`;
      cols.forEach((el, i) => {
        el.style.transform = `translateY(${(-odometer(count, 1 - i) * (100 / 11)).toFixed(3)}%)`;
      });

      // intro, sky, frame
      const iOut = easeOut3(span(p, S.introOut));
      introRef.current.style.opacity = (1 - iOut).toFixed(3);
      introRef.current.style.transform = `translateY(${(-iOut * 20).toFixed(1)}px)`;
      if (skyRef.current) skyRef.current.style.opacity = easeOut3(span(p, S.sky)).toFixed(3);
      const fk = easeOut3(span(p, S.frame));
      const barH = barRef.current.offsetHeight;
      const side = L.compact ? 10 : 16;
      scene.style.clipPath = `inset(${lerp(0, L.compact ? 12 : 18, fk).toFixed(1)}px ${(side * fk).toFixed(1)}px ${lerp(0, barH, fk).toFixed(1)}px ${(side * fk).toFixed(1)}px round ${lerp(0, 24, fk).toFixed(1)}px)`;
      lines.forEach((el, i) => {
        const q = easeOut3(span(p, i === 0 ? S.line1 : S.line2));
        el.style.transform = `translateY(${((1 - q) * 105).toFixed(1)}%)`;
      });
      const st = easeOut3(span(p, S.stat));
      if (statNum) statNum.textContent = String(Math.round(n * st));
      statEl.style.opacity = span(p, [S.stat[0] - 0.03, S.stat[0] + 0.03]).toFixed(3);
      live = p > S.dive[1] - 0.05;
      hint.style.opacity = live ? '1' : '0';
      if (live) scene.dataset.live = '';
      else delete scene.dataset.live;

      if (visible) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(section);

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
      scene.removeEventListener('pointerdown', onDown);
      scene.removeEventListener('pointermove', onMove);
      scene.removeEventListener('pointerup', onUp);
      scene.removeEventListener('pointercancel', onUp);
    };
  }, [reduced, n]);

  const digitCol = (key) => (
    <span className="halo__col" key={key}>
      <b data-col="">
        {Array.from({ length: 11 }, (_, i) => (
          <i key={i}>{i % 10}</i>
        ))}
      </b>
    </span>
  );

  // Reduced motion: a calm, static wall of logos — no 3D, no scroll scene.
  if (reduced) {
    return (
      <section id="clients" className="section section--soft halo-static" tabIndex={-1} aria-labelledby="clients-title">
        <div className="wrap">
          <header className="sh halo-static__head">
            <p className="sh__about">The companies who trusted us with their fleets.</p>
            <BlurText as="h2" id="clients-title" className="sh__title" lines={clientsIntro.title} />
            <p className="sh__text">{clientsIntro.text}</p>
          </header>
          <ul className="halo-static__grid">
            {clients.map((c) => (
              <li key={c.name} className="halo-static__item">
                <img src={c.logo} alt={c.name} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section id="clients" className="halo" ref={sectionRef} tabIndex={-1} aria-labelledby="clients-title">
      <div className="halo__stage" ref={stageRef}>
        <div className="halo__scene" ref={sceneRef} aria-hidden="true">
          <div className="halo__ring" ref={ringRef}>
            {clients.map((c, k) => (
              <div
                className="halo__card"
                key={c.name}
                ref={(el) => {
                  cardRefs.current[k] = el;
                }}
                style={{ opacity: 0, visibility: 'hidden' }}
              >
                <div className="halo__face">
                  <img src={c.logo} alt="" decoding="async" draggable={false} />
                </div>
                <div className="halo__face halo__face--back">
                  <span>21</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap halo__intro" ref={introRef}>
          <p className="sh__about">The companies who trusted us with their fleets.</p>
          <h2 id="clients-title" className="halo__title">
            The fleets we <em>work alongside.</em>
          </h2>
        </div>

        <div className="halo__bar" ref={barRef}>
          <p className="halo__head">
            <span className="halo__line">
              <span data-line="">Owners, operators, yards and class —</span>
            </span>
            <span className="halo__line">
              <span data-line="">
                the <em>clients</em> we&rsquo;ve worked with.
              </span>
            </span>
          </p>
          <div className="halo__meta">
            <span className="halo__hint">Drag the ring to spin it</span>
            <div className="halo__stat">
              <b>550+</b>
              <small>Clients</small>
            </div>
          </div>
        </div>

        <ul className="sr-only">
          {clients.map((c) => (
            <li key={c.name}>{c.name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
