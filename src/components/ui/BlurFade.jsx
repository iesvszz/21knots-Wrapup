import { createElement, Fragment } from 'react';
import { useInView } from '../../hooks/motion.js';

/**
 * BlurFade — content fades in from a soft blur as it enters the viewport.
 * (Pattern popularised by Magic UI / 21st.dev.)
 */
export function BlurFade({ as = 'div', delay = 0, y = 14, threshold = 0.15, className = '', style, children, ref: outerRef, ...rest }) {
  const [ref, inView] = useInView({ threshold });
  const setRef = (el) => {
    ref.current = el;
    if (typeof outerRef === 'function') outerRef(el);
    else if (outerRef) outerRef.current = el;
  };
  return createElement(
    as,
    {
      ref: setRef,
      className: `bf ${inView ? 'is-in' : ''} ${className}`.trim(),
      style: { ...style, '--delay': `${delay}ms`, '--bf-y': `${y}px` },
      ...rest,
    },
    children,
  );
}

/**
 * BlurText — splits a heading into words that resolve from blur, in sequence.
 * lines: string | string[]. Wrap a word in *asterisks* to accent it in blue.
 */
export function BlurText({ as = 'h2', lines, className = '', start, stagger = 60, baseDelay = 0, ...rest }) {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const active = start ?? inView;
  const list = Array.isArray(lines) ? lines : [lines];
  const plain = list.join(' ').replace(/\*/g, '');
  let i = 0;
  return createElement(
    as,
    { ref, className: `bt ${active ? 'is-in' : ''} ${className}`.trim(), 'aria-label': plain, ...rest },
    list.map((line, li) => {
      const words = line.split(' ');
      return (
        <span className="bt__line" key={li} aria-hidden="true">
          {words.map((raw, wi) => {
            const accent = /^\*.*\*[.,]?$/.test(raw);
            const word = raw.replace(/\*/g, '');
            const d = baseDelay + i++ * stagger;
            const node = (
              <span className="bt__w" style={{ '--d': `${d}ms` }}>
                {accent ? <em>{word}</em> : word}
              </span>
            );
            return (
              <Fragment key={wi}>
                {node}
                {wi < words.length - 1 ? ' ' : null}
              </Fragment>
            );
          })}
        </span>
      );
    }),
  );
}
