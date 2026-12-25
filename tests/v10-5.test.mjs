// v10.5 «Farbe trennt» (Iva 25.12.2026): nothing melts into the page any more. Cards of the services and questions have full
// colours on light paper, the form says what is missing at the field and in one sentence above the button.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import config from '../src/config.json' with { type: 'json' };
import { pages } from '../src/build.mjs';
import { chromium } from '../src/qa/browsers.mjs';
import { startServer } from '../src/qa/serve.mjs';

const all = pages(config, { articles: [] });
const by = Object.fromEntries(all.map((p) => [p.file, p.html]));
const root = fileURLToPath(new URL('..', import.meta.url));
const HOMES = [['index.html', '/'], ['en/index.html', '/en/']];
const FORMS = all.filter((p) => p.html.includes('class="contact__form')).map((p) => p.file);
const urlOf = (f) => `/${f.replace(/index\.html$/, '')}`;

// Runs the jobs, six pages at a time.
async function browse(jobs, run) {
  const srv = await startServer({ root }); const br = await chromium.launch(); const todo = [...jobs];
  try {
    await Promise.all(Array.from({ length: 6 }, async () => {
      while (todo.length) {
        const [f, width, ...rest] = todo.shift();
        const p = await br.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        await p.route(/make\.com/, (r) => r.abort()); // never a real request
        await p.goto(srv.url.replace(/\/$/, '') + urlOf(f), { waitUntil: 'load' });
        await p.evaluate(() => document.fonts.ready);
        await run(p, f, width, ...rest);
        await p.close();
      }
    }));
  } finally { await br.close(); await srv.close(); }
}

test('courses on site: question, service, what the customer gets, price, example, buttons, in this order', () => {
  for (const [f] of HOMES) {
    const s = by[f].slice(by[f].indexOf('id="vor-ort"'));
    const at = ['vor__time', 'vor__title', 'vor__line', 'vor__price sv__price', 'vor__ticket', '<figcaption>', 'btn btn--sm btn--primary', 'text-link'].map((x) => s.indexOf(x));
    assert.ok(at.every((x, i) => x > 0 && (!i || x > at[i - 1])), `${f}: ${at}`);
    assert.match(by[f], /<section class="section services bg-paper edge" id="services"/, f);
  }
});

test('the error box is gone everywhere: pages, styles, script', () => {
  assert.equal(FORMS.length, 14, FORMS.join(' '));
  for (const p of all) assert.ok(!/errsum|data-summary/.test(p.html), p.file);
  for (const dir of ['assets/css', 'assets/js']) for (const n of readdirSync(`${root}/${dir}`).filter((x) => /\.(css|js)$/.test(x))) assert.ok(!/errsum|summaryOne|summaryMany/.test(readFileSync(`${root}/${dir}/${n}`, 'utf8')), n);
  for (const f of FORMS) {
    assert.match(by[f], /<div class="contact__submit">\n<p class="contact__missing" role="alert" hidden><\/p>/, f);
    for (const k of ['one', 'many', 'check', 'check-many']) assert.ok(by[f].includes(` data-missing-${k}="`), `${f}: ${k}`);
  }
});

