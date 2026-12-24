// Stage 6 «Klarer und kürzer» (docs/PROMPT_Stage6_Klarer_2026-10-29.md, v2): the static checks
// of section 5. Browser checks (layout gate, reduced motion, no JS, autoplay rule): stage6-browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pages } from '../src/build.mjs';
import { notFound } from '../src/templates/legal.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const all = pages(config, { live: {} });
const byFile = Object.fromEntries(all.map((p) => [p.file, p.html]));
const deHome = byFile['index.html'];
const enHome = byFile['en/index.html'];
const css = ['components', 'main'].map((f) => readFileSync(new URL(`../assets/css/${f}.css`, import.meta.url), 'utf8')).join('\n');
const main = (h) => h.slice(h.indexOf('<main'), h.indexOf('</main>'));
const text = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const ldOf = (h) => JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);

test('home: block order of v10.3; no diagram, problem cards, tools strip, video, chooser, demo or run log', () => {
  for (const h of [deHome, enHome].map((x) => x.slice(x.indexOf('<main')))) {
    assert.ok(!/id="ki-demo"|class="kidemo|id="ki-rechner"|id="finder"|class="chat\b|id="signup"|class="ribbon|class="trows|class="notdo"/.test(h));
    assert.ok(!/id="problems"|id="video"|data-video|tools__list|class="marquee|data-wf16|class="pc card|ref card|class="path"/.test(h), 'v9: these left the page');
    // Iva 25.12.2026: the strip right under the three cards, «Und KI?» with the person, no «Zum Ausprobieren», no «Wo ein Launch hängen bleiben kann».
    const order = ['hero-title', 'id="services"', 'id="pkg-launch"', 'id="pkg-check"', 'id="pkg-quick"', 'id="vor-ort"', 'id="references"', 'id="about"', 'id="ki"', 'id="process"', 'id="faq"', 'id="contact"'];
    assert.ok(!/id="launch-linie"|class="ll |class="tile|projects-title/.test(h));
    const at = order.map((k) => h.indexOf(k));
    assert.ok(at.every((x, i) => x > 0 && (i === 0 || x > at[i - 1])), `order ${at}`);
  }
});

