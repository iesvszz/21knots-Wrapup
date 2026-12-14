import { Fragment, useEffect, useRef } from 'react';
import vesselImg from '../../assets/posts/zq-vessel.webp';
import { zeroquEvents, zeroquIntro, zeroquTabs } from '../../data/zeroqu.js';
import { useMediaQuery, useReducedMotion } from '../../hooks/motion.js';
import { easeInOut, easeOut, put, seg, useStory } from '../../hooks/story.js';
import './Zeroqu.css';

/*
 * Zeroqu — a scroll story in Zeroqu's greens.
 *
 * The section holds the screen while it scrolls. A light-green hero opens
 * with the headline; scrolling lifts the copy away while the hull
 * performance dashboard climbs into view and its curves draw. The hero then
 * folds into a header band, and a split view takes over: three tabs on the
 * left (Hull Performance, Bulk Carrier Calculator, Events), a deep-green picture on the right whose
 * glass card changes with each tab. Progress bars under the tabs fill as you
 * read. On phones and under reduced motion it is the same content, stacked.
 */

/** Renders a line with *accent* words. */
function Line({ text }) {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') ? (
      <em key={i} className="zq-accent">
        {part.slice(1, -1)}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/* ---------- Illustrative hull-performance series ---------- */
// Speed loss (%) over 18 months: fouling builds, a hull cleaning resets it, it builds again.
const N = 36;
const CLEAN = 22;
const series = Array.from({ length: N }, (_, i) => {
  const t = i < CLEAN ? i / CLEAN : (i - CLEAN) / (N - CLEAN);
  const base = i < CLEAN ? 1.6 + 7.4 * Math.pow(t, 1.35) : 1.2 + 4.2 * Math.pow(t, 1.3);
  const wobble = Math.sin(i * 2.3) * 0.55 + Math.cos(i * 1.7) * 0.35;
  return { i, model: base, measured: Math.max(0.4, base + wobble) };
});
const X = (i) => 8 + (i / (N - 1)) * 284;
const Y = (v) => 108 - (v / 10) * 96;
const modelPath = series
  .map((p, k) => (k === CLEAN ? `M${X(p.i).toFixed(1)},${Y(p.model).toFixed(1)}` : `${k ? 'L' : 'M'}${X(p.i).toFixed(1)},${Y(p.model).toFixed(1)}`))
  .join(' ');
const physicsPath = `M8,${Y(1.4)} C90,${Y(1.6)} 200,${Y(1.3)} 292,${Y(1.5)}`;

function HullChart({ compact = false }) {
  return (
    <svg className="zq-chart" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
      {[2, 4, 6, 8].map((v) => (
        <line key={v} className="zq-chart__grid" x1="8" x2="292" y1={Y(v)} y2={Y(v)} />
      ))}
      <rect className="zq-chart__clean" x={X(CLEAN) - 3} y="8" width="6" height="100" rx="3" />
      <path className="zq-chart__physics" d={physicsPath} />
      <path className="zq-chart__model" data-z="line" pathLength="1" d={modelPath} />
      {!compact &&
        series.map((p) => <circle key={p.i} className="zq-chart__dot" cx={X(p.i)} cy={Y(p.measured)} r="1.6" />)}
    </svg>
  );
}

/** The hull-performance dashboard (illustrative data). */
function Dashboard() {
  return (
    <div className="zq-dash__in">
      <div className="zq-dash__top">
        <div className="zq-dash__who">
          <span className="zq-dash__mark" aria-hidden="true">
            Z
          </span>
          <div>
            <b>Hull Performance</b>
            <small>Fleet overview</small>
          </div>
        </div>
        <span className="zq-dash__tag">Illustrative data</span>
      </div>
      <div className="zq-dash__grid">
        <div className="zq-tile">
          <span className="zq-tile__lb">Speed loss</span>
          <span className="zq-tile__num">6.8%</span>
          <span className="zq-tile__sub">vs. clean hull</span>
        </div>
        <div className="zq-tile">
          <span className="zq-tile__lb">Fouling risk</span>
          <span className="zq-tile__num zq-tile__num--warn">High</span>
          <span className="zq-tile__sub">next 60 days</span>
        </div>
        <div className="zq-tile">
          <span className="zq-tile__lb">CII outlook</span>
          <span className="zq-tile__num">C → B</span>
          <span className="zq-tile__sub">after cleaning</span>
        </div>
        <div className="zq-dash__chart">
          <div className="zq-dash__chart-head">
            <span>Speed loss over time</span>
            <span className="zq-legend">
              <i className="m" /> Fouling prediction <i className="p" /> Physics model <i className="d" /> Measured
            </span>
          </div>
          <HullChart />
          <span className="zq-dash__clean-label">Hull cleaning</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Glass cards for each tab ---------- */
function ProductGlass() {
  return (
    <>
      <div className="zq-glass__head">
        <span className="zq-glass__dot" />
        Hull Performance · new in 2026
      </div>
      <div className="zq-glass__chart">
        <HullChart compact />
      </div>
      <div className="zq-glass__chips" data-z="chips">
        <span>Fouling prediction</span>
        <span className="zq-plus">+</span>
        <span>Physics-based model</span>
      </div>
      <p className="zq-glass__foot">Presented at DIMS 2026 and the Captains’ Table, Hong Kong.</p>
    </>
  );
}

function CalculatorGlass() {
  const rows = [
    ['Vessel', 'Supramax · 58,000 dwt'],
    ['Laden speed', '12.5 kn'],
    ['Voyage', '24 days at sea · 6 in port'],
    ['Freight', 'US$ 28.50 / t'],
  ];
  const link = zeroquTabs[1].link;
  return (
    <>
      <div className="zq-glass__head">
        <span className="zq-glass__dot" />
        Bulk Carrier Chartering Calculator
      </div>
      <dl className="zq-calc">
        {rows.map(([k, v], i) => (
          <div className="zq-calc__row" key={k} data-z={`calc${i}`}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="zq-calc__run" aria-hidden="true">
        <i data-z="calcbar" />
      </div>
      <div className="zq-calc__res" data-z="calcres">
        <span>Time-charter equivalent</span>
        <b>
          US$ <i className="zq-num" data-z="calcnum" data-to="14620">14,620</i> / day
        </b>
      </div>
      <div className="zq-calc__foot">
        <span>Illustrative inputs</span>
        <a href={link.href} target="_blank" rel="noreferrer">
          {link.label} ↗
        </a>
      </div>
    </>
  );
}

function EventsGlass() {
  return (
    <>
      <div className="zq-events">
        {zeroquEvents.map((e, i) => (
          <div className="zq-event" key={e.id} data-z={`ev${i}`}>
            <span className="zq-event__ic" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <b>{e.name}</b>
              <small>{e.place}</small>
            </div>
          </div>
        ))}
      </div>
      <div className="zq-wire" data-z="wire" />
    </>
  );
}

/** The container ship photograph, toned into the deep-green picture. */
/** A small calculator that works out a voyage while the dashboard climbs. Illustrative figures. */
function MiniCalc({ still = false }) {
  const rows = [
    ['Vessel', 'Supramax · 58,000 dwt'],
    ['Speed', '12.5 kn'],
    ['Freight', 'US$ 28.50 / t'],
  ];
  return (
    <div className={`zq-mini ${still ? 'zq-mini--still' : ''}`} data-z="mini" aria-label="Bulk Carrier Calculator, illustrative example">
      <div className="zq-mini__head">
        <span className="zq-mini__icon" aria-hidden="true">
          <svg viewBox="0 0 16 16"><rect x="3" y="1.5" width="10" height="13" rx="2" /><path d="M5.5 4.5h5M5.5 8h1M8 8h1M10.5 8h0M5.5 10.5h1M8 10.5h1M10.5 10.5h0" /></svg>
        </span>
        <b>Bulk Carrier Calculator</b>
      </div>
      {rows.map(([k, v], i) => (
        <div className="zq-mini__row" key={k} data-z={`mini${i}`}>
          <span>{k}</span>
          <b>{v}</b>
        </div>
      ))}
      <div className="zq-mini__run" aria-hidden="true">
        <i data-z="minibar" />
      </div>
      <div className="zq-mini__res">
        <span>TCE</span>
        <b>
          US$ <i className="zq-num" data-z="mininum" data-to="14620">14,620</i>
          <small>/ day</small>
        </b>
      </div>
    </div>
  );
}

function HullArt() {
  return (
    <div className="zq-hull" aria-hidden="true">
      <img src={vesselImg} alt="" decoding="async" />
    </div>
  );
}

export function Zeroqu() {
  const reduced = useReducedMotion();
  const narrow = useMediaQuery('(max-width: 899px)');
  const still = reduced || narrow;
  const ref = useRef(null);
  const els = useRef({});

  useEffect(() => {
    const map = {};
    ref.current?.querySelectorAll('[data-z]').forEach((n) => {
      const k = n.getAttribute('data-z');
      (map[k] ||= []).push(n);
    });
    els.current = map;
  }, [still]);

  useStory(
    ref,
    ({ pin: s, h }) => {
      const E = els.current;
      const one = (k) => (E[k] ? E[k][0] : null);
      const blur = (el, k, dy = 0, amt = 10) => {
        if (!el) return;
        put(el, 'opacity', k.toFixed(3));
        put(el, 'filter', k > 0.995 ? 'none' : `blur(${((1 - k) * amt).toFixed(2)}px)`);
        put(el, 'transform', `translate3d(0, ${(dy + (1 - k) * 12).toFixed(1)}px, 0)`);
      };

      /* ---- hero: the copy lifts away, the dashboard climbs, then the hero folds into a band ---- */
      const out = 1 - easeInOut(seg(s, 0.015, 0.1));
      const lift = -110 * easeInOut(seg(s, 0, 0.12));
      (E.h1 || []).forEach((el, i) => blur(el, out, lift * (1 - i * 0.1)));
      blur(one('badge'), out, lift * 1.2);
      blur(one('lead'), out, lift * 0.75);

      const climb = easeInOut(seg(s, 0.02, 0.14));
      const sink = easeInOut(seg(s, 0.17, 0.25));
      const dash = one('dash');
      put(dash, 'transform', `translate3d(-50%, ${(h * 0.6 - h * 0.42 * climb + h * 0.7 * sink).toFixed(1)}px, 0) scale(${(0.96 + climb * 0.04).toFixed(4)})`);
      put(dash, 'opacity', (1 - seg(s, 0.2, 0.25)).toFixed(3));
      (E.line || []).forEach((l, i) => {
        const k = i === 0 ? 0.25 + 0.75 * seg(s, 0.05, 0.15) : seg(s, 0.4, 0.5);
        put(l, 'stroke-dashoffset', (1 - k).toFixed(4));
      });

      const collapse = easeInOut(seg(s, 0.2, 0.32));
      const full = h - 32;
      const band = Math.max(170, h * 0.25);
      put(one('hero'), 'height', `${(full - (full - band) * collapse).toFixed(1)}px`);
      const sky = one('sky');
      put(sky, 'transform', `scale(${(1 + 0.05 * climb * (1 - collapse)).toFixed(4)})`);
      (E.h2 || []).forEach((el, i) => blur(el, easeOut(seg(s, 0.25 + i * 0.02, 0.3 + i * 0.02))));
      put(one('h2wrap'), 'visibility', s > 0.23 ? 'visible' : 'hidden');

      /* ---- split: tabs on the left, the picture with its glass card on the right ---- */
      const pk = easeOut(seg(s, 0.29, 0.37));
      const pic = one('pic');
      put(pic, 'opacity', pk.toFixed(3));
      put(pic, 'filter', pk > 0.995 ? 'none' : `blur(${((1 - pk) * 10).toFixed(2)}px)`);
      put(one('panel'), 'opacity', easeOut(seg(s, 0.3, 0.37)).toFixed(3));
      put(one('tabs'), 'opacity', easeOut(seg(s, 0.32, 0.39)).toFixed(3));

      const S1 = 0.58;
      const S2 = 0.78;
      const sw1 = easeInOut(seg(s, S1 - 0.03, S1 + 0.03));
      const sw2 = easeInOut(seg(s, S2 - 0.03, S2 + 0.03));
      const ak = easeOut(seg(s, 0.34, 0.41));
      const copies = [ak * (1 - sw1), sw1 * (1 - sw2), sw2];
      (E.copy || []).forEach((el, i) => {
        const k = copies[i];
        put(el, 'opacity', k.toFixed(3));
        put(el, 'filter', k > 0.995 ? 'none' : `blur(${((1 - k) * 8).toFixed(2)}px)`);
        put(el, 'transform', `translate3d(0, ${((1 - k) * 12).toFixed(1)}px, 0)`);
        put(el, 'visibility', k < 0.01 ? 'hidden' : 'visible');
      });
      const gk = easeOut(seg(s, 0.36, 0.44));
      const glasses = [gk * (1 - sw1), sw1 * (1 - sw2), sw2];
      (E.glass || []).forEach((el, i) => {
        const k = glasses[i];
        put(el, 'opacity', k.toFixed(3));
        put(el, 'transform', `translate3d(-50%, calc(-50% + ${((1 - k) * 16).toFixed(1)}px), 0) scale(${(0.97 + k * 0.03).toFixed(4)})`);
        put(el, 'visibility', k < 0.01 ? 'hidden' : 'visible');
      });
      const active = s < S1 ? 0 : s < S2 ? 1 : 2;
      (E.tab || []).forEach((el, i) => el.classList.toggle('is-on', i === active));
      const bars = [seg(s, 0.4, S1), seg(s, S1, S2), seg(s, S2, 1)];
      (E.bar || []).forEach((el, i) => put(el, 'transform', `scaleX(${bars[i].toFixed(4)})`));

      // inside the cards
      blur(one('chips'), easeOut(seg(s, 0.46, 0.52)), 0, 6);
      [0, 1, 2, 3].forEach((i) => blur(one(`calc${i}`), easeOut(seg(s, S1 + 0.02 + i * 0.025, S1 + 0.07 + i * 0.025)), 0, 6));
      blur(one('calcres'), easeOut(seg(s, S1 + 0.13, S1 + 0.18)), 0, 6);
      [0, 1, 2].forEach((i) => blur(one(`ev${i}`), easeOut(seg(s, S2 + 0.02 + i * 0.025, S2 + 0.08 + i * 0.025)), 0, 6));
      // the calculators: inputs arrive, the bar runs, the answer counts up
      const count = (el, k) => {
        if (!el) return;
        const v = Math.round(Number(el.dataset.to) * k).toLocaleString('en-US');
        if (el.textContent !== v) el.textContent = v;
      };
      [0, 1, 2].forEach((i) => blur(one(`mini${i}`), easeOut(seg(s, 0.03 + i * 0.018, 0.06 + i * 0.018)), 0, 5));
      const mk = easeInOut(seg(s, 0.09, 0.15));
      put(one('minibar'), 'transform', `scaleX(${mk.toFixed(4)})`);
      count(one('mininum'), mk);
      put(one('mini'), 'opacity', (easeOut(seg(s, 0.015, 0.05)) * (1 - seg(s, 0.17, 0.22))).toFixed(3));
      const ck = easeInOut(seg(s, S1 + 0.1, S1 + 0.17));
      put(one('calcbar'), 'transform', `scaleX(${ck.toFixed(4)})`);
      count(one('calcnum'), ck);

      const wk = easeOut(seg(s, 0.9, 0.94));
      put(one('wire'), 'transform', `scaleY(${wk.toFixed(3)})`);
      put(one('wire'), 'opacity', wk.toFixed(3));
      put(one('art'), 'transform', `scale(${(1 + 0.05 * seg(s, 0.4, 1)).toFixed(4)})`);
    },
    { disabled: still },
  );

  /* ---------- Phones and reduced motion: the same story, stacked ---------- */
  if (still) {
    return (
      <section id="zeroqu" className="zq zq--still" tabIndex={-1} aria-labelledby="zeroqu-title">
        <div className="wrap">
          <div className="zq-hero zq-hero--still">
            <div className="zq-sky" />
            <div className="zq-nav">
              <img className="zq-logo" src={zeroquIntro.logo} alt={zeroquIntro.logoAlt} />
              <span className="zq-pill">{zeroquIntro.service}</span>
            </div>
            <div className="zq-copy">
              <h2 className="zq-h1" id="zeroqu-title">
                {zeroquIntro.title.map((t) => (
                  <span key={t}>
                    <Line text={t} />
                  </span>
                ))}
              </h2>
              <div className="zq-launches">
            {zeroquIntro.launches.map((l, i) => (
              <div className="zq-launch" key={l.name}>
                <span className="zq-launch__n num">0{i + 1}</span>
                <span className="zq-launch__tag">{l.tag}</span>
                <b>{l.name}</b>
                <span>{l.text}</span>
              </div>
            ))}
          </div>
            </div>
          </div>
          {zeroquTabs.map((t, i) => (
            <div className="zq-stack" key={t.id}>
              <div className="zq-stack__copy">
                <span className="zq-stack__n">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="zq-copy__title">{t.title}</h3>
                <p>{t.text}</p>
                {t.link && (
                  <a className="zq-link" href={t.link.href} target="_blank" rel="noreferrer">
                    Open the calculator ↗
                  </a>
                )}
              </div>
              <div className="zq-pic zq-pic--still">
                <HullArt />
                <div className="zq-glass zq-glass--still">{i === 0 ? <ProductGlass /> : i === 1 ? <CalculatorGlass /> : <EventsGlass />}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="zeroqu" ref={ref} className="zq" tabIndex={-1} aria-labelledby="zeroqu-title">
      <div className="story-stage zq-stage">
        <div className="zq-hero" data-z="hero">
          <div className="zq-sky" data-z="sky" />
          <div className="zq-nav">
            <img className="zq-logo" src={zeroquIntro.logo} alt={zeroquIntro.logoAlt} />
            <span className="zq-pill">{zeroquIntro.service}</span>
          </div>
          <h2 className="zq-h1" id="zeroqu-title">
            {zeroquIntro.title.map((t) => (
              <span key={t} data-z="h1">
                <Line text={t} />
              </span>
            ))}
          </h2>
          <div className="zq-launches" data-z="lead">
            {zeroquIntro.launches.map((l, i) => (
              <div className="zq-launch" key={l.name}>
                <span className="zq-launch__n num">0{i + 1}</span>
                <span className="zq-launch__tag">{l.tag}</span>
                <b>{l.name}</b>
                <span>{l.text}</span>
              </div>
            ))}
          </div>
          <div className="zq-h2" data-z="h2wrap" aria-hidden="true">
            {zeroquIntro.title2.map((t) => (
              <span key={t} data-z="h2">
                <Line text={t} />
              </span>
            ))}
          </div>
        </div>

        <div className="zq-panel" data-z="panel">
          <div className="zq-tabs" data-z="tabs" role="list">
            {zeroquTabs.map((t) => (
              <div className="zq-tab" key={t.id} data-z="tab" role="listitem">
                <b>{t.label}</b>
                <small>{t.sub}</small>
                <span className="zq-bar">
                  <i data-z="bar" />
                </span>
              </div>
            ))}
          </div>
          {zeroquTabs.map((t) => (
            <div className="zq-copy-block" key={t.id} data-z="copy">
              <h3 className="zq-copy__title">{t.title}</h3>
              <p>{t.text}</p>
              {t.link && (
                <a className="zq-link" href={t.link.href} target="_blank" rel="noreferrer">
                  Open the calculator ↗
                </a>
              )}
            </div>
          ))}
        </div>

        <div className="zq-pic" data-z="pic">
          <div className="zq-pic__art" data-z="art">
            <HullArt />
          </div>
          <div className="zq-glass" data-z="glass">
            <ProductGlass />
          </div>
          <div className="zq-glass" data-z="glass">
            <CalculatorGlass />
          </div>
          <div className="zq-glass zq-glass--events" data-z="glass">
            <EventsGlass />
          </div>
        </div>
      </div>
    </section>
  );
}
