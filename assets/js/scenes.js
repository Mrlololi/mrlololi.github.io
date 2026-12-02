// Design v7 Stage 3: the three small scenes (MRL-04 wires, MRL-05 scanner, EXT-09 thread),
// lazy-loaded as one separate module when #problems or #pricing enters range (IntersectionObserver).
// Each plays via kit/motion.js (max 3 rounds, rests on end frame, static on phones < 800 px,
// obeys prefers-reduced-motion and global pause). Nothing ever fades to opacity 0.
import { demo } from './kit/motion.js';

const CHAOS_1 = 'M44 32C110 -12 165 80 316 32';
const CHAOS_2 = 'M44 32C125 84 225 -14 316 32';
const CLEAN = 'M44 32C130 32 230 32 316 32';

let ran = false;

export function init() {
  if (ran) return;
  ran = true;
  initWires();
  initTariffScenes();
}

// MRL-04: tangled lines -> one clean line, button «Aufräumen» toggles both states at any time.
function initWires() {
  const el = document.querySelector('.wires[data-demo="wires"]');
  if (!el) return;
  const p1 = el.querySelector('.wires__p--1');
  const p2 = el.querySelector('.wires__p--2');
  const status = el.querySelector('.wires__status');
  const btn = el.querySelector('.wires__btn');
  let timer = 0;

  const set = (state) => {
    const clean = state === 'clean';
    el.dataset.state = state;
    p1?.setAttribute('d', clean ? CLEAN : CHAOS_1);
    p2?.setAttribute('d', clean ? CLEAN : CHAOS_2);
    if (status) status.textContent = clean ? el.dataset.after : el.dataset.before;
    if (btn) {
      btn.textContent = clean ? el.dataset.showBefore : el.dataset.tidy;
      btn.setAttribute('aria-pressed', String(clean));
    }
  };

  btn?.addEventListener('click', () => {
    clearTimeout(timer);
    set(el.dataset.state === 'clean' ? 'chaos' : 'clean');
  });

  demo(el, {
    rounds: 1,
    rest: 0,
    reset: () => { clearTimeout(timer); set('chaos'); },
    finish: () => { clearTimeout(timer); set('clean'); },
    play: () => {
      clearTimeout(timer);
      set('chaos');
      timer = setTimeout(() => set('clean'), 900);
      return 1800;
    },
  });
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
