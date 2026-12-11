// Lists every item still marked `placeholder: true` and every missing media
// path in src/data, so nothing unverified ships by accident.
//   npm run placeholders

import { site } from '../src/data/site.js';
import { stats } from '../src/data/stats.js';
import { joiners } from '../src/data/employees.js';
import { projects } from '../src/data/projects.js';
import { events } from '../src/data/events.js';

const rows = [];
const add = (file, what) => rows.push([file, what]);

if (!site.brand.logoLight) add('site.js', 'Logo (light) missing');
if (!site.hero.video && !site.hero.poster) add('site.js', 'Hero video/photo missing');
if (!site.closing.image && !site.closing.video) add('site.js', 'Closing horizon photo missing');

stats.filter((s) => s.placeholder || s.value == null).forEach((s) => add('stats.js', `Stat: ${s.label}`));
joiners.filter((j) => j.placeholder).forEach((j) => add('employees.js', `Joiner group: ${j.role}`));
projects.filter((p) => p.placeholder).forEach((p) => add('projects.js', `Scope: ${p.scope}`));
events.forEach((e) => {
  if (e.placeholder) add('events.js', `Event: ${e.title}`);
  const missing = e.photos.filter((p) => !p.src).length;
  if (missing) add('events.js', `  ${e.title}: ${missing} photo(s) missing`);
});

if (!rows.length) {
  console.log('✓ No placeholders remain.');
} else {
  console.log(`\n${rows.length} placeholder item(s) remaining:\n`);
  let last = '';
  for (const [file, what] of rows) {
    if (file !== last) console.log(`\n  ${file}`);
    console.log(`    · ${what}`);
    last = file;
  }
  console.log('');
}
