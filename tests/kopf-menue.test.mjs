// Iva 16.12.2026: the floating menu bar has a soft backdrop (no text peeks out above it), the menu items read as single
// words, and the tool row «Ich arbeite mit» is gone from home (static code for /launch-technik/ only, switched off).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import { chromium } from '../src/qa/browsers.mjs';
import { startServer } from '../src/qa/serve.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const html = (c) => Object.fromEntries(pages(c, { live: {} }).map((p) => [p.file, p.html]));

test('tool row: on no page, switched on only on the two launch pages, static; no marquee in styles or scripts', () => {
  assert.equal(config.tool_row, false, 'off until logos with written permission exist');
  for (const [f, h] of Object.entries(html(config))) assert.ok(!/<ul class="tools__list|class="marquee/.test(h), f);
  const on = html({ ...config, tool_row: true });
  assert.deepEqual(Object.keys(on).filter((f) => on[f].includes('<ul class="tools__list"')).sort(), ['en/course-launch-tech/index.html', 'launch-technik/index.html']);
  assert.ok(!/marquee__|@keyframes marquee|--marquee/.test(read('assets/css/main.css') + read('assets/js/main.js')));
});

test('header: backdrop from the top of the window to below the pill once scrolled (also paused), menu in one row with clear gaps and dark text', { timeout: 180000 }, async () => {
  const srv = await startServer({ root }); const br = await chromium.launch();
  try {
    for (const [url, width, paused] of [['/', 1280], ['/', 1536], ['/', 1536, true], ['/', 1920], ['/en/', 1280], ['/en/', 1536], ['/launch-technik/', 1920], ['/datenschutz/', 1536], ['/', 800], ['/en/', 1024]]) {
      const page = await br.newPage({ viewport: { width, height: 864 } });
      await page.route(/make\.com/, (r) => r.abort());
      await page.goto(srv.url + url, { waitUntil: 'load' });
      if (paused) await page.click('.site-header .motion-toggle');
      const state = () => page.evaluate(() => {
        const head = document.querySelector('.site-header'); const b = getComputedStyle(head, '::before');
        const pill = document.querySelector('.site-header__in').getBoundingClientRect();
        const items = [...document.querySelectorAll('.site-nav__list > li')].map((li) => li.firstElementChild.getBoundingClientRect());
        return { on: b.content !== 'none', top: b.top, left: b.left, right: b.right, blur: b.backdropFilter, below: Math.round(head.getBoundingClientRect().bottom - parseFloat(b.bottom) - pill.bottom),
          gaps: items.slice(1).map((r, i) => Math.round(r.left - items[i].right)), rows: new Set(items.map((r) => Math.round(r.top + r.height / 2))).size,
          ink: getComputedStyle(document.querySelector('.site-nav__list a')).color === getComputedStyle(document.body).color, over: document.documentElement.scrollWidth - innerWidth };
      });
      assert.equal((await state()).on, false, `${url} @${width}: nothing at the very top`);
      await page.evaluate(() => scrollTo(0, 900)); await page.waitForTimeout(400);
      const s = await state(); const at = `${url} @${width}${paused ? ' paused' : ''} ${JSON.stringify(s)}`;
      assert.ok(s.on && s.top === '0px' && s.left === '0px' && s.right === '0px' && /blur/.test(s.blur) && s.below >= 8 && s.below <= 32, at);
      assert.ok(s.rows === 1 && s.ink && s.over <= 0 && Math.min(...s.gaps) >= (width >= 1280 ? 28 : 14) && Math.max(...s.gaps) <= 36, at);
      await page.close();
    }
  } finally { await br.close(); await srv.close(); }
});

test('digits of the body text: from the heading font (no slashed zero), same file, nothing more to load', () => {
  const css = read('assets/css/main.css');
  assert.match(css, /font-family: "Ziffern";\r?\n  src: url\("\/assets\/fonts\/bricolage-grotesque-latin\.woff2"\)[\s\S]{0,160}unicode-range: U\+0030-0039;/);
  assert.match(read('assets/css/components.css'), /--font-body: "Ziffern", "Atkinson Hyperlegible Next"/);
});

test('CLS 0: the label in the Launch-Generalprobe picture keeps one width («Check»/«checked»)', () => {
  assert.match(read('assets/css/main.css'), /\.scan-pill \{ min-width: 4\.5rem;[^}]*text-align: center;/);
});

test('CLS 0: the line for the local time is kept free before the script fills it', () => {
  assert.match(read('assets/css/main.css'), /\.js \.contact__time-row \{ min-height: 1\.5rem; min-height: 1lh; \}/);
});
