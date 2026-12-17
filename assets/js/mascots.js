// Mascots Logik, Lösung, Live (Identity 21.10.2026, drawings v2 28.10.2026). Without this file they stand still in
// their pose. A click makes one jump; the footer three wave when the footer comes into view. v9.2 (Iva 17.12.2026):
// now and then one of them blinks or bounces on its own, see idles(). Reduced motion or «Bewegung pausieren»: nothing
// moves, a click only shows the happy face for a moment.
// The reactions and the group buttons live in the mascot kit (assets/js/kit/mascot-react.js, shared with Webprojekte).
// The hero line of v8 with its bobbing mascots: src/_alt/v9-2/mascots-v9.js.
import { setPose, react, initPoke } from './kit/mascot-react.js';
import { reduceMotion, motion } from './kit/motion.js';

export { setPose };

export function initMascots() {
  const spots = [...document.querySelectorAll('.mascot-spot')];
  for (const b of spots) {
    const svg = b.querySelector('.mascot');
    b.querySelector('.mascot-btn').addEventListener('click', () => { react(svg, 30); });
  }
  idles();
  footer();
  initPoke({ lines: say, groups: GROUPS });
  // The reading Logik in the FAQ chat answers a click too, without a tab stop in the middle of the chat.
  document.addEventListener('click', (e) => {
    const reader = e.target.closest?.('svg.faq__logik');
    if (reader) { react(reader, 18); }
  });
}

/* ---------- Stage 6g: every mascot reacts (Iva's wish) ---------- */
// Each group of mascots (a scene, the footer three, the 404 picture) becomes one button: one tab stop,
// a name («Logik, Lösung und Live winken»), a visible focus ring, at least 44 px. A click or Enter /
// Space: a hop (only the happy face under reduced motion) and a small bubble with one short line;
// the line is also told to screen readers (polite). The reading Logik in the FAQ chat answers a click
// too, without a tab stop in the middle of the chat. Groups added later (thank-you panels, the chat)
// are prepared when they appear.
const GROUPS = '.mscene, .footer-mascots, .nf__scene';
// Stage 7a: the footer three are on every page now (data-say="footer"), Logik on the legal pages.
const say = (() => { try { return JSON.parse(document.getElementById('mascot-say')?.textContent || 'null'); } catch { return null; } })();
// Footer: each time it comes into view all three wave three times (about 2 s), then rest.
function footer() {
  const box = document.querySelector('.footer-mascots');
  if (!box || reduceMotion.matches || !('IntersectionObserver' in window)) return;
  let seen = false;
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) { seen = false; return; }
    if (seen || document.hidden || motion.paused) return;
    seen = true;
    // Asked again each time: a click swaps the arms (pose), so older ones are gone.
    const arms = [...box.querySelectorAll('svg:not([data-jumping]) .m-wave')];
    for (const arm of arms) {
      arm.style.transformBox = 'view-box';
      arm.style.transformOrigin = arm.dataset.origin.split(' ').map((v) => `${v}px`).join(' ');
    }
    arms.forEach((arm, i) => arm.animate?.([{ transform: 'rotate(0)' }, { transform: 'rotate(-22deg)' }, { transform: 'rotate(0)' }], { duration: 600, iterations: 3, delay: i * 150, easing: 'ease-in-out' }));
  }, { threshold: 0.6 }).observe(box);
}

/* ---------- v9.2: a blink or a tiny bounce, one mascot at a time, each again after 8 to 12 s ---------- */
const FIRST = 2000;
const between = (a, b) => a + Math.random() * (b - a);
function idles() {
  if (!('IntersectionObserver' in window)) return;
  const due = new Map(); // the mascots in view and when each may move again
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) due.set(e.target, performance.now() + between(FIRST, 4 * FIRST)); else due.delete(e.target);
  }, { threshold: 0.9 });
  document.querySelectorAll('.mascot').forEach((m) => io.observe(m));
  setInterval(() => {
    if (document.hidden || motion.paused || reduceMotion.matches) return;
    const now = performance.now();
    const ready = [...due].filter(([m, t]) => t <= now && !m.dataset.jumping);
    if (!ready.length) return;
    const [m] = ready[Math.floor(Math.random() * ready.length)];
    due.set(m, now + between(8000, 12000));
    if (Math.random() < 0.6) blink(m); else bounce(m);
  }, 1500);
}
// Rule 7 (18.11.2026): no movement shorter than 200 ms, eased both ways. Closed eyes of a happy face do not blink.
function blink(svg) {
  const eyes = svg.querySelectorAll('.m-eye');
  if (!eyes.length) { bounce(svg); return; }
  for (const eye of eyes) {
    eye.style.transformBox = 'fill-box';
    eye.style.transformOrigin = 'center';
    eye.animate([{ transform: 'none' }, { transform: 'scaleY(0.1)' }, { transform: 'none' }], { duration: 260, easing: 'ease-in-out' });
  }
}
function bounce(svg) {
  svg.querySelector('[data-part="rig"]')?.animate([{ transform: 'none' }, { transform: 'translateY(-5px)' }, { transform: 'none' }], { duration: 700, easing: 'ease-in-out' });
}
