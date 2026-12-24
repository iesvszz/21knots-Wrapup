import { projects, projectsIntro } from '../../data/projects.js';
import engineeringTeam from '../../assets/work/engineering-team-blueprints.png';
import { Media } from '../shared/Media.jsx';
import { BlurFade } from '../ui/BlurFade.jsx';
import { NumberTicker, SectionHeader } from '../ui/primitives.jsx';
import './Projects.css';

/**
 * The engineering total on the left (same card as the 300+ total above),
 * and every scope with its count on one line each, on the right.
 */
export function Projects() {
  return (
    <section id="projects" className="section projects" tabIndex={-1} aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHeader id="projects-title" about="Every engineering scope we delivered, counted." title={['Engineering,', 'by the *numbers.*']} text={projectsIntro.text} align="split" />

        <div className="bento bento--split pj-split">
          <BlurFade as="article" className="bento__cell bento__cell--hero bento__cell--soft">
            <div className="dots bento__dots" />
            <div className="bento__head">
              <span className="label">Design &amp; engineering · 2026</span>
              <span className="bento__idx num">02</span>
            </div>
            <NumberTicker value={projectsIntro.total} className="bento__num" />
            <div className="bento__body">
              <p className="bento__desc">{projectsIntro.label.charAt(0).toUpperCase() + projectsIntro.label.slice(1)} in 2026.</p>
            </div>
            <div className="bento__media">
              <Media src={engineeringTeam} label="Design & engineering" alt="Engineering team reviewing ship blueprints" tone="light" fill />
            </div>
          </BlurFade>

          <BlurFade as="article" className="bento__cell bento__list pj-list" delay={90}>
            <ul>
              {projects.slice(0, 4).map((p) => (
                <li key={p.id}>
                  <span className="bento__list-num">{p.count}</span>
                  <span className="bento__list-label">
                    {p.scope}
                    <small>{p.unit}</small>
                  </span>
                </li>
              ))}
            </ul>
            <p className="bento__more">and other more projects</p>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
