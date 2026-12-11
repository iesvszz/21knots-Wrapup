# 21KNOTS — YEAR IN MOTION 2026
## Phase 01 · Creative Direction, Content Architecture & Design System

> Status: **v5 (Dec 10)** — brand gradient, logo loader, Zeroqu story, morph-card moments and the ocean voyage. **v4 (Nov 30) — first verified 2026 content in place:** headline figures, the engineering table, a year of firsts, team highlights and Zeroqu. Photography, people and brand files are still to come. Anything not yet verified stays a clearly labelled placeholder.

## v5 changes (Dec 10)

- **Colour:** the accent is now the brand gradient **#004992 → #0a849e** (90° for fills and headline accents, 180° for vertical panels). Tokens `--grad`, `--grad-v`, `--blue` (#004992), `--teal` (#0a849e).
- **Loader:** a logo reveal only — the 21Knots mark draws in left to right behind a light edge, then the curtain lifts. No counter, no bar.
- **Chapter Two:** the Crew File folder is back. Its six sheets show a number and a role group only (8 Naval Architects, 8 UTM & Hull Inspection, 4 Software Developers, 2 Graduate Engineer Trainees, 1 Vessel Performance Manager, 1 Finance & Operations = 24), worked out from the HR list. No names are shown.
- **Chapter Three:** a ledger of the ten scopes — number, title, one short note. No client or vessel names (the loadicator vessel names were removed here and from Chapter One).
- **Chapter Four (Zeroqu):** a pinned scroll story in the logo's greens (#275C4A, #A5C883): hero with the headline, a hull-performance dashboard (labelled illustrative), then tabs for Product, Clients and Events with glass cards on a deep-green picture. Instrument Serif for headlines.
- **Chapter Five (Moments):** each moment is a morph card (adapted from the Reading Morph Card) — opens on click, tap or keyboard, never on hover; carousel of the moment's photos; button to the full-screen gallery.
- **Chapter Six (Voyage):** adapted from the taxiing-jet component — the sea moves under a top-down container ship that follows a charted course between red and green buoys past twelve month marks, then crosses the 2027 line. Dark ocean, glass panels, Hanken Grotesk + Instrument Serif, same type colours and motion as the jet. Wake grows with scroll speed and settles when you stop.

---

## 1. The idea in one line

**A ship's log, told like a film.**

21Knots measures its work in vessels, hulls, readings and voyages. The site borrows the language of navigation — bearings, coordinates, log entries, the horizon — and uses it to tell a human story. The site reads like a ship's log of 2026: a Prologue, nine chapters joined by short narrated interludes, and an Epilogue — with the same chart-grid and horizon details running quietly through all of them.

Three ideas carry the whole experience:

| Idea | How it shows up |
|---|---|
| **The swell** | An animated line-field of sea swell (canvas) sits inside the opening film card and returns, calmer, at the horizon. Replaced by real footage the moment a hero video is supplied. |
| **The log** | Numbered chapter badges, small uppercase labels and dated entries give the site a precise, engineered voice — the technical side of the brand. |
| **The frame** | Photography sits in soft rounded frames — the human side. Empty frames say exactly which photo belongs there. |

---

## 2. Visual direction — v2 · White & Blue

> Revised after review: a clean white-and-blue theme, DM Sans throughout, component patterns in the style of 21st.dev / Magic UI / Aceternity, and **no image hover animations anywhere** (no cursor-following portraits, no zoom-on-hover, no custom cursor).

The official 21-knots.com site could not be reached from the build workspace, so the logo and exact brand colours are still provisional. Everything brand-specific lives in `src/styles/tokens.css` and `src/data/site.js`.

**Palette (provisional — replace with official values):**

| Token | Value | Use |
|---|---|---|
| `--white` / `--bg` | `#FFFFFF` | Primary surface |
| `--bg-soft` | `#F5F8FF` | Alternate sections, cards |
| `--navy` | `#0A1B3D` | Text |
| `--grad` | `#004992 → #0A849E` | The accent — fills, headline accents, large numbers |
| `--blue-300` | `#8FD0DC` | Accent on dark |
| `--deep` | `#061430` | Night-blue sections (Timeline — the open sea, Closing) |
| `--border` | `#E4EAF6` | Hairlines, card borders |

## 3. Typography

**DM Sans only.** Display 600 with tight negative tracking; body 400 at 16–20px; small uppercase labels at 12px with wide tracking. Headlines are sentence case, with one key word accented in blue (`*word*` in the header data).

## 4. Story structure & component patterns

