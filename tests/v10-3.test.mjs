// v10.3 (Iva 25.12.2026, the middle between v10.2 «слишком обратно» and v10.1 «слишком тяжёлая»): three cards in the order of a
// launch, each with a small film on top; «So arbeite ich», «Und KI?», «So läuft es ab», the questions and the contact of v10.1.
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

test('the three cards say exactly what Iva wrote: time, name, line, price, four points, button, link', () => {
  const s = services('index.html');
  const flat = (h) => h.replace(/<[^>]+>/g, '');
  const read = (id, end) => { const c = s.slice(s.indexOf(`id="pkg-${id}"`), s.indexOf(end)); const one = (re) => [...c.matchAll(re)].map((m) => flat(m[1])); return [...one(/<p class="sv__time">(.*?)<\/p>/g), ...one(/<h3 class="sv__name">(.*?)<\/h3>/g), ...one(/<p class="sv__line2">(.*?)<\/p>/g), ...one(/<p class="sv__price">(.*?)<\/p>/g), ...one(/<li>(.*?)<\/li>/g), ...one(/<a [^>]*>(.*?)<\/a>/g)]; };
  assert.deepEqual(read('launch', 'id="pkg-check"'), ['4 bis 6 Wochen vorher', 'Launch-Setup', 'Ich baue die Technik auf', 'ab 2.000 €', 'Anmeldeseite, Formular und Danke-Seite', 'E-Mails von der Bestätigung bis zur letzten Erinnerung', 'Zahlung, Rechnung und Kurszugang', 'Testkauf von der Anmeldung bis in den Kurs', 'Launch-Setup anfragen', 'Alles zum Launch-Setup']);
  assert.deepEqual(read('check', 'id="pkg-quick"'), ['2 bis 3 Wochen vorher', 'Launch-Generalprobe', 'Ich teste, was schon steht', 'ab 490 €', 'Anmelden am Handy und am Computer', 'Nachsehen, wo jede E-Mail landet', 'Kaufen im Testmodus, auch mit abgelehnter Karte', 'Protokoll mit allem, was noch zu tun ist', 'Generalprobe anfragen', 'Beispiel-Protokoll öffnen']);
  assert.deepEqual(read('quick', 'id="vor-ort"'), ['Während des Launches', 'Quick-Fix', 'Ich helfe, wenn etwas hakt', 'Preis vorab', 'Eingrenzen, was nicht geht und seit wann', 'Zwischenlösung, damit es weitergeht', 'Ursache beheben und testen', 'Alle finden, die keine E-Mail oder keinen Zugang bekommen haben', 'Quick-Fix anfragen', 'Anrufen: +43 677 634 614 04']);
});