test('hero (v9): photo, H1, one sentence, one primary button, the prices link, one trust line', () => {
  for (const h of [deHome, enHome]) {
    const hero = h.slice(h.indexOf('<section class="hero'), h.indexOf('</section>'));
    assert.equal((hero.match(/class="btn /g) || []).length, 1, 'one button');
    assert.equal((hero.match(/<p class="lead">/g) || []).length, 1);
    assert.equal((hero.match(/<p class="hero__proof">/g) || []).length, 1);
    assert.ok(!/seit 2026|since 2026/.test(hero), 'no «seit 2026» in the hero');
    assert.match(hero, /<img src="\/assets\/img\/hero-iva-m-400\.jpg"[^>]*width="800" height="640" fetchpriority="high"/);
    assert.ok(!/data-magnet|data-wave|data-tilt/.test(h), 'no magnet, letter wave or tilt');
  }
  // 23.12.2026: for everyone who runs courses, online or on site.
  assert.ok(deHome.includes('<p class="lead">Für alle, die Kurse anbieten, online oder vor Ort: Ich richte Anmeldung, Zahlung und Bestätigung ein und teste alles, bevor es losgeht.</p>'));
});

test('nav: Leistungen, Ablauf, Über mich, Kontakt (EN alike; v10.3, Iva 25.12.2026: «Ablauf» instead of «Ausprobieren»)', () => {
  assert.deepEqual(de.nav.map((n) => n.label), ['Leistungen', 'Ablauf', 'Über mich', 'Kontakt']);
  assert.deepEqual(en.nav.map((n) => n.label), ['Services', 'How it works', 'About', 'Contact']);
  assert.match(deHome, /<li><a href="#process">Ablauf<\/a><\/li>/);
});

// Stage 6g: one <video> with both files in data attributes (video.js picks one by orientation);
// no native controls before the first play (one set of controls at a time).
test('video: only on the DE and EN launch pages (v9), preload none, one element, no src yet', () => {
  const withVideo = all.filter((p) => p.html.includes('data-video')).map((p) => p.file).sort();
  assert.deepEqual(withVideo, ['en/course-launch-tech/index.html', 'launch-technik/index.html']);
  for (const f of ['launch-technik/index.html']) {
    const h = byFile[f];
    const vids = h.match(/<video\b[^>]*>/g);
    assert.equal(vids.length, 1, f);
    for (const v of vids) {
      assert.match(v, /preload="none"/);
      assert.ok(!/\bcontrols\b/.test(v), 'controls only after the first play');
      assert.match(v, /data-wide="\/assets\/video\/anmeldung-16x9\.mp4" data-tall="\/assets\/video\/anmeldung-9x16\.mp4"/);
      assert.match(v, /\bplaysinline\b/);
      assert.match(v, /\bmuted\b/);
      assert.ok(!/\sautoplay\b/.test(v), 'no autoplay');
      assert.ok(!/\ssrc=/.test(v), 'src only from the script');
    }
    // Stage 6g: the chapters as a small list inside the transcript, not big buttons under the video.
    const tr = h.slice(h.indexOf('<details class="vid__text'), h.indexOf('</details>', h.indexOf('<details class="vid__text')));
    assert.equal((tr.match(/<button class="vid__chip" type="button" data-t="[\d.]+" aria-label="Video ab \d:\d\d abspielen: [^"]+">/g) || []).length, 5);
    assert.match(tr, /<p class="vid__chapters-title" id="vid-chapters">Kapitel<\/p>/);
    assert.match(h, /aria-label="Video ab 0:04 abspielen: Warteschlange">[\s\S]*?<span class="vid__time">0:04<\/span> Warteschlange<\/button>/);
    for (const scene of de.s6.b.scenes) assert.ok(h.includes(scene.replace(/«/g, '«')), scene);
    assert.match(h, /<summary>Text des Videos<\/summary>/);
    for (const line of de.s6.video.lines) assert.ok(h.includes(line.replace('&', '&amp;')), line);
    assert.ok(!/youtube|vimeo/i.test(h));
  }
  assert.match(byFile['launch-technik/index.html'], /50 Sekunden ansehen/);
  for (const f of ['anmeldung-16x9.mp4', 'anmeldung-9x16.mp4']) {
    const size = readFileSync(new URL(`../assets/video/${f}`, import.meta.url)).length;
    assert.ok(size <= 6 * 1024 * 1024, `${f}: ${size}`);
  }
  for (const f of ['anmeldung-16x9.webp', 'anmeldung-9x16.webp']) assert.ok(readFileSync(new URL(`../assets/video/${f}`, import.meta.url)).length <= 150 * 1024, f);
});

test('VideoObject on the DE and EN launch pages, not on home (v9): every required field', () => {
  for (const f of ['launch-technik/index.html']) {
    const v = ldOf(byFile[f])['@graph'].find((n) => n['@type'] === 'VideoObject');
    assert.ok(v, f);
    assert.equal(v.name, 'Der Weg einer Anmeldung');
    assert.ok(v.description.length > 50);
    assert.equal(v.uploadDate, '2026-10-29');
    assert.equal(v.duration, 'PT50S');
    assert.equal(v.inLanguage, 'de');
    assert.equal(v.contentUrl, 'https://mrlololi.com/assets/video/anmeldung-16x9.mp4');
    assert.ok(v.thumbnailUrl.every((u) => u.startsWith('https://mrlololi.com/assets/video/')));
  }
  assert.ok(ldOf(byFile['en/course-launch-tech/index.html'])['@graph'].some((n) => n['@type'] === 'VideoObject'));
  for (const h of [deHome, enHome]) assert.ok(!ldOf(h)['@graph'].some((n) => n['@type'] === 'VideoObject'), 'no VideoObject without a video');
});

test('services on home (v10.3, Iva 25.12.2026): Launch-Setup and Generalprobe in the red group, Quick-Fix in the blue one, one button and one link each; then the strip for courses on site; one fine line', () => {
  const s = deHome.slice(deHome.indexOf('id="services"'), deHome.indexOf('id="references"'));
  const all = (re) => [...s.matchAll(re)].map((m) => m[1]);
  assert.deepEqual(all(/<p class="svs__label"[^>]*>([^<]+)<\/p>/g), ['Ihr Launch steht bevor', 'Ihr Launch läuft']);
  assert.deepEqual(all(/<li class="sv sv--\w+ card" id="pkg-(\w+)">/g), ['launch', 'check', 'quick']);
  assert.ok(s.indexOf('svs__group--during') > s.indexOf('id="pkg-check"') && s.indexOf('svs__group--during') < s.indexOf('id="pkg-quick"'));
  assert.deepEqual(all(/<p class="(?:vor__price )?sv__price">([^<]+)<\/p>/g), ['ab 2.000 €', 'ab 490 €', 'Preis vorab', 'ab 990 €']);
  assert.deepEqual(all(/<a class="btn (?:btn--sm )?btn--primary" href="([^"]+)">/g), ['/?paket=launch#contact', '/?paket=check#contact', '/?paket=quick#contact', '/kursanmeldung/#svc-example']);
  assert.deepEqual(all(/<figure class="film film--(\w+)">/g), ['setup', 'test', 'gap'], 'a moving picture on top of every card');
  assert.equal(s.split('Vereinfachtes Beispiel').length - 1, 3);
  assert.ok(!/item__bullets|access-line|Womit ich arbeite|Sie bekommen:|30-Tage-Zusage|\b(30|60) Tage/.test(s));
  assert.equal((s.match(/<p class="fine/g) || []).length, 1);
  assert.ok(!/Garantie/.test(text(s)));
});

test('«Nicht sicher, was passt?» once, under the offers; two quotes with their names (v9)', () => {
  assert.equal(deHome.split('Nicht sicher, was passt?').length - 1, 1);
  assert.ok(!deHome.includes('class="ctastrip"'));
  const refs = deHome.slice(deHome.indexOf('id="references"'), deHome.indexOf('id="about"'));
  assert.deepEqual([...refs.matchAll(/<li class="voice voice--(\w+) card">/g)].map((m) => m[1]), ['claudia', 'alex']);
  assert.match(refs, /Claudia Witticke, Online-Nähkurse/);
  assert.match(refs.replace(/<[^>]+>/g, ''), /Alexandra Fry, Geschäftsführerin FRY-CPC GmbH, Bern/);
});

test('about (v9): one paragraph of at most five sentences, photo, two chips; no timeline, tool rows or projects link', () => {
  for (const [h, first] of [[deHome, 'Ich bin Iva'], [enHome, 'Iva Tsatskrialashvili']]) {
    const a = h.slice(h.indexOf('id="about"'), h.indexOf('id="ki"')); // v10.3: «Und KI?» stands below with its own words
    const p = a.match(/<p>([\s\S]*?)<\/p>/g);
    assert.equal(p.length, 1);
    assert.ok(p[0].includes(first) && (text(p[0]).match(/[.!?](\s|$)/g) || []).length <= 5);
    assert.equal((a.match(/<p data-enter/g) || []).length, 0);
    assert.ok(!/path__stop|class="trow|about__project/.test(a));
  }
});

test('FAQ on home (v10.3, Iva 25.12.2026): the look of v10.1 (two columns, an icon at each question), folded, only the first open, answers of one or two sentences; the way to ask is there', () => {
  for (const [h, t] of [[deHome, de], [enHome, en]]) {
    const f = h.slice(h.indexOf('id="faq"'), h.indexOf('id="contact"'));
    const shown = [...f.matchAll(/<details class="faq10__item" id="faq-\d"( open)?>\n<summary><svg [\s\S]*?<\/svg><span>([^<]+)<\/span><\/summary>/g)];
    assert.deepEqual(shown.map((m) => m[2].replace(/&#39;/g, "'")), t.v9.faq.map(([q]) => q));
    assert.deepEqual(shown.map((m) => Boolean(m[1])), [true, false, false, false, false, false, false], 'only the first one open');
    for (const [q, a] of t.v9.faq) assert.ok((a.replace(/\{\w+\}/g, 'x').match(/[.!?](\s|$)/g) || []).length <= 2, `${q}: at most two sentences`);
    assert.equal((f.match(/<div class="faq10__col">/g) || []).length, 2);
    assert.ok(f.includes('faq10__ask'));
    assert.ok(!/faq__group|faq-reader|faq__logik|faq__chat|faq9/.test(f));
  }
  assert.ok(!/\.faq__list[^{]*\{[^}]*overflow/.test(css), 'no scroll container');
});

test('contact: the address stays visible under «E-Mail öffnen», «Text kopieren» with a read-only fallback', () => {
  const c = deHome.slice(deHome.indexOf('id="contact"'));
  assert.match(c, /<div class="contact__fallback">\n<p class="small">Öffnet sich nichts\? Schreiben Sie an <a href="mailto:hello@mrlololi\.com[^"]*">hello@mrlololi\.com<\/a><\/p>/);
  // Stage 6b: «Text kopieren» next to «E-Mail öffnen», the address with its own button; the mail starts «Hallo Iva, ich».
  assert.match(c, /E-Mail öffnen<\/a>\n<button class="btn btn--secondary contact__copy" type="button" hidden data-done="Text kopiert">Text kopieren<\/button>/);
  assert.match(c, /class="btn btn--secondary btn--sm contact__copymail"[^>]*>Adresse kopieren<\/button>/);
  assert.match(c, /<p class="brief__body">Hallo Iva,<br><br>Viele Grüße<\/p>/); // R4: the sentence after «Mehr Details»
  assert.match(c, /<textarea readonly rows="6"><\/textarea>/);
});

test('404: one page, noindex, both languages, link cards to home, every service, how it works, contact', () => {
  const h = byFile['404.html'];
  assert.match(h, /<meta name="robots" content="noindex">/);
  assert.match(h, /<h1>Hier ist die Leitung unterbrochen\.<\/h1>/);
  assert.match(h, /Diese Seite gibt es nicht \(mehr\)\. Kein Problem, hier geht es weiter:/);
  assert.match(h, /<section class="nf__in nf__alt" lang="en"[^>]*>\n<h2 id="nf-alt">The line is broken here\.<\/h2>/);
  for (const t of [de, en]) {
    const hrefs = [t.paths.home, ...t.services.pages.map((p) => p.path), `${t.paths.home}#process`, `${t.paths.home}#contact`];
    for (const href of hrefs) assert.ok(h.includes(`<a class="nf__card card" href="${href}">`), href);
  }
  assert.ok(!h.includes('/ratgeber/'), 'Ratgeber only when live');
  assert.ok(notFound(de, en, { ratgeber: true }).includes('href="/ratgeber/"'), 'Ratgeber once live');
});

test('KI page: three examples, steps as buttons, tone and approve, background collapsed, calculator bars', () => {
  const h = byFile['ki-antwortentwuerfe/index.html'];
  const data = JSON.parse(h.match(/data-examples="([^"]+)"/)[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
  assert.equal(data.length, 3);
  assert.match(h, /Zuerst die Kundenmail, dann der Entwurf\. Ihr Team prüft und gibt frei\./);
  assert.equal((h.match(/<button class="kisteps__btn chip" type="button" data-step="\d"/g) || []).length, 3);
  assert.match(h, /data-step="2" aria-current="step"/);
  assert.match(h, /<button class="kidemo__other btn btn--secondary btn--sm" type="button">Anderes Beispiel<\/button>/);
  assert.equal((h.match(/<button class="kitone chip"/g) || []).length, 3);
  assert.match(h, /<details class="kidemo__bg">\n<summary>Was im Hintergrund passiert<\/summary>/);
  assert.ok(!/kilegend|kipop|Bearbeiten/.test(h), 'no legend row, no popover, one demo button');
  assert.match(h, /<strong data-out="h">31,2<\/strong>/);
  assert.match(h, /<strong data-out="draftH">9,4<\/strong>/);
  assert.match(h, /Ersparnis: <strong data-out="savedH">21,8<\/strong> h \/ <strong data-out="savedEur">546<\/strong> € pro Monat/);
  assert.match(css, /\.bar__fill \{[^}]*transition: transform 0\.25s/);
  const linked = pages(config, { live: { kiPortfolio: true } }).find((p) => p.file === 'ki-antwortentwuerfe/index.html').html;
  assert.ok(linked.includes('Alle 20 Beispiele'));
});

test('motion budget: no scale or 3D hover on cards, hover only on real pointers, no permanent will-change', () => {
  assert.ok(!/will-change/.test(css));
  assert.ok(!/preserve-3d|perspective\(|rotate[XY]\(/.test(css));
  assert.ok(!/:hover[^{]*\{[^}]*scale\(/.test(css), 'no scale on hover');
  for (const m of css.matchAll(/translateY\((-?\d+(?:\.\d+)?)px\)/g)) assert.ok(Number.isInteger(Number(m[1])), m[0]);
  assert.match(css, /--lift: -2px;/);
  // Shared design file (Stage 7: Webprojekte takes it over).
  const comp = readFileSync(new URL('../assets/css/components.css', import.meta.url), 'utf8');
  for (const sel of [':root {', '.btn {', '.btn--primary', '.btn--secondary', '.chip {', '.btn--sm', '.label {', '.card, .instrument {', '.loopctl {']) assert.ok(comp.includes(sel), sel);
  // Stage 6b: no other pill styles of their own in main.css.
  for (const old of ['.vid__chip {', '.kitone {', '.kisteps__btn {', '.kidemo__other {', '.contact__copy {']) assert.ok(!css.includes(`\n${old} min-height`) && !new RegExp(`\\n\\${old.replace(' {', '')} \\{ (display: inline-flex; )?(align-items: center; gap: var\\(--space-2\\); )?min-height`).test(css), old);
});

test('copy: no long dashes or emoji in the Stage 6 strings; claims stay true', () => {
  for (const t of [de, en]) {
    const s = JSON.stringify(t.s6);
    assert.ok(!/[–—]/.test(s));
    assert.ok(!/(?![©®™])\p{Extended_Pictographic}/u.test(s));
  }
  assert.ok(!/immer wieder/.test(main(deHome)), 'no «immer wieder» on the home page');
});
