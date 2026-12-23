// The films of the home page (v9.2): «Zum Ausprobieren» (three previews), the sign-up counter and the launch flow in
// the two entries. Loaded when one of them comes near the window; kit/film.js plays them.
import { films, strip } from './kit/film.js';
import { jump, setPose } from './kit/mascot-react.js';

const $ = (sel) => document.querySelector(sel);
const PV = { 'ein-kauf': 3600, musterbericht: 2300, ki: 3000, kurs: 2900 };
const LIT = [200, 1300, 2400, 3500]; // ms: a stop of the flow lights up (the same numbers as --at in home.css)

export function init({ locale }) {
  films($('.tiles'), [...document.querySelectorAll('.tiles .pv')].map((el) => strip(el, PV[el.dataset.pv])), { card: '.tile' });
  films($('.entries'), [signup(locale), flow()].filter(Boolean), { wide: 960, step: 1500 });
}

function flow() {
  const el = $('.fl9');
  if (!el) return null;
  const hop = (n) => { const m = el.querySelector(`.fl9__stop--${n} .mascot`); if (m && !m.dataset.jumping) jump(m, 14); };
  return strip(el, 4300, { cues: [1, 2, 4].map((n) => [LIT[n - 1] + 250, () => hop(n)]) });
}

// The counter and the mascot of the card (it thinks while something is broken, then it is calm). The picture itself is
// drawn by data-play (main.css, .fixdemo).
function signup(locale) {
  const el = $('.sig9');
  if (!el) return null;
  const n = el.querySelector('.sig__n');
  const lead = $('.entry--fix .entry__mascot .mascot');
  const fmt = new Intl.NumberFormat(locale);
  let raf = 0;
  const show = (v) => { cancelAnimationFrame(raf); n.textContent = fmt.format(v); };
  const count = (from, to, ms) => {
    const t0 = performance.now();
    const step = (now) => { const k = Math.min(1, (now - t0) / ms); n.textContent = fmt.format(Math.round(from + (to - from) * k)); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  const play = (phase) => { el.dataset.play = phase; };
  return strip(el, 3600, {
    first: () => { play('start'); show(0); setPose(lead, 'think'); },
    last: () => { play('end'); show(47); setPose(lead, lead.dataset.base); },
    cues: [[0, () => { play('run'); count(0, 45, 1600); }], [1900, () => count(45, 47, 500)], [2100, () => setPose(lead, lead.dataset.base)]],
  });
}
