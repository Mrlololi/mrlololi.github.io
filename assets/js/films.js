// The small films of the three service cards (v10.3, Iva 25.12.2026): each plays once in view, then again on a tap.
// Markup (the finished picture): src/templates/flow.mjs, motion: home.css.
import { demo, motion, reduceMotion } from './kit/motion.js';
import { strip } from './kit/film.js';
import { jump, setPose } from './kit/mascot-react.js';

const STEP = 1500;
const hop = (m) => { if (!m.dataset.jumping) jump(m, 14); };
const still = () => reduceMotion.matches || motion.paused;

export function init() {
  const root = document.querySelector('.svs');
  const strips = [...root.querySelectorAll('.film__pic')].map((el) => (el.closest('.film--gap') ? gap(el) : loop(el)));
  if (matchMedia('(min-width: 1100px)').matches) once(root, row(strips)); else strips.forEach((s) => once(s.el, s));
  strips.forEach((s) => s.el.addEventListener('click', (e) => {
    if (e.target.closest('button') || still() || s.el.dataset.film !== 'end') return;
    s.again = true;
    s.play();
  }));
  // A replay has its own clock, so it hears the pause here.
  const rest = () => { if (still()) strips.forEach((s) => s.finish()); };
  document.addEventListener('motion:change', rest);
  reduceMotion.addEventListener('change', rest);
}

// One round, never again on its own.
function once(el, hooks) {
  let ran = false;
  const d = demo(el, { ...hooks, rounds: 1, state: (p) => { if (p === 'run') ran = true; else if (p === 'end' && ran) d.auto = false; } });
}

// Side by side: one wave. A film that already plays again is left alone.
function row(strips) {
  let timers = [];
  const all = (what) => () => { timers.forEach(clearTimeout); strips.forEach((s) => { if (!s.again) s[what](); }); };
  return {
    reset: all('reset'),
    finish: all('finish'),
    play: () => { timers = strips.map((s, i) => setTimeout(s.play, i * STEP)); return strips.length * STEP + strips[0].ms; },
  };
}

// A mascot hops when its box comes or gets its tick (200 ms + 1100 per box, as --at in home.css).
function loop(el) {
  const cues = [0, 1, 2, 3].map((i) => [450 + i * 1100, el.querySelector(`.fl9__stop--${i + 1} .mascot`)]).filter(([, m]) => m);
  return strip(el, 4300, { cues: cues.map(([t, m]) => [t, () => hop(m)]) });
}

// The gap closes, the counter runs; Lösung thinks until all have arrived.
function gap(el) {
  const n = el.querySelector('.film__n');
  const m = el.querySelector('.mascot');
  let raf = 0;
  const show = (v) => { cancelAnimationFrame(raf); n.textContent = v; };
  const count = () => {
    const t0 = performance.now();
    const step = (now) => { const k = Math.min(1, (now - t0) / 1500); show(Math.round(47 * k)); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
  };
  return strip(el, 3600, {
    first: () => { show(0); setPose(m, 'think'); },
    last: () => { show(47); if (!m.dataset.jumping) setPose(m, m.dataset.base); },
    cues: [[1300, count], [2800, () => hop(m)]],
  });
}
