// mrlololi: navigation, header, the hero line; loads GSAP (home pages) and the section modules.
// Progressive enhancement: the HTML/CSS already shows every end frame; the modules only reset
// and play them (through loops.js). Without JS, without GSAP or with reduced motion nothing moves.
// Stage 6: each demo module is imported when its section comes within a viewport. Stage 6c: every
// demo loops while visible (loops.js), each with its pause button.
import { demo, initMotionToggle } from './kit/motion.js';
import { initEnter } from './kit/enter.js';

const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const locale = root.lang === 'de' ? 'de-AT' : 'en-GB';

initHeader();
initDock();
initFloatCta();
initFlowNodes();
initHeroLine();
initMarquee();
initTabs();
initMotionToggle();
initSwipeFocus();

// Phone swipe rows (.pcs, .refs__list, .projs--try): a link reached by keyboard scrolls its card into the row.
function initSwipeFocus() {
  document.addEventListener('focusin', (e) => {
    const row = e.target.closest?.('.pcs, .refs__list, .projs--try');
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const item = [...row.children].find((c) => c.contains(e.target));
    item?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}
const home = Boolean(document.querySelector('.hero'));
// Stage 7b: entrances on every page (kit/enter.js). On wide home pages the headings with
// data-enter="lines" keep the SplitText line reveal of motion.js; if GSAP does not come, enter.js
// takes them over.
const splitLines = (el) => home && el.dataset.enter === 'lines' && matchMedia('(min-width: 768px)').matches && !reduceMotion.matches;
const enter = initEnter({ skip: splitLines });
// Mascots: their own module, so pages without mascots never load it.
const mascots = document.querySelector('.mascot') ? import('./mascots.js').then((m) => { m.initMascots(); return m; }).catch(report) : null;
// Resolves to { gsap, ScrollTrigger, refresh } once the animation code is there, or null.
const motion = home ? loadMotion() : Promise.resolve(null);
const ctx = { motion, reduceMotion, locale };
lazy('#problems', () => import('./fixdemos.js'));
lazy('#pricing', () => import('./scenes.js'));
lazy('[data-video]', () => import('./video.js'));
lazy('#pricing', () => import('./prices.js'));
lazy('.kidemo', () => import('./kidemo.js'));
lazy('#ki-rechner', () => import('./kicalc.js'));
lazy('#process, #references, #about', () => import('./sections.js'));
lazy('.contact__form', () => import('./contact.js'), ['paket', 'quelle'].some((k) => new URLSearchParams(location.search).has(k)));
lazy('.nf__scene', () => import('./notfound.js'), true);

function report(e) { console.error(e); }

// Imports a section module when its section is within one viewport of the screen (now: at once).
// Stage 6f: sel may name several sections (a jump to the last one also loads the module).
function lazy(sel, load, now = false) {
  const els = [...document.querySelectorAll(sel)];
  if (!els.length) return;
  const go = () => load().then((m) => m.init(ctx)).then(() => motion.then((mo) => mo?.refresh())).catch(report);
  if (now || !('IntersectionObserver' in window)) { go(); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); go(); }
  }, { rootMargin: '100% 0px' });
  els.forEach((el) => io.observe(el));
}

// The self-hosted GSAP files are fetched only after the page has loaded and painted, so the
// headline (LCP) never waits for animation code on a slow phone.
async function loadMotion() {
  await new Promise((resolve) => {
    const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(() => resolve(), { timeout: 1200 }) : setTimeout(resolve, 200));
    if (document.readyState === 'complete') idle();
    else addEventListener('load', idle, { once: true });
  });
  try {
    await loadScript('/assets/vendor/gsap.min.js');
    await loadScript('/assets/vendor/ScrollTrigger.min.js');
  } catch {
    enter.adopt([...document.querySelectorAll('[data-enter="lines"]')].filter(splitLines));
    return null; // no animation library: enter.js plays the headings, the rest is its final state
  }
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) { enter.adopt([...document.querySelectorAll('[data-enter="lines"]')].filter(splitLines)); return null; }
  gsap.registerPlugin(ScrollTrigger);
  mascots?.then((m) => m?.startMascotMotion(gsap));
  const { initMotion } = await import('./motion.js');
  return initMotion(gsap, ScrollTrigger, loadScript);
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = reject;
    document.head.append(s);
  });
}

