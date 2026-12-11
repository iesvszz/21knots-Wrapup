import { useEffect, useRef } from 'react';
import { subscribeScroll } from '../../hooks/motion.js';

/** A hairline at the very top of the page that fills as the story is read. Not interactive. */
export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(
    () =>
      subscribeScroll((y, vh) => {
        const max = document.documentElement.scrollHeight - vh;
        ref.current?.style.setProperty('--progress', (max > 0 ? y / max : 0).toFixed(4));
      }),
    [],
  );
  return <div className="progress" ref={ref} aria-hidden="true" />;
}
