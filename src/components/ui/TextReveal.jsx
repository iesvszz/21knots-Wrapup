import { useEffect, useRef } from 'react';
import { prefersReducedMotion, subscribeScroll } from '../../hooks/motion.js';

/**
 * TextReveal — a passage pinned in the middle of the screen whose words
 * light up one by one as the reader scrolls (scroll-linked, not timed).
 * Used for the interludes that carry the story from one chapter to the next.
 *
 * tone: 'light' | 'soft' | 'deep' — match the chapter that follows.
 * Wrap a word in *asterisks* to accent it in blue.
 */
export function TextReveal({ text, lead, tone = 'light' }) {
  const ref = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion()) {
      el.style.setProperty('--p', '1');
      return;
    }
    return subscribeScroll((_, vh) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      el.style.setProperty('--p', p.toFixed(4));
    });
  }, []);

  return (
    <div className={`reveal-story reveal-story--${tone}`} ref={ref} style={{ '--n': words.length }}>
      <div className="reveal-story__sticky">
        <div className="wrap reveal-story__inner">
          {lead && <span className="reveal-story__lead">{lead}</span>}
          <p className="reveal-story__text" aria-label={text.replace(/\*/g, '')}>
            {words.map((w, i) => {
              const accent = w.includes('*');
              return (
                <span key={i} aria-hidden="true">
                  <span className={`reveal-story__w ${accent ? 'is-accent' : ''}`} style={{ '--i': i }}>
                    {w.replace(/\*/g, '')}
                  </span>{' '}
                </span>
              );
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
