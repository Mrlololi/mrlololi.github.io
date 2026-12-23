// v9.2 (Iva 17.12.2026): the six points on the home page, and the small films.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import config from '../src/config.json' with { type: 'json' };
import { pages } from '../src/build.mjs';
import { ICONS } from '../assets/js/kit/icons.mjs';
import { chromium } from '../src/qa/browsers.mjs';
import { startServer } from '../src/qa/serve.mjs';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));
const HOMES = ['index.html', 'en/index.html'];
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const root = (await import('node:path')).resolve(import.meta.dirname, '..');

// Every browser and server that is still open at the end is closed here: a check that fails before its own close()
// left them running, and the file (and with it npm test) never ended (found 23.12.2026).
const running = new Set();
after(() => Promise.all([...running].map((close) => close())));

async function open({ width = 1536, height = 900, path = '/', init, ...ctx } = {}) {
  const server = await startServer({ root });
  const browser = await chromium.launch();
  const close = async () => { running.delete(close); await browser.close(); await server.close?.(); };
  running.add(close);
  const context = await browser.newContext({ viewport: { width, height }, ...ctx });
  await context.route(/make\.com/, (r) => r.abort());
  if (init) await context.addInitScript(init);
  const page = await context.newPage();
  await page.goto(server.url.replace(/\/$/, '') + path);
  await page.evaluate(() => document.fonts.ready);
  return { page, close };
}

test('1: proof cards without icon or divider, one project line each', () => {
  for (const f of HOMES) {
    const s = by[f].match(/<ul class="voices"[\s\S]*?<\/ul>/)[0];
    assert.equal((s.match(/class="voice__project"/g) || []).length, 2, f);
    assert.ok(!/voice__result|#i-/.test(s), f);
  }
});

test('4: no automatic hyphens anywhere, the first question open', () => {
  for (const f of ['main', 'home', 'components']) assert.ok(!/hyphens: auto/.test(read(`assets/css/${f}.css`)), f);
  for (const f of HOMES) {
    const faq = by[f].slice(by[f].indexOf('id="faq"'));
    assert.equal((faq.slice(0, faq.indexOf('</section>')).match(/<details[^>]* open/g) || []).length, 1, f);
  }
});

test('5: the offer step has its own line icon, drawn from the first moment', () => {
  assert.ok(ICONS['price-offer']);
  for (const f of HOMES) assert.ok(by[f].includes('data-icon="price-offer"'), f);
});

test('3 and 1 (v10.1): three equal service cards, their parts and buttons on one line, the two local ones alike, nothing wider than the window (320 to 1920)', { timeout: 120000 }, async () => {
  for (const path of ['/', '/en/']) {
    for (const width of [320, 390, 800, 960, 1100, 1280, 1920]) {
      const { page, close } = await open({ width, path, reducedMotion: 'reduce' });
      const r = await page.evaluate(() => {
        const of = (s, k) => [...document.querySelectorAll(s)].map((e) => Math.round(e.getBoundingClientRect()[k]));
        const spread = (a) => Math.max(...a) - Math.min(...a);
        const S = '#services .sv', L = '#vor-ort .sv';
        const b = document.querySelector('.sv__bridge').getBoundingClientRect();
        const head = document.querySelector('.svs__head p:last-child'); const range = document.createRange(); range.selectNodeContents(head);
        return { over: document.documentElement.scrollWidth - innerWidth, card: spread(of(S, 'height')), top: spread(of(S, 'top')), parts: Math.max(...['.sv__name', '.sv__result', '.sv__does', '.sv__extra', '.btn'].map((x) => spread(of(`${S} ${x}`, 'top')))), local: spread(of(L, 'height')) + spread(of(`${L} .btn`, 'top')), voice: spread(of('.voice', 'height')),
          bridge: b.height > 0, foot: Math.round(b.bottom - document.querySelector(S).getBoundingClientRect().top), text: range.getBoundingClientRect().right <= b.left + b.width * 0.215, hyphens: getComputedStyle(document.querySelector('.faq10__a p')).hyphens };
      });
      const at = `${path} ${width}: ${JSON.stringify(r)}`;
      assert.ok(r.over <= 0 && r.hyphens === 'manual' && r.bridge === width >= 1100, at);
      // The red and the blue line stand on the upper edge of the cards and rise beside the text, never through it.
      if (width >= 1100) assert.ok(r.card <= 1 && r.top <= 1 && r.parts <= 1 && r.local <= 1 && Math.abs(r.foot) <= 4 && r.text, at);
      if (width >= 960) assert.ok(r.voice <= 1, at);
      await close();
    }
  }
});

test('6: the red and the blue line draw themselves in view and rest, nothing shifts', { timeout: 60000 }, async () => {
  const { page, close } = await open({});
  await page.evaluate(() => { window.cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  for (const [sel, film] of [['.svs__head', '.sv__bridge']]) {
    await page.locator(sel).evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForFunction((s) => document.querySelector(s).dataset.film === 'run', film, { timeout: 8000 });
    await page.waitForFunction((s) => [...document.querySelectorAll(s)].every((e) => e.dataset.film === 'end'), film, { timeout: 12000 });
  }
  assert.ok(await page.evaluate(() => window.cls) < 0.001);
  await close();
});

test('6: reduced motion and «Bewegung pausieren» show the finished pictures only', { timeout: 60000 }, async () => {
  for (const o of [{ reducedMotion: 'reduce' }, { init: () => localStorage.setItem('motion-paused', '1') }]) {
    const { page, close } = await open(o);
    for (const sel of ['.svs']) {
      await page.locator(sel).evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await page.waitForTimeout(1200);
      const bad = await page.locator(sel).evaluate((e) => [...e.querySelectorAll('.sv__bridge')].filter((x) => x.dataset.film && x.dataset.film !== 'end').length);
      assert.equal(bad, 0, `${sel} ${JSON.stringify(o)}`);
    }
    await close();
  }
});

test('phones 320 px with every fold open: no page scrolls sideways (found 17.12.2026 on /launch-technik/ and the sample report)', { timeout: 120000 }, async () => {
  for (const path of ['/', '/launch-technik/', '/en/course-launch-tech/', '/activecampaign-einrichten/', '/kursanmeldung/', '/en/course-booking/', '/website-one-pager/', '/musterbericht/technik-check/', '/danke/']) {
    const { page, close } = await open({ width: 320, path, reducedMotion: 'reduce' });
    const over = await page.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); return document.documentElement.scrollWidth - innerWidth; });
    assert.ok(over <= 0, `${path}: ${over} px`);
    await close();
  }
});

