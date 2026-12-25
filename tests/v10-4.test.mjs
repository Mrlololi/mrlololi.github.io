// v10.4 (Iva 25.12.2026: «максимально подробную статистику»): our own visit counter and the honest texts about it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import { chromium } from '../src/qa/browsers.mjs';
import { COUNTER } from '../src/qa/counter.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (f) => readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const all = pages(config);
const by = Object.fromEntries(all.map((p) => [p.file, p.html]));
const part = (f, id) => by[f].match(new RegExp(`<section id="${id}">[\\s\\S]*?</section>`))[0];

test('privacy: «Keine Cookies» and the three paragraphs of «Besuchszählung» right after it (DE, EN)', () => {
  for (const [f, cookies, title, starts] of [
    ['datenschutz/index.html', '<h2 data-enter="lines">Keine Cookies</h2>\n<p>Diese Website setzt keine Cookies. Schriften, Skripte und Videos kommen vom eigenen Server. Nur wenn Sie auf „Bewegung pausieren“ klicken,', 'Besuchszählung', ['Damit ich weiß, welche Seiten gelesen werden, zähle ich Besuche mit einem eigenen Zähler. Er hält fest: welche Seiten geöffnet werden, wann, wie lange und wie weit gelesen wird, von welcher Website Sie kommen, ob Handy oder Computer, die Sprache des Browsers, das Land und in Österreich das Bundesland (in Graz die Stadt), auf welche Knöpfe geklickt wird und welche Felder im Kontaktformular ausgefüllt sind. Was Sie dort schreiben, sieht der Zähler nicht.', 'Damit mehrere Seiten als ein Besuch gelten, ', 'Der Zähler läuft bei Cloudflare (Cloudflare, Inc., USA), das als Auftragsverarbeiter für mich tätig ist ']],
    ['en/privacy/index.html', '<h2 data-enter="lines">No cookies</h2>\n<p>This website sets no cookies. Fonts, scripts and videos come from', 'Counting visits', ['To know which pages are read, I count visits with my own counter. ', 'To treat several pages as one visit, ', 'The counter runs at Cloudflare (Cloudflare, Inc., USA), which acts as my processor ']],
  ]) {
    assert.ok(part(f, 'cookies').includes(cookies), `${f}: cookies`);
    const sec = part(f, 'besuche');
    assert.ok(sec.includes(`<h2 data-enter="lines">${title}</h2>`), f);
    const ps = [...sec.matchAll(/<p>([^<]+)<\/p>/g)].map((m) => m[1]);
    assert.equal(ps.length, 3, f);
    starts.forEach((s, i) => assert.ok(ps[i].startsWith(s), `${f}: paragraph ${i + 1}`));
    assert.match(by[f], /<section id="cookies">[\s\S]*?<\/section>\n<section id="besuche">[\s\S]*?<\/section>\n<section id="email">/);
  }
});

test('no page claims «no analytics» or «no tracking» for this website any more; /qualitaet/ names the counter', () => {
  for (const [f, h] of Object.entries(by)) {
    const rest = h.replace(/<section id="langstarter">[\s\S]*?<\/section>/, ''); // Language Starter (Webprojekte) has no counter
    assert.ok(!/keine Analyse|[Tt]racking|no analytics|Tracking-Werkzeuge/.test(rest), f);
  }
  assert.match(by['datenschutz/index.html'], /<meta name="description" content="[^"]*keine Cookies, eigene Besuchszählung, Hosting/);
  assert.match(by['en/privacy/index.html'], /<meta name="description" content="[^"]*no cookies, own visit counter, hosted/);
  assert.ok(by['qualitaet/index.html'].includes('Keine Cookies, keine Anfragen an fremde Server beim Laden. Besuche zählt mein eigener Zähler.'));
  assert.equal(config.page_dates.qualitaet, '2026-12-25');
});

