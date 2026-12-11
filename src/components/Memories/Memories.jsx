import { events, momentsIntro } from '../../data/events.js';
import { useMediaQuery } from '../../hooks/motion.js';
import { Media } from '../shared/Media.jsx';
import { useLightbox } from '../shared/Lightbox.jsx';
import { BlurFade, BlurText } from '../ui/BlurFade.jsx';
import { PlaceholderTag, SectionHeader } from '../ui/primitives.jsx';
import { MorphCard } from './MorphCard.jsx';
import './MorphCard.css';
import './Memories.css';

/** Default ratios per layout slot, used when a label carries none. */
const slotRatios = {
  full: ['21 / 9'],
  collage: ['16 / 10', '4 / 5', '4 / 5'],
  pair: ['4 / 5', '4 / 5'],
  trio: ['4 / 5', '4 / 5', '4 / 5'],
};

/** Height of the morph card in the first slot of each layout. */
const cardHeight = (layout, narrow) => {
  if (narrow) return '460px';
  return { full: '600px', collage: '460px', pair: '560px', trio: '480px' }[layout] || '520px';
};

/*
 * One moment keeps the editorial alignment it always had — the date and
 * caption beside a full, collage, pair or trio of frames — and the first
 * frame is now a morph card: a dark photograph at rest that opens (click,
 * tap or keyboard) into a light card with a carousel of every photo from the
 * moment and a button to the full-screen gallery.
 */
function Moment({ e, index, narrow }) {
  const open = useLightbox();
  const photos = e.photos.map((p) => ({ ...p, caption: p.caption || `${e.title} — ${p.label}` }));
  const real = photos.filter((p) => p.src);
  const ratios = slotRatios[e.layout] || slotRatios.trio;
  const stats = [
    { value: e.month, label: 'Month' },
    { value: real.length ? String(real.length).padStart(2, '0') : '—', label: real.length === 1 ? 'Photo' : 'Photos' },
    { value: e.date, label: 'Date', restOnly: true },
  ];

  return (
    <article id={`moment-${e.id}`} className={`moment moment--${e.layout}`} aria-labelledby={`${e.id}-title`}>
      <header className="moment__head">
        <BlurFade className="moment__meta">
          <span className="moment__idx num">{String(index + 1).padStart(2, '0')}</span>
          <span className="moment__month">{e.month}</span>
          <span className="moment__date">{e.date}</span>
        </BlurFade>
        <BlurText as="h3" id={`${e.id}-title`} className="moment__title" lines={e.title} />
        <BlurFade as="p" className="moment__caption" delay={150}>
          {e.caption}
        </BlurFade>
        {e.placeholder && (
          <BlurFade delay={220}>
            <PlaceholderTag>Photos & caption awaiting upload</PlaceholderTag>
          </BlurFade>
        )}
      </header>

      {e.layout === 'pinboard' ? (
        <div className="moment__pins">
          {photos.map((p, i) => (
            <BlurFade className="moment__pin" delay={i * 140} key={i}>
              <button type="button" onClick={() => open(real, i, e.title)} aria-label={`Open photo: ${p.label}`}>
                <img src={p.src} alt={p.label} loading="lazy" decoding="async" />
              </button>
            </BlurFade>
          ))}
        </div>
      ) : (
      <div className="moment__grid">
        {photos.map((p, i) =>
          i === 0 ? (
            <BlurFade className="moment__cell moment__cell--1" key={i}>
              <MorphCard
                title={real.length ? p.label.replace(/\s·.*$/, '') : e.title}
                author={e.date}
                synopsis={e.caption}
                stats={stats}
                scenes={real.map((r) => ({ src: r.src, alt: r.caption }))}
                actionLabel={real.length ? 'View photos' : 'Photos to come'}
                onAction={(k) => real.length && open(real, k, e.title)}
                height={cardHeight(e.layout, narrow)}
                placeholder={!real.length}
              />
            </BlurFade>
          ) : (
            <BlurFade className={`moment__cell moment__cell--${i + 1}`} delay={i * 120} key={i}>
              <Media
                src={p.src}
                label={p.label}
                alt={p.caption}
                ratio={/\d+:\d+/.test(p.label) && e.layout !== 'collage' ? undefined : ratios[i]}
                onOpen={() => open(photos.filter((q) => q.src), Math.max(0, real.indexOf(p)), e.title)}
              />
            </BlurFade>
          ),
        )}
      </div>
      )}
    </article>
  );
}

export function Memories() {
  const narrow = useMediaQuery('(max-width: 899px)');
  return (
    <section id="moments" className="section moments" tabIndex={-1} aria-labelledby="moments-title">
      <div className="wrap">
        <SectionHeader id="moments-title" about="Festivals, events and the days we spent together." title={['The days', 'we’ll *remember.*']} text={momentsIntro.text} align="split" />
      </div>
      <div className="wrap moments__list">
        {events.map((e, i) => (
          <Moment e={e} index={i} key={e.id} narrow={narrow} />
        ))}
      </div>
    </section>
  );
}