test('a card and the section behind it never have the same colour (home and service pages, 390 and 1440); text on coloured cards at least 4.5:1', { timeout: 120000 }, async () => {
  let cards = 0; let texts = 0;
  await browse(FORMS.flatMap((f) => [[f, 390], [f, 1440]]), async (p, f, width) => {
    const r = await p.evaluate(() => {
      document.querySelectorAll('details').forEach((d) => { d.open = true; });
      const rgba = (s) => { const n = s.match(/[\d.]+/g).map(Number); return [n[0], n[1], n[2], n[3] ?? 1]; };
      const over = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3])).concat(1);
      const bg = (e) => { const b = rgba(getComputedStyle(e).backgroundColor); return b[3] === 1 || e === document.documentElement ? (e === document.documentElement ? over(b, [255, 255, 255, 1]) : b) : over(b, bg(e.parentElement)); };
      const lum = (c) => { const [r, g, b] = c.map((x) => { const v = x / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
      const name = (e) => e.id || e.className;
      const seen = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility === 'visible';
      const CARDS = '.card, .sv, .vor, .faq10__item, .faq10__ask, .svc-faq__item, .contact__main .contact__form, .svc-form, .contact__card, .contact__after';
      const same = []; let cards = 0;
      for (const e of document.querySelectorAll(CARDS)) {
        const sec = e.parentElement.closest('section'); // the demo of the KI page is itself a section
        // A card inside a card lies on the card; a section with a gradient has no one colour.
        if (!sec || !seen(e) || e.parentElement.closest(CARDS) || getComputedStyle(sec).backgroundImage.includes('linear-gradient')) continue;
        cards += 1;
        if (bg(e).join() === bg(sec).join()) same.push(name(e));
      }
      const low = []; let texts = 0;
      for (const box of document.querySelectorAll('.sv, .vor, .faq10__item, .faq10__ask, .svc-faq__item, .contact__main, .svc-form, .contact__after')) for (const e of box.querySelectorAll('*')) {
        if (e.closest('svg, [aria-hidden="true"], .hp') || !seen(e) || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
        texts += 1;
        const x = ratio(over(rgba(getComputedStyle(e).color), bg(e)), bg(e));
        if (x < 4.5) low.push(`${name(e)} ${x.toFixed(2)}`);
      }
      return { same, cards, low, texts };
    });
    cards += r.cards; texts += r.texts;
    assert.deepEqual(r.same, [], `${f} @${width}: same colour as the section`);
    assert.deepEqual(r.low, [], `${f} @${width}: contrast`);
  });
  assert.ok(cards > 300 && texts > 1500, `${cards} cards, ${texts} texts looked at`);
});

test('on / every service has its own full colour, neighbours in the questions differ', { timeout: 60000 }, async () => {
  await browse([...HOMES.map(([f]) => f), 'kursanmeldung/index.html'].flatMap((f) => [[f, 390], [f, 1440]]), async (p, f, width) => {
    const r = await p.evaluate(() => {
      const c = (s) => [...document.querySelectorAll(s)].map((e) => getComputedStyle(e).backgroundColor);
      return { cards: c('.sv, .vor'), top: [...document.querySelectorAll('.sv, .vor')].map((e) => getComputedStyle(e).borderTopWidth), faq: [...document.querySelectorAll('.faq10__col, .faqs__card')].map((g) => [...g.querySelectorAll('.faq10__item, .svc-faq__item')].map((e) => getComputedStyle(e).backgroundColor)) };
    });
    if (r.cards.length) assert.ok(new Set(r.cards).size === 4 && r.top.every((x) => x === '0px'), `${f} @${width}: ${JSON.stringify(r)}`);
    assert.ok(r.faq.length && r.faq.every((g) => g.every((x, i) => !i || x !== g[i - 1])), `${f} @${width}: ${JSON.stringify(r.faq)}`);
  });
});

test('the form: message at the field, one sentence that counts down, «prüfen» for a wrong e-mail, the focus on the first field that needs it; nothing is sent', { timeout: 60000 }, async () => {
  const T = { de: { many: (n) => `Bitte füllen Sie noch die ${n} markierten Felder aus.`, one: 'Bitte füllen Sie noch das markierte Feld aus.', check: 'Bitte prüfen Sie noch das markierte Feld.', checkMany: (n) => `Bitte prüfen Sie noch die ${n} markierten Felder.` }, en: { many: (n) => `Please fill in the ${n} marked fields.`, one: 'Please fill in the marked field.', check: 'Please check the marked field.', checkMany: (n) => `Please check the ${n} marked fields.` } };
  await browse([['index.html', 390], ['en/index.html', 1440], ['kursanmeldung/index.html', 390], ['en/emails-going-to-spam/index.html', 768]], async (p, f, width) => {
    const t = T[f.startsWith('en/') ? 'en' : 'de']; const at = `${f} @${width}`;
    const sent = []; p.on('request', (r) => { if (r.method() === 'POST') sent.push(r.url()); });
    await p.evaluate(() => document.querySelector('.contact__form').scrollIntoView());
    await p.waitForFunction(() => window.__cfReady === true, null, { timeout: 15000 });
    const now = () => p.evaluate(() => { const m = document.querySelector('.contact__missing'); return { say: m.hidden ? '' : m.textContent, focus: document.activeElement.id, bad: [...document.querySelectorAll('.contact__form [aria-invalid="true"]')].map((e) => e.id), err: [...document.querySelectorAll('.contact__form .field__err')].filter((e) => !e.hidden).map((e) => [e.id, getComputedStyle(e, '::before').content]), linked: [...document.querySelectorAll('.contact__form [aria-invalid="true"]')].every((e) => e.getAttribute('aria-describedby').split(' ').some((i) => document.getElementById(i)?.textContent)) }; });
    assert.equal((await now()).say, '', at);
    await p.click('.contact__send');
    let r = await now();
    assert.deepEqual([r.say, r.focus, r.bad.length, r.err.length, r.linked], [t.many(3), 'cf-name', 3, 3, true], `${at}: ${JSON.stringify(r)}`);
    assert.ok(r.err.every((x) => x[1] === '"!"'), at);
    const top = await p.evaluate(() => { const l = document.querySelector('label[for="cf-name"]').getBoundingClientRect(); const h = document.querySelector('.site-header').getBoundingClientRect(); return [l.top, h.bottom, innerHeight]; });
    assert.ok(top[0] >= top[1] && top[0] < top[2], `${at}: the label of the field with the focus is in view ${top}`);
    await p.fill('#cf-name', 'Anna Test');
    assert.equal((await now()).say, t.many(2), at);
    await p.fill('#cf-email', 'anna@beispiel');
    assert.equal((await now()).say, t.checkMany(2), at);
    await p.fill('#cf-text', 'Test');
    assert.equal((await now()).say, t.check, at);
    await p.click('.contact__send');
    r = await now();
    assert.deepEqual([r.say, r.focus, r.bad], [t.check, 'cf-email', ['cf-email']], at);
    await p.fill('#cf-email', '');
    assert.equal((await now()).say, t.one, at);
    await p.fill('#cf-email', 'anna@example.com');
    r = await now();
    assert.deepEqual([r.say, r.bad.length, r.err.length], ['', 0, 0], at);
    assert.deepEqual(sent.filter((u) => /make\.com/.test(u)), [], at);
  });
});

test('the example ticket keeps every line whole and nothing covers the text, 320 to 1440', { timeout: 60000 }, async () => {
  await browse(HOMES.flatMap(([f]) => [320, 340, 360, 375, 390, 599, 600, 680, 768, 960, 1440].map((w) => [f, w])), async (p, f, width) => {
    const r = await p.evaluate(() => {
      const text = (e) => { const g = document.createRange(); g.selectNodeContents(e); return [g.getBoundingClientRect(), new Set([...g.getClientRects()].map((x) => Math.round(x.top))).size]; };
      const t = document.querySelector('.vor__ticket').getBoundingClientRect(); const l = document.querySelector('.vor__left').getBoundingClientRect();
      return { left: l.right <= t.right && l.bottom <= t.bottom, lines: [...document.querySelectorAll('.vor__mid > span')].map((e) => { const [b, n] = text(e); return { text: e.textContent, n, inside: b.right <= t.right, free: b.right + 4 <= l.left || b.bottom <= l.top }; }) };
    });
    assert.ok(r.left && r.lines.length === 2 && r.lines.every((x) => x.n === 1 && x.inside && x.free), `${f} @${width}: ${JSON.stringify(r)}`);
  });
});
