// Design v7 Stage 3: the tariff scenes (MRL-05 scanner, EXT-09 thread),
// lazy-loaded as one separate module when #pricing enters range (IntersectionObserver).
// Each plays via kit/motion.js (max 3 rounds, rests on end frame, once on phones < 800 px,
// obeys prefers-reduced-motion and global pause). Nothing ever fades to opacity 0.
import { demo } from './kit/motion.js';

let ran = false;

export function init() {
  if (ran) return;
  ran = true;
  initTariffScenes();
}

// MRL-05 (scanner in Technik-Check) + EXT-09 (thread in Launch-Setup) in the tariff wave.
function initTariffScenes() {
  const root = document.querySelector('.pkgs-wrap[data-demo="prices"]');
  if (!root) return;
  const list = [
    ['.viz--quick', 0, 1800],
    ['.viz--scan', 900, 2100, scanner],
    ['.viz--thread', 1900, 1600],
    ['.days', 2400, 1800],
  ];
  const parts = list.map(([sel, at, ms, extra]) => {
    const el = root.querySelector(sel);
    return el && { el, at, ms, extra: extra?.(el) };
  }).filter(Boolean);
  // v8.1: on a phone the cards stand one below the other, so each picture plays on its own (once, in view).
  if (matchMedia('(max-width: 799.98px)').matches) {
    for (const p of parts) demo(p.el, { tap: true, duration: p.ms, reset: () => p.extra?.reset(), finish: () => p.extra?.finish(), play: () => { p.extra?.play(); return p.ms; } });
    return;
  }
  let timers = [];
  const clear = () => { timers.forEach(clearTimeout); timers = []; parts.forEach((p) => p.extra?.stop()); };
  const all = (phase) => parts.forEach((p) => {
    p.el.dataset.play = phase;
    if (phase === 'end') p.extra?.finish();
    if (phase === 'start') p.extra?.reset();
  });
  demo(root, {
    tap: '.viz, .days',
    rest: 600,
    reset: () => { clear(); all('start'); },
    finish: () => { clear(); all('end'); },
    play: () => {
      for (const p of parts) {
        timers.push(setTimeout(() => { void p.el.offsetWidth; p.el.dataset.play = 'run'; p.extra?.play(); }, p.at));
        timers.push(setTimeout(() => { p.extra?.finish(); p.el.dataset.play = 'end'; }, p.at + p.ms));
      }
      return Math.max(...parts.map((p) => p.at + p.ms));
    },
  });
}

function scanner(viz) {
  const pill = viz.querySelector('.scan-pill');
  if (!pill) return null;
  let t = 0;
  const set = (ok) => {
    viz.dataset.fixed = ok ? '1' : '0';
    pill.textContent = ok ? pill.dataset.ok : pill.dataset.bad;
  };
  return {
    reset: () => { clearTimeout(t); set(false); },
    stop: () => clearTimeout(t),
    finish: () => { clearTimeout(t); set(true); },
    play: () => { clearTimeout(t); set(false); t = setTimeout(() => set(true), 950); },
  };
}
