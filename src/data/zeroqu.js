/**
 * ZEROQU — Chapter Four. Zeroqu is a service 21Knots provides.
 *
 * Source: Amit's highlights (product, clients, events) and the
 * "Zeroqu | 2026 Reflection" document. Kept to what is fit to publish:
 * trial and client notes stay out entirely. Product facts from zeroqu.com and
 * bulkchartering.zeroqu.com. Dashboard and calculator figures are illustrative and labelled so.
 */
import zeroquLogo from '../assets/zeroqu-logo.webp';

export const zeroquIntro = {
  kicker: 'Zeroqu by 21Knots',
  title: ['Zeroqu', 'new *launches.*'],
  title2: ['Inside the', 'two *launches.*'],
  launches: [
    { name: 'Hull Performance module', tag: 'New module · 2026', text: 'Fouling prediction with physics-based modelling.' },
    { name: 'Bulk Carrier Calculator', tag: 'New tool · 2026', text: 'Fast, accurate chartering calculations.' },
  ],
  text: 'Zeroqu is our maritime sustainability service — helping operators kickstart and accelerate their journey to green, from emission compliance to AI-powered vessel performance.',
  logo: zeroquLogo,
  logoAlt: 'Zeroqu',
  service: 'A 21Knots service',
  line: 'Maritime sustainability platform',
};

/** The three tabs of the story, in scroll order. */
export const zeroquTabs = [
  {
    id: 'hull',
    label: 'Hull Performance',
    sub: 'New module · 2026',
    title: 'Hull Performance',
    text: 'Our new hull performance module brings fouling prediction together with physics-based modelling — presented at DIMS 2026 and the Captains’ Table in Hong Kong.',
  },
  {
    id: 'calculator',
    label: 'Bulk Carrier Calculator',
    sub: 'New tool · 2026',
    title: 'Bulk Carrier Calculator',
    text: 'A bulk carrier chartering calculator: fast, accurate chartering calculations for maritime professionals, right in the browser.',
    link: { href: 'https://bulkchartering.zeroqu.com', label: 'bulkchartering.zeroqu.com' },
  },
  {
    id: 'events',
    label: 'Events',
    sub: 'On the industry stage',
    title: 'Events',
    text: 'From Hong Kong Maritime Week to INMARCO, DIMS 2026 and Posidonia, we took Zeroqu to the rooms where the industry meets.',
  },
];

export const zeroquEvents = [
  { id: 'hkmw', name: 'Hong Kong Maritime Week', place: 'Hong Kong' },
  { id: 'inmarco', name: 'INMARCO', place: 'Industry exhibition' },
  { id: 'dims', name: 'DIMS 2026', place: 'Presented the platform' },
];

export const zeroquNext = {
  title: 'Next for Zeroqu · 2027',
  items: ['AI-driven capabilities across modules', 'High-frequency data analytics for the main fleet', 'A platform shaped by user feedback'],
};
