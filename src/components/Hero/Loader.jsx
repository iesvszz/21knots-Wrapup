import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../hooks/motion.js';
import { site } from '../../data/site.js';

/**
 * Loader — a logo reveal, nothing else.
 * The 21Knots mark draws in from left to right behind a soft light edge,
 * settles, then the white curtain lifts to open the story.
 */
export function Loader({ onDone }) {
  const [phase, setPhase] = useState('reveal');

  useEffect(() => {
    if (prefersReducedMotion()) {
      setPhase('gone');
      onDone();
      return;
    }
    const t1 = setTimeout(() => {
      setPhase('lift');
      onDone();
    }, 2300);
    const t2 = setTimeout(() => setPhase('gone'), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (phase === 'gone') return null;
  return (
    <div className={`loader ${phase === 'lift' ? 'is-lifting' : ''}`} aria-hidden="true">
      <div className="loader__mark">
        <img className="loader__ghost" src={site.brand.logoDark} alt="" />
        <div className="loader__ink">
          <img src={site.brand.logoDark} alt="" />
        </div>
        <span className="loader__sheen" />
      </div>
    </div>
  );
}