/* ---------- Hero line: plays from CSS on load (4.2 s), then loops while visible (loops.js) ---------- */
// The mascot idles follow the loop: «hero:motion» on (looping) or off (paused, away, hidden).
function initHeroLine() {
  const flow = document.querySelector('.hero__flow');
  if (!flow) return;
  let d = null;
  const tell = () => {
    const on = Boolean(d && (d.looping || d.phase === 'load')) && !d.paused;
    flow.closest('.hero__visual').dataset.motion = on ? 'on' : 'off';
    document.dispatchEvent(new CustomEvent('hero:motion', { detail: on }));
  };
  d = demo(flow, { duration: 4300, rest: 3000, loadMs: Math.max(0, 4300 - performance.now()), tap: '.hf-wrap', state: () => queueMicrotask(tell) });
  if (d && !d.paused && d.timer) { d.phase = 'load'; tell(); }
  flow.addEventListener('click', () => queueMicrotask(tell));
}

/* ---------- Tool row: a marquee while visible (ambient: it never takes the focus), with its button ---------- */
// Stage 6f: the «Über mich» row is static chips now (sections.js).
function initMarquee() {
  for (const box of document.querySelectorAll('.tools__in[data-demo="tools"]')) {
    // About 20 px a second, whatever the row's width (Stage 6f).
    const speed = () => { const tr = box.querySelector('.marquee__track'); if (tr) box.style.setProperty('--marquee-s', `${Math.max(20, Math.round(tr.scrollWidth / 2 / 20))}s`); };
    // Stage 7b: ambient, so no round limit (design system 5.3).
    demo(box, { duration: 2147483000, rest: 0, rounds: Infinity, frames: 1, tap: '.marquee', state: (p) => { if (p === 'run') speed(); } });
  }
  for (const tr of document.querySelectorAll('.ref__marquee-track')) {
    const s = Math.max(16, Math.round(tr.scrollWidth / 2 / 24));
    tr.style.setProperty('--ref-marquee-s', `${s}s`);
  }
}

/* ---------- Video frame: «Video | Schritt für Schritt» (Stage 6f), the run-log loads on its tab ---------- */
// Proper tabs: arrow keys, Home and End move between them, aria-selected, one panel at a time. The
// video pauses when the other tab opens. runlog.js loads the first time its tab opens.
function initTabs() {
  for (const box of document.querySelectorAll('.vtabs')) {
    const tabs = [...box.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
    let rl = null;
    const select = (i, focus = false) => {
      tabs.forEach((tab, k) => {
        const on = k === i;
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
        panels[k].classList.toggle('is-active', on);
      });
      if (focus) tabs[i].focus();
      if (i !== 0) panels[0].querySelectorAll('video').forEach((v) => v.pause());
      const root = panels[i].querySelector('.rl');
      if (root && !rl) rl = import('./runlog.js').then((m) => m.open(root)).catch(report);
      rl?.then((api) => { if (!api) return; if (root) api.shown(); else api.hidden(); });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(i));
      tab.addEventListener('keydown', (e) => {
        const n = tabs.length;
        const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
        if (to == null) return;
        e.preventDefault();
        select(to, true);
      });
    });
    box.classList.add('is-ready');
    select(0);
  }
}

/* ---------- Hero flow: each node explains its step in one line under the diagram ---------- */
function initFlowNodes() {
  const buttons = [...document.querySelectorAll('.hf__btn')];
  if (!buttons.length) return;
  const show = (i) => buttons.forEach((b, k) => {
    b.setAttribute('aria-expanded', String(k === i));
    document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-active', k === i);
  });
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => show(i));
    b.addEventListener('focus', () => show(i));
  });
}

