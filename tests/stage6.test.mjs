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

test('home: no KI demo, no finder, no slider, no run log; block order as in the brief', () => {
  for (const h of [deHome, enHome]) {
    assert.ok(!/id="ki-demo"|class="kidemo|id="ki-rechner"/.test(h), 'KI demo and calculator only on the KI page');
    assert.ok(!/id="finder"|class="chat\b/.test(h), 'no finder section');
    // Stage 6e brought back the slider, the run-log (behind its button) and the marquees.
    assert.ok(!/id="signup"|class="ribbon|class="trows|class="notdo"/.test(h), 'removed blocks stay removed');
  }
  // Stage 6f: «Über mich» before «Eigene Projekte».
  const order = ['hero-title', 'tools-title', 'id="problems"', 'id="video"', 'id="services"', 'id="process"', 'id="references"', 'id="about"', 'id="projects"', 'id="faq"', 'id="contact"'];
  const at = order.map((k) => deHome.indexOf(k));
  assert.ok(at.every((x, i) => x > 0 && (i === 0 || x > at[i - 1])), `order ${at}`);
  assert.ok(enHome.indexOf('id="video"') > enHome.indexOf('id="problems"') && enHome.indexOf('id="video"') < enHome.indexOf('id="services"'), 'v8 Phase 2 EN parity: 50 s video on EN home');
});

test('hero: eyebrow, H1, one primary button, prices and report links side by side, micro line, one trust line, static tools', () => {
  const hero = deHome.slice(deHome.indexOf('<section class="hero'), deHome.indexOf('</section>'));
  assert.match(hero, /<p class="hero__eyebrow">Für Online-Kursanbieter:innen im DACH-Raum<\/p>/);
  assert.equal((hero.match(/class="btn /g) || []).length, 1, 'one button');
  assert.match(hero, /<a class="text-link" href="#pricing">Preise ansehen<\/a>/);
  // v8 Phase 3 (Sichtprüfung 12): micro line right under the button, then Preise + Beispiel-Protokoll side by side.
  assert.match(hero, /<a class="btn btn--primary" href="#contact">Kostenloses Erstgespräch anfragen<\/a>\n<p class="hero__micro small">30 Minuten · Antwort innerhalb von zwei Werktagen(?: <span class="hol">[^<]+<\/span>)?<\/p>\n<p class="hero__links"><a class="text-link" href="#pricing">Preise ansehen<\/a> <a class="text-link hero__report" href="\/musterbericht\/technik-check\/">Beispiel-Protokoll ansehen<\/a><\/p>/);
  for (const h of [deHome, enHome]) assert.ok(!/seit 2026|since 2026/.test(h.slice(h.indexOf('<section class="hero'), h.indexOf('</section>'))), 'no «seit 2026» in the hero');
  assert.match(hero, /keine Anmeldung verloren geht\. Feste Preise, ohne laufende Uhr\./);
  assert.match(hero, /Hallo, ich bin Iva/);
  assert.match(deHome, /<ul class="tools__list" role="list">(<li>[^<]+<\/li>){9}<\/ul>/); // Stage 6f: one tool less
  assert.ok(!/data-magnet|data-wave|data-tilt/.test(deHome), 'no magnet, letter wave or tilt');
});

test('nav: Leistungen, Zum Ausprobieren, Über mich, Kontakt (EN alike, R7)', () => {
  assert.deepEqual(de.nav.map((n) => n.label), ['Leistungen', 'Zum Ausprobieren', 'Über mich', 'Kontakt']);
  assert.deepEqual(en.nav.map((n) => n.label), ['Services', 'Try it yourself', 'About', 'Contact']);
  assert.match(deHome, /<li><a href="#projects">Zum Ausprobieren<\/a><\/li>/);
  assert.match(deHome, /<section class="section projects[^"]*" id="projects"/);
});

// Stage 6g: one <video> with both files in data attributes (video.js picks one by orientation);
// no native controls before the first play (one set of controls at a time).
test('video: on DE & EN home and launch pages (v8 Phase 2 EN parity), preload none, one element, no src yet', () => {
  const withVideo = all.filter((p) => p.html.includes('data-video')).map((p) => p.file).sort();
  assert.deepEqual(withVideo, ['en/course-launch-tech/index.html', 'en/index.html', 'index.html', 'launch-technik/index.html']);
  for (const f of ['index.html', 'launch-technik/index.html']) {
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
  assert.match(deHome, /50 Sekunden ansehen/);
  for (const f of ['anmeldung-16x9.mp4', 'anmeldung-9x16.mp4']) {
    const size = readFileSync(new URL(`../assets/video/${f}`, import.meta.url)).length;
    assert.ok(size <= 6 * 1024 * 1024, `${f}: ${size}`);
  }
  for (const f of ['anmeldung-16x9.webp', 'anmeldung-9x16.webp']) assert.ok(readFileSync(new URL(`../assets/video/${f}`, import.meta.url)).length <= 150 * 1024, f);
});

test('VideoObject on DE and EN home and launch pages: every required field', () => {
  for (const f of ['index.html', 'launch-technik/index.html']) {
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
  assert.ok(ldOf(enHome)['@graph'].some((n) => n['@type'] === 'VideoObject'), 'v8 Phase 2: EN home has VideoObject');
});

test('problem cards: solved HTML, card 3 never says «fehlgeschlagen» there, links to the package cards', () => {
  const cards = deHome.match(/<li class="pc card">[\s\S]*?<\/li>\n(?=<li class="pc|<\/ul>)/g);
  assert.equal(cards.length, 3);
  // Stage 6b: each end frame keeps the quiet «before» next to the «after».
  assert.match(cards[0], /<span class="fd-was">45\/47<\/span>[\s\S]*<span class="sig__n">47<\/span>\/47/);
  assert.match(cards[1], /<span class="spam__ghost fd-was">[\s\S]*spam__ok/);
  assert.match(cards[2], /<span class="fd-was rate__was">[\s\S]*Rate 2 fehlgeschlagen<\/span>[\s\S]*Rate 2 bezahlt/);
  assert.ok(!/Kartenzahlung fehlgeschlagen/.test(text(cards[2])), 'the big red chip only in the start frame');
  assert.match(cards[0], /<span class="sig__n">47<\/span>\/47/);
  for (const [i, c] of cards.entries()) {
    assert.ok(!/class="loopctl/.test(c), 'Stage 6g: no pause button on the card');
    assert.match(c, new RegExp(`<a class="pc__link" href="#pkg-${de.problems.items[i].pkg}">`));
  }
  assert.equal(de.problems.intro, 'Typische Stellen, an denen Launches haken.');
});

test('prices: WF-16 sentence builder, three main cards with at most four bullets, no access line, no «Weitere Leistungen», no 30-day promise (v8.3), ongoing line, small print', () => {
  const s = deHome.slice(deHome.indexOf('id="services"'), deHome.indexOf('id="process"'));
  assert.match(s, /<div class="wf16 card" data-wf16/);
  assert.match(s, /<select class="wf16__select" id="wf16-goal"/);
  assert.equal((s.match(/<option value="(check|quick|launch)"/g) || []).length, 3);
  assert.ok(!/access-line|Eigener Zugang|Passwor/.test(s));
  assert.ok(!s.includes('more__fold') && !s.includes('Weitere Leistungen'), 'Stage P: no Weitere Leistungen on home');
  const cards = s.match(/<li class="item item--(\w+) card card--lift" id="pkg-\1">[\s\S]*?<\/li>\n(?=<li class="item|<\/ul>)/g);
  assert.deepEqual(cards.map((c) => c.match(/item--(\w+)/)[1]), ['quick', 'check', 'launch']);
  for (const c of cards) {
    const n = (c.match(/<ul class="item__bullets"[\s\S]*?<\/ul>/)[0].match(/<li>/g) || []).length;
    assert.ok(n >= 1 && n <= 4, `${n} bullets`);
    assert.ok(/item--check/.test(c) || /<a class="item__more" href="\/[^"]+\/">Mehr zu/.test(c));
    assert.match(c, /class="btn btn--sm btn--primary item__cta" href="\/\?paket=[a-z]+#contact"/);
  }
  assert.match(cards[1], /Vor dem nächsten Launch/); // Stage 6h
  assert.ok(!/Mehr zu/.test(cards[1]), 'Launch-Generalprobe without «Mehr zu …» (shows Beispiel-Protokoll link)');
  assert.match(s, /Was ich nicht mache: Werbetexte, Werbeanzeigen und laufenden Kundensupport\./);
  assert.ok(!/30-Tage-Zusage|in den ersten 30 Tagen/.test(s));
  assert.match(cards[2], /<p class="item__price">ab 2\.000 € <span class="item__price-sub">Komplettes Setup: E-Mails, Automationen, Zahlung, Kurszugang\.<\/span><\/p>/);
  assert.ok(!s.includes('id="pkg-website"') && !s.includes('id="pkg-ki"') && !s.includes('id="pkg-support"'), 'no One-Pager/KI/Betreuung rows on home');
  assert.match(s, /<p class="tariff__ongoing small">Begleitung für Bestandskund:innen auf Anfrage\./);
  assert.match(s, /Kleinunternehmer gemäß § 6 Abs\. 1 Z 27 UStG/);
  assert.ok(!/Garantie/.test(text(s)));
});

test('process right under the prices, then the CTA strip; references with their quotes and the note', () => {
  assert.ok(deHome.indexOf('id="process"') - deHome.indexOf('id="services"') > 0);
  const process = deHome.slice(deHome.indexOf('id="process"'), deHome.indexOf('id="references"'));
  assert.match(process, /<div class="ctastrip">\n<p class="ctastrip__text">Nicht sicher, was passt\? Lassen Sie uns kurz sprechen\.<\/p>/);
  const refs = deHome.slice(deHome.indexOf('id="references"'), deHome.indexOf('id="projects"'));
  const cards = refs.match(/<li class="ref card ref--(\w+)(?:\s[^"]*)?">/g).map((c) => c.match(/ref--(\w+)/)[1]);
  assert.deepEqual(cards, ['course', 'site']);
  // UX-04 / v8 Phase 3 (Sichtprüfung 11): Claudia & Alexandra on top; Ditoma and CMX under centred secondary button «Weitere Projekte».
  assert.match(refs, /<details class="refs__more">[\s\S]*<summary class="btn btn--secondary btn--sm refs__more-sum">Weitere Projekte<\/summary>[\s\S]*ref--shop[\s\S]*<li class="qcard qcard--blue">[\s\S]*ditoma-logo-110\.png[\s\S]*Ditoma GmbH[\s\S]*<li class="qcard qcard--pist"><span class="label label--peach">Frühere Tätigkeit<\/span>[\s\S]*CMX Solutions/);
  assert.ok(!refs.includes('Daher kenne ich Support-Teams'), 'removed out-of-place support-teams line');
  assert.match(refs, /Zitate aus schriftlichen Referenzen, Original auf Anfrage\./);
  assert.ok(!/class="ctastrip"/.test(refs), 'Stage 6f: the second CTA band is gone');
});

test('projects: three «Zum Ausprobieren» cards (R5), one link each (no nested links), browser previews', () => {
  const p = deHome.slice(deHome.indexOf('id="projects"'), deHome.indexOf('id="faq"'));
  const cards = p.match(/<li class="proj proj--try">[\s\S]*?<\/li>/g) || [];
  assert.ok(!p.includes('projs--play') && !p.includes('Spielwiese und Lernprojekte'));
  assert.equal(cards.length, 3);
  assert.ok(!/KittyCats|Language Starter|GeoAPP/.test(p));
  assert.ok(p.includes('>Weitere Projekte<'));
  assert.match(cards[2], /KI im Kundenservice/);
  for (const c of cards) {
    assert.equal((c.match(/<a /g) || []).length, 1, 'one link per card');
    assert.match(c, /class="browser"/);
  }
  assert.match(p, /Alle mit Beispieldaten\./);
  assert.match(p, /Weitere Projekte/); // R3
});

test('about: two paragraphs, photo, four-point timeline; no tool rows, no projects link', () => {
  const a = deHome.slice(deHome.indexOf('id="about"'), deHome.indexOf('id="faq"'));
  // Stage 7b: the two paragraphs without an entrance (never on paragraphs), the photo with one.
  assert.equal((a.match(/<p>(Ich bin|Seit 2023)/g) || []).length, 2);
  assert.equal((a.match(/<p data-enter/g) || []).length, 0);
  assert.match(a, /<div class="about__photo" data-enter>/);
  assert.equal((a.match(/<li class="path__stop">/g) || []).length, 4);
  assert.ok(!/class="trow|about__project/.test(a));
});

test('FAQ: Iva round photo + «Antworten von Iva», 3 themes, all 12 collapsed, no mascot speech', () => {
  const f = deHome.slice(deHome.indexOf('id="faq"'), deHome.indexOf('id="contact"'));
  assert.equal((f.match(/<details class="faq__item"/g) || []).length, 12);
  assert.equal((f.match(/<div class="faq__group"/g) || []).length, 3);
  assert.match(f, /Sind Sie am Launch-Tag erreichbar\?/);
  assert.match(f, /Antworten von Iva/);
  assert.match(f, /avatar-44\.jpg/);
  assert.ok(!/faq__list[^>]*style=/.test(f), 'no inner scroll box');
  assert.ok(!/\.faq__list[^{]*\{[^}]*overflow/.test(css), 'no scroll container');
  assert.ok(!/faq-reader|faq__logik|faq__chat/.test(f), 'no mascot speech or typing chat in FAQ');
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

test('404: one page, noindex, both languages, link cards to home, five services, projects, contact', () => {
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
  assert.match(h, /Links die Kundenmail, rechts der Entwurf\. Ihr Team prüft und gibt frei\./);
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
