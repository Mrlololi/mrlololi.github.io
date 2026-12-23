// 23.12.2026: the course booking pages /kursanmeldung/ and /en/course-booking/. The letters lead here, the demo is what
// people try first. Static half: labelled as made up, DE and EN alike, finished without JavaScript. Browser half: the
// booking in three taps and the same place by email, nothing leaves the page, the keyboard keeps its place.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';
import { pages } from '../src/build.mjs';
import { chromium } from '../src/qa/browsers.mjs';
import { startServer } from '../src/qa/serve.mjs';

const root = path.resolve(import.meta.dirname, '..');
const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));
const page = (t) => t.services.pages.find((p) => p.key === 'kurse');
const BOTH = [de, en].map((t) => ({ t, k: t.kursDemo, url: page(t).path, html: by[`${page(t).path.slice(1)}index.html`] }));

test('the demo says that it is made up, stands before the offer and is on these two pages only', () => {
  for (const { k, url, html } of BOTH) {
    const demo = html.slice(html.indexOf('<div class="kd card"'), html.indexOf('<script type="application/json" class="kd__data">'));
    assert.ok(demo.includes(`<span class="label label--peach">${k.tag}</span>`) && demo.includes(`<p class="kd__note">${k.note}</p>`), url);
    assert.ok(html.indexOf('<div class="kd card"') < html.indexOf('id="svc-does"'), `${url}: first try, then read`);
    // Without JavaScript the finished booking stands there: one more guest, the place is taken, the reminder is planned.
    assert.equal((demo.match(/<li class="is-new">/g) || []).length, 1, url);
    assert.ok(demo.includes(k.count.replace('{a}', 7).replace('{b}', 8)) && demo.includes(k.log[1]), url);
    assert.ok(!/\{\w+\}/.test(demo), `${url}: no open placeholder`);
  }
  assert.deepEqual(Object.keys(by).filter((f) => /data-kd|\.kd__phone/.test(by[f])).sort(), ['en/course-booking/index.html', 'kursanmeldung/index.html']);
});

test('DE and EN: the same demo, lists of the same length, dates that fit their weekday in 2027', () => {
  for (const f of ['modes', 'mails', 'dates', 'left', 'guests', 'log', 'effort', 'chat', 'todo', 'effortOld']) assert.equal(en.kursDemo[f].length, de.kursDemo[f].length, f);
  for (const f of ['does', 'steps', 'faq', 'related']) assert.equal(page(en)[f].length, page(de)[f].length, f);
  for (const { t, k } of BOTH) {
    const say = (d) => { const p = Object.fromEntries(new Intl.DateTimeFormat(t.locale, { weekday: 'short', day: 'numeric', month: 'long', timeZone: 'UTC' }).formatToParts(d).map((x) => [x.type, x.value])); return t.lang === 'de' ? `${p.weekday.slice(0, 2)}, ${p.day}. ${p.month}` : `${p.weekday} ${p.day} ${p.month}`; };
    const at = [[2, 13], [2, 21], [3, 9]].map(([m, d]) => new Date(Date.UTC(2027, m, d)));
    assert.deepEqual(k.dates.map(([d]) => d), at.map(say), t.lang);
    k.dates.forEach(([, , free, before], i) => assert.equal(before, free ? say(new Date(at[i] - 864e5)) : '', `${t.lang}: the reminder the evening before`));
  }
});

test('in a browser: booked in three taps, by email in six messages; nothing is sent or stored, the focus stays, no sideways scroll', { timeout: 120000 }, async () => {
  const server = await startServer({ root });
  const browser = await chromium.launch();
  try {
    for (const { k, url } of BOTH) for (const width of [320, 390, 1440]) {
      const at = `${url} @${width}`;
      const ctx = await browser.newContext({ viewport: { width, height: 844 } });
      const p = await ctx.newPage();
      const out = [], errors = [];
      p.on('request', (r) => { if (r.method() !== 'GET' || !r.url().startsWith(server.url)) out.push(`${r.method()} ${r.url()}`); });
      p.on('pageerror', (e) => errors.push(e.message));
      await p.goto(`${server.url}${url}#svc-example`, { waitUntil: 'load' });
      await p.waitForSelector('.kd.is-live');
      const see = () => p.evaluate(() => ({
        phone: document.querySelector('.kd__screen').innerText, high: document.querySelector('.kd__phone').offsetHeight,
        count: document.querySelector('.kd__count').textContent, fresh: document.querySelector('.kd__list .is-new')?.firstChild.textContent ?? '',
        log: [...document.querySelectorAll('.kd__log li:not(.is-wait)')].map((x) => (x.matches('.is-open') ? `( ) ${x.textContent}` : x.textContent)),
        focus: Boolean(document.activeElement.closest('.kd__screen')) && document.activeElement.offsetParent !== null,
        over: document.documentElement.scrollWidth - innerWidth,
      }));
      const taken = (n) => k.count.replace('{a}', n).replace('{b}', 8);
      let s = await see();
      const { high } = s;
      assert.deepEqual([s.count, s.fresh, s.log], [taken(6), '', []], at);
      assert.equal(await p.locator('.kd__opt:disabled').count(), 1, `${at}: the full course cannot be chosen`);

      await p.locator('.kd__opt').first().click();
      assert.ok(await p.evaluate(() => document.activeElement.matches('.kd__field input')), `${at}: the name field has the focus`);
      await p.fill('.kd__field input', '<b>Zoe</b>'); // typed text stays text
      await p.keyboard.press('Enter');
      s = await see();
      assert.ok(s.phone.includes(k.pay) && s.phone.includes(k.price) && s.focus, `${at}: price and clear button before booking`);
      await p.locator('.kd__btn').first().click();
      s = await see();
      assert.ok(s.phone.includes(k.doneT.replace('{name}', '<b>Zoe</b>')), at);
      assert.deepEqual([s.count, s.fresh, s.log.length, s.focus], [taken(7), '<b>Zoe</b>', 3, true], `${at}: booked`);
      assert.ok(s.high === high && s.over <= 0, `${at}: phone ${high} -> ${s.high} px, ${s.over} px sideways`);

      await p.locator('.kd__mode').first().click();
      s = await see();
      assert.deepEqual([s.count, s.log.length, s.log.filter((x) => x.startsWith('( )')).length], [taken(6), k.todo.length, k.todo.length], `${at}: six jobs open`);
      for (let i = 1; i < k.chat.length; i += 1) await p.locator('.kd__btn').click();
      s = await see();
      assert.deepEqual([s.count, s.fresh, s.log, s.focus], [taken(7), k.nameDefault, k.todo, true], `${at}: the same place by email, all jobs done`);
      assert.ok(s.high === high && s.over <= 0, at);
      await p.locator('.kd__btn').click();
      assert.equal(await p.locator('.kd').getAttribute('data-mode'), 'neu', `${at}: back to online`);

      const kept = await p.evaluate(() => [document.cookie, localStorage.length, sessionStorage.length].join('|'));
      assert.deepEqual([out, errors, kept, (await ctx.cookies()).length], [[], [], '|0|0', 0], at);
      await ctx.close();
    }
    // Without JavaScript: the finished booking, no buttons that do nothing.
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    const p = await ctx.newPage();
    await p.goto(`${server.url}${BOTH[0].url}`);
    assert.ok(await p.locator('.kd__done').isVisible() && await p.locator('.kd__log').isVisible());
    assert.equal(await p.locator('.kd button:visible').count(), 0);
    await ctx.close();
  } finally { await browser.close(); await server.close(); }
});
