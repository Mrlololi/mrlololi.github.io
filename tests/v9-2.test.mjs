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

test('1: proof cards without icon or divider; photo, quote, name, «Zum Projekt», logo (v10.2, Iva 24.12.2026: no project line)', () => {
  for (const f of HOMES) {
    const s = by[f].match(/<ul class="voices"[\s\S]*?<\/ul>/)[0];
    for (const x of ['voice__photo', 'voice__name', 'text-link voice__more', 'ext voice__logo']) assert.equal(s.split(`class="${x}"`).length - 1, 2, `${f}: ${x}`);
    assert.ok(!/voice__result|#i-/.test(s), f);
  }
});

test('4: no automatic hyphens anywhere, one FAQ column, the first question open', () => {
  for (const f of ['main', 'home', 'components']) assert.ok(!/hyphens: auto/.test(read(`assets/css/${f}.css`)), f);
  for (const f of HOMES) {
    assert.equal((by[f].match(/class="faqs__card/g) || []).length, 1, f);
    const faq = by[f].slice(by[f].indexOf('id="faq"'));
    assert.equal((faq.slice(0, faq.indexOf('</section>')).match(/<details[^>]* open/g) || []).length, 1, f);
  }
});

test('5: the offer step has its own line icon, drawn from the first moment', () => {
  assert.ok(ICONS['price-offer']);
  for (const f of HOMES) assert.ok(by[f].includes('data-icon="price-offer"'), f);
});

test('3 and 1 (back with v10.2): equal cards, buttons and links on one line, nothing wider than the window (320 to 1920)', { timeout: 120000 }, async () => {
  for (const path of ['/', '/en/']) {
    for (const width of [320, 390, 960, 1280, 1920]) {
      const { page, close } = await open({ width, path, reducedMotion: 'reduce' });
      const r = await page.evaluate(() => {
        const of = (s, k) => [...document.querySelectorAll(s)].map((e) => e.getBoundingClientRect()[k]);
        const spread = (a) => Math.max(...a) - Math.min(...a);
        return { over: document.documentElement.scrollWidth - innerWidth, entry: spread(of('.entry', 'height')), btn: spread(of('.offer__actions .btn', 'top')), more: spread(of('.entry .offer__more', 'top')), voice: spread(of('.voice', 'height')), faq: of('.faqs__card', 'width')[0], hyphens: getComputedStyle(document.querySelector('.faq__a p')).hyphens };
      });
      const at = `${path} ${width}: ${JSON.stringify(r)}`;
      assert.ok(r.over <= 0 && r.faq <= 760.5 && r.hyphens === 'manual', at);
      if (width >= 960) assert.ok(r.entry <= 1 && r.btn <= 1 && r.more <= 1 && r.voice <= 1, at);
      await close();
    }
  }
});

// Back with v10.2 (24.12.2026): the flow, the counter and the three tiles are on the page again.
test('6: the films play in view and rest on the finished picture, nothing shifts', { timeout: 60000 }, async () => {
  const { page, close } = await open({});
  await page.evaluate(() => { window.cls = 0; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.cls += e.value; }).observe({ type: 'layout-shift', buffered: true }); });
  for (const [sel, film] of [['.entries', '.fl9'], ['.tiles', '.tiles .pv']]) {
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
    for (const sel of ['.entries', '.tiles']) {
      await page.locator(sel).evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await page.waitForTimeout(1200);
      const bad = await page.locator(sel).evaluate((e) => [...e.querySelectorAll('.pv, .fl9, .sig9')].filter((x) => x.dataset.film && x.dataset.film !== 'end').length);
      assert.equal(bad, 0, `${sel} ${JSON.stringify(o)}`);
    }
    await close();
  }
});

test('phones 320 px with every fold open: no page scrolls sideways (found 17.12.2026 on /launch-technik/ and the sample report)', { timeout: 120000 }, async () => {
  for (const path of ['/', '/launch-technik/', '/en/course-launch-tech/', '/activecampaign-einrichten/', '/musterbericht/technik-check/', '/danke/']) {
    const { page, close } = await open({ width: 320, path, reducedMotion: 'reduce' });
    const over = await page.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); return document.documentElement.scrollWidth - innerWidth; });
    assert.ok(over <= 0, `${path}: ${over} px`);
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
      const x = await page.evaluate(() => ['#services-title', '#about .a9', '#projects-title', '#faq-title', '#faq .faqs__card'].map((s) => { const e = document.querySelector(s); const r = e.getBoundingClientRect(); return r.left + (s.endsWith('.a9') ? parseFloat(getComputedStyle(e).paddingLeft) : 0); }));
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
