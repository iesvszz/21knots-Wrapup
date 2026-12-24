import { firsts, stats, statsIntro } from '../../data/stats.js';
import { FirstsStepper } from './FirstsStepper.jsx';
import { Media } from '../shared/Media.jsx';
import { BlurFade, BlurText } from '../ui/BlurFade.jsx';
import { NumberTicker, PlaceholderTag, SectionHeader } from '../ui/primitives.jsx';
import './Statistics.css';

/*
 * Bento layout — each stat gets a cell with its own size and tone, so the
 * numbers read as a composed editorial spread rather than a dashboard.
 * Order follows stats.js; extra stats fall back to 'sm' cells.
 */
const LAYOUT = [
  { size: 'hero', tone: 'soft', media: true },
  { size: 'tall', tone: 'white', media: true },
  { size: 'sm', tone: 'blue' },
  { size: 'sm', tone: 'white' },
  { size: 'wide', tone: 'deep', media: true },
  { size: 'sm', tone: 'soft' },
];

function StatCell({ s, i }) {
  const l = LAYOUT[i] || { size: 'sm', tone: 'white' };
  const dark = l.tone === 'blue' || l.tone === 'deep';
  return (
    <BlurFade as="article" className={`bento__cell bento__cell--${l.size} bento__cell--${l.tone}`} delay={(i % 3) * 90}>
      {l.tone === 'soft' && <div className="dots bento__dots" />}
      <div className="bento__head">
        <span className="label">{s.label}</span>
        <span className="bento__idx num">{String(i + 1).padStart(2, '0')}</span>
      </div>
      <NumberTicker value={s.value} suffix={s.suffix} className="bento__num" />
      <div className="bento__body">
        <p className="bento__desc">{s.description}</p>
        {s.placeholder && <PlaceholderTag dark={dark}>Awaiting verified figure</PlaceholderTag>}
      </div>
      {l.media && (s.image || s.imageLabel) && (
        <div className="bento__media">
          <Media src={s.image} label={s.imageLabel || s.label} alt={s.label} tone={dark ? 'dark' : 'light'} fill />
        </div>
      )}
    </BlurFade>
  );
}

export function Statistics() {
  return (
    <section id="our-year" className="section stats" tabIndex={-1} aria-labelledby="our-year-title">
      <div className="wrap">
        <SectionHeader id="our-year-title" about="Our 2026 at a glance — the work, in numbers." title={['Measured in hulls,', 'hours and *people.*']} text={statsIntro.text} align="split" />
        <div className="bento bento--split">
          <StatCell s={stats[0]} i={0} />
          <BlurFade as="article" className="bento__cell bento__list" delay={90}>
            <ul>
              {stats.slice(1, 4).map((s) => (
                <li key={s.id}>
                  <NumberTicker value={s.value} suffix={s.suffix} className="bento__list-num" />
                  <span className="bento__list-label">{s.label}</span>
                </li>
              ))}
            </ul>
            <p className="bento__more">and other projects</p>
          </BlurFade>
        </div>

      </div>

      {/* A year of firsts */}
      <FirstsStepper kicker={firsts.kicker} title={firsts.title} items={firsts.items} />
    </section>
  );
}