test('the script: one address, nothing stored in the browser, loaded last and not on the pages of the letters', () => {
  const g = read('assets/js/gaeste.js');
  assert.deepEqual(g.match(/https:\/\/[^'"`]+/g), [COUNTER]);
  assert.ok(!/localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|\.value(?!\.trim\(\)\))/.test(g));
  const m = read('assets/js/main.js').trimEnd().split('\n').at(-1);
  assert.equal(m, "if (!/^\\/(brief|entwurf|webprojekte)\\//i.test(location.pathname)) (window.requestIdleCallback || setTimeout)(() => import('./gaeste.js').catch(() => {}));");
  // The only addresses of other servers in our scripts: the counter (the form takes the Make address from the page).
  const js = readdirSync(path.join(root, 'assets/js'), { recursive: true }).map((f) => String(f).replaceAll('\\', '/')).filter((f) => /\.m?js$/.test(f));
  for (const f of js) for (const u of read(`assets/js/${f}`).replace(/^\s*\/\/.*$/gm, '').match(/https?:\/\/[a-z0-9.-]+/g) || []) assert.ok(/www\.w3\.org$/.test(u) || (f === 'gaeste.js' && COUNTER.startsWith(u)), `${f}: ${u}`);
  for (const [f, h] of Object.entries(by)) assert.ok(h.includes("import('/assets/js/main.js')"), f);
});

/* The built pages under the real host name (every answer comes from this folder), the counter's address answered here. */
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.avif': 'image/avif', '.json': 'application/json' };
async function visit(browser, { host = 'https://mrlololi.com', init = '', down = false, robot = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'de-DE' });
  await ctx.addInitScript(`Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => ${robot} }); window.__b = []; const bak = navigator.sendBeacon.bind(navigator); navigator.sendBeacon = (u, b) => { const o = [String(u), String(b)]; window.__b.push(o); ${down ? 'return bak(u, b);' : 'return true;'} }; ${init}`);
  const other = [];
  await ctx.route('**/*', (r) => {
    const u = new URL(r.request().url());
    if (u.origin !== host) { other.push(u.href); return r.abort(); }
    let f = path.join(root, decodeURIComponent(u.pathname));
    if (existsSync(f) && statSync(f).isDirectory()) f = path.join(f, 'index.html');
    const ok = existsSync(f);
    return r.fulfill({ status: ok ? 200 : 404, contentType: ok ? TYPES[path.extname(f)] || 'application/octet-stream' : 'text/html', body: readFileSync(ok ? f : path.join(root, '404.html')) });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const go = async (p) => { await page.goto(host + p, { waitUntil: 'load' }); await page.waitForTimeout(3200); };
  const sent = () => page.evaluate(() => window.__b.map(([u, b]) => ({ u, ...JSON.parse(b) })));
  return { ctx, page, go, sent, other, errors };
}

test('counter in the browser: one visit per page after a moment, buttons by name, never what someone writes, nothing stored', { timeout: 120000 }, async () => {
  const browser = await chromium.launch();
  try {
    const v = await visit(browser);
    await v.go('/?quelle=brief-test');
    const [first, ...more] = (await v.sent()).filter((x) => x.a === 'auf');
    assert.equal(more.length, 0);
    assert.deepEqual({ ...first, i: 0 }, { u: COUNTER, i: 0, a: 'auf', p: '/', r: '', q: 'brief-test', d: 'c', l: 'de' });
    assert.match(first.i, /^[0-9a-f]{16}$/);
    await v.page.locator('.contact__form').scrollIntoViewIfNeeded();
    await v.page.fill('#cf-name', 'Geheimer Name'); await v.page.fill('#cf-email', 'geheim@example.com'); await v.page.fill('#cf-text', 'Geheimer Text'); await v.page.locator('#cf-name').focus();
    await v.page.evaluate(() => { const a = document.querySelector('a[href^="tel:"]'); a.addEventListener('click', (e) => e.preventDefault()); a.click(); });
    const s = await v.sent();
    const names = s.filter((x) => x.a === 'tat').map((x) => x.n);
    for (const n of ['form', 'feld-name', 'feld-email', 'feld-text', 'telefon']) assert.equal(names.filter((x) => x === n).length, 1, `${n}: ${names}`);
    assert.ok(!/[Gg]eheim/.test(JSON.stringify(s)));
    const stored = await v.page.evaluate(() => [document.cookie, localStorage.length, sessionStorage.length]);
    assert.deepEqual(stored, ['', 0, 0]);
    // The other pages count too, the 404 page by its own name.
    for (const [p, want] of [['/impressum/', '/impressum/'], ['/en/privacy/', '/en/privacy/'], ['/danke/', '/danke/'], ['/gibt-es-nicht/', '/404']]) { await v.go(p); const a = (await v.sent()).filter((x) => x.a === 'auf'); assert.deepEqual(a.map((x) => x.p), [want]); }
    assert.deepEqual(v.other, []); assert.deepEqual(v.errors, []);
    await v.ctx.close();
  } finally { await browser.close(); }
});

test('counter: silent with «Do Not Track» or «Global Privacy Control», for robots and on any other host; the site is the same when it is down', { timeout: 120000 }, async () => {
  const browser = await chromium.launch();
  try {
    const on = (k, x) => `Object.defineProperty(Navigator.prototype, '${k}', { get: () => ${x}, configurable: true });`;
    await Promise.all([['gpc', { init: on('globalPrivacyControl', true) }], ['dnt', { init: on('doNotTrack', "'1'") }], ['robot', { robot: true }], ['other host', { host: 'https://kopie.example' }]].map(async ([name, o]) => {
      const v = await visit(browser, o);
      await v.go('/');
      assert.deepEqual(await v.sent(), [], name); assert.deepEqual(v.other, [], name);
      await v.ctx.close();
    }));
    const d = await visit(browser, { down: true });
    await d.go('/');
    assert.ok(d.other.every((u) => u === COUNTER), d.other.join(' '));
    assert.deepEqual(d.errors, []);
    await d.page.click('.site-footer .motion-toggle');
    assert.equal(await d.page.evaluate(() => document.documentElement.dataset.motion), 'paused');
    await d.ctx.close();
  } finally { await browser.close(); }
});
