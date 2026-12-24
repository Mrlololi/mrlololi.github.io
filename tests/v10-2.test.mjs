// v10.2 (Iva 24.12.2026: «главная стала слишком тяжёлой … главная не длиннее 800 слов. Все маскоты целиком внутри карточек от 320 до
// 2560 px. Цены всегда «ab», у Quick-Fix без цены»): the live home page (v9) with the first screen, the prices and the strip of v10.1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import { startServer } from '../src/qa/serve.mjs';
import { chromium } from '../src/qa/browsers.mjs';

const by = Object.fromEntries(pages(config, { live: {} }).map((p) => [p.file, p.html]));
const HOMES = [['index.html', '/'], ['en/index.html', '/en/']];
const plain = (h) => h.replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const services = (f) => { const h = by[f]; return h.slice(h.indexOf('id="services"'), h.indexOf('id="references"')); };

test('prices: «ab» at each of the three amounts, Quick-Fix without one; one line of small print, nothing about 30 or 60 days', () => {
  assert.deepEqual(plain(services('index.html')).match(/(\S+ )?[\d.]+ €/g), ['ab 490 €', 'ab 2.000 €', 'ab 990 €']);
  assert.deepEqual(plain(services('en/index.html')).match(/(\S+ )?€[\d,]+/g), ['from €490', 'from €2,000', 'from €990']);
  for (const [f, words, fine] of [['index.html', 'Preis vorab', 'Keine Umsatzsteuer (Kleinunternehmer). Für Unternehmen und Selbstständige.'], ['en/index.html', 'Price upfront', 'No VAT (small business). For businesses and the self-employed.']]) {
    const s = services(f);
    assert.ok(s.slice(s.indexOf('id="pkg-quick"'), s.indexOf('</article>')).includes(`<p class="offer__price">${words}</p>`), f);
    assert.ok(s.includes(`<p class="fine entries__fine">${fine}</p>`) && (s.match(/class="fine/g) || []).length === 1, f);
    assert.ok(!/\b(30|60) (Tage|days)|Festpreis|fixed price|Februar 2027|February 2027|4\. Januar|4 January/.test(plain(by[f])), f);
  }
});

test('the strip «Sie geben Kurse vor Ort?» right under the two cards: ticket, one sentence, price, button to the sample booking, a small link', () => {
  for (const [f, title, line, button, href, more, site] of [['index.html', 'Sie geben Kurse vor Ort?', 'Ihre Kundschaft bucht selbst: Platz wählen, zahlen, fertig.', 'Beispiel-Buchung ansehen', '/kursanmeldung/#svc-example', 'Kleine Website mit Buchung', '/website-one-pager/'], ['en/index.html', 'You run classes on site?', 'Your customers book by themselves: choose a place, pay, done.', 'See a sample booking', '/en/course-booking/#svc-example', 'Small website with booking', '/en/one-page-website/']]) {
    const s = services(f);
    assert.match(s, /<\/article>\n<\/div>\n<div class="vor card" id="vor-ort">\n<p class="vor__ticket" role="img" aria-label="[^"]+">/, f);
    for (const x of [`<h3 class="vor__title">${title}</h3>`, `<p>${line}</p>`, `<a class="btn btn--sm btn--primary" href="${href}">${button}</a>`, `<a class="text-link offer__more" href="${site}">${more}</a>`]) assert.ok(s.includes(x), `${f}: ${x}`);
    assert.ok(by[href.replace(/^\//, '').replace(/#.*/, 'index.html')].includes('id="svc-example"'), 'the button lands on the demo');
  }
});

test('what left the home page stays on /launch-technik/ and the KI page', () => {
  for (const [f] of HOMES) assert.ok(!/id="launch-linie"|class="ll |id="ki"|class="sv |faq10|vorort/.test(by[f]), f);
  for (const f of ['launch-technik/index.html', 'en/course-launch-tech/index.html']) assert.equal((by[f].match(/<li class="ll__stop">/g) || []).length, 6, f);
});

test('in a browser: at most 800 words that can be seen; every mascot whole inside its card from 320 to 2560 px; both quotes in cards of one height, the photo 96 px', { timeout: 90000 }, async () => {
  const srv = await startServer({ root: fileURLToPath(new URL('..', import.meta.url)) });
  const br = await chromium.launch();
  const look = () => {
    const seen = (e) => { const c = getComputedStyle(e); return c.opacity !== '0' && c.display !== 'none' && c.visibility !== 'hidden' && !e.closest('defs,clipPath,mask'); };
    const out = []; let mascots = 0;
    for (const m of document.querySelectorAll('main svg.mascot')) {
      if (!m.getClientRects().length || getComputedStyle(m).visibility === 'hidden') continue;
      const b = [...m.querySelectorAll('path,circle,ellipse,rect,line,polygon,polyline')].filter(seen).map((x) => x.getBoundingClientRect()).filter((r) => r.width || r.height);
      const box = [Math.min(...b.map((r) => r.left)), Math.min(...b.map((r) => r.top)), Math.max(...b.map((r) => r.right)), Math.max(...b.map((r) => r.bottom))];
      mascots += 1;
      for (const sel of ['.fl9', '.card']) { const k = m.closest(sel)?.getBoundingClientRect(); if (k && (box[0] < k.left || box[1] < k.top || box[2] > k.right || box[3] > k.bottom)) out.push(`${m.closest('[data-scene]')?.className} leaves ${sel}`); }
    }
    const v = [...document.querySelectorAll('.voice')].map((x) => x.getBoundingClientRect());
    return {
      out, mascots, over: document.documentElement.scrollWidth - innerWidth,
      words: document.querySelector('main').innerText.split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x)).length,
      photo: [...document.querySelectorAll('.voice__photo img')].map((x) => [x.offsetWidth, x.offsetHeight]).flat(),
      beside: v.length === 2 && Math.abs(v[0].top - v[1].top) < 1, high: v.map((r) => Math.round(r.height)),
      about: Math.round(document.querySelector('.a9__text').getBoundingClientRect().top - document.querySelector('.a9__photo').getBoundingClientRect().top),
    };
  };
  const jobs = HOMES.flatMap(([, url]) => [320, 360, 390, 430, 600, 768, 800, 960, 1100, 1280, 1440, 1920, 2560].map((w) => [url, w]));
  try {
    await Promise.all(Array.from({ length: 4 }, async () => {
      while (jobs.length) {
        const [url, width] = jobs.shift();
        const p = await br.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
        await p.goto(srv.url.replace(/\/$/, '') + url, { waitUntil: 'load' });
        await p.evaluate(() => document.fonts.ready);
        const r = await p.evaluate(look);
        const at = `${url} @${width}: ${JSON.stringify(r)}`;
        assert.ok(r.words <= 800 && r.over <= 0, at);
        assert.ok(r.mascots === 5 && !r.out.length, at);
        assert.deepEqual(r.photo, [96, 96, 96, 96], at);
        if (width >= 1280) assert.ok(r.beside && r.high[0] === r.high[1], at);
        if (width >= 800) assert.ok(r.about === 0, `${at}: the text starts at the top edge of the photo`);
        await p.close();
      }
    }));
  } finally { await br.close(); await srv.close(); }
});
