// v9.3 (Iva 17.12.2026): the logos lead to the clients' websites, a small contact card beside the questions (HTML and CSS only).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../src/config.json' with { type: 'json' };
import { pages } from '../src/build.mjs';
import { chromium } from '../src/qa/browsers.mjs';
import { startServer } from '../src/qa/serve.mjs';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));
const root = (await import('node:path')).resolve(import.meta.dirname, '..');

test('1: both logos are links to the client, new tab, said to screen readers; «Zum Projekt» stays on this site', () => {
  for (const [f, hint] of [['index.html', '(öffnet in neuem Tab)'], ['en/index.html', '(opens in a new tab)']]) {
    const s = by[f].match(/<ul class="voices"[\s\S]*?<\/ul>/)[0];
    const links = [...s.matchAll(/<a class="ext voice__logo" href="([^"]+)" target="_blank" rel="noopener"><picture class="ref__logo">[\s\S]*?alt="([^"]+)"><\/picture><span class="sr-only"> ([^<]+)<\/span><\/a>/g)];
    assert.deepEqual(links.map((m) => m[1]), ['https://claudiawitticke.com/', 'https://alexandrafry.ch'], f);
    assert.ok(links.every((m) => m[2] && m[3] === hint), f);
    assert.deepEqual([...s.matchAll(/voice__more" href="([^"]+)"/g)].map((m) => m[1][0]), ['/', '/'], f);
  }
});

test('2: the contact card has the existing words and the holiday line', () => {
  for (const [f, words] of [['index.html', ['Frage nicht dabei?', 'Schreiben Sie mir, ich antworte innerhalb von zwei Werktagen.', 'Kostenloses Erstgespräch']], ['en/index.html', ['Question not here?', 'Write to me, I reply within two working days.', 'Free intro call']]]) {
    const card = by[f].match(/<div class="faq9__card card">[\s\S]*?<\/div>/)[0];
    for (const w of words) assert.ok(card.includes(w), `${f}: ${w}`);
    assert.ok(card.includes('<a class="btn btn--primary" href="#contact">'), f);
    assert.equal(card.includes('class="hol"'), new Date().toISOString().slice(0, 10) <= config.notes.holiday.until, f);
  }
});

test('1 and 2 in the browser: arrow on hover and focus, card from 1100 px up to the right edge, the row below that', { timeout: 120000 }, async () => {
  const server = await startServer({ root });
  const browser = await chromium.launch();
  try {
    for (const path of ['/', '/en/']) for (const width of [320, 390, 1099, 1100, 1280, 1920]) {
      const page = await browser.newPage({ viewport: { width, height: 864 }, reducedMotion: 'reduce' });
      await page.goto(server.url.replace(/\/$/, '') + path);
      const r = await page.evaluate(() => {
        const box = (s) => document.querySelector(s).getBoundingClientRect();
        const card = box('.faq9__card');
        return { over: document.documentElement.scrollWidth - innerWidth, card: card.width > 0, row: box('.faq9__ask').width > 0, top: card.top - box('.faqs__card').top, right: card.right - box('.entries').right };
      });
      const at = `${path} ${width}: ${JSON.stringify(r)}`;
      assert.ok(r.over <= 0 && r.card === width >= 1100 && r.row === width < 1100, at);
      if (r.card) assert.ok(Math.abs(r.top) <= 1 && Math.abs(r.right) <= 1, at);
      if (width === 1280) {
        const shown = (i) => page.locator('.voice__logo').nth(i).evaluate((e) => new Promise((ok) => { setTimeout(() => ok(getComputedStyle(e, '::after').display), 200); }));
        assert.equal(await shown(0), 'none');
        await page.locator('.voice__logo').first().hover();
        assert.equal(await shown(0), 'block', 'hover');
        await page.locator('.voice__more').first().focus();
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(() => document.activeElement.className), 'ext voice__logo');
        assert.equal(await shown(1), 'block', 'focus');
        assert.notEqual(await page.locator('.voice__logo').nth(1).evaluate((e) => getComputedStyle(e).outlineStyle), 'none');
      }
      await page.close();
    }
  } finally { await browser.close(); await server.close?.(); }
});
