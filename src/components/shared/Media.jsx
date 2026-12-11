import { useScrollVar } from '../../hooks/motion.js';
import { PlaceholderTag } from '../ui/primitives.jsx';

/** Parses an aspect ratio like "4:5" out of a placeholder label. */
function ratioFrom(label, fallback) {
  const m = label?.match(/(\d+)\s*:\s*(\d+)/);
  return m ? `${m[1]} / ${m[2]}` : fallback;
}

const PhotoIcon = () => (
  <svg className="frame-ph__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="9" cy="10" r="1.6" stroke="currentColor" strokeWidth="1.4" />
    <path d="M4 17l5-4.5 3.5 3L16 12l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

/**
 * Media — a photograph, a video, or (when no src is supplied) a clearly
 * labelled placeholder frame naming the photo that belongs there.
 * No hover animation: click opens the gallery when onOpen is given.
 */
export function Media({
  src,
  video,
  poster,
  alt = '',
  label = 'Photograph',
  ratio,
  parallax = false,
  fill = false,
  tone = 'light',
  priority = false,
  className = '',
  onOpen,
}) {
  const ref = useScrollVar('--p', { disabled: !parallax });
  const style = fill ? undefined : { aspectRatio: ratio || ratioFrom(label, '3 / 2') };
  const Tag = onOpen ? 'button' : 'figure';
  const interactive = onOpen ? { type: 'button', onClick: onOpen, 'aria-label': `Open photo: ${alt || label}` } : {};

  return (
    <Tag
      ref={ref}
      className={`media media--${tone} ${parallax ? 'media--parallax' : ''} ${fill ? 'media--fill' : ''} ${className}`}
      style={style}
      {...interactive}
    >
      {video ? (
        <video className="media__el" src={video} poster={poster || undefined} muted loop playsInline autoPlay preload="metadata" />
      ) : src ? (
        <img className="media__el" src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : undefined} />
      ) : (
        <span className="frame-ph" role="img" aria-label={`Placeholder for photograph: ${label}`}>
          <PlaceholderTag dark={tone === 'dark'} />
          <span className="frame-ph__label">
            <PhotoIcon />
            <span className="frame-ph__kind">Photo</span>
            {label}
          </span>
        </span>
      )}
    </Tag>
  );
}
