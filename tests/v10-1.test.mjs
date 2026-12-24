// v10.1 (Iva 23.12.2026, 13:00 to 13:06, after the talk with Claudia Witticke): the rules that must not come back broken.
// «ab» at every amount, Quick-Fix without one, 48 hours, no «Ein Satz reicht», one gender rule, KI said with its proof.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pages, llmsTxt } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';
import { fileURLToPath } from 'node:url';
import { startServer } from '../src/qa/serve.mjs';
import { chromium } from '../src/qa/browsers.mjs';

const all = pages(config, { live: {} });
const by = Object.fromEntries(all.map((p) => [p.file, p.html]));
// Everything a person or a search engine reads: the text, titles, descriptions, form data and the structured data.
const read = (h) => h.replace(/<style[\s\S]*?<\/style>|<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, ' ').replace(/<[^>]*?(?:content|placeholder|data-text|aria-label)="([^"]*)"[^>]*>/g, ' $1 ').replace(/<[^>]+>/g, ' ').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ');
const files = [...Object.entries(by).map(([f, h]) => [f, read(h)]), ['llms.txt', llmsTxt(config)]];

test('prices: «ab» or «from» at every amount of a service, on every page, in llms.txt and in the structured data; no «fix», no 290', () => {
  for (const [f, x] of files) {
    assert.ok(!/\b290\b|€ fix|€\d[\d.,]* fixed|Festpreis|[Ff]este Preise|[Ff]ixed price|Stundensatz statt|statt Stundensatz/.test(x), `${f}: ${(x.match(/.{30}(\b290\b|€ fix|Festpreis|[Ff]este Preise|[Ff]ixed price).{20}/) || [])[0]}`);
    for (const m of x.matchAll(/(\S+ )(490|990|2\.000) €/g)) assert.match(m[1], /(^|[(">])[Aa]b $/, `${f}: ${m[0]}`);
    for (const m of x.matchAll(/(\S+ )€(490|990|2,000)\b/g)) assert.match(m[1], /(^|[(">])[Ff]rom $/, `${f}: ${m[0]}`);
  }
  for (const p of all) {
    const graph = JSON.parse(p.html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    for (const o of graph.flatMap((n) => n.offers ?? [])) {
      assert.equal(o.price, undefined, `${p.file}: never the exact price`);
      if (o.priceCurrency) assert.ok(o.priceSpecification.minPrice > 0, `${p.file}: ${o.name}`);
    }
  }
  const quick = JSON.parse(by['launch-technik/index.html'].match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find((n) => n['@type'] === 'Service').offers.find((o) => o.name === 'Quick-Fix');
  assert.deepEqual([quick.priceCurrency, quick.description], [undefined, 'Den Preis nenne ich Ihnen, bevor ich anfange.']);
});

test('Quick-Fix: help while the launch is running, a start is promised and never a repair time; reserved or by phone', () => {
  for (const f of ['index.html', 'launch-technik/index.html']) {
    const h = by[f];
    const q = read(h.slice(h.indexOf('<li class="sv sv--quick'), h.indexOf('</li>\n</ul>', h.indexOf('id="pkg-quick"'))));
    for (const s of ['Während des Launches', 'Ich helfe, wenn etwas hakt', 'Launch-Tag reserviert', 'Nicht reserviert', 'Montag bis Donnerstag, 14 bis 18 Uhr', 'Wenn ich frei bin, helfe ich am selben Tag.']) assert.ok(q.includes(s), `${f}: ${s}`);
  }
  for (const [f, x] of files) assert.ok(!/innerhalb einer Woche|within one week|24\/7|Soforthilfe|\bSOS\b|garantiert/.test(x), f);
});

test('48 hours on every page, no working days; no «Ein Satz reicht», no «Ich lese Ihre Anfrage selbst»', () => {
  for (const [f, x] of files) assert.ok(!/(zwei|2) Werktage|two working days|Ein Satz reicht|One sentence is enough|lese Ihre Anfrage selbst|read your request myself/.test(x), f);
  for (const f of ['index.html', 'danke/index.html', 'launch-technik/index.html', 'kursanmeldung/index.html']) assert.ok(read(by[f]).includes('48 Stunden (Montag bis Freitag)'), f);
  for (const f of ['en/index.html', 'en/thanks/index.html', 'en/course-booking/index.html']) assert.ok(read(by[f]).includes('48 hours'), f);
  // What people get after the form: reply with times, call, quote with a schedule.
  assert.deepEqual(de.s4.contact.after.steps.map((s) => s.split(/[ ,]/)[0]), ['Antwort', 'Gespräch', 'Angebot']);
  // The two pages with their own question have their own hints and example.
  for (const t of [de, en]) for (const s of t.services.pages) {
    const h = by[`${s.path.slice(1)}index.html`];
    for (const x of s.formHints ?? t.s4.contact.form.hints) assert.ok(h.includes(`<li>${x.replace(/'/g, '&#39;')}</li>`) || h.includes(`<li>${x}</li>`), `${s.path}: ${x}`);
  }
});

test('one gender rule (v101/gender.json): neutral first, no colon form, nobody is «eine Käuferin» in general', () => {
  for (const [f, x] of files) if (!f.startsWith('en/')) assert.ok(!/\p{L}:innen|\p{L}\*innen|Käuferin|Ihre Kundin\b|eine Kundin\b|Teilnehmerin/u.test(x), `${f}: ${(x.match(/.{20}(:innen|Käuferin|Ihre Kundin|eine Kundin).{10}/) || [])[0]}`);
});

test('KI (Iva 23.12.2026): one sentence on home with its proof beside it, on the KI page what follows from it; never «Experte»', () => {
  const h = by['index.html'];
  const k = h.slice(h.indexOf('id="ki"'), h.indexOf('id="vor-ort"'));
  assert.ok(k.includes('Ich arbeite viel mit KI und kenne mich gut damit aus') && k.includes('gibt ein Mensch frei') && k.includes('href="/ki-antwortentwuerfe/"'));
  assert.ok(by['en/index.html'].includes('I work with AI a lot and know it well') && by['ki-antwortentwuerfe/index.html'].includes('Deshalb weiß ich auch, wo sie danebenliegt'));
  for (const [f, x] of files) assert.ok(!/KI-Expert|KI-Spezialist|AI expert|AI specialist/i.test(x), f);
});

test('the launch as a line of days: six stops with day, risk, check and tools, only tools Iva works with', () => {
  const OWN = ['Leadpages', 'WordPress', 'Wix', 'ActiveCampaign', 'Zoom', 'Stripe', 'Zapier', 'Make', 'Quaderno', 'GoHighLevel', 'Google Apps Script'];
  for (const t of [de, en]) {
    for (const s of t.v10.line.stops) for (const k of ['icon', 'day', 'name', 'risk', 'test', 'tools']) assert.ok(s[k], `${s.name} ${k}`);
    for (const x of t.v10.line.stops.flatMap((s) => s.tools.replace(/,? ?(Domain-Einträge|domain records) \([^)]*\)/, '').split(', ')).filter(Boolean)) assert.ok(OWN.includes(x), x);
  }
  for (const f of ['index.html', 'en/index.html', 'launch-technik/index.html', 'en/course-launch-tech/index.html']) {
    const l = by[f].slice(by[f].indexOf('<div class="ll card">'), by[f].indexOf('</ol>', by[f].indexOf('<div class="ll card">')));
    assert.equal((l.match(/<li class="ll__stop">/g) || []).length, 6, f);
    assert.ok(!/<a |<button|tabindex/.test(l), `${f}: a picture with text, nothing to click`);
  }
});

test('Datenschutz says what the site does: the pause in the browser, the package and page in the form, phone and Zoom', () => {
  const d = read(by['datenschutz/index.html']);
  for (const s of ['localStorage', 'sessionStorage', 'das gewählte Paket, die Seite, von der Sie schreiben', 'Zoom Communications, Inc., USA', 'Anfragen ohne Auftrag lösche ich nach spätestens 12 Monaten']) assert.ok(d.includes(s), s);
  const e = read(by['en/privacy/index.html']);
  for (const s of ['localStorage', 'the chosen package, the page you write from', 'Zoom Communications, Inc., USA']) assert.ok(e.includes(s), s);
});

test('cards that are no links do not look like links: no pointer, no hover on services, stops and answers (launch.css, home.css)', () => {
  for (const f of ['launch', 'home']) {
    const css = readFileSync(new URL(`../assets/css/${f}.css`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of css.matchAll(/([^{}]+):hover/g)) assert.match(m[1], /sv__report|voice__logo/, `${f}: ${m[1].trim()}`);
    for (const m of css.matchAll(/([^{}]+)\{[^}]*cursor: pointer/g)) assert.match(m[1], /summary/, `${f}: ${m[1].trim()}`);
  }
});

test('second reading (23.12.2026): five services stay short on phones, the tools are named, words do not look like buttons', () => {
  for (const [f, t] of [['index.html', de], ['en/index.html', en]]) {
    const h = by[f];
    // The five lists are open in the HTML (no JS, computers) and fold on phones by the small script right after the cards.
    assert.equal((h.match(/<details class="sv__does sv__fold" open><summary class="sv__k">/g) || []).length, 5, f);
    assert.equal((h.match(/querySelectorAll\('\.sv__fold'\)/g) || []).length, 2, f);
    const box = h.slice(h.indexOf('<div class="svt">'), h.indexOf('</dl>', h.indexOf('<div class="svt">')));
    for (const x of ['Leadpages', 'ActiveCampaign', 'Zapier', 'Make', 'Stripe', 'Quaderno', 'GoHighLevel', 'Zoom']) assert.ok(box.includes(x), `${f}: ${x}`);
    // The number can be read beside Quick-Fix and in the first answer; the structured data has it as text.
    assert.ok(h.includes(`<span>${t.v10.services.quick.call} <span class="tel__n">${config.phone}</span></span></a>`), f);
    assert.ok(JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find((n) => n['@type'] === 'FAQPage').mainEntity[0].acceptedAnswer.text.includes(config.phone), f);
    // KI: words and one link, no drawn buttons.
    assert.ok(!h.slice(h.indexOf('id="ki"'), h.indexOf('id="vor-ort"')).includes('<svg class="pv"'), f);
  }
  const main = readFileSync(new URL('../assets/css/main.css', import.meta.url), 'utf8');
  for (const [css, sel] of [[main, '.ref__tools'], [readFileSync(new URL('../assets/css/musterbericht.css', import.meta.url), 'utf8'), '.mb-chip']]) assert.ok(!new RegExp(`\\${sel} \\{[^}]*border`).test(css), sel);
  // Austrian quotation marks on the German pages, no «…».
  for (const [f, x] of files) assert.ok(!/[«»]/.test(x), f);
});

// v10.1, third part (24.12.2026): shorter home page on phones, no hole beside a short card, a phone as tall as its content.
test('home on phones: two of the six stops, then the button; everything is open in the HTML; /launch-technik/ has no button', () => {
  for (const [f, t] of [['index.html', de], ['en/index.html', en]]) {
    const l = by[f].slice(by[f].indexOf('<div class="ll card">'), by[f].indexOf('class="ll__more"'));
    assert.ok(l.includes(`<button class="ll__all" type="button" hidden>${t.v10.line.all}</button>`), f);
    assert.ok(!l.includes('ll--short"') && l.includes("classList.toggle('ll--short'"), `${f}: only the script folds it`);
  }
  assert.deepEqual([de.v10.line.all, en.v10.line.all], ['Alle sechs ansehen', 'Show all six']);
  for (const [f, h] of Object.entries(by)) if (!/^(en\/)?index\.html$/.test(f)) assert.ok(!h.includes('ll__all" type'), f);
});

test('in a browser: the button shows all six, by finger and by key, nothing jumps; from 768 px and without JavaScript all six stand there; the package cards leave no hole', { timeout: 60000 }, async () => {
  const srv = await startServer({ root: fileURLToPath(new URL('..', import.meta.url)) });
  const br = await chromium.launch();
  const stops = (p) => p.evaluate(() => ({ seen: [...document.querySelectorAll('.ll__stop')].filter((x) => x.offsetHeight).length, button: document.querySelector('.ll__all')?.offsetHeight ?? 0, y: scrollY, over: document.documentElement.scrollWidth - innerWidth }));
  try {
    await Promise.all([['/', 390, 'tap'], ['/en/', 360, 'key'], ['/', 767, 'key'], ['/', 768, ''], ['/launch-technik/', 390, ''], ['/', 390, 'nojs']].map(async ([url, width, how]) => {
      const ctx = await br.newContext({ viewport: { width, height: 844 }, hasTouch: true, javaScriptEnabled: how !== 'nojs' });
      const p = await ctx.newPage();
      await p.goto(srv.url + url, { waitUntil: 'load' });
      const at = `${url} @${width} ${how}`;
      let s = await stops(p);
      if (how === 'tap' || how === 'key') {
        assert.ok(s.seen === 2 && s.button >= 44 && s.over <= 0, `${at}: ${JSON.stringify(s)}`);
        const b = p.locator('.ll__all');
        await b.scrollIntoViewIfNeeded();
        await p.waitForTimeout(500);
        const { y } = await stops(p);
        if (how === 'tap') await b.tap(); else { await b.focus(); await p.keyboard.press('Enter'); }
        s = await stops(p);
        assert.ok(s.seen === 6 && s.button === 0 && s.y === y && s.over <= 0, `${at}: ${JSON.stringify(s)}, scrolled from ${y}`);
        assert.ok(await p.evaluate(() => document.activeElement === document.querySelectorAll('.ll__name')[2]), `${at}: the focus stands on the third stop`);
        await p.setViewportSize({ width: 1440, height: 900 });
      }
      s = await stops(p);
      assert.ok(s.seen === 6 && s.button === 0, `${at}: ${JSON.stringify(s)}`);
      await ctx.close();
    }));
    await Promise.all([600, 820, 1440, 1920].flatMap((width) => ['/activecampaign-einrichten/', '/en/activecampaign-setup/'].map(async (url) => {
      const p = await br.newPage({ viewport: { width, height: 900 } });
      await p.goto(srv.url + url, { waitUntil: 'load' });
      const [a, b] = await p.$$eval('.svc-pkg', (c) => c.map((x) => { const r = x.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }));
      assert.ok(b.t >= a.b && Math.abs(a.l - b.l) < 1 && Math.abs(a.r - b.r) < 1, `${url} @${width}: one below the other, the same width`);
      await p.close();
    })));
  } finally { await br.close(); await srv.close(); }
});

// 24.12.2026: at 200 % the phone number stood 17 px outside the page, the chat of the demo was cut and «gebucht» broke letter by letter.
test('in a browser: with a system font of 200 % nothing leaves the page and every step of the demo is readable', { timeout: 60000 }, async () => {
  const srv = await startServer({ root: fileURLToPath(new URL('..', import.meta.url)) });
  const br = await chromium.launch();
  try {
    await Promise.all([['/', 360], ['/en/', 360], ['/launch-technik/', 360], ['/kursanmeldung/', 360], ['/kursanmeldung/', 390], ['/en/course-booking/', 360]].map(async ([url, width]) => {
      const ctx = await br.newContext({ viewport: { width, height: 800 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
      const p = await ctx.newPage();
      const cdp = await ctx.newCDPSession(p);
      const look = async (step) => {
        await cdp.send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } });
        await p.waitForTimeout(60);
        const s = await p.evaluate(() => {
          const k = document.querySelector('.kd__screen');
          return { root: getComputedStyle(document.documentElement).fontSize, over: document.documentElement.scrollWidth - document.documentElement.clientWidth, cut: k ? [k.scrollHeight - k.clientHeight, k.scrollWidth - k.clientWidth] : [0, 0], big: document.querySelector('.kd.is-live .kd__big')?.offsetWidth ?? 999 };
        });
        assert.ok(s.root === '32px' && s.over <= 0 && s.cut.every((x) => x <= 1) && s.big > 200, `${url} @${width} ${step}: ${JSON.stringify(s)}`);
      };
      await cdp.send('Page.setFontSizes', { fontSizes: { standard: 32, fixed: 26 } });
      await p.goto(srv.url + url, { waitUntil: 'load' });
      if (await p.locator('.kd').count()) {
        const hit = (q) => p.locator(q).first().evaluate((e) => e.click());
        await p.locator('.kd').scrollIntoViewIfNeeded();
        await p.waitForSelector('.kd.is-live');
        for (const q of ['.kd__opt', '.kd__btn', '.kd__btn', '.kd__mode[data-to=alt]', ...Array(5).fill('.kd__screen .kd__btn')]) { await hit(q); await look(q); }
      } else await look('page');
      await ctx.close();
    }));
  } finally { await br.close(); await srv.close(); }
});
