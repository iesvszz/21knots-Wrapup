# 21KNOTS — Year in Motion 2026

An interactive year-end wrap-up told as one continuous story — Prologue, eight chapters joined by scroll-linked interludes, and an Epilogue that welcomes 2027. There is no navigation bar: the site is read top to bottom.

> **Every company figure, name, photo and date in this build is a labelled placeholder.** Nothing has been invented. Replace the content in `src/data/` and run `npm run placeholders` to see what is still outstanding.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/
npm run placeholders   # list everything still awaiting real content
```

Requires Node 18+.

## Where things live

```
src/
  data/                 ← the only folder you need to edit for content
    site.js             brand, hero, closing, chapter order
    story.js            the narration between chapters (interludes)
    clients.js          client names + logos for the Halo ring
    stats.js            Ch.02 Year at a Glance
    employees.js        Ch.03 People (joiners, milestones, stories, departments)
    projects.js         Ch.04 Projects
    events.js           Ch.05 Moments (layout per event: full / collage / pair / trio)
    milestones.js       Ch.06 Timeline (Jan–Dec)
    reach.js            Ch.07 Reach (ports plotted by lat/lng)
    behindTheScenes.js  Ch.08 Behind the scenes
  styles/
    tokens.css          ← colours, type, spacing, easing (swap in official brand values here)
    base.css            reset, badges, buttons, blur-fade, marquee, media frames, lightbox
  hooks/motion.js       IntersectionObserver reveals, one shared scroll loop, count-up, reduced motion
  components/
    ui/                 21st.dev-style primitives: BlurFade, BlurText, TextReveal, NumberTicker, Marquee, Badge, SectionHeader
    NewJoiners/         the Crew File folder (adapted Frosted Folder component, lightweight)
    Clients/            the Halo ring of client logos (adapted Halo Ring Hero, CSS 3D, no three.js)
    Hero/  Statistics/  People/  Projects/  Memories/
    Timeline/  GlobalReach/  BehindTheScenes/  Closing/  shared/
src/assets/clients/     one transparent WebP per client logo
public/
  media/                ← put photos & video here, reference as '/media/…'
```

## Adding real content

- **Photos:** drop files into `public/media/<chapter>/` and set `src: '/media/moments/pongal-1.jpg'` (or `image`, `portrait`) in the data file. Remove `placeholder: true` once the item is verified.
- **Hero film:** set `site.hero.video` (MP4, muted loop, ≤ 20s) and `site.hero.poster`. The animated swell field is used until then.
- **Logo:** set `site.brand.logoLight` / `logoDark` to SVG paths. The text wordmark is a provisional stand-in.
- **Brand colours:** edit `src/styles/tokens.css`.
- **Stats:** set `value` to a verified number. `null` renders as an outlined "XX" placeholder — never a guess.
- **Map:** add verified ports to `reach.js` as `{ name, country, lat, lng }`.

## Motion & accessibility

- No animation library — IntersectionObserver, a single rAF scroll loop, CSS transforms and `position: sticky`. Bundle ≈ 75 KB gzipped including React.
- No navigation — a hairline reading-progress bar is the only fixed element.
- Interludes: words light up as you scroll (scroll-linked, native scroll, no hijacking).
- Voyage timeline: a ship sails down the months with a canvas wake; it animates only while there is foam on the water.
- No image hover animations anywhere — photos respond only to a click (gallery).
- `prefers-reduced-motion`: loader skipped, reveals shown immediately, parallax and beam off, marquees become scrollable rows.
- Focus-trapped lightbox (← → Esc), labelled placeholders for screen readers, interludes exposed to screen readers as full sentences.

## Optional upgrades

GSAP/ScrollTrigger or Lenis can be dropped in later if a specific effect needs them — all motion logic is isolated in `src/hooks/motion.js` and the `ui/` primitives.