> v3: the site is a wrap-up post, so it reads like a story from top to bottom. **There is no navigation bar, back-to-top button or jump menu.** A hairline reading-progress bar at the top is the only fixed element. Each chapter is introduced by an **interlude** — a short passage whose words light up as you scroll — so one chapter hands over to the next. The narration lives in `src/data/story.js` and makes no factual claims.

| Part | Chapter | Pattern |
|---|---|---|
| Prologue | Year in Motion | Masthead (wordmark · "Year-end edition · 2026") · blur-in headline · "Scroll to begin the story" cue · container-scroll film card with border beam · services marquee |
| *Interlude* | "Where it begins" | Scroll-linked text reveal |
| Chapter One | The Year at a Glance | **Bento grid**, number tickers — verified: 110+ engineering projects, 75+ UT inspections, 50+ docking assignments, 20+ other inspections, 8 class-approved loadicators, 30+ flag & statutory compliance · **A year of firsts** (cruise, MO 32, pre-purchase, FPSO, CFD, new products) |
| *Interlude* | "But numbers only go so far" | |
| Chapter Two | People | **Crew File** — a folder in the brand gradient that opens itself on arrival; six sheets, each a number and a role group (no names) · milestones list · testimonial · departments |
| *Interlude* | "Then came the work" | |
| Chapter Three | Engineering, by the numbers | **110+** total, then a **ledger** of the ten scopes: number, title, one short note — no client or vessel names |
| *Interlude* | "Across the group" | |
| Chapter Four | Zeroqu by 21Knots | Pinned **scroll story** in the logo's greens (Zeroqu is a 21Knots service): hero → illustrative hull-performance dashboard → tabs (Product, Clients, Events) with glass cards; next for 2027. Trial company names, subscription and fundraising notes kept out. |
| *Interlude* | "Between the deadlines" | |
| Chapter Five | Moments | **Morph cards** — dark photo at rest, opens (click/tap/keyboard) into a light card with carousel, caption and gallery button |
| *Interlude* | "Looking back" (night blue) | |
| Chapter Six | Timeline | **The voyage** — pinned dark ocean; the sea moves under a top-down container ship following a charted course between channel buoys, past twelve month marks, over the 2027 line. Glass panels hold the title and the current month. Wake grows with speed. |
| *Interlude* | "Every voyage has a map" | |
| Chapter Seven | Reach | Nautical chart card · stats · tags · capabilities |
| *Interlude* | "In good company" | |
| Chapter Eight | The Company We Keep | **Halo ring** of all 37 client logos (cut individually from the supplied client grid). Scroll-driven: the ring assembles card by card with a rolling counter, the view dives inside it, then the panel frames itself with the headline and client count. Drag to spin. CSS 3D — no WebGL. Reduced motion shows a static logo wall. |
| *Interlude* | "Off the record" | |
| Chapter Nine | Behind the Scenes | Two **marquee** rows |
| *Interlude* | "And so" (night blue) | |
| Epilogue | The journey continues | Swell horizon · 2027 rising · "Fin." sign-off |

## 5. Motion rules

- One easing curve: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Reveals are **blur-fade** (opacity + blur + 14px rise) triggered once on entry.
- No image hover effects. Photos only respond to a click (opens the gallery).
- Native scroll everywhere — no hijacking. Interludes pin for one screen while their words light up. The timeline is vertical on all devices.
- `prefers-reduced-motion`: loader skipped, reveals instant, interlude text fully shown, marquees become scrollable rows, beam and parallax off.

## 6. Responsive direction

- **Desktop ≥1024px:** bento 12-col, sticky-scroll projects, two-column timeline.
- **Tablet 600–1023px:** bento 2-col, projects stack with inline images.
- **Mobile <600px:** single column, shorter interludes, swipeable photo strips, timeline line on the left edge.

---

## 7. Content architecture (structured data)

All content lives in `src/data/` and is the only place anyone needs to edit:

| File | Feeds | Fields |
|---|---|---|
| `site.js` | Prologue, epilogue, SEO | brand, headlines, hero video/poster, closing image, chapter order |
| `clients.js` | Ch. Seven — clients | name, logo (one WebP per client in `src/assets/clients/`) |
| `story.js` | Interludes | lead, text, tone for each passage between chapters |
| `stats.js` | Ch.02 | label, value, suffix, description, image |
| `employees.js` | Ch.03 | joiners[], milestones[] (type: promotion / anniversary / achievement / certification), departments[] |
| `projects.js` | Ch.04 | title, category, period, vessel, specs{}, outcomes[], images[] |
| `events.js` | Ch.05 | title, month, date, caption, layout, photos[], video |
| `voyage.js` | Ch.06 | one line per month (from verified material) |
| `zeroqu.js` | Ch.04 | intro, tabs, events, next |
| `reach.js` | Ch.07 | ports[{name, country, lat, lng}], vesselTypes[], capabilities[], growth stats |
| `behindTheScenes.js` | Ch.08 | photos[{src, caption}] |

