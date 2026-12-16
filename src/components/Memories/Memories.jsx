import { useState } from 'react';
import { events, momentsIntro } from '../../data/events.js';
import { useLightbox } from '../shared/Lightbox.jsx';
import { BlurFade } from '../ui/BlurFade.jsx';
import { SectionHeader } from '../ui/primitives.jsx';
import './Memories.css';

/*
 * Each moment is one compact tile: its photos clustered together (one lead
 * photo and up to two beside it, with a "+n" for the rest), then the date,
 * title and caption. Any photo opens the full-screen gallery.
 */
function Moment({ e, index }) {
  const open = useLightbox();
  const [ar, setAr] = useState({});
  const photos = e.photos
    .filter((p) => p.src)
    .map((p) => ({ ...p, caption: p.caption || `${e.title} — ${p.label}` }));
  if (!photos.length) return null;
  const shown = photos.slice(0, 3);
  const more = photos.length - shown.length;
  return (
    <BlurFade as="article" id={`moment-${e.id}`} className={`mtile mtile--${shown.length}`} delay={(index % 3) * 80} aria-labelledby={`${e.id}-title`}>
      <div className="mtile__photos">
        {shown.map((p, i) => (
          <button type="button" key={i} className="mtile__ph" style={{ flexGrow: ar[i] || 1.33 }} onClick={() => open(photos, i, e.title)} aria-label={`Open photo: ${p.label}`}>
            <img src={p.src} alt={p.label} loading="lazy" decoding="async" onLoad={(ev) => { const t = ev.currentTarget; if (t.naturalHeight) setAr((o) => ({ ...o, [i]: t.naturalWidth / t.naturalHeight })); }} />
            {i === shown.length - 1 && more > 0 && <span className="mtile__more">+{more}</span>}
          </button>
        ))}
      </div>
      <div className="mtile__text">
        <span className="mtile__when">
          {e.month} · {e.date}
        </span>
        <h3 className="mtile__title" id={`${e.id}-title`}>
          {e.title}
        </h3>
        <p className="mtile__cap">{e.caption}</p>
      </div>
    </BlurFade>
  );
}

export function Memories() {
  return (
    <section id="moments" className="section moments" tabIndex={-1} aria-labelledby="moments-title">
      <div className="wrap">
        <SectionHeader id="moments-title" about="Festivals, events and the days we spent together." title={['The days', 'we’ll *remember.*']} text={momentsIntro.text} align="split" />
      </div>
      <div className="wrap mgrid">
        {events.map((e, i) => (
          <Moment e={e} index={i} key={e.id} />
        ))}
      </div>
    </section>
  );
}
