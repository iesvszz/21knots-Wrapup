import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import './FirstsStepper.css';

/*
 * "A year of firsts" as a pinned scroll stepper, adapted from the process
 * stepper on floo.design (Marquee portfolio by Andrii Boichuk · aboichuk.com ·
 * MIT License). Scroll picks the first; a pill stretches along a ruler track
 * and flows out of the passed dots through a goo filter, the ticks swell near
 * it, and the first's line drawing draws itself beside its story.
 */

const MOTION = { lag: 0.82, smooth: 90, neck: 120 };
const TICK = { rest: 14, peak: 34, reach: 90, w: 1 };
const PAD = 8;
const Y = 26;
const FLIP_MS = 760;
const SVGNS = 'http://www.w3.org/2000/svg';
const clamp = (t, a = 0, b = 1) => Math.min(b, Math.max(a, t));
const ease3 = (t) => t * t * (3 - 2 * t);
const CLS = { l: 'fs-l', z: 'fs-z', d: 'fs-d', w: 'fs-w', h: 'fs-h', o: 'fs-o' };

/** "New waters, *first* time." → text with the starred word accented. */
function Accent({ text }) {
  return text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
  );
}

function Words({ text }) {
  return text.split(' ').map((w, i) => (
    <span key={i} className="fs-w8" style={{ '--w': i }}>
      {w}{' '}
    </span>
  ));
}

function StepArt({ art, state, uid }) {
  const ht = `${uid}-ht`;
  return (
    <svg className="fs-art" data-s={state} viewBox="0 0 616 486" aria-hidden="true" style={{ '--n': art.n }}>
      <defs>
        <pattern id={ht} width="3.4" height="3.4" patternUnits="userSpaceOnUse">
          <circle cx="1.7" cy="1.7" r="0.62" fill="currentColor" stroke="none" />
        </pattern>
      </defs>
      {state !== 'off' &&
        art.p.map(([k, g, d], i) => (
          <path
            key={i}
            d={d}
            className={CLS[k]}
            style={{ '--g': g }}
            pathLength={k === 'l' || k === 'z' ? 1 : undefined}
            fill={k === 'h' ? `url(#${ht})` : undefined}
          />
        ))}
      {state !== 'off' &&
        art.t.map(([t, x, y, a], i) => (
          <text key={t} className="fs-t" x={x} y={y} textAnchor={a} style={{ '--i': i }}>
            {t}
          </text>
        ))}
    </svg>
  );
}

