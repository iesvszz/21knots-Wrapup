import { joiners, joinersTotal, peopleIntro } from '../../data/employees.js';
import { NewJoinersFile } from '../NewJoiners/NewJoinersFile.jsx';
import { BlurFade, BlurText } from '../ui/BlurFade.jsx';
import { PlaceholderTag, SectionHeader } from '../ui/primitives.jsx';
import './People.css';

const typeLabel = {
  promotion: 'Promotion',
  anniversary: 'Anniversary',
  achievement: 'Achievement',
  certification: 'Certification',
};

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export function People() {
  return (
    <section id="people" className="section section--soft people" tabIndex={-1} aria-labelledby="people-title">
      <div className="wrap">
        <SectionHeader id="people-title" about="The new crew who came aboard this year." title={['Every vessel we touched', 'had a *person* behind it.']} text={peopleIntro.text} align="center" />
      </div>

      {/* Welcome aboard — the new joiners' file opens as it comes into view */}
      <div className="people__joiners">
        <div className="wrap people__row-head">
          <BlurText as="h3" className="people__h3" lines={['Welcome *aboard.*']} />
          <BlurFade as="p" className="muted people__joiners-note" delay={120}>
            {joinersTotal} new crew members came aboard in 2026. Their file opens as you arrive.
          </BlurFade>
        </div>
        <NewJoinersFile people={joiners} subtitle={`${joinersTotal} new joiners · 2026`} />
      </div>

    </section>
  );
}
