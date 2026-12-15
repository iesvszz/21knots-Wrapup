import { projects, projectsIntro } from '../../data/projects.js';
import { BlurFade } from '../ui/BlurFade.jsx';
import { NumberTicker, SectionHeader } from '../ui/primitives.jsx';
import { CardDeal } from './CardDeal.jsx';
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

      </div>

      <CardDeal
        className="pj-deal"
        cards={projects.map((p) => ({
          label: `${p.count} ${p.unit} — ${p.scope}`,
          content: (
            <div className="dc">
              <span className="dc__num">
                <b>{p.count}</b>
                <small>{p.unit}</small>
              </span>
              <div>
                <h3 className="dc__title">{p.scope}</h3>
                <p className="dc__note">{p.note}</p>
              </div>
            </div>
          ),
        }))}
      />
    </section>
  );
}
