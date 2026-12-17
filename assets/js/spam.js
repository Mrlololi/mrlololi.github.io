// «Spam -> Posteingang» on /e-mails-landen-im-spam/ (v9.2, Iva 17.12.2026): the mail lies in the spam folder, the three
// records get their checks, it moves to the inbox. It plays once in view, then the finished picture stays (main.css, .svc-spam).
import { demo } from './kit/motion.js';
import { strip } from './kit/film.js';

export function init() {
  const el = document.querySelector('.svc-spam');
  let ran = false;
  const d = demo(el, {
    ...strip(el, 4200),
    rounds: 1,
    state: (phase) => {
      if (phase === 'run') ran = true;
      if (phase === 'end' && ran && d) { d.auto = false; d.idle = 'end'; }
    },
  });
}
