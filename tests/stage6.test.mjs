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

test('home: block order of v9; no diagram, problem cards, tools strip, video, chooser, demo or run log', () => {
  for (const h of [deHome, enHome].map((x) => x.slice(x.indexOf('<main')))) {
    assert.ok(!/id="ki-demo"|class="kidemo|id="ki-rechner"|id="finder"|class="chat\b|id="signup"|class="ribbon|class="trows|class="notdo"/.test(h));
    assert.ok(!/id="problems"|id="video"|data-video|tools__list|class="marquee|data-wf16|class="pc card|ref card|class="path"/.test(h), 'v9: these left the page');
    const order = ['hero-title', 'id="services"', 'id="references"', 'id="about"', 'id="process"', 'id="projects"', 'id="faq"', 'id="contact"'];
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

test('nav: Leistungen, Ausprobieren, Über mich, Kontakt (EN alike, R7; short label Iva 16.12.2026)', () => {
  assert.deepEqual(de.nav.map((n) => n.label), ['Leistungen', 'Ausprobieren', 'Über mich', 'Kontakt']);
  assert.deepEqual(en.nav.map((n) => n.label), ['Services', 'Try it', 'About', 'Contact']);
  assert.match(deHome, /<li><a href="#projects">Ausprobieren<\/a><\/li>/);
  assert.match(deHome, /<section class="section projects[^"]*" id="projects"/);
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

test('offers on home (v9): Quick-Fix in the first entry, Generalprobe and Launch-Setup in the second, course booking and small website in the third, one button each, no check marks, small print', () => {
  const s = deHome.slice(deHome.indexOf('id="services"'), deHome.indexOf('id="references"'));
  const [fix, launch, local] = ['entry--fix', 'entry--launch', 'entry--local'].map((x, i, a) => s.slice(s.indexOf(x), a[i + 1] ? s.indexOf(a[i + 1]) : undefined));
  assert.deepEqual([...fix.matchAll(/<div class="offer" id="pkg-(\w+)">/g)].map((m) => m[1]), ['quick']);
  assert.deepEqual([...launch.matchAll(/<div class="offer" id="pkg-(\w+)">/g)].map((m) => m[1]), ['check', 'launch']);
  assert.deepEqual([...local.matchAll(/<div class="offer" id="pkg-(\w+)">/g)].map((m) => m[1]), ['kurse', 'website']);
  assert.deepEqual([...local.matchAll(/<p class="offer__price">([^<]+)<\/p>/g)].map((m) => m[1].replace(/\u00a0/g, ' ')), ['990 € fix', '990 € fix']);
  assert.equal((s.match(/class="btn btn--sm btn--primary" href="\/\?paket=(quick|check|launch|kurse|website)#contact">Anfragen<span class="sr-only">: /g) || []).length, 5);
  assert.ok(!/item__bullets|access-line|Eigener Zugang|Passwor|30-Tage-Zusage|in den ersten 30 Tagen|more__fold/.test(s));
  assert.match(launch, /<p class="offer__price">ab 2\.000 €<\/p>\n<p class="offer__line">Komplettes Setup: <span class="nowrap">E-Mails<\/span>, Automationen, Zahlung, Kurszugang\.<\/p>/);
  assert.ok(!/id="pkg-(ki|support)"/.test(s), 'no KI or Betreuung on home');
  assert.match(s, /Kleinunternehmer gemäß § 6 Abs\. 1 Z 27 UStG/);
  assert.ok(!/Garantie/.test(text(s)));
});

test('«Nicht sicher, was passt?» once, under the offers; two quotes with their names (v9)', () => {
  assert.equal(deHome.split('Nicht sicher, was passt? Lassen Sie uns kurz sprechen.').length - 1, 1);
  assert.ok(!deHome.includes('class="ctastrip"'));
  const refs = deHome.slice(deHome.indexOf('id="references"'), deHome.indexOf('id="about"'));
  assert.deepEqual([...refs.matchAll(/<li class="voice card voice--(\w+)">/g)].map((m) => m[1]), ['claudia', 'alex']);
  assert.match(refs, /Claudia Witticke, Online-Nähkurse/);
  assert.match(refs, /Alexandra Fry, Geschäftsführerin FRY-CPC GmbH, Bern/);
});

test('about (v9): one paragraph of at most five sentences, photo, two chips; no timeline, tool rows or projects link', () => {
  for (const [h, first] of [[deHome, 'Ich bin Iva'], [enHome, 'Iva Tsatskrialashvili']]) {
    const a = h.slice(h.indexOf('id="about"'), h.indexOf('id="process"'));
    const p = a.match(/<p>([\s\S]*?)<\/p>/g);
    assert.equal(p.length, 1);
    assert.ok(p[0].includes(first) && (text(p[0]).match(/[.!?](\s|$)/g) || []).length <= 5);
    assert.equal((a.match(/<p data-enter/g) || []).length, 0);
    assert.ok(!/path__stop|class="trow|about__project/.test(a));
  }
});

test('FAQ on home (v9): six questions, only the first open, no groups, no mascot speech; every other question lives on a service page', () => {
  for (const [h, t] of [[deHome, de], [enHome, en]]) {
    const f = h.slice(h.indexOf('id="faq"'), h.indexOf('id="contact"'));
    const shown = [...f.matchAll(/<summary>([^<]+)<\/summary>/g)].map((m) => m[1]);
    assert.equal(shown.length, 6);
    assert.deepEqual([...f.matchAll(/<details[^>]* id="([^"]+)" open>/g)].map((m) => m[1]), ['faq-5']);
    assert.match(f, /<a class="faq9__ask" href="#contact">[\s\S]*?avatar-44\.jpg[\s\S]*?<\/a>/);
    assert.ok(!/faq__group|faq-reader|faq__logik|faq__chat/.test(f));
    const rest = t.faq.items.map((x) => x.q).filter((q) => !shown.some((s) => s.replace(/&#39;/g, "'").replace(/&amp;/g, '&') === q));
    const services = all.filter((p) => p.html.includes('class="svc-')).map((p) => p.html.replace(/&#39;/g, "'").replace(/&amp;/g, '&')).join('\n');
    // 23.12.2026: the launch-day question gave its place to the agencies. Its answer stands as a fact on the launch page.
    const launchDay = t.faq.items[6].q;
    assert.ok(rest.includes(launchDay));
    const fact = t.services.pages.find((p) => p.key === 'launch').explain.parts.find(([k]) => ['Launch-Tag', 'Launch day'].includes(k));
    assert.ok(services.includes(`<strong>${fact[0]}:</strong> <span>${fact[1]}</span>`), `${t.lang}: launch day`);
    for (const q of rest.filter((x) => x !== launchDay)) assert.ok(services.includes(`<summary>${q}</summary>`), `${t.lang}: ${q}`);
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

test('404: one page, noindex, both languages, link cards to home, every service, projects, contact', () => {
  const h = byFile['404.html'];
  assert.match(h, /<meta name="robots" content="noindex">/);
  assert.match(h, /<h1>Hier ist die Leitung unterbrochen\.<\/h1>/);
  assert.match(h, /Diese Seite gibt es nicht \(mehr\)\. Kein Problem, hier geht es weiter:/);
  assert.match(h, /<section class="nf__in nf__alt" lang="en"[^>]*>\n<h2 id="nf-alt">The line is broken here\.<\/h2>/);
  for (const t of [de, en]) {
    const hrefs = [t.paths.home, ...t.services.pages.map((p) => p.path), `${t.paths.home}#projects`, `${t.paths.home}#contact`];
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
