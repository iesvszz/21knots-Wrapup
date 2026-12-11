import { useEffect, useRef } from 'react';
import { site } from '../../data/site.js';
import { SwellCanvas } from '../shared/SwellCanvas.jsx';
import { BlurFade, BlurText } from '../ui/BlurFade.jsx';
import { Badge } from '../ui/primitives.jsx';
import { Wordmark } from '../shared/Wordmark.jsx';
import { useInView } from '../../hooks/motion.js';
import './Closing.css';

/* The final 2027 follows the mouse: digits near the pointer lift and lean, and a light moves through them. */
function tilt(e) {
  if (e.pointerType !== 'mouse') return;
  const digits = e.currentTarget.querySelectorAll('.closing__digit');
  digits.forEach((d) => {
    const r = d.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
    const near = Math.exp(-dx * dx * 1.6);
    d.style.transform = `translate3d(0, ${(-near * 9).toFixed(2)}%, 0) rotate(${(-dx * near * 6).toFixed(2)}deg) scale(${(1 + near * 0.05).toFixed(3)})`;
    const span = d.firstElementChild;
    span.style.setProperty('--gx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
    span.style.setProperty('--gy', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
    span.style.setProperty('--glow', near.toFixed(3));
  });
}
function settle(e) {
  e.currentTarget.querySelectorAll('.closing__digit').forEach((d) => {
    d.style.transform = '';
    d.firstElementChild.style.setProperty('--glow', '0');
  });
}

export function Closing() {
  const meshRef = useRef(null);
  // The moving gradient only animates while it is on screen.
  useEffect(() => {
    const el = meshRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-live', e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const { closing, brand } = site;
  const [yearRef, yearIn] = useInView({ threshold: 0.35 });

  return (
    <section id="next-chapter" className="closing" tabIndex={-1} aria-labelledby="closing-title">
      <div className="closing__horizon">
        <div className="closing__media">
          {closing.video ? (
            <video src={closing.video} autoPlay muted loop playsInline />
          ) : closing.image ? (
            <img src={closing.image} alt="" loading="lazy" />
          ) : (
            <SwellCanvas tone="dark" calm={0.85} horizon={0.6} lines={34} horizonLine={false} />
          )}
        </div>

        <div className="wrap closing__content">
          <BlurText as="h2" id="closing-title" className="closing__title" lines={closing.title} stagger={110} />
          <div className="closing__message">
            {closing.message.map((m, i) => (
              <BlurFade as="p" key={i} delay={300 + i * 250}>
                {m}
              </BlurFade>
            ))}
          </div>
          <BlurFade as="p" className="closing__rally" delay={850}>
            {closing.rally}
          </BlurFade>
        </div>
      </div>

      <div className="closing__mesh" ref={meshRef} aria-hidden="true">
        <span /><span /><span /><span />
      </div>
      <div className={`wrap closing__year ${yearIn ? 'is-in' : ''}`} ref={yearRef}>
        <span className="closing__welcome">{closing.welcome}</span>
        <p className="closing__num" aria-label={closing.nextYear} onPointerMove={tilt} onPointerLeave={settle}>
          {closing.nextYear.split('').map((d, i) => (
            <span key={i} className="closing__digit" style={{ '--i': i }} aria-hidden="true">
              <span>{d}</span>
            </span>
          ))}
        </p>
      </div>

      <footer className="wrap closing__foot">
        <BlurFade className="closing__brand">
          <Wordmark variant="light" />
          <p className="closing__tagline">{brand.tagline}</p>
        </BlurFade>
        <BlurFade as="p" className="closing__fin" delay={150}>
          That’s a wrap. <span>Thanks for riding 2026 with us. Catch you in 2027.</span>
        </BlurFade>
        <div className="closing__end">
          <span>© 21Knots · Year in Motion 2026</span>
          <span>{brand.statement}</span>
        </div>
      </footer>
    </section>
  );
}
