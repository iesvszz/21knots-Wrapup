import { useEffect, useRef } from 'react';
import './CardDeal.css';

/*
 * CardDeal — cards dealt into a grid on the wind. As you scroll, one card
 * after another rises from the lower corner on its side of the grid, nearly
 * edge on, turned and curled on its inner edge like a sheet of paper, filling
 * with the light as it rises; then it untwists and flattens into its cell and
 * the light drains out of it as the next one lands. Once the cards are down,
 * the light behind the grid follows the pointer through the gaps.
 * Ported to plain React + CSS from the supplied CardDeal component.
 *
 * cards: [{ content: ReactNode, label: string }]. Card faces can colour
 * themselves with var(--deal-bg), var(--deal-ink) and var(--deal-mute).
 */

const SEG = 16; // strips per card, so the curl reads as one smooth bend
const HALF = SEG / 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);

function Face({ card }) {
  return (
    <>
      <div className="cd-fill cd-face">{card.content}</div>
      <div className="cd-fill cd-face cd-lit">{card.content}</div>
      <span className="cd-fill cd-shade" />
      <span className="cd-fill cd-edge cd-edge--r" />
      <span className="cd-fill cd-edge cd-edge--l" />
    </>
  );
}

/** One strip of a card: its slice of the face, and the next strip hinged on its far edge. */
function Strip({ card, side, k }) {
  const a = side > 0 ? 0.5 + k / SEG : 0.5 - (k + 1) / SEG;
  const b = 1 - a - 1 / SEG;
  const pct = (v) => `calc(${(v * 100).toFixed(3)}% - 1px)`;
  const turn = side > 0 ? `rotateY(calc(var(--r) * ${k === 0 ? 0.5 : 1}deg))` : `rotateY(calc(var(--l) * ${k === 0 ? -0.5 : -1}deg))`;
  return (
    <div
      className="cd-strip"
      style={{
        width: k === 0 ? `${100 / SEG}%` : '100%',
        ...(side > 0 ? { left: k === 0 ? '50%' : '100%', transformOrigin: '0 50%' } : { right: k === 0 ? '50%' : '100%', transformOrigin: '100% 50%' }),
        transform: turn,
      }}
    >
      <div className="cd-slice" style={{ left: `${(-a * SEG * 100).toFixed(3)}%`, width: `${SEG * 100}%`, clipPath: `inset(0 ${pct(b)} 0 ${pct(a)})` }}>
        <Face card={card} />
      </div>
      {k + 1 < HALF && (
        <div className="cd-fill cd-3d">
          <Strip card={card} side={side} k={k + 1} />
        </div>
      )}
    </div>
  );
}

