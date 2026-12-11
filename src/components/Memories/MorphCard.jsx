import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/*
 * Morph card — adapted from the "Reading Morph Card" component.
 *
 * At rest: a dark, full-bleed photograph with the title and date top left, a
 * frosted pill top right and the stats along the bottom. Opened (click, tap,
 * Enter or Space — never on hover), the same card turns light: the photo
 * insets into a rounded frame that becomes a carousel of the moment's
 * photos, the title travels down and grows, the pill drops to the bottom
 * right as a raised button, the stats reflow beside it, and the caption and
 * carousel controls settle in last.
 *
 * Both faces are laid out for real as hidden ghost layouts; every live layer
 * is driven between its two measured boxes by one critically damped spring.
 * Text carries two inks (light over the photo, dark on the card) clipped at
 * the frame's edge, so nothing goes grey mid-flight. Under reduced motion
 * the card switches faces instantly.
 */

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a, b, t) => a + (b - a) * t;
function seg(x, a, b) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
function springStep(x, v, target, omega, dt) {
  const d = x - target;
  const c = v + omega * d;
  const e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e];
}
function ringOffset(j, s, n) {
  const k = j + n * Math.round((s - j) / n);
  return k - s;
}
const lead = (p, k) => 1 - Math.pow(1 - clamp01(p), k);
function inkCut(y, h, fb) {
  const cut = Math.min(Math.max(fb - y, 0), h);
  return [h - cut, cut];
}

const R_OUT = 22;
const INSET = 7;
const R_IN = R_OUT - INSET;
const OMEGA = 6;

