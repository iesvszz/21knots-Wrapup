import { useEffect, useRef, useState } from 'react';
import { events, momentsIntro } from '../../data/events.js';
import { useLightbox } from '../shared/Lightbox.jsx';
import { SectionHeader } from '../ui/primitives.jsx';
import './Memories.css';

/*
 * The moments as one album: a large stage on the left that cross-fades
 * through the current moment's photos, and the year's moments listed on the
 * right. It plays on its own while it is on screen (one moment every few
 * seconds, a thin bar showing the time left); picking a moment jumps to it,
 * and the stage opens the full-screen gallery.
 */
const HOLD = 2600; // ms per photo

const list = events
  .map((e) => ({ ...e, pics: e.photos.filter((p) => p.src).map((p) => ({ ...p, caption: p.caption || `${e.title} — ${p.label}` })) }))
  .filter((e) => e.pics.length);

export function Memories() {
  const open = useLightbox();
  const [at, setAt] = useState({ m: 0, p: 0 });
  const [live, setLive] = useState(false);
  const root = useRef(null);
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.35 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live || reduced) return undefined;
    const t = setTimeout(() => {
      setAt(({ m, p }) => (p + 1 < list[m].pics.length ? { m, p: p + 1 } : { m: (m + 1) % list.length, p: 0 }));
    }, HOLD);
    return () => clearTimeout(t);
  }, [at, live, reduced]);

  const cur = list[at.m];
  const total = cur.pics.length * HOLD;

  return (
    <section id="moments" className="section moments" tabIndex={-1} aria-labelledby="moments-title">
      <div className="wrap">
        <SectionHeader id="moments-title" about="Festivals, events and the days we spent together." title={['The days', 'we’ll *remember.*']} text={momentsIntro.text} align="split" />
      </div>
      <div className={`wrap album${live ? ' is-live' : ''}`} ref={root}>
        <div className="album__stage">
          <button type="button" className="album__frame" onClick={() => open(cur.pics, at.p, cur.title)} aria-label={`Open photos: ${cur.title}`}>
            {list.map((e, mi) =>
              e.pics.map((p, pi) => {
                const on = mi === at.m && pi === at.p;
                const near = Math.abs(mi - at.m) <= 1 || (at.m === list.length - 1 && mi === 0);
                if (!near) return null;
                return <img key={`${mi}-${pi}`} src={p.src} alt={on ? p.label : ''} className={on ? 'is-on' : ''} loading={mi === 0 ? 'eager' : 'lazy'} decoding="async" />;
              }),
            )}
            <span className="album__tag">
              <small>{cur.month} · {cur.date}</small>
              <b>{cur.title}</b>
            </span>
            {cur.pics.length > 1 && (
              <span className="album__dots" aria-hidden="true">
                {cur.pics.map((_, i) => <i key={i} className={i === at.p ? 'is-on' : ''} />)}
              </span>
            )}
          </button>
        </div>

        <ol className="album__list">
          {list.map((e, i) => (
            <li key={e.id} className={i === at.m ? 'is-on' : ''}>
              <button type="button" onClick={() => setAt({ m: i, p: 0 })} aria-current={i === at.m ? 'true' : undefined}>
                <span className="album__no">{String(i + 1).padStart(2, '0')}</span>
                <span className="album__txt">
                  <small>{e.month}</small>
                  <b id={`${e.id}-title`}>{e.title}</b>
                  <span className="album__cap">{e.caption}</span>
                </span>
              </button>
              {i === at.m && !reduced && <span key={`${at.m}`} className="album__bar" style={{ animationDuration: `${total}ms` }} />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
