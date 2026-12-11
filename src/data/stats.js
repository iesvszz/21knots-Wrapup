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
    value: 255,
    suffix: '',
    description: '118 design and 137 technical projects, January to 10 December.',
    image: w_drydock,
    imageLabel: 'In the dry dock, 2026',
  },
  {
    id: 'ut',
    label: 'UTM inspections',
    value: 59,
    suffix: '',
    description: 'Ultrasonic thickness measurement and gauging, including pre-dock and in-dock UTM.',
    image: null,
  },
  {
    id: 'docking',
    label: 'Docking assignments',
    value: 24,
    suffix: '',
    description: 'Dry-dock supervision, dry-dock assistants, steel supervision and docking plans.',
    image: w_blueprints,
    imageLabel: 'Docking plans, reviewed',
  },
  {
    id: 'inspections',
    label: 'Other inspections',
    value: 48,
    suffix: '',
    description: 'MO 32, pre-purchase, IHM, FAT attendance, technical audits and condition surveys.',
    image: w_port,
    imageLabel: 'Inspection in port',
  },
  {
    id: 'loadicators',
    label: 'Loadicator projects',
    value: 4,
    suffix: '',
    description: 'Loadicator software supplied, installed and amended.',
    image: null,
  },
  {
    id: 'flag',
    label: 'Statutory compliance',
    value: 13,
    suffix: '',
    description: 'IOPP Form B, ballast water D2, LSA/FFA, fire safety, damage control and cargo securing.',
    image: w_valve,
    imageLabel: 'Compliance checks on board',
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
    { id: 'cruise', short: 'Cruise', stat: '1', unit: 'new industry', title: 'Cruise', detail: 'Into the cruise industry, starting with a cruise vessel pilot transfer.' },
    { id: 'mo32', short: 'MO 32', stat: '48', unit: 'specialist inspections', title: 'MO 32 inspections', detail: 'Alongside pre-purchase, IHM, FAT attendance, audits and condition surveys.' },
    { id: 'prepurchase', short: 'Pre-purchase', stat: '15+', unit: 'in one month', title: 'Pre-purchase inspections', detail: 'Across Asia, helping buyers see a vessel clearly before they commit.' },
    { id: 'fpso', short: 'FPSO', stat: '1', unit: 'turret upgrade', title: 'FPSO project', detail: 'An FPSO turret upgrade.' },
    { id: 'cfd', short: 'CFD', stat: '10+', unit: 'CFD projects', title: 'CFD projects', detail: 'From a V-guard upgrade to propeller design.' },
    { id: 'products', short: 'Products', stat: '5', unit: 'product developments', title: 'New products', detail: 'From a cargo drop reel to a spreader assembly, plus 4 loadicator projects.' },
  ],
};
