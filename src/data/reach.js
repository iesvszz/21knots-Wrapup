/**
 * REACH — Chapter Seven, Our Reach & Growth.
 *
 * Sources: the team's list of 2026 dry-docking locations (ports), the 2026
 * event posts (CMA Shipping, Posidonia, ADIPEC) and Zeroqu's events, and the
 * "21 Knots Company Presentation" slide for the UTM figures and class societies.
 * Coordinates mark the country or city, not a specific yard.
 */

export const reachIntro = {
  kicker: 'Our reach & growth',
  title: ['Wherever the', 'work *took us.*'],
  text: 'From our home port in Mumbai to dry docks on five continents and the industry’s biggest rooms — this is where 2026 took us.',
};

export const hub = { name: 'Mumbai', lon: 72.88, lat: 19.08, note: 'Home port' };

/** kind: 'port' = where we did dry-docking work (a vessel marks it) · 'event' = where we met the industry */
export const places = [
  { name: 'Poland', country: 'Poland', lon: 18.65, lat: 54.35, kind: 'port', note: 'Dry-docking work' },
  { name: 'Tampa', country: 'USA', lon: -82.46, lat: 27.95, kind: 'port', note: 'Dry-docking work' },
  { name: 'Antananarivo', country: 'Madagascar', lon: 47.52, lat: -18.88, kind: 'port', note: 'Dry-docking work' },
  { name: 'Busan', country: 'South Korea', lon: 129.04, lat: 35.1, kind: 'port', note: 'Dry-docking work' },
  { name: 'Xingang', country: 'China', lon: 117.73, lat: 38.98, kind: 'port', note: 'Dry-docking work' },
  { name: 'Shanghai', country: 'China', lon: 121.47, lat: 31.23, kind: 'port', note: 'Dry-docking work' },
  { name: 'Ningbo', country: 'China', lon: 121.55, lat: 29.87, kind: 'port', note: 'Dry-docking work' },
  { name: 'Zhoushan', country: 'China', lon: 122.21, lat: 29.99, kind: 'port', note: 'Dry-docking work' },
  { name: 'Hong Kong', country: 'Hong Kong', lon: 114.17, lat: 22.32, kind: 'port', note: 'Dry-docking work' },
  { name: 'Brisbane', country: 'Australia', lon: 153.03, lat: -27.47, kind: 'port', note: 'Dry-docking work' },
  { name: 'Bahrain', country: 'Bahrain', lon: 50.59, lat: 26.23, kind: 'port', note: 'Dry-docking work' },
  { name: 'St Kitts & Nevis', country: 'Caribbean', lon: -62.72, lat: 17.3, kind: 'port', note: 'Dry-docking work' },
  { name: 'Dubai', country: 'UAE', lon: 55.27, lat: 25.2, kind: 'port', note: 'Dry-docking work' },
  { name: 'Nhava Sheva', country: 'India', lon: 72.95, lat: 18.95, kind: 'port', note: 'Dry-docking work' },
  { name: 'Dammam', country: 'Saudi Arabia', lon: 50.1, lat: 26.43, kind: 'port', note: 'Dry-docking work' },
  { name: 'Dhaka', country: 'Bangladesh', lon: 90.41, lat: 23.81, kind: 'port', note: 'Dry-docking work' },
  { name: 'Ho Chi Minh City', country: 'Vietnam', lon: 106.7, lat: 10.78, kind: 'port', note: 'Dry-docking work' },
  { name: 'Hanoi', country: 'Vietnam', lon: 105.85, lat: 21.03, kind: 'port', note: 'Dry-docking work' },
  { name: 'Panama', country: 'Panama', lon: -79.52, lat: 8.98, kind: 'port', note: 'Dry-docking work' },
  { name: 'Durban', country: 'South Africa', lon: 31.02, lat: -29.86, kind: 'port', note: 'Dry-docking work' },
  { name: 'Yokohama', country: 'Japan', lon: 139.64, lat: 35.44, kind: 'port', note: 'Dry-docking work' },
  { name: 'Singapore', country: 'Singapore', lon: 103.85, lat: 1.29, kind: 'port', note: 'Dry-docking work' },
  { name: 'Valencia', country: 'Spain', lon: -0.38, lat: 39.47, kind: 'port', note: 'Dry-docking work' },
  { name: 'Amsterdam', country: 'Netherlands', lon: 4.9, lat: 52.37, kind: 'port', note: 'Dry-docking work' },
  { name: 'Istanbul', country: 'Turkey', lon: 28.98, lat: 41.01, kind: 'port', note: 'Dry-docking work' },
  { name: 'Oslo', country: 'Norway', lon: 10.75, lat: 59.91, kind: 'port', note: 'Dry-docking work' },
  { name: 'Abu Dhabi', lon: 54.38, lat: 24.45, kind: 'event', note: 'ADIPEC 2026 · November' },
  { name: 'Athens', lon: 23.73, lat: 37.98, kind: 'event', note: 'Posidonia 2026 · June' },
  { name: 'Stamford, USA', lon: -73.54, lat: 41.05, kind: 'event', note: 'CMA Shipping · March' },
];

/** UTM services — from the company presentation */
export const vesselsServed = {
  title: 'Vessels served, UTM services',
  bars: [
    { year: '2023', value: 40 },
    { year: '2024', value: 50 },
    { year: '2025', value: 55 },
    { year: '2026', value: 40, note: 'YTD' },
  ],
};

export const engagementMix = {
  title: 'Vessel engagements by type',
  items: [
    { label: 'Containers', value: 50 },
    { label: 'Bulk carriers', value: 20 },
    { label: 'Tankers', value: 20 },
    { label: 'Cruise', value: 10 },
  ],
};

export const classSocieties = ['RINA', 'ABS', 'DNV', 'Bureau Veritas', 'IRClass', 'Lloyd’s Register', 'ClassNK'];

/** Services — shown in the hero marquee */
export const capabilities = [
  'Pre-purchase inspections',
  'Ultrasonic Thickness Measurement',
  'Technical vessel inspections',
  'Naval architecture',
  'Engineering & design services',
  'Condition assessments',
  'Fleet technical services',
  'Maritime consultancy',
];