export function FirstsStepper({ kicker, title, items, stepLength = 55 }) {
  const n = items.length;
  const names = items.map((s) => s.short || s.title).join('\n');
  const uid = useId().replace(/:/g, '');
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(null);
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const ticksRef = useRef(null);
  const pillRef = useRef(null);
  const numRef = useRef(null);
  const nameRef = useRef(null);
  const oldRef = useRef(null);
  const tipRef = useRef(null);
  const blobRef = useRef(null);
  const neckRef = useRef(null);
  const measureRef = useRef(null);
  const dotsRef = useRef([]);
  const bdotsRef = useRef([]);

  useEffect(() => {
    if (leaving === null) return undefined;
    const t = setTimeout(() => setLeaving(null), 320);
    return () => clearTimeout(t);
  }, [leaving, active]);

  useLayoutEffect(() => {
    const R = rootRef.current, T = trackRef.current, S = ticksRef.current, pill = pillRef.current;
    const num = numRef.current, name = nameRef.current, old = oldRef.current, tip = tipRef.current;
    const blob = blobRef.current, neck = neckRef.current, M = measureRef.current;
    if (!R || !T || !S || !pill || !num || !name || !old || !tip || !blob || !neck || !M || n < 2) return undefined;
    const list = names.split('\n');
    const dots = dotsRef.current, bdots = bdotsRef.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const k = { W: 0, pillH: 36, dot: 24, neck: 0, flipGap: Infinity };
    let tt = [], w = [], nw = [], ticks = [];
    let smooth = -1, lag = 0, vt = 0, cur = -1, last = 0;
    let flip = 0, ot = 0, fromOt = 0, flipAt = 0, oldFlip = 0, oldW = 0, oldUntil = 0;

    const progress = () => {
      const r = R.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - innerHeight));
    };
    const xAt = (s) => {
      const i = Math.min(n - 2, Math.max(0, Math.floor(s)));
      return tt[i] + (tt[i + 1] - tt[i]) * (s - i) + 0.5;
    };
    const restart = (el, c) => {
      el.classList.remove(c);
      void el.offsetWidth;
      el.classList.add(c);
    };

    const frame = (now, force = false) => {
      if (!tt.length) return;
      const dt = last && !force ? Math.min(64, now - last) : 16.7;
      last = now;
      const raw = clamp(progress() * n - 0.5, 0, n - 1);
      smooth = force || reduce || smooth < 0 ? raw : smooth + (raw - smooth) * (1 - Math.exp(-dt / MOTION.smooth));
      const lagT = -16.7 / Math.log(MOTION.lag);
      lag = force || reduce ? smooth : lag + (raw - lag) * (1 - Math.exp(-dt / (MOTION.smooth + 2 * lagT)));
      const Nt = xAt(smooth), Vt = xAt(lag), half = k.pillH / 2;
      const fits = (i) => Nt - half + w[i] <= k.W - PAD;
      let at = Math.round(smooth);
      if (at > 0 && !fits(at) && fits(at - 1)) at -= 1;
      if (at !== cur) {
        const first = cur < 0;
        if (!first && !reduce) {
          old.textContent = name.textContent;
          oldFlip = flip;
          oldW = nw[cur];
          oldUntil = now + 260;
          restart(old, 'is-out');
        }
        const prev = cur;
        cur = at;
        num.textContent = String(cur + 1);
        name.textContent = list[cur];
        tip.textContent = list[cur];
        if (!first && !reduce) {
          restart(pill, 'is-swap');
          restart(tip, 'is-swap');
        }
        dots.forEach((d, i) => (i === cur ? d?.setAttribute('aria-current', 'step') : d?.removeAttribute('aria-current')));
        setActive(cur);
        if (!first) setLeaving(prev);
      }
      // Near the end the pill flips to grow leftwards from its dot.
      const want = fits(cur) ? 0 : 1;
      if (want !== flip) {
        flip = want;
        fromOt = ot;
        flipAt = now;
      }
      ot = force || reduce ? want : fromOt + (want - fromOt) * ease3(clamp((now - flipAt) / FLIP_MS));
      const step = (w[cur] - vt) * (1 - 0.72 ** (dt / 16.7));
      vt = force || reduce || !vt ? w[cur] : vt + clamp(step, -3.5, 3.5);
      const over = Math.max(ot, clamp((Nt - half + vt - (k.W - PAD)) / Math.max(1, vt - k.pillH)));
      const fit = (x) => clamp(x, PAD + vt / 2, k.W - PAD - vt / 2);
      const shift = ((1 - 2 * over) * (vt - k.pillH)) / 2;
      const a = fit(Nt + shift), b = fit(Vt + shift), left = a - vt / 2;
      pill.style.width = `${vt.toFixed(2)}px`;
      pill.style.transform = `translate3d(${left.toFixed(2)}px,0,0)`;
      num.style.transform = `translate3d(${(Nt - k.dot / 2 - left).toFixed(2)}px,0,0)`;
      name.style.transform = `translate3d(${((flip ? Nt - half - nw[cur] : Nt + half) - left).toFixed(2)}px,-50%,0)`;
      if (now < oldUntil) old.style.transform = `translate3d(${((oldFlip ? Nt - half - oldW : Nt + half) - left).toFixed(2)}px,-50%,0)`;
      else old.classList.remove('is-out');
      const bx = Math.min(a, b) - vt / 2, bw = Math.abs(a - b) + vt;
      blob.style.width = `${bw.toFixed(2)}px`;
      blob.style.transform = `translate3d(${bx.toFixed(2)}px,0,0)`;
      // The goo neck from the last dot behind the pill thins as the pill pulls away.
      let nx = 0, nf = 0, gap = Infinity;
      for (let i = n - 1; i >= 0; i--)
        if (tt[i] + 0.5 + k.dot / 2 <= bx) {
          nx = tt[i] + 0.5;
          nf = bx + vt / 2;
          gap = bx - (nx + k.dot / 2);
          break;
        }
      const G = k.neck + (Math.min(k.neck, k.flipGap) - k.neck) * over;
      const nh = gap <= 0 || reduce ? 0 : k.dot * 0.62 * Math.max(0, 1 - gap / G);
      neck.style.setProperty('--nh', `${nh < 3 ? 0 : nh.toFixed(2)}px`);
      neck.style.width = `${Math.max(0, nf - nx).toFixed(2)}px`;
      neck.style.transform = `translate3d(${nx.toFixed(2)}px,0,0)`;
      const reach = Math.max(Nt, Vt), r = k.dot / 2 - 2;
      dots.forEach((d, i) => {
        if (!d) return;
        const x = tt[i] + 0.5;
        d.classList.toggle('is-past', x <= reach + 0.5);
        d.classList.toggle('is-covered', x + r > bx && x - r < bx + bw);
        d.classList.toggle('is-here', i === cur && x <= Nt + 0.5);
        d.classList.toggle('is-ahead', i === cur && x > Nt + 0.5);
      });
      bdots.forEach((d, i) => d?.classList.toggle('is-past', tt[i] + 0.5 <= reach + 0.5));
      for (const t of ticks) {
        const past = t.x + 0.5 <= reach + 0.5;
        if (past !== t.past) {
          t.past = past;
          t.el.classList.toggle('is-past', past);
        }
        const e = Math.max(0, bx - t.x, t.x - (bx + bw));
        const h = Math.round((TICK.rest + (TICK.peak - TICK.rest) * ease3(clamp(1 - e / TICK.reach))) * 2) / 2;
        if (h !== t.h) {
          t.h = h;
          t.el.setAttribute('y1', String(Y + (h - TICK.w) / 2));
          t.el.setAttribute('y2', String(Y - (h - TICK.w) / 2));
        }
      }
    };

    const measure = () => {
      const W = T.clientWidth;
      if (!W) return;
      R.classList.remove('is-compact');
      Object.assign(k, { W, pillH: pill.offsetHeight || 36, dot: dots[0]?.offsetWidth || 24 });
      const half = k.pillH / 2;
      const pills = [...M.children];
      const place = () => Array.from({ length: n }, (_, i) => Math.round(PAD + half + ((W - 2 * PAD - k.pillH - 1) * i) / (n - 1)));
      const widths = () => pills.map((p) => Math.ceil(p.getBoundingClientRect().width));
      tt = place();
      w = widths();
      nw = pills.map((p) => p.lastElementChild.getBoundingClientRect().width);
      if (tt[n - 1] + half - w[n - 1] - 6 < tt[n - 2] + k.dot / 2 || w.some((x, i) => i < n - 1 && tt[i] - half + x + 6 > tt[i + 1] - k.dot / 2)) {
        R.classList.add('is-compact');
        tt = place();
        w = widths();
      }
      const span = tt[1] - tt[0];
      k.neck = Math.min((MOTION.neck * span) / (1200 / n), span - (k.pillH + k.dot) / 2);
      k.flipGap = tt[n - 1] + half - w[n - 1] - (tt[n - 2] + k.dot / 2);
      dots.forEach((d, i) => d && (d.style.left = `${tt[i] + 0.5}px`));
      bdots.forEach((d, i) => d && (d.style.left = `${tt[i] + 0.5}px`));
      const xs = [];
      for (let g = 0; g < n - 1; g++) {
        const gw = tt[g + 1] - tt[g], c = Math.max(4, Math.round(gw / 12));
        for (let j = 0; j < c; j++) xs.push(tt[g] + Math.round((j * gw) / c));
      }
      xs.push(tt[n - 1]);
      S.setAttribute('viewBox', `0 0 ${W} ${Y}`);
      S.replaceChildren();
      ticks = xs
        .filter((x) => tt.every((t) => Math.abs(x - t) >= k.dot / 2 + 4))
        .map((x) => {
          const el = document.createElementNS(SVGNS, 'line');
          el.setAttribute('class', 'fs-tick');
          el.setAttribute('x1', String(x + 0.5));
          el.setAttribute('x2', String(x + 0.5));
          el.setAttribute('y1', String(Y + (TICK.rest - TICK.w) / 2));
          el.setAttribute('y2', String(Y - (TICK.rest - TICK.w) / 2));
          S.append(el);
          return { x, el, past: false, h: TICK.rest };
        });
      frame(performance.now(), true);
    };

    let raf = 0, live = false;
    const loop = (t) => {
      frame(t);
      raf = live ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      live = e.isIntersecting;
      if (live && !raf) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(R);
    const ro = new ResizeObserver(() => T.clientWidth !== k.W && measure());
    ro.observe(T);
    measure();
    document.fonts?.ready.then(measure);
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [n, names]);

  const goTo = (i) => {
    const R = rootRef.current;
    if (!R) return;
    const r = R.getBoundingClientRect();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollBy({ top: r.top + (r.height - innerHeight) * ((i + 0.5) / n), behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section ref={rootRef} className="fs-root" aria-label={kicker} style={{ height: `calc(100svh + ${(n - 1) * stepLength}svh)` }}>
      <div className="fs-sticky">
        <div className="fs-inner">
          <span className="label fs-kicker">{kicker}</span>
          <h3 className="fs-title">
            <Accent text={title} />
          </h3>

          <div ref={trackRef} className="fs-track">
            <svg width="0" height="0" className="fs-defs" aria-hidden="true">
              <filter id={`${uid}-goo`} x="-5%" y="-60%" width="110%" height="220%" colorInterpolationFilters="sRGB">
                <feGaussianBlur stdDeviation="5" />
                <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -13" />
              </filter>
            </svg>
            <svg ref={ticksRef} className="fs-ticks" strokeWidth={1} strokeLinecap="round" aria-hidden="true" />
            <div className="fs-goo" style={{ filter: `url(#${uid}-goo)` }} aria-hidden="true">
              {items.map((_, i) => (
                <span key={i} ref={(el) => { bdotsRef.current[i] = el; }} className="fs-bdot" />
              ))}
              <span ref={neckRef} className="fs-neck" />
              <span ref={blobRef} className="fs-blob" />
            </div>

            <ol aria-label="A year of firsts" className="fs-dots">
              {items.map((s, i) => (
                <li key={s.id}>
                  <button
                    ref={(el) => { dotsRef.current[i] = el; }}
                    type="button"
                    className="fs-dot num"
                    onClick={() => goTo(i)}
                    aria-label={`First ${i + 1}: ${s.title}`}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>

            <span ref={pillRef} aria-hidden="true" className="fs-pill">
              <span ref={numRef} className="fs-num num" />
              <span ref={nameRef} className="fs-name" />
              <span ref={oldRef} className="fs-name fs-old" />
            </span>
            <span ref={tipRef} aria-hidden="true" className="fs-tip" />
            <span ref={measureRef} aria-hidden="true" className="fs-measure">
              {items.map((s) => (
                <span key={s.id} className="fs-measure__pill">
                  <span className="fs-measure__dot" />
                  <span className="fs-name">{s.short || s.title}</span>
                </span>
              ))}
            </span>
          </div>

          <div aria-live="polite" className="fs-panel">
            {items.map((s, i) => {
              const on = i === active;
                            return (
                <article key={s.id} aria-hidden={!on} className={`fs-step ${on ? 'is-on' : ''}`}>
                  <div className={`fs-text fs-text--${s.id}`} data-on={on}>
                    <span className="fs-badge num">{String(i + 1).padStart(2, '0')}</span>
                    <p className={`fs-stat num${String(s.stat).length > 4 ? " fs-stat--word" : ""}`}>
                      {s.stat}
                      <small>{s.unit}</small>
                    </p>
                    <h4 className="fs-step__title">
                      <Words text={s.title} />
                    </h4>
                    <p className="fs-step__detail">{s.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
