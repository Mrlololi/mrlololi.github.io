// «So läuft es ab»: the line draws, each number fills when the line reaches it and its pictogram moves; it
// loops while visible (loops.js) with its pause button.
// v10.4 (25.12.2026): the timeline, the screenshots in browser frames, the fan of quotes, the chips and the photo
// reveal are gone from every page since v10.3, so their code left too (last in 47f078f, copy in src/_alt/v10-4/).
import { demo } from './kit/motion.js';

export function init() {
  const wrap = document.querySelector('.steps-wrap');
  if (wrap) demo(wrap, { duration: 3200, rest: 2500 });
}
