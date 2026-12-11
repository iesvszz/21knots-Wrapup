import { useEffect, useRef, useState } from 'react';
import { projects, projectsIntro } from '../../data/projects.js';
import { Media } from '../shared/Media.jsx';
import { useLightbox } from '../shared/Lightbox.jsx';
import { BlurFade } from '../ui/BlurFade.jsx';
import { NumberTicker, SectionHeader } from '../ui/primitives.jsx';
import './Projects.css';

const photosFor = (p) => [{ src: p.image, label: p.imageLabel, caption: `${p.scope} — ${p.imageLabel}` }];

function ScopeText({ p, i, open }) {
  return (
    <article className="pj" data-index={i} aria-labelledby={`${p.id}-title`}>
      {/* Mobile shows the photo inline; desktop uses the sticky panel */}
      <div className="pj__mobile-media">
        <Media src={p.image} label={p.imageLabel} alt={p.scope} tone="dark" ratio="4 / 3" onOpen={() => open(photosFor(p), 0, p.scope)} />
      </div>
      <BlurFade className="pj__meta">
        <span className="pj__idx num">{String(i + 1).padStart(2, '0')}</span>
        <span className="pj__cat">Engineering scope</span>
        {p.first && <span className="pj__first">A first for us</span>}
      </BlurFade>
      <BlurFade className="pj__count" delay={60}>
        <span className="pj__count-num num">{p.count}</span>
        <span className="pj__count-unit">{p.unit}</span>
      </BlurFade>
      <BlurFade as="h3" id={`${p.id}-title`} className="pj__title" delay={120}>
        {p.scope}
      </BlurFade>
      <BlurFade as="p" className="pj__lede" delay={180}>
        {p.note}
      </BlurFade>
    </article>
  );
}

/**
 * Sticky scroll reveal — the ten engineering scopes scroll on the left while a
 * pinned panel on the right cross-fades to each scope's photograph.
 */
export function Projects() {
  const open = useLightbox();
  const list = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = list.current.querySelectorAll('.pj');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.index))),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = projects[active];

  return (
    <section id="projects" className="section projects" tabIndex={-1} aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHeader id="projects-title" about="Every engineering scope we delivered, counted." title={['Engineering,', 'by the *numbers.*']} text={projectsIntro.text} align="split" />

        <BlurFade className="pj-total">
          <NumberTicker value={projectsIntro.total} className="pj-total__num" />
          <span className="pj-total__label">
            {projectsIntro.label}
            <br />
            in 2026
          </span>
        </BlurFade>

        <div className="sticky-scroll">
          <div className="sticky-scroll__list" ref={list}>
            {projects.map((p, i) => (
              <ScopeText p={p} i={i} key={p.id} open={open} />
            ))}
          </div>

          <div className="sticky-scroll__panel">
            <div className="panel">
              <div className="panel__stack">
                {projects.map((p, i) => (
                  <div className={`panel__item ${i === active ? 'is-active' : ''}`} key={p.id} aria-hidden={i !== active}>
                    <Media src={p.image} label={p.imageLabel} alt={p.scope} tone="dark" fill onOpen={i === active ? () => open(photosFor(p), 0, p.scope) : undefined} />
                  </div>
                ))}
              </div>
              <div className="panel__bar">
                <span className="panel__cat">{current.scope}</span>
                <span className="panel__count num">
                  {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
              </div>
              <ol className="panel__dots" aria-hidden="true">
                {projects.map((p, i) => (
                  <li key={p.id} className={i === active ? 'is-active' : ''} />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