export function CardDeal({ cards, columns = 4, aspect = 0.72, radius = 24, length = 2.4, tint = '#004992', tintInk = '#ffffff', curl = 100, headroom = 0.1, footroom = 0.08, children, className = '' }) {
  const section = useRef(null);
  const panel = useRef(null);
  const settings = useRef({ columns, aspect, length, curl, headroom, footroom });
  useEffect(() => {
    settings.current = { columns, aspect, length, curl, headroom, footroom };
  });

  useEffect(() => {
    const sec = section.current;
    const pane = panel.current;
    const els = [...pane.querySelectorAll('[data-card]')];
    const light = pane.querySelector('[data-light]');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n = els.length;
    let raf = 0;
    let then = performance.now();
    let P = -1;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let grid = [];
    let overflow = 0;
    let side = [];
    let box = { x: 0, y: 0, w: 0, h: 0 };
    const glow = { x: 0, y: 0, tx: 0, ty: 0 };
    let running = false;
    let visible = true;

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const { columns: cl, aspect: as, length: len, headroom: hr, footroom: fr } = settings.current;
      const phone = W < 640;
      const cols = phone ? 1 : W < 1000 ? Math.min(3, n) : Math.min(cl, n);
      const rows = Math.ceil(n / cols);
      const gap = phone ? 14 : Math.min(22, Math.max(12, W * 0.014));
      const availW = Math.min(W * 0.92, 1240);
      const availH = H * (1 - hr - fr);
      const w = phone ? Math.min(availW, 520) : Math.min((availW - gap * (cols - 1)) / cols, (availH - gap * (rows - 1)) / rows / as);
      size = { w, h: w * as };
      const totalW = cols * w + (cols - 1) * gap;
      const totalH = rows * size.h + (rows - 1) * gap;
      overflow = Math.max(0, totalH - availH);
      const top = H * hr + Math.max(0, (availH - totalH) / 2) - H / 2;
      side = els.map((_, i) => (cols === 1 ? (i % 2 ? 1 : -1) : i % cols < cols / 2 ? -1 : 1));
      grid = els.map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        // centre a short last row
        const inRow = Math.min(cols, n - r * cols);
        const rowW = inRow * w + (inRow - 1) * gap;
        return { x: -rowW / 2 + c * (w + gap) + w / 2, y: top + r * (size.h + gap) + size.h / 2 };
      });
      box = { x: -totalW / 2, y: top, w: totalW, h: totalH };
      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      pane.style.perspective = `${Math.max(900, W * 1.1)}px`;
      sec.style.height = `calc(${len} * 100svh + ${Math.round(overflow * 1.6)}px)`;
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const { curl: cu } = settings.current;
      const rect = sec.getBoundingClientRect();
      const target = reduced ? 1 : clamp((H - rect.top) / Math.max(1, rect.height));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 7));
      pane.style.setProperty('--p', P.toFixed(4));

      const START = 0.04;
      const FLIGHT = n > 1 ? (0.8 - START) / (1 + (n - 1) * 0.32) : 0.76;
      const STEP = FLIGHT * 0.32;
      const pt = clamp((P - (START + FLIGHT * 0.8)) / (0.95 - (START + FLIGHT * 0.8)));
      const pan = overflow * smooth(pt);

      let landed = 0;
      els.forEach((el, i) => {
        const g = { x: grid[i].x, y: grid[i].y - pan };
        const s = side[i];
        const run = reduced ? 9 : (P - START - i * STEP) / FLIGHT;
        const t = clamp(run);
        const e = 1 - (1 - t) ** 1.45;
        const u = 1 - e;
        const from = { x: g.x + s * W * 0.2, y: H / 2 + size.h * 0.75 + H * 0.08 };
        const via = { x: g.x + s * W * 0.03, y: g.y + H * 0.3 };
        const x = u * u * from.x + 2 * u * e * via.x + e * e * g.x;
        const y = u * u * from.y + 2 * u * e * via.y + e * e * g.y;
        const z = Math.sin(Math.PI * t) * 140;
        const v = (1 - t) ** 1.5;
        const rx = 28 * v;
        const ry = -s * 62 * v ** 1.3;
        const rz = -s * 58 * v ** 1.2;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        el.style.visibility = t <= 0 ? 'hidden' : 'visible';

        const bend = reduced ? 0 : cu * (1 - t) ** 1.2;
        const inner = bend / HALF;
        const outer = (bend * 0.08) / HALF;
        const flat = bend < 0.25;
        el.children[0].style.visibility = flat || t <= 0 ? 'hidden' : '';
        el.children[1].style.visibility = flat && t > 0 ? '' : 'hidden';
        el.style.setProperty('--r', (s < 0 ? inner : outer).toFixed(3));
        el.style.setProperty('--l', (s < 0 ? outer : inner).toFixed(3));
        const face = Math.cos((ry * Math.PI) / 180) * Math.cos((rx * Math.PI) / 180);
        el.style.setProperty('--sh', (0.35 * (1 - face * face)).toFixed(3));
        const edge = Math.min(0.32, bend / 320).toFixed(3);
        el.style.setProperty('--edge-r', s < 0 ? edge : '0');
        el.style.setProperty('--edge-l', s < 0 ? '0' : edge);
        el.style.setProperty('--fill', (reduced ? 0 : smooth(clamp(t / 0.55)) * (1 - smooth(clamp((run - 0.95) / 0.4)))).toFixed(3));
        landed += smooth(clamp((t - 0.6) / 0.4)) / n;
      });
      pane.style.setProperty('--form', landed.toFixed(3));

      const k = 1 - Math.exp(-dt * 6);
      glow.x += (glow.tx - glow.x) * k;
      glow.y += (glow.ty - glow.y) * k;
      light.style.setProperty('--gx', `${(W / 2 + glow.x).toFixed(1)}px`);
      light.style.setProperty('--gy', `${(H / 2 + glow.y).toFixed(1)}px`);

      const moving = Math.abs(target - P) > 1e-4 || Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5;
      if (visible && moving) raf = requestAnimationFrame(frame);
      else running = false;
    };

    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: '100px' },
    );
    io.observe(sec);
    addEventListener('scroll', wake, { passive: true });

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    wake();

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const b = pane.getBoundingClientRect();
      glow.tx = e.clientX - b.left - b.width / 2;
      glow.ty = e.clientY - b.top - b.height / 2;
      wake();
    };
    const onLeave = () => {
      glow.tx = 0;
      glow.ty = box.y + box.h / 2;
      wake();
    };
    onLeave();
    pane.addEventListener('pointermove', onMove);
    pane.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener('scroll', wake);
      ro.disconnect();
      pane.removeEventListener('pointermove', onMove);
      pane.removeEventListener('pointerleave', onLeave);
    };
  }, [cards.length]);

  return (
    <div ref={section} className={`cd ${className}`} style={{ height: `calc(${length} * 100svh)` }}>
      <div
        ref={panel}
        className="cd-pane"
        style={{ '--tint': tint, '--tint-ink': tintInk, '--shade': '#040a26', '--radius': `${radius}px`, '--p': 0, '--form': 0, '--pan': 0 }}
      >
        {children}
        <div data-light aria-hidden="true" className="cd-light" />
        <div className="cd-stage" aria-hidden="true">
          {cards.map((card, i) => (
            <div key={i} data-card className="cd-card" style={{ visibility: 'hidden' }}>
              <div data-strips className="cd-fill cd-3d">
                <Strip card={card} side={1} k={0} />
                <Strip card={card} side={-1} k={0} />
              </div>
              <div data-flat className="cd-fill cd-flat" style={{ visibility: 'hidden' }}>
                <Face card={card} />
              </div>
            </div>
          ))}
        </div>
        <ul className="sr-only">
          {cards.map((c, i) => (
            <li key={i}>{c.label}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
