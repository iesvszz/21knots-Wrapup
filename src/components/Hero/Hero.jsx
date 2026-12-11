import { site } from '../../data/site.js';
import { capabilities } from '../../data/reach.js';
import { SwellCanvas } from '../shared/SwellCanvas.jsx';
import { Wordmark } from '../shared/Wordmark.jsx';
import { BlurFade, BlurText } from '../ui/BlurFade.jsx';
import { Badge, Marquee, PlaceholderTag } from '../ui/primitives.jsx';
import { useScrollVar } from '../../hooks/motion.js';
import './Hero.css';

/** Prologue — the opening of the story. No navigation; the only invitation is to scroll. */
export function Hero({ ready }) {
  const { hero, brand } = site;
  const card = useScrollVar('--p');

  return (
    <section id="home" className={`hero ${ready ? 'is-ready' : ''}`} tabIndex={-1} aria-label="Prologue">
      <div className="dots hero__dots" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="wrap hero__masthead">
        <BlurFade threshold={0}>
          <Wordmark />
        </BlurFade>
        <BlurFade className="hero__edition" threshold={0} delay={80}>
          Year-end edition · 2026
        </BlurFade>
      </div>

      <div className="wrap hero__top">
        <BlurFade className="hero__badge" delay={100} threshold={0}>
          <p className="sh__about">21Knots looks back on 2026, one scroll at a time.</p>
        </BlurFade>

        <BlurText as="h1" className="hero__title" lines={['*2026.* A year in motion.']} start={ready} stagger={90} baseDelay={150} />

        <div className="hero__foot">
          <BlurFade as="p" className="hero__support" delay={700} threshold={0}>
            {hero.support}
          </BlurFade>
          <BlurFade className="hero__cue" delay={900} threshold={0} aria-hidden="true">
            <span className="hero__cue-text">Scroll to begin the story</span>
            <span className="hero__cue-line">
              <span />
            </span>
          </BlurFade>
        </div>
      </div>

      {/* Container-scroll card: tilts back, flattens as you scroll */}
      <div className="wrap hero__stage" ref={card}>
        <div className="hero__card beam">
          {hero.video ? (
            <video className="hero__video" src={hero.video} poster={hero.poster || undefined} autoPlay muted loop playsInline />
          ) : hero.poster ? (
            <img className="hero__video" src={hero.poster} alt="The 21Knots team, 2026" />
          ) : (
            <>
              <SwellCanvas tone="dark" horizon={0.46} />
              <div className="hero__card-copy">
                <span className="label">{brand.statement}</span>
              </div>
              <div className="hero__card-ph">
                <PlaceholderTag dark>Hero film placeholder</PlaceholderTag>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="hero__marquee">
        <Marquee duration={45} label="21Knots services">
          {capabilities.map((c) => (
            <span className="hero__service" key={c}>
              <span className="hero__service-dot" />
              {c}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
