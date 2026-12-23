// Stage 6 layout gate and demo rules in Chromium (brief section 5):
// - 390 and 1440 px, DE and EN: no a/button/input/summary/select under 44 x 44 px, no horizontal
//   overflow, no text with an effective opacity under 0.7, no mascot under 40 px (56 px for the
//   acting ones; 40 px only for Logik in the FAQ);
// - reduced motion: no autoplay, every demo in its end frame, the pause buttons step the frames;
// - no JS: every demo in its end frame (card 3 never shows «fehlgeschlagen»);
// - 320 px and 200 % text: no horizontal overflow;
// - Stage 6c: every demo runs within 3 s of coming into view, loops while visible, runs again after
//   leaving and coming back, stays paused with its button (also after a reload), one at a time;
// - Stage 6d/6e: reveals never leave a section empty (jump to the bottom, then up step by step),
//   the quote stack is spread at 60 %, the FAQ types before it answers, the marquees move, the
//   slider follows mouse, touch and keys, the run-log loads only on its button and then plays;
// - Stage 6i: no layout shift while scrolling (CLS 0), the transcript, the quote fan on entry and return,
//   FAQ categories and one focus ring;
// - Stage 6h: ?quelle= from a letter's QR code, gefunden and quelle in the payload (JS and no JS);
// - Stage 6g: no button on top of content, only the global pause toggle, the video when a phone
//   turns, every mascot answers a click and Enter;
// - 30.10.2026: the contact form (Make hook mocked), the price chains and the problem cards: no
//   picture rests longer than about 3 s while in view; the run-log timing.
// Usage: node src/qa/stage6.mjs (exit code 1 on failure). Also run by tests/stage6-browser.test.mjs.
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { chromium } from './browsers.mjs';
import { startServer } from './serve.mjs';

const PAGES = ['/', '/en/', '/ki-antwortentwuerfe/', '/en/ai-reply-drafts/', '/launch-technik/', '/diese-seite-gibt-es-nicht/'];
const SHOW_ALL = '#references,#vor-ort,#about,#faq{content-visibility:visible!important}';

async function walk(page) {
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h + 900; y += 450) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(50); }
}