test('prices: «ab» at each of the three amounts, Quick-Fix without one; one line of small print, nothing about 30 or 60 days', () => {
  assert.deepEqual(plain(services('index.html')).match(/(\S+ )?[\d.]+ €/g), ['ab 2.000 €', 'ab 490 €', 'ab 990 €']);
  assert.deepEqual(plain(services('en/index.html')).match(/(\S+ )?€[\d,]+/g), ['from €2,000', 'from €490', 'from €990']);
  for (const [f, fine] of [['index.html', 'Keine Umsatzsteuer (Kleinunternehmer). Für Unternehmen und Selbstständige.'], ['en/index.html', 'No VAT (small business). For businesses and the self-employed.']]) {
    const s = services(f);
    assert.ok(s.includes(`<p class="fine entries__fine">${fine}</p>`) && (s.match(/class="fine/g) || []).length === 1, f);
    assert.ok(!/\b(30|60) (Tage|days)|Festpreis|fixed price|Februar 2027|February 2027|4\. Januar|4 January/.test(plain(by[f])), f);
  }
});

// v10.5 (Iva 25.12.2026): the example comes after the price; the order itself is checked in tests/v10-5.test.mjs.
test('courses on site right under the three cards: question, service, result, button to the sample booking, a small link', () => {
  for (const [f, time, title, line, button, href, more, site] of [['index.html', 'Sie geben Kurse vor Ort?', 'Kursanmeldung online', 'Ihre Kundschaft wählt den Platz, bucht und zahlt selbst', 'Beispiel-Buchung ansehen', '/kursanmeldung/#svc-example', 'Kleine Website mit Buchung', '/website-one-pager/'], ['en/index.html', 'Do you run classes on site?', 'Online booking for your classes', 'Your customers choose a place, book and pay by themselves', 'See a sample booking', '/en/course-booking/#svc-example', 'Small website with booking', '/en/one-page-website/']]) {
    const s = services(f);
    assert.match(s, /<\/ul>\n<\/div>\n<\/div>\n<div class="vor card" id="vor-ort">\n<div class="vor__text">/, f);
    for (const x of [`<p class="vor__time">${time}</p>`, `<h3 class="vor__title">${title}</h3>`, `<p class="vor__line">${line}</p>`, `<a class="btn btn--sm btn--primary" href="${href}">${button}</a>`, `<a class="text-link" href="${site}">${more}</a>`]) assert.ok(s.includes(x), `${f}: ${x}`);
    assert.ok(by[href.replace(/^\//, '').replace(/#.*/, 'index.html')].includes('id="svc-example"'), 'the button lands on the demo');
  }
});

test('wishes of 23.12. that v10.2 had dropped: no «Ein Satz reicht», no «Ich lese Ihre Anfrage selbst», no «Zum Ausprobieren»; the line of the launch stays on /launch-technik/', () => {
  for (const [f] of HOMES) assert.ok(!/Ein Satz reicht|One sentence is enough|Ich lese Ihre Anfrage selbst|I read your (request|enquiry) myself|Ausprobieren<|Try it<|id="launch-linie"|class="ll /.test(by[f]), f);
  for (const f of ['launch-technik/index.html', 'en/course-launch-tech/index.html']) assert.equal((by[f].match(/<li class="ll__stop">/g) || []).length, 6, f);
});

test('in a browser, 320 to 2560 px: length, the pair 12 px apart and Quick-Fix clearly apart, films of one height, buttons and links on one line, every mascot whole inside its card, both quotes alike', { timeout: 90000 }, async () => {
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
      for (const sel of ['.film__pic', '.card']) { const k = m.closest(sel)?.getBoundingClientRect(); if (k && (box[0] < k.left || box[1] < k.top || box[2] > k.right || box[3] > k.bottom)) out.push(`${m.closest('[data-scene]')?.className} leaves ${sel}`); }
    }
    const rects = (s) => [...document.querySelectorAll(s)].map((x) => x.getBoundingClientRect());
    const tops = (s) => rects(s).map((r) => Math.round(r.top));
    const words = () => document.querySelector('main').innerText.split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x)).length;
    const v = rects('.voice'); const [a, b, q] = rects('.sv');
    const beside = Math.abs(a.top - b.top) < 1; const row = beside && Math.abs(q.top - a.top) < 1;
    const r = {
      out, mascots, over: document.documentElement.scrollWidth - innerWidth, height: document.documentElement.scrollHeight, words: words(),
      beside, row, near: Math.round(beside ? b.left - a.right : b.top - a.bottom), far: Math.round(row ? q.left - b.right : q.top - b.bottom),
      cards: [a, b, q].map((x) => Math.round(x.height)), wide: [a, b, q].map((x) => Math.round(x.width)), films: rects('.film__pic').map((x) => Math.round(x.height)), btn: tops('.sv .btn'), more: tops('.sv__actions .text-link'),
      photo: [...document.querySelectorAll('.voice__photo img')].map((x) => [x.offsetWidth, x.offsetHeight]).flat(),
      quotes: v.length === 2 && Math.abs(v[0].top - v[1].top) < 1, high: v.map((x) => Math.round(x.height)),
      about: Math.round(rects('.a9__text')[0].top - rects('.a9__photo')[0].top),
    };
    document.querySelectorAll('.faq10 details').forEach((d) => { d.open = true; });
    r.all = words();
    return r;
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
        const same = (x) => Math.max(...x) - Math.min(...x) <= 1;
        assert.ok(r.words <= 900 && r.all <= 1050 && r.over <= 0, `length: ${at}`);
        if (width === 390) assert.ok(r.height <= 9500, `phone: ${at}`);
        assert.ok(r.mascots === 4 && !r.out.length, `mascots: ${at}`);
        assert.ok(r.near === 12 && r.far >= 40 && r.beside === (width >= 768) && r.row === (width >= 1100), `groups: ${at}`);
        assert.ok(same(r.films) && r.films[0] >= 165 && r.films[0] <= 200, `films: ${at}`);
        const n = r.row ? 3 : r.beside ? 2 : 1;
        assert.ok([r.cards, r.btn, r.more].every((x) => same(x.slice(0, n))) && (!r.row || same(r.wide)), `lines: ${at}`);
        assert.deepEqual(r.photo, [96, 96, 96, 96], at);
        if (width >= 1280) assert.ok(r.quotes && same(r.high), `quotes: ${at}`);
        if (width >= 800) assert.ok(r.about === 0, `${at}: the text starts at the top edge of the photo`);
        await p.close();
      }
    }));
  } finally { await br.close(); await srv.close(); }
});

test('a tap on a film plays it again; with reduced motion or «Bewegung pausieren» it stays the finished picture', { timeout: 60000 }, async () => {
  const srv = await startServer({ root: fileURLToPath(new URL('..', import.meta.url)) });
  const br = await chromium.launch();
  try {
    await Promise.all([{}, { reducedMotion: 'reduce' }, { paused: true }].map(async ({ paused, ...o }) => {
      const c = await br.newContext({ viewport: { width: 1440, height: 900 }, ...o });
      if (paused) await c.addInitScript(() => localStorage.setItem('motion-paused', '1'));
      const p = await c.newPage();
      await p.goto(srv.url, { waitUntil: 'load' });
      await p.evaluate(() => document.querySelector('.svs').scrollIntoView({ block: 'start', behavior: 'instant' }));
      const still = Boolean(paused || o.reducedMotion);
      if (still) await p.waitForTimeout(1500); else await p.waitForFunction(() => [...document.querySelectorAll('.film__pic')].every((e) => e.dataset.film === 'end'), null, { timeout: 15000 });
      for (const k of ['setup', 'test', 'gap']) {
        const film = p.locator(`.film--${k} .film__pic`);
        await film.click({ position: { x: 150, y: 8 } });
        if (!still) { await p.waitForFunction((x) => document.querySelector(`.film--${x} .film__pic`).dataset.film === 'run', k, { timeout: 2000 }); continue; }
        await p.waitForTimeout(400);
        const at = await film.getAttribute('data-film');
        assert.ok(['end', null].includes(at), `${k} ${JSON.stringify(o)} ${paused}: ${at}`);
      }
      if (!still) await p.waitForFunction(() => [...document.querySelectorAll('.film__pic')].every((e) => e.dataset.film === 'end') && document.querySelector('.film__n').textContent === '47', null, { timeout: 8000 });
      await c.close();
    }));
  } finally { await br.close(); await srv.close(); }
});
