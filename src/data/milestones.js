/**
 * MILESTONES — Chapter 06, The 2026 Timeline.
 *
 * One block per month. Each entry:
 *   type: 'project' | 'announcement' | 'people' | 'event' | 'business' | 'achievement'
 *   date: '12 Jan' or null, title, text, image (optional)
 *
 * Events from events.js can be referenced here too — keep entries verified.
 */

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Placeholder skeleton — two empty entries per month, clearly labelled.
const placeholderEntries = (month) => [
  { type: 'project', date: null, title: `${month} — project milestone`, text: 'Placeholder — add a verified project completion or engagement.', image: null, placeholder: true },
  { type: 'people', date: null, title: `${month} — people or event`, text: 'Placeholder — add a joiner, celebration or announcement.', placeholder: true },
];

export const timelineIntro = {
  kicker: 'The 2026 timeline',
  title: 'Twelve months. One voyage.',
  text: 'Scroll to travel through the year — every project, announcement and celebration in the order it happened.',
};

export const milestones = MONTHS.map((month, i) => ({
  id: month.slice(0, 3).toLowerCase(),
  month,
  short: month.slice(0, 3).toUpperCase(),
  index: i + 1,
  entries: placeholderEntries(month),
}));