// Runs in the page: everything the gate measures.
function measure() {
  const out = { small: [], overflow: 0, faint: [], mascots: [], contrast: [], clipped: [] };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') return false;
    if (el.closest('.sr-only, [hidden], template, [aria-hidden="true"] .sr-only')) return false;
    // The contact form's honeypot sits off-screen on purpose (not focusable, aria-hidden).
    if (el.closest('.hp')) return false;
    // The skip link waits above the window until it gets focus.
    if (el.classList.contains('skip')) return false;
    return true;
  };
  const name = (el) => `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? `.${el.className.trim().split(/\s+/).join('.')}` : ''} «${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}»`;
  for (const el of document.querySelectorAll('a, button, input, summary, select, textarea')) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    if (el.getAttribute('aria-disabled') === 'true') continue; // v10.1: from 768 px on the lists are open, their heading is no switch
    if (r.width < 43.5 || r.height < 43.5) out.small.push(`${name(el)} ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  out.overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
  const opacity = (el) => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= Number(getComputedStyle(e).opacity); return o; };
  const walker = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = n.parentElement;
    if (!n.textContent.trim() || seen.has(el) || !visible(el)) continue;
    // v9.2 (Iva 17.12.2026): the parts of a drawn film (an image with its own description) arrive one by one; its finished
    // frame counts like everything else.
    if (el.closest('svg[role="img"]:is([data-film="start"], [data-film="run"])')) continue;
    seen.add(el);
    const o = opacity(el);
    // Design v7 Stage 0: never skip elements with running animations (nothing ever fades out).
    if (o < 0.7) out.faint.push(`${name(el)} ${o.toFixed(2)}`);
  }
  // The drawn size without transforms (a start frame may scale a mascot down on purpose).
  for (const m of document.querySelectorAll('svg.mascot')) {
    if (!m.getBoundingClientRect().width || getComputedStyle(m).visibility === 'hidden') continue;
    const host = m.ownerSVGElement;
    const r = { width: host ? m.width.baseVal.value * (host.clientWidth / host.viewBox.baseVal.width) : parseFloat(getComputedStyle(m).width) };
    const min = (m.classList.contains('faq__logik') || m.closest('.hero__trio')) ? 40 : 56;
    if (r.width < min - 0.5) out.mascots.push(`${m.getAttribute('class')} ${r.width.toFixed(1)} < ${min}`);
  }
  // Stage 6b: small labels and quiet lines on pastel reach 4.5:1 (against the worst colour behind them).
  const rgb = (c) => (c.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => [r, g, b].map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const backs = (el) => {
    // Layers from the element up: solid colours blend, a gradient gives each of its colours.
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      const grad = cs.backgroundImage.includes('gradient') ? (cs.backgroundImage.match(/rgba?\([^)]+\)/g) || []).map(rgb) : null;
      const c = rgb(cs.backgroundColor);
      if (grad && grad.length) { layers.push({ grad }); break; }
      if ((c[3] ?? 1) > 0) { layers.push({ c }); if ((c[3] ?? 1) >= 1) break; }
    }
    let bases = [[255, 255, 255]];
    for (const l of layers.reverse()) {
      if (l.grad) bases = l.grad.map((g) => g.slice(0, 3));
      else { const a = l.c[3] ?? 1; bases = bases.map((b) => b.map((v, i) => l.c[i] * a + v * (1 - a))); }
    }
    return bases;
  };
  for (const el of document.querySelectorAll('.label, .small, .hero__micro, .refs__note, .fd-was, .vid__scene, .vid__time, .ref__honest, .ref__line, .notdo-line, .path__story, .proj__shows, .row__line')) {
    if (!visible(el) || !el.textContent.trim()) continue;
    const fg = rgb(getComputedStyle(el).color);
    const worst = Math.min(...backs(el).map((b) => ratio(fg.slice(0, 3), b)));
    if (worst < 4.5) out.contrast.push(`${name(el)} ${worst.toFixed(2)}`);
  }
  for (const b of document.querySelectorAll('.kisteps__btn, .chip, .btn')) {
    if (visible(b) && b.scrollWidth > b.clientWidth + 1) out.clipped.push(`${name(b)} ${b.scrollWidth}>${b.clientWidth}`);
  }
  return out;
}

export async function checkStage6(browser, base) {
  const results = [];
  const check = (name, pass, details = '') => { results.push({ name, pass: Boolean(pass), details }); if (process.env.S6_VERBOSE) console.log(pass ? 'ok  ' : 'FAIL', name, pass ? '' : details); };

  // 1. Layout gate with JS, after every section has loaded and the demos have settled.
  const log = (...a) => { if (process.env.S6_VERBOSE) console.log('..', ...a); };
  for (const width of process.env.S6_SKIP_LAYOUT ? [] : [390, 1440]) {
    for (const p of PAGES) {
      if (process.env.S6_VERBOSE) console.log('..', p, width);
      const page = await browser.newPage({ viewport: { width, height: 860 } });
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(base + p, { waitUntil: 'load' });
      await walk(page);
      await page.addStyleTag({ content: SHOW_ALL });
      await page.waitForTimeout(5200);
      const m = await page.evaluate(measure);
      const tag = `${p} @${width}`;
      check(`${tag}: targets at least 44 x 44 px`, !m.small.length, m.small.join('; '));
      check(`${tag}: no horizontal overflow`, m.overflow <= 0, `${m.overflow}px`);
      check(`${tag}: no text under opacity 0.7`, !m.faint.length, m.faint.join('; '));
      check(`${tag}: no mascot under its minimum`, !m.mascots.length, m.mascots.join('; '));
      check(`${tag}: small labels and quiet lines at least 4.5:1`, !m.contrast.length, m.contrast.join('; '));
      check(`${tag}: no button or chip text clipped`, !m.clipped.length, m.clipped.join('; '));
      check(`${tag}: no script errors`, !errors.length, errors.join('; '));
      await page.close();
    }
  }

  // 2. Reduced motion: end frames, no autoplay, the replay buttons are there.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    for (const p of ['/', '/ki-antwortentwuerfe/', '/diese-seite-gibt-es-nicht/']) {
      const page = await ctx.newPage();
      log('reduced', p);
      await page.goto(base + p, { waitUntil: 'load' });
      await page.evaluate(() => { window.__runs = 0; document.addEventListener('demo:run', () => { window.__runs += 1; }, true); });
      await walk(page);
      await page.waitForTimeout(1500);
      const r = await page.evaluate(() => ({
        frames: [...document.querySelectorAll('[data-demo]')].map((d) => d.dataset.play || 'none'),
        // Card buttons rest while the three cards loop as one row (1100 px and up).
        hidden: [...document.querySelectorAll('.loopctl')].filter((b) => b.hidden || b.hasAttribute('data-wait')).length,
        runs: window.__runs,
      }));
      check(`reduced motion ${p}: every demo in its end frame`, r.frames.every((f) => f === 'end' || f === 'none'), r.frames.join(','));
      check(`reduced motion ${p}: no autoplay`, r.runs === 0, String(r.runs));
      check(`reduced motion ${p}: the buttons are there (as «Nächster Schritt»)`, r.hidden === 0, String(r.hidden));
      if (p === '/ki-antwortentwuerfe/') {
        // Stage 6g: the KI demo keeps its visible stepper; it steps through the frames.
        const btn = page.locator('.kidemo__controls .loopctl');
        await btn.scrollIntoViewIfNeeded();
        const s0 = await page.evaluate(() => document.querySelector('.kidemo').dataset.play);
        await btn.click();
        const a = await page.evaluate(() => document.querySelector('.kidemo').dataset.play);
        const label = await btn.locator('.loopctl__text').textContent();
        check('reduced motion: the KI stepper steps the frames («Nächster Schritt»)', a !== undefined && label === 'Nächster Schritt', `${s0} -> ${a}, ${label}`);
      }
      await page.close();
    }
    await ctx.close();
  }

  log('no js');
  // 3. No JS: the HTML is the end frame.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(base + '/', { waitUntil: 'load' });
    // (no addStyleTag here: it waits for a load event that never comes without JS)
    const r = await page.evaluate(() => ({
      attrs: document.querySelectorAll('[data-play]').length,
      cards: [...document.querySelectorAll('.sv')].filter((o) => o.getBoundingClientRect().height > 60).length,
      days: [...document.querySelectorAll('.ll__stop')].filter((o) => o.getBoundingClientRect().height > 60 && getComputedStyle(o).opacity === '1').length,
      steps: [...document.querySelectorAll('.steps .step')].filter((o) => getComputedStyle(o).opacity === '1').length,
      faq: [...document.querySelectorAll('#faq .faq10__item')].filter((x) => x.getBoundingClientRect().height > 0).length,
      photo: document.querySelector('.hero img').getBoundingClientRect().width > 200,
    }));
    check('no JS: no demo state set', r.attrs === 0, String(r.attrs));
    check('no JS (v10.1): photo, five service cards, six days of the launch line, six steps and seven answers are there', r.photo && r.cards === 5 && r.days === 6 && r.steps === 6 && r.faq === 7, JSON.stringify(r));
    await page.close();
    await ctx.close();
  }

  log('reflow');
  // 4. Reflow: 320 px and 200 % text.
  for (const [w, zoom] of [[320, false], [1280, true]]) {
    for (const p of ['/', '/en/', '/ki-antwortentwuerfe/']) {
      const page = await browser.newPage({ viewport: { width: w, height: 800 } });
      await page.goto(base + p, { waitUntil: 'load' });
      if (zoom) await page.addStyleTag({ content: 'html{font-size:200%!important}' });
      await walk(page);
      await page.addStyleTag({ content: SHOW_ALL });
      await page.waitForTimeout(300);
      const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      check(`${p} ${zoom ? '200 % text' : '320 px'}: no horizontal overflow`, o <= 0, `${o}px`);
      await page.close();
    }
  }

  log('loops');
  // 5. Stage 6c / Design v7 Stage 0: desktop (>= 800 px) runs within 3 s, loops while visible, comes back, pauses;
  // below 800 px (R6 rule, v8.1) NO scene loops: each plays at most once and rests on its end frame.
  const DEMOS = () => [ // v9: one quiet scene on home, the steps
    ['/', '.steps-wrap', 9000],
    ['/ki-antwortentwuerfe/', '.kidemo', 14000],
  ];
  for (const w of [1440]) {
    for (const [path, sel, cycle] of DEMOS(w)) {
      const page = await browser.newPage({ viewport: { width: w, height: 860 } });
      await page.goto(base + path, { waitUntil: 'load' });
      await page.waitForTimeout(600);
      await page.evaluate((x) => { window.__runs = 0; window.__max = 0; document.querySelector(x).addEventListener('demo:run', () => { window.__runs += 1; }); setInterval(() => { window.__max = Math.max(window.__max, [...document.querySelectorAll('[data-demo][data-play="run"]')].filter((d) => !d.parentElement.closest('[data-demo][data-play="run"]')).length); }, 60); }, sel);
      const state = () => page.evaluate((x) => document.querySelector(x).dataset.play, sel);
      const waitRun = async (ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await state() === 'run') return (Date.now() - t0) / 1000; await page.waitForTimeout(100); } return null; };
      await page.evaluate((x) => document.querySelector(x).scrollIntoView({ block: 'center' }), sel);
      const first = await waitRun(3000);
      check(`loop ${path} ${sel} @${w}: runs within 3 s`, first != null, String(first));
      await page.waitForTimeout(cycle);
      const runs = await page.evaluate(() => window.__runs);
      check(`loop ${path} ${sel} @${w}: loops while visible`, runs >= 2, String(runs));
      await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(800);
      await page.evaluate((x) => document.querySelector(x).scrollIntoView({ block: 'center' }), sel);
      const again = await waitRun(3000);
      check(`loop ${path} ${sel} @${w}: runs again after coming back`, again != null, String(again));
      const max = await page.evaluate(() => window.__max);
      check(`loop ${path} ${sel} @${w}: one demo at a time`, max <= 1, String(max));
      // v8.3 (Iva 16.12.2026, Claudia's feedback): a click on the picture does nothing (no pause, no state icon, the
      // normal arrow). Pause: the global toggle (the KI demo: its own button); it stops on its end frame and stays
      // paused, also after a reload.
      const ki = sel === '.kidemo';
      if (!ki) {
        const art = await page.$(`${sel} .steps`);
        const before = await page.evaluate(() => window.__runs);
        await art.click({ position: { x: 6, y: 6 } });
        const cursor = await art.evaluate((e) => getComputedStyle(e).cursor);
        await page.mouse.move(2, 2);
        let after = before;
        for (let t = 0; t < cycle + 4000 && after <= before; t += 200) { await page.waitForTimeout(200); after = await page.evaluate(() => window.__runs); }
        const taps = await page.evaluate(() => ({ marks: document.querySelectorAll('[data-tap]').length, kept: Object.keys(sessionStorage).filter((k) => k.startsWith('demo-paused')).length }));
        check(`loop ${path} ${sel} @${w}: a click on the picture changes nothing, the loop goes on`, after > before && cursor !== 'pointer' && taps.marks === 0 && taps.kept === 0, JSON.stringify({ before, after, cursor, ...taps }));
      }
      const btn = await page.$(ki ? '.kidemo__controls .loopctl' : '.site-header .motion-toggle');
      if (ki) await btn.scrollIntoViewIfNeeded();
      await btn.click();
      await page.mouse.move(2, 2);
      await page.evaluate((x) => document.querySelector(x).scrollIntoView({ block: 'center' }), sel);
      const r0 = await page.evaluate(() => window.__runs);
      await page.waitForTimeout(3500);
      const p1 = { runs: await page.evaluate(() => window.__runs), play: await state(), label: await btn.evaluate((b) => b.querySelector('.loopctl__text, .motion-toggle__text')?.textContent) };
      check(`loop ${path} ${sel} @${w}: ${ki ? 'its button' : 'the global toggle'} pauses it`, p1.runs === r0 && p1.play === 'end' && /abspielen|Play/i.test(p1.label), JSON.stringify(p1));
      await page.reload({ waitUntil: 'load' });
      await page.evaluate((x) => document.querySelector(x).scrollIntoView({ block: 'center' }), sel);
      const still = await waitRun(3000);
      check(`loop ${path} ${sel} @${w}: still paused after a reload`, still == null, String(still));
      await page.evaluate(() => { sessionStorage.clear(); localStorage.clear(); });
      await page.close();
    }
  }
  // Design v7 Stage 0 (R6 rule), v8.1 (Iva 15.12.2026): below 800 px no scene loops; each plays once in view, then its end frame.
  for (const w of [360, 390]) {
    for (const p of ['/', '/ki-antwortentwuerfe/', '/diese-seite-gibt-es-nicht/']) {
      const page = await browser.newPage({ viewport: { width: w, height: 844 } });
      await page.goto(base + p, { waitUntil: 'load' });
      await page.evaluate(() => {
        window.__sceneRuns = [];
        document.addEventListener('demo:run', (e) => {
          if (e.target.dataset.demo !== 'tools') window.__sceneRuns.push(e.target.dataset.demo || e.target.className);
        }, true);
      });
      await walk(page);
      await page.waitForTimeout(2500);
      await walk(page);
      await page.waitForTimeout(8000);
      const ph = await page.evaluate(() => ({
        runs: window.__sceneRuns,
        states: [...document.querySelectorAll('[data-demo]')].filter((d) => d.dataset.demo !== 'tools').map((d) => `${d.dataset.demo || d.className}:${d.dataset.play || 'none'}`),
      }));
      const allEnd = ph.states.every((s) => s.endsWith(':end') || s.endsWith(':none'));
      check(`phone ${p} @${w}: no scene loops below 800 px, each at most once, every scene on end frame`, new Set(ph.runs).size === ph.runs.length && allEnd, JSON.stringify(ph));
      await page.close();
    }
  }
  // The 404 scene (v9: the hero line left home): it plays from CSS on load, then loop; away and back runs again.
  for (const [path, sel] of [['/diese-seite-gibt-es-nicht/', '.nf__scene']]) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base + path, { waitUntil: 'load' });
    await page.waitForTimeout(9000);
    const runs1 = await page.evaluate((x) => document.querySelector(x).dataset.play, sel);
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(700);
    await page.evaluate(() => scrollTo(0, 0));
    let again = null;
    for (let i = 0; i < 30 && again == null; i += 1) { if (await page.evaluate((x) => document.querySelector(x).dataset.play, sel) === 'run') again = i * 0.1; await page.waitForTimeout(100); }
    check(`loop ${path} ${sel}: loops after its first play and runs again after coming back`, runs1 != null && again != null, `${runs1}, ${again}`);
    await page.close();
  }

  log('slider, run-log, faq, quotes, reveals');
  // 6. v9 (Iva 16.12.2026, Claudia's feedback): home is quiet. No strip, no pictures that play, no video; the small
  // figures lie behind the content, never on a text, a button or a photo, and nothing moves them.
  for (const [w, p] of [[390, '/'], [1280, '/'], [1440, '/'], [1536, '/'], [1920, '/'], [1536, '/en/'], [1920, '/en/']]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.goto(base + p, { waitUntil: 'load' });
    await walk(page);
    await page.addStyleTag({ content: SHOW_ALL });
    await page.waitForTimeout(500);
    const r = await page.evaluate(() => {
      const box = (e) => { const b = e.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom, w: b.width, h: b.height }; };
      const figs = [...document.querySelectorAll('.rim__fig, .acc > svg, .acc > .i')].filter((e) => e.getBoundingClientRect().width);
      const nav = box(document.querySelector('.site-header__in'));
      const range = document.createRange();
      const texts = [];
      const tw = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
      while (tw.nextNode()) { if (!tw.currentNode.data.trim() || tw.currentNode.parentElement.closest('.sr-only, details:not([open]) > :not(summary), svg')) continue; range.selectNodeContents(tw.currentNode); for (const c of range.getClientRects()) texts.push({ l: c.left, r: c.right, t: c.top, b: c.bottom }); }
      const solid = [...document.querySelectorAll('main .btn, main input, main textarea, main select, main picture img, main svg.mascot')].filter((e) => e.getBoundingClientRect().width).map(box);
      const hit = (a, b, m) => a.l - m < b.r && a.r + m > b.l && a.t - m < b.b && a.b + m > b.t;
      const bad = [];
      for (const f of figs) {
        const a = box(f);
        if (texts.some((t) => hit(a, t, 4))) bad.push(`text ${Math.round(a.l)},${Math.round(a.t + scrollY)}`);
        if (solid.some((t) => hit(a, t, 8))) bad.push(`button, field or picture ${Math.round(a.l)},${Math.round(a.t + scrollY)}`);
        if (a.t + scrollY < nav.b + 12) bad.push('beside the menu bar');
        if (a.w < 14 || a.w > 48) bad.push(`size ${Math.round(a.w)}`);
        if (getComputedStyle(f).animationName !== 'none' || f.getAnimations().length) bad.push('moves');
      }
      return { n: figs.length, edges: figs.filter((f) => f.matches('.rim__fig')).length, bad: [...new Set(bad)], old: document.querySelectorAll('main video, .marquee, .viz, .fixdemo:not(.sig9), .hf-wrap, main img.rand').length };
    });
    check(`figures ${p} @${w}: few (${r.n}, at the edges ${r.edges}), static, never on a text, a button, a field or a picture`, r.n >= 6 && r.n <= 60 && (w < 1440 ? r.edges === 0 : r.edges >= 16) && r.bad.length === 0, r.bad.slice(0, 8).join('; '));
    check(`home ${p} @${w}: no strip, no playing picture but the counter and the flow (v9.2), no video`, r.old === 0, String(r.old));
    await page.close();
  }
  // Design v7 polish (03.12.2026): Variant B header (pill from y=0, never hides, transparent nav list on desktop),
  // v9: the two quotes stand side by side and level; every card and tile is only as tall as its content (Iva 16.12.2026).
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.waitForTimeout(400);
    const topState = await page.evaluate(() => {
      const h = document.querySelector('.site-header');
      const hi = h.querySelector('.site-header__in');
      const list = h.querySelector('.site-nav__list');
      return {
        navBg: getComputedStyle(list).backgroundColor,
        pillRadius: parseFloat(getComputedStyle(hi).borderRadius),
        hidden: h.classList.contains('is-hidden'),
        transform: getComputedStyle(h).transform,
      };
    });
    await page.evaluate(() => scrollTo(0, 600));
    await page.waitForTimeout(350);
    const midState = await page.evaluate(() => {
      const h = document.querySelector('.site-header');
      const hi = h.querySelector('.site-header__in');
      return {
        scrolled: h.classList.contains('is-scrolled'),
        hidden: h.classList.contains('is-hidden'),
        transform: getComputedStyle(h).transform,
        top: Math.round(hi.getBoundingClientRect().top),
      };
    });
    check('header (Variant B) @1440: pill from y=0, transparent nav list, never hides on scroll',
      topState.navBg === 'rgba(0, 0, 0, 0)' && topState.pillRadius > 20 && !topState.hidden && topState.transform === 'none'
      && midState.scrolled && !midState.hidden && midState.transform === 'none' && midState.top >= 8 && midState.top <= 24,
      JSON.stringify({ topState, midState }));
    await page.evaluate(() => document.getElementById('references').scrollIntoView({ block: 'start' }));
    await page.waitForTimeout(400);
    const refAlign = await page.evaluate(() => {
      const b = [...document.querySelectorAll('.voices > .voice')].map((c) => c.getBoundingClientRect());
      const slack = [...document.querySelectorAll('.voice, .sv, .steps .step, .faq10__item')].map((c) => {
        const inner = [...c.querySelectorAll('*')].filter((e) => !e.closest('.sr-only, .voice__corner') && (!e.children.length || [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) && e.getBoundingClientRect().height);
        const gaps = inner.map((e) => e.getBoundingClientRect()).sort((x, y) => x.top - y.top);
        let y = c.getBoundingClientRect().top; let max = 0;
        for (const g of gaps) { max = Math.max(max, g.top - y); y = Math.max(y, g.bottom); }
        return Math.round(Math.max(max, c.getBoundingClientRect().bottom - y));
      });
      return { n: b.length, top: Math.abs(b[0].top - b[1].top), apart: b[1].left - b[0].right, slack };
    });
    check('quotes @1440: two cards side by side and level; no card or tile on home has an empty stretch over 64 px', refAlign.n === 2 && refAlign.top <= 2 && refAlign.apart >= 12 && Math.max(...refAlign.slack) <= 64, JSON.stringify(refAlign));
    await page.close();
  }
  // v10.1: no row of tiles any more; the sample report stands in the card of the rehearsal, inside the viewport.
  for (const w of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width: w, height: w < 600 ? 844 : 900 } });
    const files = [];
    page.on('request', (r) => { if (/runlog\.js/.test(r.url())) files.push(r.url()); });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.evaluate(() => document.querySelector('.sv__report').scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(1200);
    const r = await page.evaluate(() => {
      const t = document.querySelector('.sv--check .sv__report');
      const box = t.getBoundingClientRect();
      return { href: (t.closest('a') ?? t.querySelector('a')).getAttribute('href'), visible: box.height > 0 && getComputedStyle(t).visibility === 'visible', inside: box.right <= innerWidth + 1, old: !!document.querySelector('.tiles, .vtabs, .rl') };
    });
    check(`sample report @${w}: a link in the rehearsal card, inside the viewport`, r.visible && r.inside && !r.old && r.href === '/musterbericht/technik-check/', JSON.stringify(r));
    check(`home @${w}: runlog.js is not loaded`, files.length === 0, files.join(' '));
    await page.close();
  }
  // Reduced motion: the tool page shows its run-log at rest (nothing plays) and the switches work.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto(base + '/werkzeuge/ein-kauf/', { waitUntil: 'load' });
    await page.waitForFunction(() => document.documentElement.classList.contains('ek-ready'), null, { timeout: 8000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const r = await page.evaluate(() => ({ running: document.querySelector('.rl').getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length, pressed: document.querySelectorAll('.ek-switch[aria-pressed="true"]').length }));
    await page.click('.ek-switch[data-step="zahlung"]');
    const after = await page.evaluate(() => [...document.querySelectorAll('.ek-switch[aria-pressed="true"]')].map((b) => b.dataset.step).join());
    check('run-log (tool page), reduced motion: nothing plays, one step off, a switch moves it', r.running === 0 && r.pressed === 1 && after === 'zahlung', JSON.stringify({ ...r, after }));
    await ctx.close();
  }
  // FAQ (v10.1): seven questions; on wide windows every answer is open on its card, on phones the first; no mascot speech.
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.locator('#faq').scrollIntoViewIfNeeded();
    const r = await page.evaluate(() => ({
      items: document.querySelectorAll('#faq .faq10__item').length,
      shown: [...document.querySelectorAll('#faq .faq10__a')].filter((x) => x.checkVisibility() && x.textContent.trim().length > 20).length,
      mascots: document.querySelectorAll('#faq .faq10__item .mascot, #faq .faq__chat').length,
    }));
    check('FAQ (v10.1): seven questions with the answer in the open, no mascot speech', r.items === 7 && r.shown === 7 && r.mascots === 0, JSON.stringify(r));
    const listFits = await page.evaluate(() => { const l = document.querySelector('.faq10'); return l.scrollHeight <= l.clientHeight + 1 && getComputedStyle(l).overflowY !== 'auto'; });
    check('FAQ: every question visible (no inner scroll box)', listFits, String(listFits));
    await page.close();
  }
  // Reveals (Stage 6e): jump to the bottom, then up step by step: every [data-enter] is visible.
  for (const w of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width: w, height: 860 } });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(800);
    const H = await page.evaluate(() => document.body.scrollHeight);
    for (let yy = H; yy > 0; yy -= 700) { await page.evaluate((v) => scrollTo(0, v), yy); await page.waitForTimeout(250); }
    await page.addStyleTag({ content: SHOW_ALL });
    await page.waitForTimeout(900);
    const hidden = await page.evaluate(() => [...document.querySelectorAll('[data-enter], [data-enter="stagger"] > *')].filter((el) => {
      let o = 1;
      for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= Number(getComputedStyle(e).opacity);
      const lines = [...el.querySelectorAll('[class*="line"]')].filter((l) => l.parentElement?.style.overflow === 'clip' || getComputedStyle(l.parentElement).overflow === 'clip');
      const pushed = lines.some((l) => l.getBoundingClientRect().top - l.parentElement.getBoundingClientRect().top > 2);
      return o < 0.99 || pushed;
    }).map((el) => el.id || el.className || el.tagName));
    check(`reveals @${w}: nothing stays hidden after a jump to the bottom and back up`, hidden.length === 0, hidden.join(', '));
    await page.close();
  }
  log('contact form');
  // 7. Kontaktformular 30.10.2026 (Make hook mocked): validation, honeypot, exact payload, success,
  // error and timeout, keyboard only, 390 and 1440 px, DE and EN, reduced motion, no other requests.
  const KEYS = ['consent', 'elapsed_ms', 'email', 'gefunden', 'lang', 'name', 'page', 'plattform', 'problem', 'quelle', 'start', 'termin', 'text', 'was', 'website'];
  const formPage = async ({ width = 1440, lang = '', mode = 'ok', reduced = false } = {}) => {
    const ctx = await browser.newContext({ viewport: { width, height: 860 }, reducedMotion: reduced ? 'reduce' : 'no-preference' });
    const page = await ctx.newPage();
    const posts = [];
    const foreign = [];
    page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== new URL(base).origin && !/hook\.eu1\.make\.com/.test(u.host)) foreign.push(r.url()); });
    await page.route('https://hook.eu1.make.com/**', async (route) => {
      const req = route.request();
      if (req.method() === 'POST') posts.push({ body: JSON.parse(req.postData()), type: req.headers()['content-type'] });
      const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type' };
      // 0.5 s like a real server, so «Wird gesendet…» can be read before the answer (an instant 500 raced it).
      if (mode === 'fail') { await new Promise((r) => setTimeout(r, 500)); return route.fulfill({ status: 500, body: 'error', headers }); }
      if (mode === 'slow') { await new Promise((r) => setTimeout(r, 11500)); return route.fulfill({ status: 200, body: 'Accepted', headers }).catch(() => {}); }
      return route.fulfill({ status: 200, body: 'Accepted', headers });
    });
    await page.goto(`${base}/${lang}`, { waitUntil: 'load' });
    await page.evaluate(() => document.getElementById('contact').scrollIntoView());
    await page.waitForFunction(() => !document.querySelector('.contact__copy').hidden, null, { timeout: 15000 });
    await page.evaluate(() => document.querySelector('.contact__form').scrollIntoView({ block: 'start' }));
    return { ctx, page, posts, foreign };
  };
  const fillForm = async (page) => {
    await page.fill('#cf-name', 'Anna Test');
    await page.fill('#cf-email', 'anna@example.com');
    await page.fill('#cf-text', 'Bitte um Rückruf');
  };
  for (const [width, lang] of [[1440, ''], [390, 'en/']]) {
    const tag = `contact form ${lang ? 'EN' : 'DE'} @${width}`;
    const { ctx, page, posts, foreign } = await formPage({ width, lang });
    // Empty: three messages, linked to their fields, focus on the first; nothing is sent.
    await page.click('.contact__send');
    const v = await page.evaluate(() => [...document.querySelectorAll('[aria-invalid="true"]')].map((el) => ({ id: el.id, msg: document.getElementById(el.getAttribute('aria-describedby').split(' ').at(-1))?.textContent || '' })).concat({ focus: document.activeElement.className, links: document.querySelectorAll('.contact__errsum a').length }));
    check(`${tag}: empty submit marks name, e-mail and «Was hakt?» (aria-invalid + message), an error summary with three links takes the focus, nothing sent`, v.length === 4 && v.slice(0, 3).every((x) => x.msg.length > 5) && v[3].focus === 'contact__errsum' && v[3].links === 3 && posts.length === 0, JSON.stringify(v));
    await page.click('.contact__errsum a');
    const jumped = await page.evaluate(() => document.activeElement.id);
    check(`${tag}: a link in the summary moves the focus to its field`, jumped === 'cf-name', jumped);
    await page.fill('#cf-name', 'Anna');
    await page.fill('#cf-email', 'anna@beispiel');
    await page.fill('#cf-text', 'Bitte um Rückruf');
    // v8.2: only what was chosen goes; «Mehr Details» opened, two of the four lists left alone.
    await page.click('.cf-more__sum');
    await page.selectOption('#brief-what', { index: 1 });
    await page.selectOption('#brief-via', { label: 'Leadpages' });
    await page.click('.contact__send');
    const bad = await page.evaluate(() => document.querySelector('#cf-email').getAttribute('aria-invalid') === 'true' && !document.querySelector('#cf-email-err').hidden);
    check(`${tag}: an incomplete e-mail address blocks sending`, bad && posts.length === 0, String(bad));
    // The honeypot: off-screen, not in the tab order, hidden from screen readers.
    const hp = await page.evaluate(() => { const i = document.getElementById('cf-website'); const r = i.getBoundingClientRect(); return { tab: i.tabIndex, ac: i.getAttribute('autocomplete'), aria: i.getAttribute('aria-hidden'), off: r.right <= 0 || r.bottom <= 0 }; });
    check(`${tag}: honeypot off-screen, tabindex -1, autocomplete off, aria-hidden`, hp.tab === -1 && hp.ac === 'off' && hp.aria === 'true' && hp.off, JSON.stringify(hp));
    await page.fill('#cf-email', 'anna@example.com');
    await page.click('.contact__send');
    await page.waitForSelector('.contact__done:not([hidden])', { timeout: 5000 }).catch(() => {});
    const done = await page.evaluate(() => { const d = document.querySelector('.contact__done'); const m = d.querySelector('svg.mascot'); return { shown: !d.hidden, focus: document.activeElement === d, role: d.getAttribute('role'), text: d.textContent.trim(), form: document.querySelector('.contact__form').hidden, mascot: m ? m.getBoundingClientRect().width : 0 }; });
    check(`${tag}: success replaces the form with Live (at least 56 px) and the thank-you, focus on it (role=status)`, done.shown && done.focus && done.role === 'status' && done.form && done.mascot >= 55.5 && /Anna/.test(done.text), JSON.stringify(done));
    const p = posts[0]?.body || {};
    check(`${tag}: one POST, JSON, exactly the agreed fields`, posts.length === 1 && /application\/json/.test(posts[0].type) && JSON.stringify(Object.keys(p).sort()) === JSON.stringify(KEYS), JSON.stringify(Object.keys(p)));
    check(`${tag}: payload values (consent true, honeypot empty, lang, page, elapsed_ms, the sentence values)`, p.consent === true && p.website === '' && p.lang === (lang ? 'en' : 'de') && String(p.page).startsWith(base) && Number.isFinite(p.elapsed_ms) && p.elapsed_ms > 0 && p.was === (lang ? 'an online course' : 'einen Online-Kurs') && p.plattform === 'Leadpages' && p.problem === '' && p.start === '' && p.name === 'Anna', JSON.stringify(p));
    check(`${tag}: no other third-party request`, foreign.length === 0, foreign.join(' '));
    await ctx.close();
  }
  // R4: keyboard only: name, e-mail, «Was hakt?», «Mehr Details», the privacy link, then the button (never the honeypot); Enter sends.
  {
    const { ctx, page, posts } = await formPage();
    await page.focus('#cf-name');
    const order = [];
    for (let i = 0; i < 6; i += 1) { await page.keyboard.press('Tab'); order.push(await page.evaluate(() => document.activeElement.id || document.activeElement.className)); }
    // v8 Phase 3 (Sichtprüfung 14): single honest privacy/info line sits right below submit, so keyboard order is send then privacy link.
    check('contact form: keyboard order name, e-mail, «Was hakt?», «Mehr Details», send, privacy link; never the honeypot (v8)', order.slice(0, 5).join() === 'cf-email,cf-text,cf-more__sum,btn btn--primary contact__send,contact__privacy' && !order.includes('cf-website'), order.join(' > '));
    await page.focus('#cf-name');
    await page.keyboard.type('Kim Tastatur');
    await page.keyboard.press('Tab');
    await page.keyboard.type('kim@example.com');
    await page.keyboard.press('Tab');
    await page.keyboard.type('Die Zahlung hakt.');
    await page.focus('#cf-email');
    await page.keyboard.press('Enter');
    await page.waitForSelector('.contact__done:not([hidden])', { timeout: 5000 }).catch(() => {});
    const focused = await page.evaluate(() => document.activeElement.classList.contains('contact__done'));
    check('contact form: keyboard only, Enter sends and the panel takes the focus', posts.length === 1 && focused, `${posts.length} ${focused}`);
    await ctx.close();
  }
  // Error (HTTP 500) and timeout (10 s): the form stays filled, the message and the mail fallback appear.
  for (const mode of ['fail', 'slow']) {
    const { ctx, page } = await formPage({ width: mode === 'fail' ? 390 : 1440, mode });
    await fillForm(page);
    await page.click('.contact__send');
    const sending = await page.evaluate(() => { const b = document.querySelector('.contact__send'); return b.disabled && /gesendet/.test(b.textContent); });
    await page.waitForSelector('.contact__failed:not([hidden])', { timeout: 13000 }).catch(() => {});
    const e = await page.evaluate(() => ({
      shown: !document.querySelector('.contact__failed').hidden,
      focus: document.activeElement.classList.contains('contact__failed'),
      name: document.querySelector('#cf-name').value,
      text: document.querySelector('#cf-text').value,
      mailto: /body=/.test(document.querySelector('.brief__open').href) && getComputedStyle(document.querySelector('.brief__open')).display !== 'none',
      copy: !document.querySelector('.contact__copy').hidden && getComputedStyle(document.querySelector('.contact__copy')).display !== 'none',
      fallback: getComputedStyle(document.querySelector('.contact__fallback')).display !== 'none',
      button: !document.querySelector('.contact__send').disabled && document.querySelector('.contact__send').textContent === 'Anfrage senden',
      success: !document.querySelector('.contact__done').hidden,
    }));
    check(`contact form ${mode === 'fail' ? 'HTTP 500' : 'timeout 10 s'}: «Wird gesendet…» while sending; then the message with «E-Mail öffnen» (prefilled), «Text kopieren» and the fallback line; the form stays filled`, sending && e.shown && e.focus && e.name === 'Anna Test' && e.text === 'Bitte um Rückruf' && e.mailto && e.copy && e.fallback && e.button && !e.success, JSON.stringify({ sending, ...e }));
    await ctx.close();
  }
  // Before any error the mail fallback stays out of sight; reduced motion: the panel still comes, without animation.
  {
    const { ctx, page, posts } = await formPage({ reduced: true });
    const quiet = await page.evaluate(() => getComputedStyle(document.querySelector('.contact__alt')).display === 'none');
    check('contact form: «E-Mail öffnen» and «Öffnet sich nichts?» only in the error state', quiet, String(quiet));
    await fillForm(page);
    await page.click('.contact__send');
    await page.waitForSelector('.contact__done:not([hidden])', { timeout: 5000 }).catch(() => {});
    const anim = await page.evaluate(() => getComputedStyle(document.querySelector('.contact__done')).animationName);
    check('contact form, reduced motion: sent, the panel shows without animation', posts.length === 1 && anim === 'none', anim);
    await ctx.close();
  }
  // No JS: the form fields stay hidden, «E-Mail öffnen» is the way.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(base + '/', { waitUntil: 'load' });
    const r = await page.evaluate(() => ({ fields: getComputedStyle(document.querySelector('.contact__fields')).display, send: getComputedStyle(document.querySelector('.contact__submit')).display, open: getComputedStyle(document.querySelector('.brief__open')).display }));
    check('contact form, no JS: the form is there (it posts natively) and «E-Mail öffnen» too', r.fields !== 'none' && r.send !== 'none' && r.open !== 'none', JSON.stringify(r));
    await ctx.close();
  }
  // Stage 6f: after each round at least 2.5 s on the end frame; every picture of a chain runs each round (desktop >= 800 px).
  for (const [w, sel, parts] of [[1440, '.steps-wrap', null]]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.evaluate((x) => document.querySelector(x).scrollIntoView({ block: 'center' }), sel);
    await page.waitForTimeout(1500);
    const m = await page.evaluate(async ({ sel, parts }) => {
      const root = document.querySelector(sel);
      const els = parts ? [...root.querySelectorAll(parts)] : [];
      const runs = els.map(() => 0); const was = els.map(() => false);
      let endAt = null; const rests = []; let last = root.dataset.play;
      const t0 = performance.now();
      while (performance.now() - t0 < 20000) {
        const now = performance.now();
        const p = root.dataset.play;
        if (p !== last) { if (p === 'end') endAt = now; if (last === 'end' && endAt != null && p !== 'end') rests.push(Math.round(now - endAt)); last = p; }
        els.forEach((el, i) => { const r = el.dataset.play === 'run'; if (r && !was[i]) runs[i] += 1; was[i] = r; });
        await new Promise((r) => setTimeout(r, 40));
      }
      return { rests, runs };
    }, { sel, parts });
    check(`rest ${sel} @${w}: at least 2.5 s on the end frame after each round; every picture runs each round`, m.rests.length >= 1 && m.rests.every((x) => x >= 2400) && m.runs.every((x) => x >= 1), JSON.stringify(m));
    await page.close();
  }
  // ?paket=check#contact: the package chosen, the form in view, the focus on the name (DE desktop, EN phone).
  for (const [w, lang] of [[1440, ''], [390, 'en/']]) {
    const page = await browser.newPage({ viewport: { width: w, height: 860 } });
    await page.goto(`${base}/${lang}?paket=check#contact`, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__cfReady === true, null, { timeout: 10000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const r = await page.evaluate(() => { const n = document.querySelector('#cf-name').getBoundingClientRect(); return { paket: document.querySelector('#cf-paket').value, focus: document.activeElement.id, inView: n.top >= 0 && n.bottom <= innerHeight, nojs: !!document.querySelector('input[name="nojs"]') }; });
    check(`?paket=check @${w}: package preselected, name focused and in view, nojs removed`, r.paket === 'check' && r.focus === 'cf-name' && r.inView && !r.nojs, JSON.stringify(r));
    await page.close();
  }
  // The inline guard: with JS on but before contact.js, a click on «Anfrage senden» does not navigate.
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.route('**/assets/js/contact.js*', () => new Promise(() => {}));
    let navs = 0;
    page.on('framenavigated', (fr) => { if (fr === page.mainFrame()) navs += 1; });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.evaluate(() => document.getElementById('contact').scrollIntoView());
    await page.fill('#cf-name', 'A');
    await page.fill('#cf-email', 'a@example.com');
    await page.fill('#cf-text', 'Kurz.');
    await page.click('.contact__send');
    await page.waitForTimeout(1200);
    check('contact form: a click before contact.js has loaded does not navigate (no 405)', navs === 1 && page.url().startsWith(base), `${navs} ${page.url()}`);
    await page.close();
  }
  // Without JS: the form posts natively to the hook (nojs=1) and lands on /danke/.
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    const posted = [];
    await page.route('https://hook.eu1.make.com/**', (route) => { posted.push(route.request().postData()); return route.fulfill({ status: 302, headers: { location: `${base}/danke/` } }); });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.fill('#cf-name', 'Ohne JS');
    await page.fill('#cf-email', 'nojs@example.com');
    await page.fill('#cf-text', 'Ohne JS gesendet.');
    await Promise.all([page.waitForURL('**/danke/', { timeout: 8000 }).catch(() => {}), page.click('.contact__send')]);
    const body = posted[0] || '';
    check('contact form, no JS: native post with nojs=1, lang, page, the payload names, consent=true; lands on /danke/', /nojs=1/.test(body) && /lang=de/.test(body) && /was=/.test(body) && /plattform=/.test(body) && /consent=true/.test(body) && page.url().endsWith('/danke/'), `${body.slice(0, 160)} -> ${page.url()}`);
    await ctx.close();
  }
  // The global pause: everything stops on its end frame, it is remembered, and it comes back.
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.evaluate(() => { try { localStorage.removeItem('motion-paused'); } catch {} });
    await page.evaluate(() => document.querySelector('.motion-toggle').scrollIntoView({ block: 'center' }));
    await page.waitForFunction(() => !document.querySelector('.motion-toggle').hidden);
    await page.click('.motion-toggle');
    await page.evaluate(() => { window.__r = 0; document.addEventListener('demo:run', () => { window.__r += 1; }, true); document.querySelector('.steps-wrap').scrollIntoView({ block: 'center' }); });
    await page.waitForTimeout(4000);
    const p1 = await page.evaluate(() => ({ runs: window.__r, running: document.querySelectorAll('[data-play="run"]').length, stored: localStorage.getItem('motion-paused'), label: document.querySelector('.motion-toggle').textContent }));
    await page.reload({ waitUntil: 'load' });
    await page.evaluate(() => { window.__r = 0; document.addEventListener('demo:run', () => { window.__r += 1; }, true); document.querySelector('.steps-wrap').scrollIntoView({ block: 'center' }); });
    await page.waitForTimeout(3500);
    const p2 = await page.evaluate(() => window.__r);
    check('global «Bewegung pausieren»: no demo runs, remembered after a reload', p1.runs === 0 && p1.running === 0 && p1.stored === '1' && /abspielen/i.test(p1.label) && p2 === 0, JSON.stringify({ ...p1, p2 }));
    await page.evaluate(() => document.querySelector('.motion-toggle').click());
    await page.evaluate(() => document.querySelector('.steps-wrap').scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(3500);
    const p3 = await page.evaluate(() => window.__r);
    check('global pause off again: demos run again', p3 >= 1, String(p3));
    await page.evaluate(() => { try { localStorage.removeItem('motion-paused'); } catch {} });
    await page.close();
  }
  // Nothing shifts when the pause buttons appear (phone, first screen and while the modules load).
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.evaluate(() => { window.__cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
    await page.waitForTimeout(5000);
    const r = await page.evaluate(() => ({ cls: window.__cls, gone: [...document.querySelectorAll('.loopctl')].filter((b) => b.hidden).length }));
    check('phone: CLS under 0.05 on the first screen, no pause button that pops in', r.cls < 0.05 && r.gone === 0, JSON.stringify(r));
    await page.close();
  }
  // Stage 6g: no button sits on top of other content; only the global toggle (and the two demo rows).
  for (const [w, p] of [[1440, '/'], [390, '/'], [1440, '/en/'], [390, '/en/'], [390, '/ki-antwortentwuerfe/']]) {
    const page = await browser.newPage({ viewport: { width: w, height: 860 } });
    await page.goto(base + p, { waitUntil: 'load' });
    await walk(page);
    await page.addStyleTag({ content: SHOW_ALL });
    await page.waitForTimeout(2500);
    const r = await page.evaluate(() => {
      const vis = (el) => { const b = el.getBoundingClientRect(); if (!b.width || !b.height) return false; if (el.checkVisibility && !el.checkVisibility({ checkVisibilityCSS: true })) return false; return !el.closest('[hidden], template, .sr-only, .hp, details:not([open]) > :not(summary)'); };
      const controls = [...document.querySelectorAll('button, a.btn, [role="button"]')].filter(vis);
      const leaves = [...document.querySelectorAll('body *')].filter((el) => vis(el) && (el.matches('img, svg, input, select, textarea') || [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) && !el.closest('svg *'));
      const hits = [];
      for (const c of controls) {
        const a = c.getBoundingClientRect();
        for (const l of leaves) {
          if (c.contains(l) || l.contains(c) || l.closest('button, a, [role="button"]') === c) continue;
          // A transparent hit area on its own picture (a node of the hero line, a mascot, the play
          // button on the poster) is the picture's control, not something on top of other content.
          if (l.matches('img, svg') && (c.closest('.hf-wrap') || c.parentElement.closest('.mascot-spot, .vid__frame') || c.parentElement).contains(l) && (l.closest('[aria-hidden="true"]') || l.closest('.vid__poster'))) continue;
          if (getComputedStyle(l).position === 'fixed' || l.closest('.site-header') !== c.closest('.site-header')) continue;
          const b = l.getBoundingClientRect();
          const x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
          const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (x > 2 && y > 2) hits.push(`${c.className || c.tagName} / ${l.className?.baseVal ?? l.className ?? l.tagName} «${(l.textContent || '').trim().slice(0, 20)}»`);
        }
      }
      const pauses = [...document.querySelectorAll('.loopctl, .motion-toggle, .rl__pause')].filter(vis).map((b) => b.className.split(' ')[0]);
      return { hits: [...new Set(hits)].slice(0, 8), pauses };
    });
    check(`${p} @${w}: no button rectangle on top of other content`, r.hits.length === 0, r.hits.join('; '));
    const expectedToggles = w < 800 ? 1 : 2;
    const allowed = p === '/ki-antwortentwuerfe/' ? expectedToggles + 1 : expectedToggles;
    check(`${p} @${w}: pause controls: the global toggle (header/menu, footer) and the demo rows only`, r.pauses.length <= allowed && r.pauses.filter((x) => x === 'motion-toggle').length === expectedToggles, r.pauses.join(','));
    await page.close();
  }
  // Stage 6g: the video when the phone turns (Android emulation): a source and a poster, the play state
  // kept, the landscape frame fits the screen; before the first play the poster switches by itself.
  for (const playing of [true, false]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36' });
    const page = await ctx.newPage();
    await page.goto(base + '/launch-technik/', { waitUntil: 'load' });
    await page.evaluate(() => document.querySelector('.vid').scrollIntoView({ block: 'center' }));
    await page.waitForFunction(() => !document.querySelector('.vid__play').hidden, null, { timeout: 15000 });
    await page.tap('.vid__play');
    await page.waitForTimeout(2000);
    if (!playing) await page.evaluate(() => document.querySelector('.vid__v').pause());
    const st = () => page.evaluate(() => { const v = document.querySelector('.vid__v'); const fr = document.querySelector('.vid__frame').getBoundingClientRect(); return { src: (v.getAttribute('src') || '').split('/').pop(), poster: (v.poster || '').split('/').pop(), paused: v.paused, controls: v.controls, overlay: !document.querySelector('.vid__play').hidden, fits: fr.height <= innerHeight && fr.width <= innerWidth }; });
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForTimeout(1500);
    const l = await st();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(1500);
    const p2 = await st();
    check(`video, phone turned (${playing ? 'playing' : 'paused'}): 16:9 file and poster in landscape, 9:16 back upright, play state kept, frame fits, one set of controls`,
      l.src === 'anmeldung-16x9.mp4' && /16x9/.test(l.poster) && p2.src === 'anmeldung-9x16.mp4' && /9x16/.test(p2.poster) && l.paused === !playing && p2.paused === !playing && l.fits && l.controls && !l.overlay, JSON.stringify({ l, p2 }));
    await ctx.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    await page.goto(base + '/launch-technik/', { waitUntil: 'load' });
    await page.evaluate(() => document.querySelector('.vid').scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => { const fr = document.querySelector('.vid__frame').getBoundingClientRect(); return { h: Math.round(fr.height), vh: innerHeight, poster: document.querySelector('.vid__poster img').currentSrc.split('/').pop() }; });
    check('video, phone in landscape before playing: the 16:9 poster, the frame fits the screen height', r.h <= r.vh && /16x9/.test(r.poster), JSON.stringify(r));
    await ctx.close();
  }
  // Stage 6g / R7: every mascot group reacts silently to a click and to Enter (no speech bubble), on home, 404 and /danke/.
  for (const p of ['/', '/en/', '/diese-seite-gibt-es-nicht/', '/danke/']) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base + p, { waitUntil: 'load' });
    await walk(page);
    await page.addStyleTag({ content: SHOW_ALL });
    await page.waitForTimeout(800);
    const groups = await page.$$('[data-poke]');
    let ok = 0; let total = 0; let keyOk = null; let bubbles = 0;
    for (const g of groups) {
      if (!(await g.isVisible())) continue;
      total += 1;
      await g.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await page.waitForTimeout(120);
      await g.click({ force: true });
      await page.waitForTimeout(200);
      const r = await g.evaluate((el) => ({
        moving: [...el.querySelectorAll('svg.mascot')].some((s) => s.dataset.jumping === 'true' || s.dataset.emo !== s.dataset.base),
        b: document.querySelectorAll('.mbubble').length,
      }));
      if (r.moving && r.b === 0) ok += 1;
      bubbles += r.b;
      if (keyOk == null && await g.evaluate((el) => el.getAttribute('role') === 'button')) {
        await page.waitForTimeout(1700);
        await g.focus();
        await page.keyboard.press('Enter');
        await page.waitForTimeout(200);
        const kr = await g.evaluate((el) => ({
          moving: [...el.querySelectorAll('svg.mascot')].some((s) => s.dataset.jumping === 'true' || s.dataset.emo !== s.dataset.base),
          b: document.querySelectorAll('.mbubble').length,
        }));
        keyOk = kr.moving && kr.b === 0;
        bubbles += kr.b;
      }
    }
    const loose = await page.evaluate(() => [...document.querySelectorAll('svg.mascot')].filter((s) => s.getBoundingClientRect().width && !s.closest('[data-poke], .mascot-spot, [hidden], template') && !s.classList.contains('faq__logik')).length);
    check(`mascots ${p}: every group reacts silently to click and Enter, zero bubbles, no mascot left out`, total > 0 && ok === total && keyOk === true && bubbles === 0 && loose === 0, `${ok}/${total}, Enter ${keyOk}, bubbles ${bubbles}, loose ${loose}`);
    await page.close();
  }
  // Stage 6h: the QR code in a letter: ?quelle=brief-nov#contact brings the form into view, fills
  // quelle, preselects «Brief per Post»; both go in the payload. A wrong value is ignored.
  for (const w of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width: w, height: 844 } });
    const posts = [];
    await page.route('https://hook.eu1.make.com/**', (r) => { if (r.request().method() === 'POST') posts.push(JSON.parse(r.request().postData())); return r.fulfill({ status: 200, body: 'Accepted', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type' } }); });
    await page.goto(base + '/?quelle=brief-nov#contact', { waitUntil: 'load' });
    await page.waitForFunction(() => window.__cfReady === true, null, { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(800);
    const r = await page.evaluate(() => { const fm = document.getElementById('contact-form'); const b = fm.getBoundingClientRect(); return { quelle: fm.elements.quelle.value, gefunden: fm.elements.gefunden.value, inView: b.top < innerHeight && b.bottom > 0 }; });
    await page.fill('#cf-name', 'Anna Test');
    await page.fill('#cf-email', 'anna@example.com');
    await page.fill('#cf-text', 'Bitte um Rückruf');
    await page.click('.contact__send');
    await page.waitForSelector('.contact__done:not([hidden])', { timeout: 5000 }).catch(() => {});
    const p = posts[0] || {};
    check(`?quelle=brief-nov#contact @${w}: the form in view, quelle filled, «Brief per Post» chosen, both in the payload`, r.inView && r.quelle === 'brief-nov' && r.gefunden === 'Brief per Post' && p.quelle === 'brief-nov' && p.gefunden === 'Brief per Post', JSON.stringify({ ...r, sent: { quelle: p.quelle, gefunden: p.gefunden } }));
    await page.close();
  }
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base + '/?quelle=' + encodeURIComponent('<b>Brief Nov</b>'), { waitUntil: 'load' });
    const q = await page.evaluate(() => document.getElementById('contact-form').elements.quelle.value);
    check('?quelle= with other characters is ignored', q === '', JSON.stringify(q));
    await page.close();
  }
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const page = await ctx.newPage();
    const posted = [];
    await page.route('https://hook.eu1.make.com/**', (r) => { posted.push(r.request().postData()); return r.fulfill({ status: 302, headers: { location: `${base}/danke/` } }); });
    await page.goto(base + '/?quelle=brief-nov', { waitUntil: 'load' });
    await page.fill('#cf-name', 'Ohne JS');
    await page.fill('#cf-email', 'nojs@example.com');
    await page.fill('#cf-text', 'Ohne JS gesendet.');
    await page.click('.cf-more__sum');
    await page.selectOption('#cf-gefunden', { label: 'LinkedIn' });
    await Promise.all([page.waitForURL('**/danke/', { timeout: 8000 }).catch(() => {}), page.click('.contact__send')]);
    const body = posted[0] || '';
    check('contact form, no JS: gefunden goes with the native post, quelle stays empty without JS', /gefunden=LinkedIn/.test(body) && /(^|&)quelle=(&|$)/.test(body), body.slice(0, 200));
    await ctx.close();
  }
  // Stage 6i: scrolling slowly and fast through the whole home page, up and down, with the loops
  // running at the steps: no layout shift after the first paint.
  for (const w of [1440, 390]) {
    const page = await browser.newPage({ viewport: { width: w, height: w < 600 ? 844 : 900 } });
    await page.addInitScript(() => {
      window.__shifts = [];
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__shifts.push({ v: e.value, src: (e.sources || []).map((x) => x.node?.className || x.node?.nodeName || '?').join(' | ') }); }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(base + '/', { waitUntil: 'load' });
    await page.waitForTimeout(1500);
    const H = await page.evaluate(() => document.body.scrollHeight);
    const at = await page.evaluate(() => ['services', 'process'].map((id) => document.getElementById(id).getBoundingClientRect().top + scrollY));
    const wheel = async (to, step, ms) => { let y = await page.evaluate(() => scrollY); const dir = Math.sign(to - y); while ((to - y) * dir > 0) { await page.mouse.wheel(0, dir * step); await page.waitForTimeout(ms); y += dir * step; } };
    await page.mouse.move(w / 2, 400);
    for (let r = 0; r < 3; r += 1) {
      await wheel(at[0], 120, 40); await page.waitForTimeout(4000);
      await wheel(at[1] + 200, 60, 50); await page.waitForTimeout(4000);
      await wheel(at[0] - 300, 60, 50);
    }
    await wheel(H, 120, 30); await wheel(0, 400, 25); await wheel(H, 400, 25); await wheel(0, 120, 30);
    await page.waitForTimeout(800);
    const sh = await page.evaluate(() => window.__shifts);
    const total = sh.reduce((a, x) => a + x.v, 0);
    check(`scroll @${w}: slow and fast, up and down, loops running: CLS 0, no single shift > 0.001`, total < 0.001 && sh.every((x) => x.v <= 0.001), JSON.stringify({ total: total.toFixed(4), shifts: sh.slice(0, 6) }));
    await page.close();
  }
  // Stage 6i: opening and closing «Text des Videos» moves nothing above it.
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base + '/launch-technik/', { waitUntil: 'load' });
    await page.waitForTimeout(1500);
    await page.evaluate(() => { const s = document.querySelector('.vid__text > summary'); scrollTo(0, s.getBoundingClientRect().top + scrollY - 500); });
    await page.waitForTimeout(500);
    const pos = () => page.evaluate(() => [scrollY, Math.round(document.querySelector('.vid').getBoundingClientRect().top), Math.round(document.querySelector('.vid__text > summary').getBoundingClientRect().top)]);
    const a = await pos();
    await page.click('.vid__text > summary'); await page.waitForTimeout(400);
    const b = await pos();
    await page.click('.vid__text > summary'); await page.waitForTimeout(400);
    const c = await pos();
    check('video: opening and closing the transcript moves nothing above it', JSON.stringify(a) === JSON.stringify(b) && JSON.stringify(a) === JSON.stringify(c), JSON.stringify([a, b, c]));
    await page.close();
  }
  // FAQ on the service pages folds: one rounded focus ring. On home the questions fold on phones and are there without JS.
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(base + '/launch-technik/', { waitUntil: 'load' });
    const it = page.locator('.faq__item:not(.cf-more)').nth(1);
    await it.scrollIntoViewIfNeeded();
    // One focus ring: no outline on the summary, a 3 px ring on the rounded question.
    await it.locator('summary').focus(); await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab');
    const ring = await page.evaluate(() => { const sm = document.activeElement; const x = sm.closest('.faq__item'); return { summary: getComputedStyle(sm).outlineStyle, item: getComputedStyle(x).outlineStyle + ' ' + getComputedStyle(x).outlineWidth, radius: getComputedStyle(x).borderTopLeftRadius }; });
    check('FAQ (service page): one rounded focus ring on the question (none on the summary)', ring.summary === 'none' && ring.item === 'solid 3px' && ring.radius === '16px', JSON.stringify(ring));
    await page.close();
    const ph = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await ph.goto(base + '/', { waitUntil: 'load' });
    await ph.locator('#faq').scrollIntoViewIfNeeded();
    await ph.click('#faq-3 > summary');
    const phone = await ph.evaluate(() => ({ shown: [...document.querySelectorAll('#faq .faq10__a')].filter((x) => x.checkVisibility()).length, open: document.querySelector('#faq-3').open, over: document.documentElement.scrollWidth - innerWidth }));
    check('FAQ @390: the first answer is open, a question opens natively, nothing wider than the screen', phone.shown === 2 && phone.open && phone.over <= 0, JSON.stringify(phone));
    await ph.close();
    const nj = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    const np = await nj.newPage();
    await np.goto(base + '/', { waitUntil: 'load' });
    const nojs = await np.evaluate(() => ({ items: [...document.querySelectorAll('#faq .faq10__item')].filter((x) => x.getBoundingClientRect().height > 0).length }));
    check('FAQ without JS: all seven questions visible', nojs.items === 7, JSON.stringify(nojs));
    await nj.close();
  }
  // Design v7 Stage 0 (nothing ever disappears): at 360, 390 and 1280 px, sample every 100 ms for 15 s
  // on the home page, Technik-Check page and 404; no visible element of a scene below opacity 0.9.
  log('stage0 opacity >= 0.9');
  for (const w of [360, 390, 1280]) {
    for (const p of ['/', '/musterbericht/technik-check/', '/launch-technik/', '/diese-seite-gibt-es-nicht/']) {
      const page = await browser.newPage({ viewport: { width: w, height: w < 800 ? 844 : 900 } });
      await page.goto(base + p, { waitUntil: 'load' });
      await page.mouse.move(2, 2);
      const dips = await page.evaluate(async (isHome) => {
        const SCENE_SEL = '[data-demo], .hero__flow, .fixdemo, .pkgs-wrap, .viz, .more, .steps-wrap, .ref--scroll .browser, .nf__scene, .rl';
        const effOpacity = (el) => {
          let o = 1;
          for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= Number(getComputedStyle(e).opacity);
          return o;
        };
        const isVis = (el) => {
          if (el.closest('.sr-only, [hidden], template, defs, symbol, svg.i-defs')) return false;
          for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
            const cs = getComputedStyle(e);
            if (cs.display === 'none' || cs.visibility === 'hidden') return false;
          }
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
        };
        const bad = new Map();
        const totalMs = 15000;
        const stepMs = 100;
        const ticks = Math.round(totalMs / stepMs);
        for (let i = 0; i < ticks; i += 1) {
          if (isHome && i === 45) document.querySelector('#pkg-check')?.scrollIntoView({ block: 'center' });
          if (isHome && i === 120) document.querySelector('.steps-wrap')?.scrollIntoView({ block: 'center' });
          const roots = [...document.querySelectorAll(SCENE_SEL)];
          const checked = new Set();
          for (const root of roots) {
            for (const el of [root, ...root.querySelectorAll('*')]) {
              if (checked.has(el)) continue;
              checked.add(el);
              // Internal static shading shapes (blush, highlight, shadow) and 220 ms pose crossfade layers
              // ([data-fading]/[data-pose-in]) inside svg.mascot are excluded; svg.mascot itself and its parts are checked.
              const m = el.closest('svg.mascot');
              if (m && el !== m && (el.hasAttribute('opacity') || el.closest('[data-fading], [data-pose-in]'))) continue;
              if (!isVis(el)) continue;
              const o = effOpacity(el);
              if (o < 0.9) {
                const cls = String(el.className?.baseVal ?? el.className ?? '').trim().split(/\s+/).filter(Boolean).join('.');
                const key = `${el.tagName.toLowerCase()}${cls ? `.${cls}` : ''}`;
                const prev = bad.get(key);
                if (prev == null || o < prev.o) bad.set(key, { o, t: i * stepMs });
              }
            }
          }
          await new Promise((r) => setTimeout(r, stepMs));
        }
        return [...bad.entries()].map(([k, v]) => `${k}=${v.o.toFixed(2)}@${v.t}ms`);
      }, p === '/');
      check(`stage0 ${p} @${w}: no visible scene element below opacity 0.9 over 15 s`, dips.length === 0, dips.slice(0, 10).join('; '));
      await page.close();
    }
  }
  return results;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const server = await startServer({ root });
  const browser = await chromium.launch();
  const results = await checkStage6(browser, server.url);
  await browser.close();
  await server.close();
  for (const r of results) console.log(`${r.pass ? 'ok  ' : 'FAIL'} ${r.name}${r.pass ? '' : `: ${r.details}`}`);
  const failed = results.filter((r) => !r.pass).length;
  console.log(`${results.length - failed}/${results.length} passed`);
  process.exitCode = failed ? 1 : 0;
}
