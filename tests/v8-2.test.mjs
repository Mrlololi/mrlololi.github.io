// v8.2 (Iva 16.12.2026): the form sends only chosen details and names the package, the holiday line hides itself,
// the headlines keep their descenders. Nothing here reaches Make: the route is answered locally.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';
import { pages } from '../src/build.mjs';
import { chromium } from '../src/qa/browsers.mjs';
import { startServer } from '../src/qa/serve.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('b) every page with «zwei Werktagen» beside a form or on Danke has the holiday line only in its period', () => {
  const now = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));
  const inside = new Date().toISOString().slice(0, 10) <= config.notes.holiday.until;
  for (const f of ['index.html', 'en/index.html', 'launch-technik/index.html', 'e-mails-landen-im-spam/index.html', 'danke/index.html', 'en/thanks/index.html']) {
    assert.equal(now[f].includes('class="hol"'), inside, f);
    assert.equal(now[f].includes("classList.add('no-hol')"), inside, `${f}: hides itself after ${config.notes.holiday.until}`);
  }
});

test('a) c) e) in the browser: payload, «Ihre Anfrage», the note for a running launch, holiday switch, descenders', async () => {
  const srv = await startServer({ root });
  const br = await chromium.launch();
  const open = async (url, { width = 390, clock } = {}) => {
    const ctx = await br.newContext({ viewport: { width, height: 864 } });
    const posts = [];
    await ctx.route('https://hook.eu1.make.com/**', (r) => { posts.push(r.request().postDataJSON()); return r.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}', headers: { 'access-control-allow-origin': '*' } }); });
    const page = await ctx.newPage();
    if (clock) await page.clock.setFixedTime(new Date(clock));
    await page.goto(srv.url + url, { waitUntil: 'load' });
    if (!url.includes('#')) await page.evaluate(() => document.querySelector('#contact').scrollIntoView()); // contact.js loads near the form
    await page.waitForFunction(() => window.__cfReady === true, null, { timeout: 10000 });
    return { page, posts, ctx };
  };
  const state = (page) => page.evaluate(() => ({
    line: document.querySelector('.contact__for').hidden ? '' : document.querySelector('.contact__for').textContent.trim(),
    hints: [...document.querySelectorAll('.field__hint li')].filter((x) => x.getClientRects().length).length,
    call: document.querySelector('.contact__running').getClientRects().length > 0,
  }));
  // v10.1: three hints above the field, whatever is preselected; the note to call only when the launch is running.
  // v10.2 (24.12.2026): the short form of home has no hints, the service pages keep them.
  const quiet = { hints: 0, call: false };
  const quietPage = { hints: 3, call: false };
  const send = async ({ page, posts }) => {
    await page.fill('#cf-name', 'Anna');
    await page.fill('#cf-email', 'anna@example.com');
    await page.fill('#cf-text', 'Testtext');
    await page.click('.contact__send');
    await page.waitForSelector('.contact__done:not([hidden])', { timeout: 5000 });
    return posts[0];
  };
  try {
    // Nothing touched, although «Mehr Details» is open: the four keys go, empty.
    const a = await open('/?paket=check#contact');
    assert.deepEqual(await state(a.page), { line: 'Ihre Anfrage: Launch-Generalprobe', ...quiet });
    const p = await send(a);
    for (const k of ['was', 'plattform', 'problem', 'start']) assert.equal(p[k], '', k);
    assert.ok(p.text.includes('Launch-Generalprobe') && p.text.includes('Testtext'), p.text);
    await a.ctx.close();

    const b = await open('/en/?paket=launch#contact');
    assert.deepEqual(await state(b.page), { line: 'Your enquiry: Launch setup', ...quiet });
    await b.page.selectOption('#brief-start', { index: 1 }); // «running now»
    assert.equal((await state(b.page)).call, true);
    await b.page.selectOption('#brief-start', { index: 2 });
    assert.equal((await state(b.page)).call, false);
    const q = await send(b);
    assert.deepEqual([q.was, q.plattform, q.problem], ['', '', '']);
    assert.ok(q.start.length > 2);
    await b.ctx.close();

    const c = await open('/');
    assert.deepEqual(await state(c.page), { line: '', ...quiet });
    await c.ctx.close();

    const d = await open('/launch-technik/?paket=check#svc-form');
    assert.deepEqual(await state(d.page), { line: 'Ihre Anfrage: Launch-Generalprobe', ...quietPage });
    await d.ctx.close();

    // The two new packages arrive in the form too, from home and from their own page.
    for (const [url, line] of [['/?paket=kurse#contact', 'Ihre Anfrage: Kursanmeldung online'], ['/website-one-pager/?paket=website#svc-form', 'Ihre Anfrage: Kleine Website mit Buchung']]) {
      const k = await open(url);
      assert.deepEqual(await state(k.page), { line, ...(url.startsWith('/?') ? quiet : quietPage) });
      assert.ok((await send(k)).text.includes(line.split(': ')[1]), url);
      await k.ctx.close();
    }

    // A page built during the holidays, opened on 7 January (24.12.2026: was the 4th, Iva is away until the 6th).
    const e = await open('/', { clock: '2027-01-07T09:00:00+01:00' });
    assert.equal(await e.page.evaluate(() => [...document.querySelectorAll('.hol')].filter((x) => x.getClientRects().length).length), 0);
    await e.ctx.close();

    // The line masks of the headlines reach below the line box (g, y, p, j, f).
    const f = await open('/', { width: 1536 });
    const h = await f.page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 500) { await f.page.evaluate((v) => scrollTo(0, v), y); await f.page.waitForTimeout(80); }
    // Once the last line has come to rest (the animation may start late on a busy machine), no mask cuts a line.
    const cut = () => f.page.evaluate(() => [...document.querySelectorAll('[data-enter="lines"]')].flatMap((el) => [...el.children].filter((m) => getComputedStyle(m).overflowY !== 'visible' && m.scrollHeight > m.clientHeight + 1).map((m) => m.textContent)));
    let left = await cut();
    for (let i = 0; i < 40 && left.length; i += 1) { await f.page.waitForTimeout(200); left = await cut(); }
    assert.deepEqual(left, []);
    await f.ctx.close();
  } finally {
    await br.close();
    await srv.close();
  }
});
