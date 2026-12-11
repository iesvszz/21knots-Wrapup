import { useCountUp, useInView } from '../../hooks/motion.js';
import { BlurFade, BlurText } from './BlurFade.jsx';

/* ---------- Badge ---------- */
export function Badge({ num, children, dark = false, className = '' }) {
  return (
    <span className={`badge ${dark ? 'badge--dark' : ''} ${className}`}>
      <span className="badge__dot" />
      {num != null && <span className="badge__num">{String(num).padStart(2, '0')}</span>}
      {children}
    </span>
  );
}

export function PlaceholderTag({ children = 'Placeholder', dark = false }) {
  return <span className={`ph-tag ${dark ? 'ph-tag--dark' : ''}`}>{children}</span>;
}

/* ---------- Button ---------- */
export const Arrow = ({ dir = 'right' }) => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true" style={{ transform: dir === 'down' ? 'rotate(90deg)' : dir === 'up' ? 'rotate(-90deg)' : dir === 'left' ? 'rotate(180deg)' : undefined }}>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Button({ href, onClick, variant = 'primary', children, arrow = 'right', ...rest }) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag href={href} onClick={onClick} className={`btn btn--${variant}`} type={href ? undefined : 'button'} {...rest}>
      {children}
      {arrow && (
        <span className="btn__arrow">
          <Arrow dir={arrow} />
        </span>
      )}
    </Tag>
  );
}

/* ---------- Number ticker ---------- */
export function NumberTicker({ value, suffix = '', className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const n = useCountUp(value, inView);
  if (value == null) {
    return (
      <span ref={ref} className={`ticker ticker--ph ${className}`} aria-label="Figure awaiting verification">
        XX
      </span>
    );
  }
  return (
    <span ref={ref} className={`ticker num ${className}`} aria-label={`${value}${suffix}`}>
      <span aria-hidden="true">
        {n.toLocaleString('en-IN')}
        {suffix && <span className="ticker__suffix">{suffix}</span>}
      </span>
    </span>
  );
}

/* ---------- Marquee ---------- */
export function Marquee({ children, reverse = false, pauseOnHover = true, duration = 50, gap = '1rem', className = '', label }) {
  return (
    <div
      className={`marquee ${reverse ? 'marquee--reverse' : ''} ${pauseOnHover ? 'marquee--pause' : ''} ${className}`}
      style={{ '--duration': `${duration}s`, '--gap': gap }}
      role={label ? 'region' : undefined}
      aria-label={label}
    >
      <div className="marquee__track">{children}</div>
      <div className="marquee__track" aria-hidden="true" inert>
        {children}
      </div>
    </div>
  );
}

/* ---------- Section header ---------- */
/**
 * chapter: the story label shown in the badge, e.g. 'Chapter One'.
 */
export function SectionHeader({ id, about, title, text, align = 'left', dark = false, className = '' }) {
  return (
    <header className={`sh sh--${align} ${className}`}>
      {about && (
        <BlurFade as="p" className={`sh__about ${dark ? 'sh__about--dark' : ''}`}>
          {about}
        </BlurFade>
      )}
      <BlurText as="h2" id={id} className="sh__title" lines={title} />
      {text && (
        <BlurFade as="p" className="sh__text" delay={200}>
          {text}
        </BlurFade>
      )}
    </header>
  );
}