/* ---------- Header: always visible; strengthens pill shadow on scroll ---------- */
function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  let ticking = false;
  const update = () => {
    header.classList.toggle('is-scrolled', scrollY > 8);
    ticking = false;
  };
  update();
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  // v8.1: the real lower edge of the header for the anchors (--head-b); CSS has the usual values, a large
  // system font can make the header taller.
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      root.style.removeProperty('--head-b');
      const b = header.querySelector('.site-header__in').getBoundingClientRect().bottom - Math.max(0, header.getBoundingClientRect().top);
      if (Math.abs(b + 24 - parseFloat(getComputedStyle(root).scrollPaddingTop)) > 12) root.style.setProperty('--head-b', `${Math.round(b)}px`);
    }).observe(header);
  }
}

/* ---------- Docking: consistent across every page (home, services, tools, legal); no GSAP needed ---------- */
function initDock() {
  const secs = [...document.querySelectorAll('main > .edge, .site-footer.edge')];
  if (!secs.length || reduceMotion.matches) return;
  let ticking = false;
  const update = () => {
    const vh = innerHeight || 1;
    for (const sec of secs) {
      const top = sec.getBoundingClientRect().top;
      const d = top <= 0 ? 0 : top >= vh ? 1 : top / vh;
      sec.style.setProperty('--dock', d.toFixed(3));
    }
    ticking = false;
  };
  update();
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
}

// Iva 14.12.2026: hidden while another «Erstgespräch»/«Anfragen» button or the form is in view, and never over a
// button, link or field (checked at the points it would cover, on scroll and resize).
function initFloatCta() {
  const cta = document.querySelector('[data-float-cta]');
  if (!cta || !('IntersectionObserver' in window)) return;
  const ask = (a) => a !== cta && /#contact|#svc-form|[?&]paket=/.test(a.getAttribute('href') || '');
  const hides = [...document.querySelectorAll('.hero__ctas, .ctastrip, .wf16, #contact, .site-footer'), ...[...document.querySelectorAll('a.btn')].filter(ask)];
  const seen = new Set([hides[0]]);
  const CONTROL = 'a, button, summary, input, select, textarea, label, [role="button"], [tabindex]:not([tabindex="-1"]), .rand';
  let free = false;
  let box = null;
  const covers = () => {
    // Its resting place from CSS (the hidden state is shifted by a transform), with 8 px to spare.
    if (!box) { const was = cta.hidden; cta.style.visibility = 'hidden'; cta.hidden = false; const cs = getComputedStyle(cta); box = { w: cta.offsetWidth + 16, h: cta.offsetHeight + 16, right: parseFloat(cs.right) - 8, bottom: parseFloat(cs.bottom) - 8 }; cta.hidden = was; cta.style.visibility = ''; }
    // Asked fresh each time: some sections add their buttons later.
    const controls = [...document.querySelectorAll(CONTROL)].filter((el) => el !== cta && !cta.contains(el));
    const x1 = innerWidth - box.right; const x0 = x1 - box.w; const y1 = innerHeight - box.bottom; const y0 = y1 - box.h;
    return controls.some((el) => { const q = el.getBoundingClientRect(); return q.width > 0 && q.left < x1 && q.right > x0 && q.top < y1 && q.bottom > y0; });
  };
  let ticking = false;
  const apply = () => {
    ticking = false;
    const show = free && !covers();
    cta.hidden = !show;
    cta.classList.toggle('is-visible', show);
    // Content that slides in later (entrances) is caught too: while it shows, look again shortly.
    clearTimeout(recheck);
    if (show) recheck = setTimeout(later, 300);
  };
  let recheck = 0;
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target);
    free = seen.size === 0;
    apply();
  }, { threshold: 0 });
  hides.forEach((el) => io.observe(el));
  const later = () => { if (!ticking) { ticking = true; requestAnimationFrame(apply); } };
  addEventListener('scroll', later, { passive: true });
  addEventListener('resize', () => { box = null; later(); }, { passive: true });
}
