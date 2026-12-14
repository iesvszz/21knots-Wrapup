import heroTeam from '../assets/moments/hero-team-2026.webp';
import logo21 from '../assets/21knots-logo.webp';
/**
 * SITE — global copy, brand and cinematic media.
 *
 * Media paths are relative to /public, e.g. '/media/hero/hero.mp4'.
 * Leave a media field as null to show a labelled placeholder frame
 * (or, for hero/closing, the animated swell field).
 */

export const site = {
  brand: {
    name: '21KNOTS',
    // TODO: supply official logo SVGs. When set, they replace the text wordmark.
    logoLight: logo21,
    logoDark: logo21,
    tagline: "Expertise we're built on. Powered by intelligence.",
    statement: 'A year shaped by people. Driven by expertise. Connected by possibilities.',
  },

  hero: {
    eyebrow: '21KNOTS — YEAR IN MOTION',
    headline: ['2026.', 'A YEAR', 'IN MOTION.'],
    support: "Every milestone has a story. Every journey has its people. Here's ours.",
    cta: 'EXPLORE OUR JOURNEY',
    video: null, // e.g. '/media/hero/hero.mp4'  (10–20s, muted loop)
    poster: heroTeam, // team photo, 2026
  },

  closing: {
    headline: 'FULL SPEED AHEAD.',
    title: ['Celebrating how far we’ve come.', 'Looking forward to how far we’ll go.', 'Hello, *2027!*'],
    message: [
      '300+ projects. 650+ clients. A first year in cruise. New products, two Zeroqu launches and 24 new crew. We did not drift through 2026 — we steered it.',
      'Next up: bigger goals, sharper engineering and the same crew that made 2026 happen. Same energy, more knots.',
    ],
    rally: 'Bigger waves. Bolder builds. Same crew. Let’s run it.',
    nextYear: '2027',
    welcome: 'Next stop',
    image: null, // e.g. '/media/closing/horizon.jpg'
    video: null,
  },

  // Story order (no navigation — the site is read top to bottom).
  // Narration between chapters lives in data/story.js.
  chapters: [
    { id: 'home', title: 'Prologue — Year in Motion' },
    { id: 'our-year', title: 'Chapter One — The Year at a Glance' },
    { id: 'people', title: 'Chapter Two — The People Behind the Progress' },
    { id: 'projects', title: 'Chapter Three — Engineering, by the Numbers' },
    { id: 'zeroqu', title: 'Chapter Four — Zeroqu' },
    { id: 'moments', title: 'Chapter Five — Moments That Made Us' },
    { id: 'timeline', title: 'Chapter Six — Milestones of the Year' },
    { id: 'reach', title: 'Chapter Seven — Our Reach & Growth' },
    { id: 'clients', title: 'Chapter Eight — The Company We Keep' },
    { id: 'next-chapter', title: 'Epilogue — Looking Beyond the Horizon' },
  ],
};
