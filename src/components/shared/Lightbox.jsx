import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Media } from './Media.jsx';
import { Arrow } from '../ui/primitives.jsx';

const LightboxContext = createContext(() => {});
export const useLightbox = () => useContext(LightboxContext);

/**
 * Full-screen gallery. Any component can call:
 *   const open = useLightbox(); open(photos, index, title)
 * Keyboard: ← → Esc. Touch: swipe. Focus is trapped while open.
 */
export function LightboxProvider({ children }) {
  const [state, setState] = useState(null);
  const lastFocus = useRef(null);

  const open = useCallback((photos, index = 0, title = '') => {
    lastFocus.current = document.activeElement;
    setState({ photos, index, title });
  }, []);
  const close = useCallback(() => {
    setState(null);
    lastFocus.current?.focus?.();
  }, []);

  return (
    <LightboxContext.Provider value={open}>
      {children}
      {state && <LightboxView {...state} setIndex={(i) => setState((s) => ({ ...s, index: i }))} onClose={close} />}
    </LightboxContext.Provider>
  );
}

function LightboxView({ photos, index, title, setIndex, onClose }) {
  const dialog = useRef(null);
  const touch = useRef(null);
  const n = photos.length;
  const go = useCallback((d) => setIndex((index + d + n) % n), [index, n, setIndex]);
  const photo = photos[index];

  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.current?.querySelector('[data-close]')?.focus();
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'Tab') {
        const f = dialog.current.querySelectorAll('button');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={title ? `${title} gallery` : 'Photo gallery'}
      ref={dialog}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current == null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="lightbox__bar">
        <span className="lightbox__title">{title}</span>
        <span className="lightbox__count">
          {index + 1} / {n}
        </span>
        <button className="icon-btn" type="button" onClick={onClose} aria-label="Close gallery" data-close>
          <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="lightbox__stage" key={index}>
        <Media src={photo.src} label={photo.label} alt={photo.caption || photo.label} tone="dark" className="lightbox__media" />
      </div>
      <div className="lightbox__foot">
        <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous photo" disabled={n < 2}>
          <Arrow dir="left" />
        </button>
        <p className="lightbox__caption">{photo.caption || photo.label}</p>
        <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next photo" disabled={n < 2}>
          <Arrow />
        </button>
      </div>
    </div>
  );
}
