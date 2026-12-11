import { classSocieties, engagementMix, hub, places, reachIntro, vesselsServed } from '../../data/reach.js';
import { useInView } from '../../hooks/motion.js';
import { BlurFade } from '../ui/BlurFade.jsx';
import { SectionHeader } from '../ui/primitives.jsx';
import { RouteGlobe } from './RouteGlobe.jsx';
import './GlobalReach.css';

/** Moves the hover light on a stats card to follow the pointer. */
function spot(e) {
  const card = e.target.closest?.('.rx-card');
  if (!card || e.pointerType === 'touch') return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
  card.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
}

const THEME = {
  land: '#6fb6c8',
  arc: '#8fd0dc',
  arc2: '#ffffff',
  glow: 'rgba(10, 132, 158, 0.28)',
  disc: ['#0a2b44', '#04192b'],
  text: '#eef6f8',
  vessel: '#0a849e',
};

function Bars() {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const max = Math.max(...vesselsServed.bars.map((b) => b.value));
  return (
    <div className={`rx-card rx-bars ${inView ? 'is-in' : ''}`} ref={ref}>
      <span className="rx-card__title">{vesselsServed.title}</span>
      <ol className="rx-bars__list">
        {vesselsServed.bars.map((b, i) => (
          <li key={b.year} style={{ '--h': b.value / max, '--i': i }} className={b.note ? 'is-ytd' : ''}>
            <span className="rx-bars__val num">
              {b.value}
              {b.note && <small>{b.note}</small>}
            </span>
            <span className="rx-bars__bar" />
            <span className="rx-bars__year">{b.year}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Mix() {
  return (
    <div className="rx-card rx-mix">
      <span className="rx-card__title">{engagementMix.title}</span>
      <div className="rx-mix__bar" aria-hidden="true">
        {engagementMix.items.map((m, i) => (
          <span key={m.label} style={{ flex: m.value, '--o': 1 - i * 0.2 }} />
        ))}
      </div>
      <ul className="rx-mix__list">
        {engagementMix.items.map((m, i) => (
          <li key={m.label}>
            <i style={{ '--o': 1 - i * 0.2 }} />
            <span>{m.label}</span>
            <b className="num">{m.value}%</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GlobalReach() {
  const ports = places.filter((p) => p.kind === 'port');
  const events = places.filter((p) => p.kind === 'event');
  return (
    <section id="reach" className="section reach" tabIndex={-1} aria-labelledby="reach-title">
      <div className="wrap reach__grid">
        <div className="reach__copy">
          <SectionHeader id="reach-title" about="Where we worked, who we met and how we grew." title={reachIntro.title} text={reachIntro.text} dark />
          <BlurFade className="reach__legend" delay={120}>
            <div>
              <span className="reach__key reach__key--port" /> Where we did dry-docking work
              <p>{[...new Set(ports.map((p) => p.country || p.name))].join(' · ')}</p>
            </div>
            <div>
              <span className="reach__key reach__key--event" /> Where we met the industry
              <p>{events.map((p) => p.name).join(' · ')}</p>
            </div>
          </BlurFade>
          <BlurFade className="reach__hint" delay={200}>
            Drag the globe to turn it · point at a place to read it
          </BlurFade>
        </div>
        <BlurFade className="reach__globe">
          <RouteGlobe hub={hub} places={places} theme={THEME} label={`A globe with routes from ${hub.name} to ${places.length} places we worked or met the industry in 2026`} />
        </BlurFade>
      </div>

      <div className="wrap reach__stats" onPointerMove={spot}>
        <BlurFade>
          <Bars />
        </BlurFade>
        <BlurFade delay={100}>
          <Mix />
        </BlurFade>
        <BlurFade delay={200}>
          <div className="rx-card rx-class">
            <span className="rx-card__title">Certified by major classification societies</span>
            <ul>
              {classSocieties.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