export function MorphCard({ title, author, synopsis, stats, scenes, actionLabel = 'View photos', onAction, height = '520px', placeholder = false }) {
  const cardRef = useRef(null);
  const ghostA = useRef(null);
  const ghostB = useRef(null);
  const live = useRef({ frame: null, scrim: null, ctl: null, title: null, author: null, btn: null, btnShadow: null, glass: null, solid: null, labelL: null, labelD: null, syn: null, slides: [], stats: [], dividers: [] });
  const geo = useRef(null);
  const anim = useRef({ m: 0, mv: 0, s: 0, sv: 0, raf: 0, last: 0, reduced: false });
  const target = useRef({ m: 0, s: 0 });

  const [isOpen, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const n = Math.max(scenes.length, 1);
  const shownStats = stats.filter((s) => !s.restOnly);

  const draw = useCallback(() => {
    const g = geo.current;
    const L = live.current;
    if (!g || !cardRef.current) return;
    const { s } = anim.current;
    const m = seg(anim.current.m, 0, 1);
    const mf = lead(m, 1.5);
    const mt = lead(m, 2.4);
    const mb = lead(m, 3);
    const at = (p, k) => ({ x: lerp(p[0].x, p[1].x, k), y: lerp(p[0].y, p[1].y, k), w: lerp(p[0].w, p[1].w, k), h: lerp(p[0].h, p[1].h, k) });
    const place = (el, b) => {
      el.style.transform = `translate3d(${b.x}px,${b.y}px,0)`;
    };
    const ink = (el, b, fb) => {
      const c = inkCut(b.y, b.h, fb);
      const l = el.children[0];
      const d = el.children[1];
      if (l) l.style.clipPath = `inset(0 -40px ${c[0]}px -40px)`;
      if (d) d.style.clipPath = `inset(${c[1]}px -40px 0 -40px)`;
    };

    const f = at(g.frame, mf);
    const fb = f.y + f.h;
    if (L.frame) {
      place(L.frame, f);
      L.frame.style.width = `${f.w}px`;
      L.frame.style.height = `${f.h}px`;
      L.frame.style.borderRadius = `${lerp(R_OUT + 1, R_IN, mf)}px`;
    }
    if (L.scrim) L.scrim.style.opacity = String(1 - seg(m, 0, 0.5));
    const ctl = seg(m, 0.9, 1);
    if (L.ctl) {
      L.ctl.style.opacity = String(ctl);
      L.ctl.style.pointerEvents = ctl > 0.6 ? 'auto' : 'none';
    }
    L.slides.forEach((img, j) => {
      if (!img) return;
      const o = ringOffset(j, s, n);
      const near = Math.abs(o) < 0.999;
      img.style.transform = `translate3d(${near ? o * f.w : 2 * f.w}px,0,0)`;
      img.style.visibility = near ? 'visible' : 'hidden';
    });

    const t = at(g.title, mt);
    if (L.title) {
      place(L.title, t);
      L.title.style.width = `${t.w + 1}px`;
      L.title.style.fontSize = `${lerp(24, 30, mt)}px`;
      ink(L.title, t, fb);
    }
    const a = at(g.author, mt);
    if (L.author) {
      place(L.author, a);
      L.author.style.width = `${a.w + 1}px`;
      ink(L.author, a, fb);
    }
    const b = at(g.btn, mb);
    const cut = inkCut(b.y, b.h, fb);
    if (L.btn) {
      place(L.btn, b);
      L.btn.style.width = `${b.w}px`;
      L.btn.style.height = `${b.h}px`;
    }
    if (L.btnShadow) {
      place(L.btnShadow, b);
      L.btnShadow.style.width = `${b.w}px`;
      L.btnShadow.style.height = `${b.h}px`;
      L.btnShadow.style.opacity = String(cut[1] / Math.max(b.h, 1));
    }
    const top = `inset(0 0 ${cut[0]}px 0)`;
    const bottom = `inset(${cut[1]}px 0 0 0)`;
    if (L.glass) L.glass.style.clipPath = top;
    if (L.labelL) L.labelL.style.clipPath = top;
    if (L.solid) L.solid.style.clipPath = bottom;
    if (L.labelD) L.labelD.style.clipPath = bottom;

    g.stats.forEach((p, i) => {
      const el = L.stats[i];
      if (!el) return;
      const r = at(p, m);
      place(el, r);
      el.style.opacity = String(stats[i] && stats[i].restOnly ? 1 - seg(m, 0, 0.25) : 1);
      ink(el, r, fb);
    });
    g.dividers.forEach((d, i) => {
      const el = L.dividers[i];
      if (!el) return;
      place(el, d);
      el.style.height = `${d.h}px`;
      el.style.opacity = String(1 - seg(m, 0, 0.2));
    });
    const syn = seg(m, 0.84, 1);
    if (L.syn) {
      L.syn.style.transform = `translate3d(${g.synopsis.x}px,${g.synopsis.y + (1 - syn) * 8}px,0)`;
      L.syn.style.width = `${g.synopsis.w}px`;
      L.syn.style.opacity = String(syn);
    }
  }, [n, stats]);

  const measure = useCallback(() => {
    const card = cardRef.current;
    const A = ghostA.current;
    const B = ghostB.current;
    if (!card || !A || !B) return;
    const cr = card.getBoundingClientRect();
    const r = (el) => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 };
      const q = el.getBoundingClientRect();
      return { x: q.left - cr.left, y: q.top - cr.top, w: q.width, h: q.height };
    };
    const q = (root, sel) => root.querySelector(sel);
    const qa = (root, sel) => Array.prototype.slice.call(root.querySelectorAll(sel));
    const statsA = qa(A, '.mc-gs').map(r);
    const statsB = qa(B, '.mc-gs').map(r);
    let bi = 0;
    const pairs = statsA.map((sa, i) => {
      if (stats[i] && stats[i].restOnly) {
        const prev = statsB[Math.max(bi - 1, 0)] || sa;
        const prevA = statsA[Math.max(i - 1, 0)];
        return [sa, { x: prev.x + (sa.x - prevA.x), y: prev.y, w: sa.w, h: sa.h }];
      }
      const sb = statsB[bi++] || sa;
      return [sa, sb];
    });
    geo.current = {
      frame: [{ x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 }, r(q(B, '.mc-gframe'))],
      title: [r(q(A, '.mc-t')), r(q(B, '.mc-t'))],
      author: [r(q(A, '.mc-a')), r(q(B, '.mc-a'))],
      btn: [r(q(A, '.mc-gbtn')), r(q(B, '.mc-gbtn'))],
      stats: pairs,
      dividers: qa(A, '.mc-gdiv').map(r),
      synopsis: r(q(B, '.mc-syn')),
    };
    draw();
  }, [draw, stats]);

  const kick = useCallback(() => {
    const st = anim.current;
    if (st.raf) return;
    st.last = 0;
    const step = (now) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60;
      st.last = now;
      const tg = target.current;
      if (st.reduced) {
        st.m = tg.m;
        st.mv = 0;
        st.s = tg.s;
        st.sv = 0;
      } else {
        const mm = springStep(st.m, st.mv, tg.m, OMEGA, dt);
        st.m = mm[0];
        st.mv = mm[1];
        const ss = springStep(st.s, st.sv, tg.s, 7.5, dt);
        st.s = ss[0];
        st.sv = ss[1];
      }
      const settled = Math.abs(st.m - tg.m) < 5e-4 && Math.abs(st.mv) < 5e-3 && Math.abs(st.s - tg.s) < 5e-4 && Math.abs(st.sv) < 5e-3;
      if (settled) {
        st.m = tg.m;
        st.mv = 0;
        st.s = tg.s;
        st.sv = 0;
      }
      draw();
      st.raf = settled ? 0 : requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }, [draw]);

  useEffect(() => {
    target.current.m = isOpen ? 1 : 0;
    kick();
  }, [isOpen, kick]);

  useEffect(() => {
    target.current.s = index;
    kick();
  }, [index, kick]);

  useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => {
      anim.current.reduced = mq.matches;
    };
    onMq();
    mq.addEventListener('change', onMq);
    measure();
    const ro = new ResizeObserver(() => measure());
    if (cardRef.current) ro.observe(cardRef.current);
    [ghostA.current, ghostB.current].forEach((gh) => gh && gh.querySelectorAll('.mc-t,.mc-a,.mc-gbtn,.mc-gs,.mc-syn,.mc-gframe').forEach((el) => ro.observe(el)));
    let alive = true;
    const onFonts = () => alive && measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onFonts);
    if (document.fonts) document.fonts.addEventListener('loadingdone', onFonts);
    const st = anim.current;
    return () => {
      alive = false;
      ro.disconnect();
      if (document.fonts) document.fonts.removeEventListener('loadingdone', onFonts);
      mq.removeEventListener('change', onMq);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, [measure]);

  // A tap outside closes an open card.
  useEffect(() => {
    if (!isOpen) return;
    const onDown = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [isOpen]);

  const go = (d) => setIndex((i) => i + d);
  const goTo = (j) =>
    setIndex((i) => {
      const cur = ((i % n) + n) % n;
      let d = j - cur;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return i + d;
    });
  const current = ((index % n) + n) % n;
  const stop = (e) => e.stopPropagation();
  const L = live.current;
  const statBlock = (s) => (
    <>
      <span className="mc-sv">{s.value}</span>
      <span className="mc-sl">{s.label}</span>
    </>
  );

  return (
    <div
      ref={cardRef}
      className={`mc-card ${placeholder ? 'mc-card--ph' : ''}`}
      style={{ height }}
      tabIndex={0}
      role="group"
      aria-roledescription="moment card"
      aria-label={`${title}, ${author}`}
      aria-expanded={isOpen}
      data-open={isOpen ? 'true' : 'false'}
      onClick={(e) => {
        if (e.target.closest('button')) return;
        setOpen((v) => !v);
      }}
      onKeyDown={(e) => {
        if (e.target !== cardRef.current && e.key !== 'Escape' && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        if (e.key === 'Escape') return setOpen(false);
        if ((e.key === 'Enter' || e.key === ' ') && e.target === cardRef.current) {
          e.preventDefault();
          return setOpen((v) => !v);
        }
        if (!isOpen) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          go(1);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      {/* Ghost faces: laid out for real, never shown, measured for the morph. */}
      <div ref={ghostA} className="mc-ghost mc-ghost-a" aria-hidden="true">
        <div className="mc-head">
          <div className="mc-headtxt">
            <span className="mc-t" style={{ fontSize: 24 }}>
              {title}
            </span>
            <span className="mc-a">{author}</span>
          </div>
          <span className="mc-gbtn">{actionLabel}</span>
        </div>
        <div className="mc-gstats">
          {stats.map((s, i) => (
            <div key={i} style={{ position: 'relative' }}>
              {i > 0 ? <span className="mc-gdiv" style={{ position: 'absolute', left: 0, top: 2, bottom: 2, width: 1 }} /> : null}
              <div className="mc-gstat">
                <span className="mc-gs">{statBlock(s)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div ref={ghostB} className="mc-ghost mc-ghost-b" aria-hidden="true">
        <div className="mc-gframe" />
        <div className="mc-body">
          <span className="mc-t" style={{ fontSize: 30 }}>
            {title}
          </span>
          <span className="mc-a">{author}</span>
          <p className="mc-syn">{synopsis}</p>
          <div className="mc-foot">
            <div className="mc-gstats">
              {shownStats.map((s, i) => (
                <div key={i} className="mc-gstat">
                  <span className="mc-gs">{statBlock(s)}</span>
                </div>
              ))}
            </div>
            <span className="mc-gbtn">{actionLabel}</span>
          </div>
        </div>
      </div>

      {/* Live layers */}
      <div
        className="mc-frame"
        ref={(el) => {
          L.frame = el;
        }}
      >
        {scenes.length ? (
          scenes.map((sc, j) => (
            <img
              key={sc.src + j}
              ref={(el) => {
                L.slides[j] = el;
              }}
              className="mc-slide"
              src={sc.src}
              alt={j === current ? sc.alt : ''}
              aria-hidden={j === current ? undefined : true}
              decoding="async"
              draggable={false}
              style={{ objectPosition: sc.pos || '50% 45%' }}
            />
          ))
        ) : (
          <div className="mc-empty" />
        )}
        <div
          className="mc-scrim"
          ref={(el) => {
            L.scrim = el;
          }}
        />
        {scenes.length > 1 && (
          <div
            className="mc-ctl"
            ref={(el) => {
              L.ctl = el;
            }}
            style={{ opacity: 0 }}
          >
            <button type="button" className="mc-arrow" style={{ left: 10 }} aria-label="Previous photo" onClick={() => go(-1)} onPointerUp={stop}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 3.5 5.5 8l4.5 4.5" />
              </svg>
            </button>
            <button type="button" className="mc-arrow" style={{ right: 10 }} aria-label="Next photo" onClick={() => go(1)} onPointerUp={stop}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 3.5 10.5 8 6 12.5" />
              </svg>
            </button>
            <div className="mc-dots">
              {scenes.map((_, j) => (
                <button key={j} type="button" className="mc-dot" aria-label={`Show photo ${j + 1} of ${n}`} aria-current={j === current ? 'true' : 'false'} onClick={() => goTo(j)} onPointerUp={stop} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div
        className="mc-live mc-ink"
        ref={(el) => {
          L.title = el;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="mc-inkl">
          <span className="mc-t" style={{ fontSize: 'inherit' }}>
            {title}
          </span>
        </span>
        <span className="mc-inkd" aria-hidden="true">
          <span className="mc-t" style={{ fontSize: 'inherit' }}>
            {title}
          </span>
        </span>
      </div>
      <div
        className="mc-live mc-ink"
        ref={(el) => {
          L.author = el;
        }}
        style={{ zIndex: 2 }}
      >
        <span className="mc-inkl">
          <span className="mc-a" style={{ marginTop: 0 }}>
            {author}
          </span>
        </span>
        <span className="mc-inkd" aria-hidden="true">
          <span className="mc-a" style={{ marginTop: 0 }}>
            {author}
          </span>
        </span>
      </div>
      <p
        className="mc-live mc-syn"
        ref={(el) => {
          L.syn = el;
        }}
        style={{ margin: 0, opacity: 0, zIndex: 1 }}
      >
        {synopsis}
      </p>
      {stats.map((s, i) => (
        <div
          key={i}
          className="mc-live mc-ink"
          ref={(el) => {
            L.stats[i] = el;
          }}
          style={{ zIndex: 2 }}
        >
          <span className="mc-inkl">{statBlock(s)}</span>
          <span className="mc-inkd" aria-hidden="true">
            {statBlock(s)}
          </span>
        </div>
      ))}
      {stats.slice(1).map((_, i) => (
        <div
          key={i}
          className="mc-live mc-div"
          ref={(el) => {
            L.dividers[i] = el;
          }}
          style={{ width: 1, zIndex: 2 }}
          aria-hidden="true"
        />
      ))}
      <div
        className="mc-btnshadow"
        ref={(el) => {
          L.btnShadow = el;
        }}
        aria-hidden="true"
      />
      <button
        type="button"
        className="mc-btn"
        ref={(el) => {
          L.btn = el;
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (!isOpen) return setOpen(true);
          if (onAction) onAction(current);
        }}
        onPointerUp={stop}
      >
        <span
          className="mc-glass"
          ref={(el) => {
            L.glass = el;
          }}
        />
        <span
          className="mc-solid"
          ref={(el) => {
            L.solid = el;
          }}
        />
        <span
          className="mc-bl mc-bl-l"
          ref={(el) => {
            L.labelL = el;
          }}
        >
          {actionLabel}
        </span>
        <span
          className="mc-bl mc-bl-d"
          ref={(el) => {
            L.labelD = el;
          }}
          aria-hidden="true"
        >
          {actionLabel}
        </span>
      </button>
    </div>
  );
}
