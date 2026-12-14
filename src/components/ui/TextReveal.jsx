import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../hooks/motion.js';

/**
 * TextReveal — a passage between chapters. When it comes into view its
 * words rise in one after another on their own (timed, played once).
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
      el.classList.add('is-in');
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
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
