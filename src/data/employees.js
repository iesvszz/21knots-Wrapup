/**
 * EMPLOYEES — Chapter 03, The People Behind the Progress.
 *
 * Only use real people, real roles and real portraits (with consent).
 * Never generate or substitute portraits.
 */

export const peopleIntro = {
  kicker: 'The people behind the progress',
  title: 'Every vessel we touched had a person behind it.',
  text: 'The engineers, surveyors, naval architects and teams who made 2026 what it was.',
};

/**
 * New joiners 2026 — from the HR list (24 hires, January–November).
 * Only roles are kept here: the site shows a number and a role per sheet, never names.
 */
const hires = [
  'Jr Hull Inspection Engineer', 'Trainee Naval Architect', 'Graduate Engineer Trainee', 'Trainee Naval Architect',
  'Graduate Engineer Trainee', 'Intern – Software Developer', 'Intern – Software Developer', 'UTM Supervisor',
  'Vessel Performance Manager', 'UTM Operator', 'UTM Supervisor', 'Trainee Naval Architect', 'Trainee Naval Architect',
  'Trainee Naval Architect', 'Naval Architect – Intern', 'Naval Architect – Intern', 'Naval Architect – Intern',
  'UTM Supervisor', 'Intern – Software Developer', 'Intern – Finance & Operations Executive', 'UTM Operator',
  'UTM Supervisor', 'Software Developer', 'Senior UT Supervisor',
];

/** Role groups for the Crew File — counts are worked out from the list above. */
const groups = [
  { id: 'na', role: 'Naval Architects', note: 'Design Services & Sustainability', match: ['Trainee Naval Architect', 'Naval Architect – Intern'] },
  { id: 'utm', role: 'UTM & Hull Inspection', note: 'Technical Services & UTM', match: ['UTM Supervisor', 'UTM Operator', 'Senior UT Supervisor', 'Jr Hull Inspection Engineer'] },
  { id: 'sw', role: 'Software Developers', note: 'Design Services & Sustainability', match: ['Software Developer', 'Intern – Software Developer'] },
  { id: 'get', role: 'Graduate Engineer Trainees', note: 'Design Services', match: ['Graduate Engineer Trainee'] },
  { id: 'vpm', role: 'Vessel Performance Manager', note: 'Sustainability – NA', match: ['Vessel Performance Manager'] },
  { id: 'fin', role: 'Finance & Operations', note: 'Finance', match: ['Intern – Finance & Operations Executive'] },
];

export const joinersTotal = hires.length;
export const joiners = groups.map(({ match, ...g }) => ({ ...g, count: hires.filter((h) => match.includes(h)).length }));

/**
 * Milestones — editorial list with portrait reveal on hover.
 * type: 'promotion' | 'anniversary' | 'achievement' | 'certification'
 */
export const milestones = [
  { id: 'm1', type: 'promotion', name: 'Employee name', detail: 'Promoted to — new title', when: 'Month 2026', portrait: null, placeholder: true },
  { id: 'm2', type: 'anniversary', name: 'Employee name', detail: 'X years with 21Knots', when: 'Month 2026', portrait: null, placeholder: true },
  { id: 'm3', type: 'achievement', name: 'Employee name', detail: 'Achievement or recognition', when: 'Month 2026', portrait: null, placeholder: true },
  { id: 'm4', type: 'certification', name: 'Employee name', detail: 'Professional certification earned', when: 'Month 2026', portrait: null, placeholder: true },
  { id: 'm5', type: 'anniversary', name: 'Employee name', detail: 'X years with 21Knots', when: 'Month 2026', portrait: null, placeholder: true },
];

/** Team stories — a short quote with attribution. */
export const stories = [
  {
    id: 's1',
    quote: 'Placeholder — a short, real reflection from a team member about a moment from 2026 that mattered to them.',
    name: 'Employee name',
    role: 'Role · Department',
    portrait: null,
    placeholder: true,
  },
];

/** Department highlights. */
/** Team highlights of the year — from the 2026 highlights brief. pending: copy still to come. */
export const departments = [
  { id: 'campus', name: 'Our first campus program', highlight: 'For the first time, we welcomed graduates straight from campus.', pending: 'Program details from Chetna' },
  { id: 'software', name: 'A bigger software team', highlight: 'We added to our pool of software engineers.' },
  { id: 'leaders', name: 'Leaders at the helm', highlight: 'Our leaders continue to champion each of our business divisions.' },
];
