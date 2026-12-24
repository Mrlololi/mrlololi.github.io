// v8.1 (docs/PROMPT_ClaudeCode_v8-1_2026-12-14.md): the remaining bugs after v8, one block per point.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import config from '../src/config.json' with { type: 'json' };
import { pages } from '../src/build.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Runs fn(open) with a local server and a browser; open(url, width, options) gives a page.
async function browse(fn, { args = [] } = {}) {
  const { chromium } = await import('../src/qa/browsers.mjs');
  const { startServer } = await import('../src/qa/serve.mjs');
  const server = await startServer({ root });
  const browser = await chromium.launch({ args });
  try {
    await fn(async (url, width, { height = 844, ...o } = {}) => {
      const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: width < 800, isMobile: width < 800, ...o });
      await ctx.route('https://hook.eu1.make.com/**', (r) => r.abort());
      const page = await ctx.newPage();
      await page.goto(`${server.url}${url}`, { waitUntil: 'load' });
      await page.waitForFunction(() => document.documentElement.dataset.motion);
      return page;
    });
  } finally { await browser.close(); await server.close(); }
}
const middle = (page, sel) => page.evaluate((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel);

test('1. phone menu: a tap outside only closes it; the field or link under it is not touched, the next tap works', { timeout: 60000 }, async () => {
  await browse(async (open) => {
    for (const url of ['/', '/en/']) {
      const page = await open(url, 390);
      await page.evaluate(() => document.querySelector('#cf-name').scrollIntoView({ block: 'end' }));
      await page.waitForTimeout(400);
      await page.touchscreen.tap(...await middle(page, '.site-nav__toggle'));
      const at = await middle(page, '#cf-name');
      const state = () => page.evaluate(() => ({ open: document.querySelector('.site-nav').classList.contains('is-open'), focus: document.activeElement.id }));
      assert.equal((await state()).open, true, `${url}: menu open`);
      await page.touchscreen.tap(...at);
      await page.waitForTimeout(150);
      assert.deepEqual(await state(), { open: false, focus: '' }, `${url}: the outside tap closes the menu and nothing else`);
      await page.touchscreen.tap(...at);
      await page.waitForTimeout(150);
      assert.equal((await state()).focus, 'cf-name', `${url}: the next tap reaches the field`);
      await page.context().close();
    }
  });
});

test('2. anchors: the first line of the section sits just below the header (DE, EN, ?paket=), the header is one row from 800 px on', { timeout: 120000 }, async () => {
  await browse(async (open) => {
    for (const [url, width] of [['/#services', 390], ['/#projects', 1536], ['/en/#about', 1536], ['/?paket=check#contact', 390], ['/en/?paket=launch#contact', 1536], ['/datenschutz/#email', 390], ['/launch-technik/?paket=launch#svc-form', 390]]) {
      const page = await open(url, width, { height: 864 });
      await page.waitForTimeout(2200);
      const m = await page.evaluate((id) => {
        const el = document.getElementById(id);
        const top = el.getBoundingClientRect().top + (el.matches('.section') ? parseFloat(getComputedStyle(el).paddingTop) : 0);
        return Math.round(top - document.querySelector('.site-header__in').getBoundingClientRect().bottom);
      }, url.split('#')[1]);
      assert.ok(m >= 12 && m <= 40, `${url} @${width}: first line ${m} px below the header (12 to 40)`);
      await page.context().close();
    }
    for (const url of ['/', '/en/']) for (const width of [800, 820, 994, 1100, 1170]) {
      const page = await open(url, width);
      const h = await page.evaluate(() => Math.round(document.querySelector('.site-header__in').getBoundingClientRect().height));
      assert.ok(h <= 68, `${url} @${width}: header pill ${h} px high (one row)`);
      await page.context().close();
    }
  });
});

test('10. phone menu: a card of four tiles (icon and word centred), EN and «Bewegung pausieren» below, rows >= 48 px, no sideways scroll (320, 390, 768; 150 % font)', { timeout: 90000 }, async () => {
  for (const args of [[], ['--blink-settings=defaultFontSize=24']]) await browse(async (open) => {
    for (const [url, width] of [['/', 320], ['/', 390], ['/en/', 390], ['/launch-technik/', 768]]) {
      const page = await open(url, width);
      await page.touchscreen.tap(...await middle(page, '.site-nav__toggle'));
      await page.waitForTimeout(350);
      const r = await page.evaluate(() => {
        const box = (e) => e.getBoundingClientRect();
        const list = box(document.querySelector('.site-nav__list'));
        const tiles = [...document.querySelectorAll('.site-nav__tile a')];
        return {
          tiles: tiles.length, icons: document.querySelectorAll('.site-nav__tile .i[aria-hidden="true"]').length,
          off: Math.max(...tiles.map((a) => Math.abs((box(a).left + box(a).right - box(a.querySelector('.i')).left - box(a.querySelector('.i')).right) / 2))),
          low: Math.min(...[...document.querySelectorAll('.site-nav__list a, .site-nav__list button')].map((e) => box(e).height)),
          cut: tiles.filter((a) => a.scrollWidth > a.clientWidth + 1).length,
          inside: list.left >= 0 && list.right <= innerWidth && list.bottom <= innerHeight, over: document.documentElement.scrollWidth - innerWidth,
        };
      });
      assert.ok(r.tiles === 4 && r.icons === 4 && r.off <= 1 && r.low >= 48 && r.cut === 0 && r.inside && r.over <= 0, `${url} @${width} ${args}: ${JSON.stringify(r)}`);
      await page.context().close();
    }
  }, { args });
});

test('3. large system font (150 % and 200 %) at 390 px: no page scrolls sideways', { timeout: 240000 }, async () => {
  const urls = ['/', '/en/', '/launch-technik/', '/activecampaign-einrichten/', '/en/activecampaign-setup/', '/e-mails-landen-im-spam/', '/ki-antwortentwuerfe/', '/website-one-pager/', '/kursanmeldung/', '/en/course-booking/', '/werkzeuge/ein-kauf/', '/musterbericht/technik-check/', '/qualitaet/', '/impressum/', '/datenschutz/', '/en/privacy/', '/danke/', '/404.html'];
  for (const px of [24, 32]) await browse(async (open) => {
    for (const url of urls) {
      const page = await open(url, 390);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert.ok(over <= 0, `${url} with a ${px} px system font: ${over} px sideways`);
      await page.context().close();
    }
  }, { args: [`--blink-settings=defaultFontSize=${px}`] });
});

test('4. the same footer on every page of a language (only the links to the page itself differ)', () => {
  const all = pages(config, { live: {} }).filter((p) => p.html.includes('<footer'));
  const footer = (h) => h.slice(h.indexOf('<footer'), h.indexOf('</footer>')).replace(/href="[^"]*"/g, 'href').replace(/-mc?\d+|id="[^"]*"|url\(#[^)]*\)/g, '');
  for (const lang of ['de', 'en']) {
    const own = all.filter((p) => p.html.includes(`<html lang="${lang}">`));
    assert.ok(own.length > 8, lang);
    const first = footer(own[0].html);
    for (const p of own) assert.equal(footer(p.html), first, `${p.file}: footer differs from ${own[0].file}`);
  }
});

test('5. Ein Kauf on phones: the switches and the run-log keep one height for every switch', { timeout: 60000 }, async () => {
  await browse(async (open) => {
    for (const width of [360, 390, 430]) {
      const page = await open('/werkzeuge/ein-kauf/', width);
      const heights = await page.evaluate(async () => {
        const out = [];
        const h = () => Math.round(document.querySelector('.ek-log').getBoundingClientRect().height);
        out.push(h());
        for (const b of document.querySelectorAll('.ek-switch')) { b.click(); await new Promise((r) => setTimeout(r, 60)); out.push(h()); }
        return out;
      });
      assert.equal(new Set(heights).size, 1, `@${width}: ${heights.join(', ')}`);
      await page.context().close();
    }
  });
});

test('7. layout: about photo beside its text, FAQ columns level, «Gut zu wissen» 16 px, shorter blocks on phones', { timeout: 90000 }, async () => {
  await browse(async (open) => {
    for (const url of ['/', '/en/']) for (const width of [1024, 1280, 1440, 1536, 1920]) {
      const page = await open(url, width);
      const m = await page.evaluate(() => {
        const r = (q) => document.querySelector(q).getBoundingClientRect();
        const p = r('.a9__photo'), a = r('.a9__text'), b = r('.a9__rely');
        // v9.2: text and list form one block (the list stands below the text, on wide screens beside it).
        const t = { left: a.left, top: Math.min(a.top, b.top), bottom: Math.max(a.bottom, b.bottom) }; t.height = t.bottom - t.top;
        return { gap: t.left - p.right, mid: Math.abs((p.top + p.bottom) / 2 - (t.top + t.bottom) / 2), tall: p.height / t.height, cards: [...document.querySelectorAll('.sv')].map((e) => Math.round(e.getBoundingClientRect().top)), voices: [...document.querySelectorAll('.voice')].map((e) => Math.round(e.getBoundingClientRect().top)) };
      });
      assert.ok(m.gap >= 24 && m.mid <= 40 && m.tall < 2.2, `${url} @${width}: photo and text ${JSON.stringify(m)}`);
      // v10.2 (24.12.2026): the quotes stand side by side from 1280 px on, so that each has two or three lines beside its photo.
      // v10.3 (25.12.2026): the two cards before the launch side by side, from 1100 px on Quick-Fix beside them.
      assert.ok(m.cards.length === 3 && m.cards[0] === m.cards[1] && (m.cards[2] === m.cards[0]) === (width >= 1100) && new Set(m.voices).size === (width >= 1280 ? 1 : 2), `${url} @${width}: cards ${m.cards}, quotes ${m.voices}`);
      await page.context().close();
    }
    for (const [url, sel, max] of [['/', '.sv--launch', 0.9], ['/', '.vor', 0.6], ['/launch-technik/', '.svc-case--claudia', 1.95], ['/musterbericht/technik-check/', '.mb-sec--plan', 2.1]]) {
      const page = await open(url, 390);
      const h = await page.evaluate((q) => document.querySelector(q).offsetHeight / 844, sel);
      assert.ok(h <= max, `${url} ${sel}: ${h.toFixed(2)} screens`);
      if (url === '/launch-technik/') assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.svc-fact span')).fontSize), '16px');
      await page.context().close();
    }
  });
});

test('9. v9: the big margin objects are gone; small figures at the edges only from 1440 px on, never under the content, never outside the window', { timeout: 120000 }, async () => {
  assert.ok(!/<img class="rand/.test(readFileSync(path.join(root, 'index.html'), 'utf8')));
  await browse(async (open) => {
    for (const url of ['/', '/en/']) for (const width of [1439, 1440, 1536, 1720, 1920, 2560]) {
      const page = await open(url, width);
      const r = await page.evaluate(() => [...document.querySelectorAll('.rim__fig')].map((o) => {
        const a = o.getBoundingClientRect();
        if (!a.width) return { hidden: true };
        let gap = 1e9;
        for (const e of o.closest('section').querySelectorAll('*')) {
          if (e.closest('.rim, .sr-only')) continue;
          const c = getComputedStyle(e);
          const paints = c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.borderTopWidth !== '0px' || /^(img|svg)$/i.test(e.tagName) || [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          const q = e.getBoundingClientRect();
          if (!paints || !q.width || !q.height) continue;
          gap = Math.min(gap, Math.hypot(Math.max(q.left - a.right, a.left - q.right, 0), Math.max(q.top - a.bottom, a.top - q.bottom, 0)));
        }
        const s = o.closest('section').getBoundingClientRect();
        return { gap: Math.round(gap), edge: Math.round(Math.min(a.left, document.documentElement.clientWidth - a.right)), in: a.top >= s.top - 1 && a.bottom <= s.bottom + 1, w: Math.round(a.width) };
      }));
      if (width < 1440) assert.ok(r.every((x) => x.hidden), `${url} @${width}`);
      else for (const x of r) assert.ok(x.gap >= 16 && x.edge >= 4 && x.in, `${url} @${width}: ${JSON.stringify(x)}`);
      await page.context().close();
    }
  });
});

test('11. phone: each scene plays once in view and keeps its end frame; no fade, no shift; a mascot answers a tap; pause and reduced motion: still', { timeout: 300000 }, async () => {
  await browse(async (open) => {
    const trace = (page) => page.evaluate(async () => {
      const runs = {}, low = new Set(), two = new Set(); let cls = 0;
      document.addEventListener('demo:run', (e) => { const k = e.target.dataset.demo || e.target.closest('.film')?.className || e.target.className; if (k !== 'tools') runs[k] = (runs[k] || 0) + 1; }, true);
      new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) cls += e.value; })).observe({ type: 'layout-shift' });
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const tick = setInterval(() => { const on = [...document.querySelectorAll('[data-play="run"]')].filter((e) => !e.parentElement.closest('[data-play="run"]')); if (on.length > 1) two.add(on.map((e) => e.dataset.demo || e.className).join(' + ')); }, 50);
      const look = () => document.querySelectorAll('[data-play] :not(svg *)').forEach((el) => { const c = getComputedStyle(el); if (c.visibility === 'visible' && Number(c.opacity) < 0.9) low.add(el.className.baseVal ?? el.className); });
      for (let round = 0; round < 2; round += 1) for (let y = 0; y < document.documentElement.scrollHeight; y += 260) { scrollTo(0, y); await wait(260); look(); }
      await wait(9000);
      clearInterval(tick);
      const finite = [...document.querySelectorAll('[data-play]')].filter((e) => e.dataset.demo !== 'tools');
      return { runs, cls, two: [...two], low: [...low], open: finite.filter((e) => e.dataset.play !== 'end').map((e) => e.className), n: finite.length };
    });
    for (const url of ['/', '/en/']) {
      const page = await open(url, 390);
      const r = await trace(page);
      const names = Object.keys(r.runs);
      // v10.3 (25.12.2026): one small film in each of the three cards, and the steps.
      assert.deepEqual([...names].sort(), ['film film--gap', 'film film--setup', 'film film--test', 'process'], `${url}: ${names}`);
      assert.ok(Object.values(r.runs).every((n) => n === 1), `${url}: more than once ${JSON.stringify(r.runs)}`);
      assert.deepEqual(r.open, [], `${url}: not on the end frame`);
      assert.deepEqual(r.low, [], `${url}: below opacity 0.9`);
      assert.deepEqual(r.two, [], `${url}: two scenes at once`);
      assert.ok(r.cls < 0.01, `${url}: CLS ${r.cls}`);
      await page.evaluate(() => document.querySelector('.footer-mascots').scrollIntoView({ block: 'center' }));
      await page.waitForTimeout(900);
      await page.touchscreen.tap(...await middle(page, '.footer-mascots'));
      await page.waitForTimeout(150);
      assert.ok(await page.evaluate(() => Boolean(document.querySelector('.footer-mascots [data-jumping], .footer-mascots svg[data-jumping]'))), `${url}: a tapped mascot jumps`);
      await page.context().close();
    }
    for (const how of ['reduce', 'pause']) {
      const page = await open('/', 390, how === 'reduce' ? { reducedMotion: 'reduce' } : {});
      if (how === 'pause') { await page.evaluate(() => localStorage.setItem('motion-paused', '1')); await page.reload(); }
      const r = await trace(page);
      assert.deepEqual(r.runs, {}, how);
      assert.equal(how === 'pause' ? r.open.length : 0, 0, how);
      await page.context().close();
    }
  });
});

test('12. Alexandra logo: her own file, only resized, only in her case card (home and one-pager pages, DE and EN)', async () => {
  const sharp = (await import('sharp')).default;
  const m = await sharp(readFileSync(path.join(root, 'src/images/alexandra-logo.png'))).metadata();
  for (const w of [107, 214]) for (const f of ['avif', 'webp', 'png']) {
    const i = await sharp(readFileSync(path.join(root, `assets/img/alexandra-logo-${w}.${f}`))).metadata();
    assert.ok(i.width === w && Math.abs(i.width / i.height - m.width / m.height) < 0.02 && i.hasAlpha, `${w} ${f}: ${i.width} x ${i.height}`);
  }
  for (const { file, html } of pages(config)) {
    const n = (html.match(/<picture class="ref__logo">(?:(?!<\/picture>).)*alexandra-logo-107\.png(?:(?!<\/picture>).)*alt="Logo Capture The Audience by Alexandra Fry"/g) || []).length;
    const want = ['index.html', 'en/index.html', 'website-one-pager/index.html', 'en/one-page-website/index.html'].includes(file) ? 1 : 0;
    assert.equal(n, want, file);
    assert.equal((html.match(/alexandra-logo-107\.png/g) || []).length, want, file);
  }
});
