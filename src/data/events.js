import dimsAward from '../assets/work/dims-award.webp';
import dimsTalk from '../assets/work/dims-talk.webp';
import dimsPanel from '../assets/work/dims-panel.webp';
import independenceShip from '../assets/moments/independence-ship.webp';
import independenceTeam from '../assets/moments/independence-team.webp';
import officeSelfie from '../assets/moments/office-selfie-2026.webp';
import cakeCelebration from '../assets/moments/cake-celebration.webp';
import training1 from '../assets/moments/training-1.webp';
import training2 from '../assets/moments/training-2.webp';
import janTeam from '../assets/moments/jan-team.webp';
import holiOffice from '../assets/moments/holi-office.webp';
import holiColours from '../assets/moments/holi-colours.webp';
import holiSelfie2 from '../assets/moments/holi-selfie-2.webp';
import womensDay from '../assets/moments/womens-day.webp';
import posidonia from '../assets/moments/posidonia.webp';
import onamPookalam from '../assets/moments/onam-pookalam.webp';
import onamTeam from '../assets/moments/onam-team.webp';
import turfTeam from '../assets/moments/turf-team.webp';
import turfFun from '../assets/moments/turf-fun.webp';
import diwaliTeam from '../assets/moments/diwali-team.webp';
import diwaliSaree from '../assets/moments/diwali-saree.webp';

/**
 * EVENTS — Chapter 05, Moments That Made Us (the emotional centre).
 *
 * layout: 'full'    one cinematic full-bleed photograph
 *         'collage' asymmetric 3-photo composition
 *         'pair'    two photos, offset
 *         'trio'    three-up editorial strip
 * Every photo opens in the full-screen gallery.
 * date: confirm the exact date the team celebrated — left as TBC until supplied.
 */

const slot = (label) => ({ src: null, label });
const photo = (src, label) => ({ src, label });

export const momentsIntro = {
  kicker: 'Moments that made us',
  title: 'The days we’ll remember.',
  text: 'Celebrations, festivals and the in-between moments — the human side of a year in motion.',
};

export const events = [
  {
    id: 'utm-team', title: 'Our UTM team', month: 'January', date: '16 January',
    caption: 'The UTM team together at the office, under the 21Knots sign.',
    layout: 'full', photos: [photo(janTeam, 'The UTM team at the office · 4:3')],
  },
  {
    id: 'holi', title: 'Holi', month: 'February', date: '27 February',
    caption: 'The office, in every colour.',
    layout: 'collage', photos: [photo(holiOffice, 'Holi at the office'), photo(holiColours, 'Colours flying'), photo(holiSelfie2, 'Holi selfie')],
  },
  {
    id: 'womens-day', title: "Women's Day", month: 'March', date: '6 March',
    caption: 'Flowers, chocolates and a day for the women of 21Knots.',
    layout: 'full', photos: [photo(womensDay, "Women's Day · 4:3")],
  },
  {
    id: 'posidonia', title: 'Posidonia 2026', month: 'June', date: '2 June',
    caption: 'Athens, with 21Knots and Zeroqu — exploring partnerships across the global maritime and offshore industry.',
    layout: 'full', photos: [photo(posidonia, 'On the stand · 4:3')],
  },
  {
    id: 'dims', title: 'DIMS 2026', month: 'August', date: '5–6 August',
    caption: 'On stage and in the room at the Dostas International Maritime Seminar in Kochi.',
    layout: 'collage', photos: [photo(dimsAward, 'On stage at DIMS 2026 · 3:2'), photo(dimsPanel, 'On the panel · 3:4'), photo(dimsTalk, 'Between sessions · 3:2')],
  },
  {
    id: 'independence-day', title: 'Independence Day', month: 'August', date: '15 August',
    caption: 'Flags up, a ship in tricolour and the whole crew in one frame.',
    layout: 'pair', photos: [photo(independenceTeam, 'Flags up at the office · 5:2'), photo(independenceShip, 'A 21Knots ship in tricolour · 5:3')],
  },
  {
    id: 'onam', title: 'Onam', month: 'August', date: '31 August',
    caption: 'A pookalam at the door and mundus all round.',
    layout: 'pair', photos: [photo(onamPookalam, 'Pookalam · 9:16'), photo(onamTeam, 'The Onam crew · 4:3')],
  },
  {
    id: 'team-outing', title: 'Game night', month: 'October', date: '9 October',
    caption: 'Off the desks and onto the turf.',
    layout: 'pair', photos: [photo(turfTeam, 'On the turf · 4:3'), photo(turfFun, 'Full time · 4:3')],
  },
  {
    id: 'diwali', title: 'Diwali', month: 'November', date: '6 November',
    caption: 'Sarees, kurtas and lights — the office together.',
    layout: 'pair', photos: [photo(diwaliTeam, 'Diwali at the office · 4:3'), photo(diwaliSaree, 'Diwali · 4:3')],
  },
  {
    id: 'training', title: 'Employee training', month: 'All year', date: '2026',
    caption: 'Sessions where the crew taught, learned and sharpened the tools of the trade.',
    layout: 'pair', photos: [photo(training1, 'Training session · 2:1'), photo(training2, 'Around the table · 5:3')],
  },
  {
    id: 'office-moments', title: 'Around the office', month: 'All year', date: '2026',
    caption: 'Cake, selfies and the small celebrations in between.',
    layout: 'pair', photos: [photo(cakeCelebration, 'A celebration with cake · 3:2'), photo(officeSelfie, 'The crew, one selfie · 2:1')],
  },
];
