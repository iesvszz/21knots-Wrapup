import w_blueprints from '../assets/work/w-blueprints.webp';
import w_drydock from '../assets/work/w-drydock.webp';
import w_port from '../assets/work/w-port.webp';
import w_valve from '../assets/work/w-valve.webp';
/**
 * STATS — Chapter One, The Year at a Glance.
 *
 * value: a verified number, or null while awaiting confirmation.
 *        null renders as an outlined "XX" with a PLACEHOLDER tag — never a guess.
 * image: optional photo shown beside the number.
 *
 * Source: 2026 highlights brief (engineering table, Sojan's DD / UTM / inspection numbers).
 */

export const statsIntro = {
  kicker: 'The year at a glance',
  title: 'Measured in hulls, hours and people.',
  text: 'Twelve months of inspections, engineering and consultancy — in the numbers that defined our year.',
};

export const stats = [
  {
    id: 'engineering',
    label: 'Projects in 2026',
    value: 300,
    suffix: '+',
    description: 'Design, engineering and technical projects across the year.',
    image: w_drydock,
    imageLabel: 'In the dry dock, 2026',
  },
  {
    id: 'ut',
    label: 'UTM inspections',
    value: 75,
    suffix: '+',
    description: 'Ultrasonic thickness measurement and gauging, including pre-dock and in-dock UTM.',
    image: null,
  },
  {
    id: 'docking',
    label: 'Docking assignments',
    value: 55,
    suffix: '+',
    description: 'Dry-dock supervision, dry-dock assistants, steel supervision and docking plans.',
    image: w_blueprints,
    imageLabel: 'Docking plans, reviewed',
  },
  {
    id: 'inspections',
    label: 'Other inspections',
    value: 50,
    suffix: '+',
    description: 'MO 32, pre-purchase, IHM, FAT attendance, technical audits and condition surveys.',
    image: w_port,
    imageLabel: 'Inspection in port',
  },
  {
    id: 'flag',
    label: 'Statutory compliance',
    value: 13,
    suffix: '',
    description: 'IOPP Form B, ballast water D2, LSA/FFA, fire safety, damage control and cargo securing.',
    image: w_valve,
    imageLabel: 'Compliance checks on board',
  },  {
    id: 'loadicators',
    label: 'Loadicator projects',
    value: 4,
    suffix: '',
    description: 'Loadicator software supplied, installed and amended.',
    image: null,
  },

];

/**
 * A year of firsts — shown under the numbers.
 * detail: a supporting fact from the brief. pending: copy still to come from the team.
 */
export const firsts = {
  kicker: 'A year of firsts',
  title: 'New waters, *by the numbers.*',
  items: [
    { id: 'industry', short: 'New industry', stat: '1', unit: 'new industry', title: 'New industry: cruise', detail: 'Into the cruise industry, starting with a cruise vessel pilot transfer.' },
    { id: 'product', short: 'Product approved', stat: '04', unit: 'approvals', title: 'New product approved', detail: 'Our loadicator software was approved by ABS, LR, NK and RINA under the new Grain Code.' },
    { id: 'specialization', short: 'Specialisation', stat: '50+', unit: 'specialist inspections', title: 'New specialisation', detail: 'We ventured into the cruise industry, dry docking and inspections — alongside pre-purchase, IHM, FAT attendance and condition surveys.' },
    { id: 'davit', short: 'Davit crane', stat: 'Davit Crane', unit: 'new product', title: 'New product: Electric Slewing Davit Crane', detail: 'The 21K-3T4M — a compact, fully electric davit crane designed for reliable marine and offshore lifting operations.' },
  ],
};
