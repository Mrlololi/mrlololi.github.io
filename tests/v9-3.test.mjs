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

// v10.2 (Iva 24.12.2026: «FAQ: аккордеон как на живом сайте»): the accordion of v9.3 with the card beside it is back.
test('2: the contact card has the existing words and the holiday line', () => {
  for (const [f, words] of [['index.html', ['Frage nicht dabei?', 'Schreiben Sie mir, ich antworte in der Regel innerhalb von 48 Stunden (Montag bis Freitag).', 'Kostenloses Erstgespräch']], ['en/index.html', ['Question not here?', 'Write to me, as a rule I reply within 48 hours (Monday to Friday).', 'Free intro call']]]) {
    const card = by[f].match(/<div class="faq9__card card">[\s\S]*?<\/div>/)[0];
    for (const w of words) assert.ok(card.includes(w), `${f}: ${w}`);
    assert.ok(card.includes('<a class="btn btn--primary" href="#contact">'), f);
    assert.equal(card.includes('class="hol"'), new Date().toISOString().slice(0, 10) <= config.notes.holiday.until, f);
  }
});

test('1 and 2 in the browser: arrow on hover and focus; the questions (v10.2): one column, only the first open; beside it the card from 1100 px on, below that one line at the end of the list', { timeout: 120000 }, async () => {
  const server = await startServer({ root });
  const browser = await chromium.launch();
  try {
    for (const path of ['/', '/en/']) for (const width of [320, 390, 1099, 1100, 1280, 1920]) {
      const page = await browser.newPage({ viewport: { width, height: 864 }, reducedMotion: 'reduce' });
      await page.goto(server.url.replace(/\/$/, '') + path);
      const r = await page.evaluate(() => {
        const q = [...document.querySelectorAll('.faq9 .faq__item')];
        const card = document.querySelector('.faq9__card'); const line = document.querySelector('.faq9__ask'); const list = document.querySelector('.faq9').getBoundingClientRect(); const c = card.getBoundingClientRect();
        return { over: document.documentElement.scrollWidth - innerWidth, open: q.map((d) => d.open).join() === 'true,false,false,false,false,false,false', cols: new Set(q.map((d) => Math.round(d.getBoundingClientRect().left))).size, card: card.offsetHeight > 0, line: line.offsetHeight > 0, beside: c.left >= list.right };
      });
      const at = `${path} ${width}: ${JSON.stringify(r)}`;
      const wide = width >= 1100;
      assert.ok(r.over <= 0 && r.open && r.cols === 1 && r.card === wide && r.line === !wide && (!wide || r.beside), at);
      if (width === 1280) {
        const shown = (i) => page.locator('.voice__logo').nth(i).evaluate((e) => new Promise((ok) => { setTimeout(() => ok(getComputedStyle(e, '::after').display), 200); }));
        assert.equal(await shown(0), 'none');
        await page.locator('.voice__logo').first().hover();
        assert.equal(await shown(0), 'block', 'hover');
        await page.mouse.move(5, 5); // v10.2: the logo comes right after «Zum Projekt» of the same card
        assert.equal(await shown(0), 'none');
        await page.locator('.voice__more').first().focus();
        await page.keyboard.press('Tab');
        assert.equal(await page.evaluate(() => document.activeElement.className), 'ext voice__logo');
        assert.equal(await shown(0), 'block', 'focus');
        assert.notEqual(await page.locator('.voice__logo').first().evaluate((e) => getComputedStyle(e).outlineStyle), 'none');
      }
      await page.close();
    }
  } finally { await browser.close(); await server.close?.(); }
});
