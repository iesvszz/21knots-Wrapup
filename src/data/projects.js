/**
 * PROJECTS — Chapter Three, Engineering.
 *
 * Source: 21Knots_2026_Project_Summary.xlsx (Summary sheet, design division counts).
 * Each scope: the count as stated, its title and one short note. No client or vessel names.
 * image: a photo of 21Knots crews at work for each scope.
 * first: marks a scope that was new for 21Knots in 2026.
 */


import w_blueprints from '../assets/work/w-blueprints.webp';
import w_laptop from '../assets/work/w-laptop.webp';
import w_valve from '../assets/work/w-valve.webp';
import w_rigging from '../assets/work/w-rigging.webp';
import w_yard_plans from '../assets/work/w-yard-plans.webp';
import w_port from '../assets/work/w-port.webp';
import w_generator from '../assets/work/w-generator.webp';
import w_containers from '../assets/work/w-containers.webp';
import w_block from '../assets/work/w-block.webp';
import w_sea_watch from '../assets/work/w-sea-watch.webp';

export const projectsIntro = {
  kicker: 'Engineering year in numbers',
  total: 118,
  label: 'design & engineering projects',
  text: '118 design and engineering projects in 2026 — from fluid dynamics and finite elements to conversions, new products and loadicator software.',
};

export const projects = [
  {
    id: 'cfd',
    note: 'Flow assessment, resistance estimation and propeller design.',
    scope: 'CFD',
    count: '10+',
    unit: 'projects',
    first: true,
    image: w_blueprints,
    imageLabel: 'Engineers reviewing a hull design',
  },
  {
    id: 'fea',
    note: 'Structural and strength analysis, scantlings and structural assessments.',
    scope: 'FEA',
    count: '10',
    unit: 'projects',
    image: w_laptop,
    imageLabel: 'Structural analysis, on site',
  },
  {
    id: 'statutory',
    note: 'IOPP Form B, ballast water D2, LSA/FFA, fire safety, damage control, security and cargo securing.',
    scope: 'Statutory Compliance',
    count: '13',
    unit: 'projects',
    image: w_valve,
    imageLabel: 'Inspection and compliance on board',
  },
  {
    id: 'conversions',
    note: 'Conversions, retrofits and modifications — two of them large-scale.',
    scope: 'Conversions',
    count: '8',
    unit: 'projects',
    image: w_rigging,
    imageLabel: 'Heavy-lift work offshore',
  },
  {
    id: 'feasibility',
    note: 'Studies for accommodation, stowage, cranes and equipment changes.',
    scope: 'Feasibility Study',
    count: '5',
    unit: 'studies',
    image: w_yard_plans,
    imageLabel: 'Reviewing plans at the yard',
  },
  {
    id: 'flag',
    note: 'Flag preparation, barge registration plans, SEEMP revisions and procedure reviews.',
    scope: 'Flag Statutory & Compliance Manual',
    count: '5',
    unit: 'projects',
    image: w_port,
    imageLabel: 'Survey in port',
  },
  {
    id: 'products',
    note: 'A cargo drop reel, a spreader assembly, new design and rendering work and a maintenance database.',
    scope: 'Product Development',
    count: '5',
    unit: 'products',
    image: w_generator,
    imageLabel: 'Equipment and product work',
  },
  {
    id: 'software',
    note: 'Loadicator software supplied, installed and amended.',
    scope: 'Loadicator Projects',
    count: '4',
    unit: 'projects',
    image: w_containers,
    imageLabel: 'Loading and stowage, in the yard',
  },
  {
    id: 'investigation',
    note: 'An incident investigation and two damage-assessment advisories.',
    scope: 'Case Studies & Incident Investigation',
    count: '3',
    unit: 'cases',
    image: w_block,
    imageLabel: 'Assessing equipment on deck',
  },
  {
    id: 'pilot',
    note: 'Pilot transfer arrangements.',
    scope: 'Pilot Transfer',
    count: '2',
    unit: 'projects',
    image: w_sea_watch,
    imageLabel: 'Watching a vessel at sea',
  },
];