Any item with `placeholder: true` is rendered with a visible **PLACEHOLDER** tag, so nothing unverified can slip into the final site unnoticed. A build-time check lists remaining placeholders (`npm run placeholders`).

---

## 8. Content still needed from 21Knots

**Brand**
- [ ] Logo (SVG, light + dark versions)
- [ ] Official colour values and any brand guideline PDF
- [ ] Confirmation that the closing line "Expertise we're built on. Powered by intelligence." is the current tagline

**Chapter 01 / 09 — film moments**
- [ ] Hero video (10–20s, landscape, no text burnt in) or a hero photograph
- [ ] Horizon / ocean photograph or footage for the closing

**Chapter One — figures**
- [x] Engineering projects, UT inspections, docking assignments, other inspections, loadicators, flag compliance (supplied Nov 30)

**Chapter 03 — people**
- [ ] New joiners: name, role, department, joining month, portrait (consent confirmed)
- [ ] Promotions, work anniversaries, certifications, awards — with dates
- [ ] 2–3 short team stories or quotes

**Chapter 04 — projects**
- [ ] 4–8 major projects: title, category, completion period, vessel type/name (if client allows), key technical data, verified outcome, 2–4 photos
- [ ] Client-confidentiality sign-off for each project

**Chapter 05 / 08 — moments**
- [ ] Photos (and any clips) for: New Year, Pongal, Women's Day, team outings, birthdays, Onam, Independence Day, Diwali, Festive Feast 2026, engagement activities
- [ ] Exact dates and a one-line memory for each
- [ ] 12–24 candid behind-the-scenes photos

**Chapter 06 — timeline**
- [ ] Month-by-month list of verified announcements, project completions, people milestones and events

**Clients**
- [ ] Confirm the name of the unlabelled globe logo (entry 15 in `src/data/clients.js`)
- [ ] Confirm every listed client may be shown publicly; supply SVG logos if available for sharper rendering

**Chapter 07 — reach**
- [ ] Countries / ports served in 2026, vessel types supported, office locations

---

## 9. Asset specification

| Asset | Format | Size |
|---|---|---|
| Photos | JPG or WebP, exported at ~80–85% quality | ≥ 2400px long edge for full-bleed; ≥ 1600px otherwise |
| Portraits | JPG, consistent background if possible | ≥ 1200px, 4:5 |
| Video | MP4 (H.264) | 1080p, ≤ 20s, ≤ 12 MB after compression |
| Logo | SVG | — |

Drop files into `public/media/<chapter>/` and reference them by path in the data files.

## Still to come from the team (Nov 30)
- Akhil / Irshad: one catchy line on the LMC FPSO project; A-frame and crane software details
- Chetna: campus program details
- Photos for each engineering scope, the Zeroqu platform screen and the three Zeroqu events

## v6 — 10 December 2026

- **Story order:** Hero → Ch.1 Stats → Ch.2 People (ends at the 24 new joiners, teal Crew File: counts + roles only) → Ch.3 Engineering scope (old sticky panel restored; post images; no client or vessel names) → Ch.4 Zeroqu → Ch.5 Moments (original per-event layouts; the lead photo of each event is a Morph Card) → Ch.6 Milestones of the year (vessel voyage; month names on the left; foam wake on both sides) → Ch.7 Reach (route globe) → Clients → Epilogue. Chapter Nine (Behind the scenes) removed.
- **Zeroqu:** intro ("Green is good. Zeroqu is where it begins.") → two 2026 launches: Hull Performance module and the Bulk Carrier Calculator (bulkchartering.zeroqu.com). Clients block removed. Dashboard and calculator numbers are illustrative.
- **Reach globe:** dotted canvas globe, large and bleeding off the right edge, drag to spin, hover labels. Light beams from Mumbai to ports worked (Singapore, China, South Korea, Japan — from the MO 32 post) with vessel glyphs; event cities (Hong Kong, Abu Dhabi, Athens, Stamford) shown as separate pins. Land outlines are hand-plotted, not survey-accurate.
- **Data from the company presentation slide:** UTM vessels served 2023–2026 (40/50/55/40 YTD), engagement mix (containers 50 / bulk 20 / tankers 20 / cruise 10), class societies (RINA, ABS, DNV, BV, IRClass, LR, ClassNK).
- **Epilogue:** "2026 built the ship. 2027 is for full speed." with the rally line "Hold the course. Raise the bar. Make 2027 our finest voyage yet."
- **Type:** DM Sans only, everywhere (Zeroqu included).
- **Open placeholders:** July milestone; engineering scope images without a post.
