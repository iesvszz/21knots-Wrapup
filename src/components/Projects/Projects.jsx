import { projects, projectsIntro } from '../../data/projects.js';
import { BlurFade } from '../ui/BlurFade.jsx';
import { NumberTicker, SectionHeader } from '../ui/primitives.jsx';
import './Projects.css';

/**
 * Sticky scroll reveal — the ten engineering scopes scroll on the left while a
 * pinned panel on the right cross-fades to each scope's photograph.
 */
export function Projects() {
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

        <div className="pj-grid">
          {projects.map((p, i) => (
            <BlurFade as="article" className="pj-card" delay={(i % 3) * 80} key={p.id}>
              <span className="pj-card__num">
                <b className="num">{p.count}</b> <small>{p.unit}</small>
              </span>
              <h3 className="pj-card__title">{p.scope}</h3>
              <p className="pj-card__note">{p.note}</p>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