test('the questions start on the left edge of every other section (Iva 17.12.2026)', { timeout: 60000 }, async () => {
  for (const path of ['/', '/en/']) {
    for (const width of [390, 1280, 1536, 1920]) {
      const { page, close } = await open({ width, path, reducedMotion: 'reduce' });
      const x = await page.evaluate(() => ['#services-title', '#line-title', '#local-title', '#about .a9', '#faq-title', '.faq10'].map((s) => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return r.left + (s.endsWith('.a9') ? parseFloat(getComputedStyle(e).paddingLeft) : 0); }));
      assert.ok(Math.max(...x) - Math.min(...x) <= 1, `${path} ${width}: ${x}`);
      await close();
    }
  }
});

test('«Spam -> Posteingang» plays once in view and rests; reduced motion and the pause show the finished picture', { timeout: 90000 }, async () => {
  const P = '/e-mails-landen-im-spam/';
  const show = (page) => page.locator('.svc-spam').evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const phases = () => { window.phases = []; new MutationObserver((l) => { for (const m of l) if (m.target.matches?.('.svc-spam')) window.phases.push(m.target.dataset.film); }).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-film'] }); };
  for (const width of [390, 1440]) {
    const { page, close } = await open({ path: P, width, init: phases });
    await show(page);
    await page.waitForFunction(() => document.querySelector('.svc-spam').dataset.film === 'run', null, { timeout: 8000 });
    await page.waitForFunction(() => document.querySelector('.svc-spam').dataset.film === 'end', null, { timeout: 8000 });
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(500);
    await show(page);
    await page.waitForTimeout(1500);
    assert.equal((await page.evaluate(() => window.phases)).filter((x, i, a) => x === 'run' && a[i - 1] !== 'run').length, 1, `${width}`);
    assert.equal(await page.locator('.svc-spam').getAttribute('data-film'), 'end');
    await close();
  }
  for (const o of [{ reducedMotion: 'reduce' }, { init: () => localStorage.setItem('motion-paused', '1') }]) {
    const { page, close } = await open({ path: P, ...o });
    await show(page);
    await page.waitForTimeout(1500);
    assert.ok(['end', null].includes(await page.locator('.svc-spam').getAttribute('data-film')), JSON.stringify(o));
    await close();
  }
});
