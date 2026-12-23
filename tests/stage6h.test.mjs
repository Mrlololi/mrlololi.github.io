// Stage 6h, Teil A (docs/PROMPT_Stage6h_Recht_Ehrlichkeit_Vitrine_2026-11-05.md): static checks. The form
// with ?quelle= and the native post run in the browser (src/qa/stage6.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const all = pages(config, { live: {} });
const byFile = Object.fromEntries(all.map((p) => [p.file, p.html]));
const deHome = byFile['index.html'];
const enHome = byFile['en/index.html'];
const section = (h, id) => h.match(new RegExp(`<section id="${id}">[\\s\\S]*?</section>`))?.[0] || '';

test('1. Datenschutz #post (DE/EN) with all its sub-headings, the link to the e-mail section', () => {
  const d = section(byFile['datenschutz/index.html'], 'post');
  assert.match(d, /<h2 data-enter="lines">Kontaktaufnahme mit Unternehmen per Post \(Direktwerbung\)<\/h2>/);
  for (const h of ['Quelle', 'Entwurf zum Brief', 'Rechtsgrundlage', 'Empfänger', 'Speicherdauer', 'Widerspruch']) assert.ok(d.includes(`<strong>${h}:</strong>`), h);
  for (const x of ['für die meine Leistungen passen könnten, einen Brief.', 'WKO Firmen A-Z, das Unternehmensprofil bei Google und Zeitungsartikel', 'ist für Suchmaschinen gesperrt und wird nach 60 Tagen gelöscht, auf Wunsch sofort', 'Art. 6 Abs. 1 lit. f DSGVO, Erwägungsgrund 47', 'höchstens einmal in 12 Monaten', 'Google Ireland Ltd.', 'EU-US Data Privacy Framework (Art. 45 DSGVO)', 'Sperrvermerk (Firma, Domain, Datum)', 'Art. 21 Abs. 2 DSGVO', 'die ich bis 4. November 2026 per E-Mail kontaktiert habe']) assert.ok(d.includes(x), x);
  assert.match(d, /gelten die Fristen unter «<a href="#email">Kontakt per E-Mail<\/a>»/);
  assert.match(d, /per E-Mail an <a href="mailto:hello@mrlololi\.com">hello@mrlololi\.com<\/a> oder per Post/);
  assert.ok(!/Anthropic/.test(d));
  const e = section(byFile['en/privacy/index.html'], 'post');
  assert.match(e, /<h2 data-enter="lines">Contacting businesses by post \(direct marketing\)<\/h2>/);
  for (const h of ['Source', 'Draft with the letter', 'Legal basis', 'Recipients', 'Storage', 'Objection']) assert.ok(e.includes(`<strong>${h}:</strong>`), h);
  assert.match(e, /<a href="#email">Contact by email<\/a>/);
  assert.equal(config.page_dates.privacy, '2026-12-23'); // sources, drafts and recipients of the letters
});

test('2. honest numbers: «vereinfachtes Beispiel» at the counters, assumptions labelled, no «AVV mit allen Anbietern»', () => {
  const launch = byFile['launch-technik/index.html'];
  assert.match(launch, /<p class="vid__note">Vereinfachtes Beispiel<\/p>/);
  assert.match(launch, /<video [^>]*aria-label="[^"]*, Vereinfachtes Beispiel"/);
  assert.match(byFile['en/course-launch-tech/index.html'], /Simplified example/);
  const ki = byFile['ki-antwortentwuerfe/index.html'];
  assert.match(ki, /Anteil Standardfragen in % \(Ihre Annahme\)/);
  assert.match(ki, /Stundensatz Ihres Teams in € \(Ihre Annahme\)/);
  // Wortfilter 17.11.2026: same assumption, without «spart».
  assert.match(ki, /Annahme, anpassbar: Mit einem geprüften Entwurf brauchen Sie pro Standardantwort 30\s?% der bisherigen Zeit/);
  const root = fileURLToPath(new URL('..', import.meta.url));
  const hits = [];
  const walk = (d) => { for (const n of readdirSync(d)) { if (['node_modules', '.git', '_alt', 'stage6h.test.mjs'].includes(n)) continue; const p = path.join(d, n); if (statSync(p).isDirectory()) walk(p); else if (/\.(mjs|js|html|json|md)$/.test(n) && /AVV mit allen Anbietern/i.test(readFileSync(p, 'utf8'))) hits.push(p); } };
  walk(root);
  assert.deepEqual(hits, []);
  assert.ok(de.faq.items.some((x) => x.q === 'Gibt es einen Auftragsverarbeitungsvertrag?' && x.a === 'Ja. Vor Projektstart schließen wir einen AVV nach Art. 28 DSGVO (Muster der WKO), inklusive der Unterauftragsverarbeiter.'));
  assert.ok(en.faq.items.some((x) => x.q === 'Is there a data processing agreement?'));
});

test('3. showcase: no playground projects on home (they stay on /Webprojekte/)', () => {
  for (const h of [deHome, enHome]) {
    const p = h.slice(h.indexOf('id="projects"'), h.indexOf('id="faq"'));
    assert.ok(p.length > 200 && !/Spielwiese|Playground|Language Starter|GeoAPP|KittyCats|kittycats/.test(p));
  }
  assert.ok(de.s6.projects.items.some((x) => x.key === 'geoapp' && x.home === false), 'kept in the sources');
  assert.ok(!de.s6.projects.items.some((x) => x.key === 'kittycats'), 'Stage 7a: KittyCats gone from the sources');
});

test('4. Launch-Generalprobe on home: own button, report link only with a URL; the line about the date once above the contact form', () => {
  const part = (h) => h.slice(h.indexOf('id="pkg-check"'), h.indexOf('id="pkg-launch"'));
  const c = part(deHome);
  assert.match(c, /<a class="btn btn--sm btn--primary" href="\/\?paket=check#contact">Anfragen<span class="sr-only">: Launch-Generalprobe<\/span><\/a>/);
  assert.ok(!/20-Minuten-Gespräch|Termine im/.test(c));
  // 23.12.2026: no promised dates, the form asks for the customer's own (tests/dezember-r1.test.mjs has the whole rule).
  for (const [h, t] of [[deHome, de], [enHome, en]]) assert.equal(h.split(`<p class="contact__when">${t.contact.when}</p>`).length - 1, 1);
  assert.match(c, /<a class="text-link offer__more" href="\/musterbericht\/technik-check\/">Beispiel-Protokoll ansehen<\/a>/);
  const build = (url) => part(pages({ ...config, check_report_url: url }, { live: {} }).find((x) => x.file === 'index.html').html);
  assert.ok(!/offer__more|href=""/.test(build('')), 'no report link while the URL is empty');
  assert.match(build('https://example.com/bericht.pdf'), /offer__more" href="https:\/\/example\.com\/bericht\.pdf">Beispiel-Protokoll ansehen<\/a>/);
  assert.match(enHome, /<a class="btn btn--sm btn--primary" href="\/en\/\?paket=check#contact">[^<]+<span class="sr-only">: [^<]+<\/span>/);
});

test('4. launch day: unified FAQ answer (DE/EN, no hourly rate, no «Cart Close») and «Gut zu wissen» on /launch-technik/', () => {
  const a = de.faq.items.find((x) => x.q === 'Sind Sie am Launch-Tag erreichbar?').a;
  assert.equal(a, 'Auf Wunsch bin ich am Launch-Tag in einem vereinbarten Zeitfenster erreichbar, zum Beispiel zwei Stunden ab Verkaufsstart und die letzten zwei Stunden vor Verkaufsende. Dieses Fenster rechne ich gesondert nach Aufwand ab, den Preis kennen Sie vorher. Außerhalb dieses Fensters antworte ich bis 15 Uhr am nächsten Werktag. Pannen fangen wir möglichst vorher ab: mit Testkontakten, Testkäufen und einer Notfallkarte mit fertigen Antworten für Ihre Kundinnen.');
  assert.ok(Object.values(byFile).every((h) => !h.includes('Cart Close')));
  assert.match(en.faq.items.find((x) => x.q === 'Are you available on launch day?').a, /On request, I am available on launch day in an agreed time window[\s\S]*you know the price beforehand/);
  assert.match(byFile['launch-technik/index.html'], /<strong>Launch-Tag:<\/strong> <span>Auf Wunsch bin ich am Launch-Tag in einem vereinbarten Zeitfenster erreichbar\.[^<]*bis 15 Uhr am nächsten Werktag\./);
});

test('5. contact form: «Wie sind Sie auf mich aufmerksam geworden?», hidden quelle, the inline script, no storage', () => {
  for (const h of [deHome, byFile['launch-technik/index.html']]) {
    assert.match(h, /<input type="hidden" name="quelle" value="">/);
    assert.match(h, /<label for="cf-gefunden">Wie sind Sie auf mich aufmerksam geworden\? \(optional\)<\/label><select class="field__select" id="cf-gefunden" name="gefunden"><option value="">Bitte wählen<\/option><option>Google-Suche<\/option><option>KI-Assistent \(ChatGPT, Perplexity, Gemini\)<\/option><option>LinkedIn<\/option><option>Malt<\/option><option>Empfehlung<\/option><option>Instagram<\/option><option data-letter>Brief per Post<\/option><option>Google Maps<\/option><option>Sonstiges<\/option><\/select>/); // 7b-S order
    assert.match(h, /<script>\(function\(\)\{var q=\(new URLSearchParams\(location\.search\)\.get\('quelle'\)\|\|''\)\.toLowerCase\(\);if\(!\/\^\[a-z0-9-\]\{1,40\}\$\/\.test\(q\)\)return;/);
  }
  assert.ok(deHome.indexOf('id="cf-termin"') < deHome.indexOf('id="cf-gefunden"'));
  assert.match(enHome, /How did you hear about me\? \(optional\)[\s\S]*?<option data-letter>Letter by post<\/option>/);
  const js = readFileSync(new URL('../assets/js/contact.js', import.meta.url), 'utf8');
  assert.match(js, /gefunden: f\.elements\.gefunden\?\.value \|\| '',/);
  assert.ok(!/document\.cookie|localStorage|sessionStorage/.test(js));
});

test('6. one positioning line: hero, meta and OG description for everyone who runs courses (23.12.2026)', () => {
  // Until 23.12.2026 title, meta and OG spoke to online course creators only («Ich teste Ihren Launch, bevor es Ihre Kundschaft tut.»).
  const attr = (x) => x.replace(/&/g, '&amp;').replace(/'/g, '&#39;');
  for (const [h, t, start, does] of [[deHome, de, 'Sie geben Kurse, online oder vor Ort. ', 'Ich richte Anmeldung, Zahlung und Bestätigung ein und teste alles, bevor es losgeht.'], [enHome, en, 'You run courses, online or in person. ', 'I set up registration, payment and confirmation and test everything before you start.']]) {
    assert.ok(t.meta.description.startsWith(start + does), t.lang);
    assert.ok(t.v9.hero.lead.endsWith(does), `${t.lang}: the first screen says the same`);
    for (const x of ['name="description"', 'property="og:description"']) assert.ok(h.includes(`<meta ${x} content="${attr(t.meta.description)}">`), `${t.lang}: ${x}`);
  }
  assert.equal(de.s6.pricing.cards.check.line, 'Ich teste Ihren Launch wie eine Käuferin, bevor er live geht.');
  assert.ok(deHome.slice(deHome.indexOf('<footer')).replace(/<[^>]+>/g, '').includes('Logik, Lösung, Live'), 'the brand slogan stays (footer)');
});

test('7. launch facts on /launch-technik/ after the package, «krank» FAQ, no hourly rate anywhere (Stage P)', () => {
  for (const [file, labels, when] of [
    ['launch-technik/index.html', ['Enthalten', 'Nicht enthalten', 'Zeitplan', 'Zahlung', 'Launch-Tag'], 'Am besten 4 bis 6 Wochen vor dem Launch melden, mindestens 3 Wochen.'],
    ['en/course-launch-tech/index.html', ['Included', 'Not included', 'Timing', 'Payment', 'Launch day'], 'Ideally get in touch 4 to 6 weeks before the launch, at least 3 weeks.'],
  ]) {
    const h = byFile[file];
    const box = h.slice(h.indexOf('<aside class="svc-explain svc-facts"'), h.indexOf('</aside>', h.indexOf('<aside class="svc-explain svc-facts"')));
    assert.ok(h.indexOf('class="svc-pkgs"') > 0 && h.indexOf('class="svc-pkgs"') < h.indexOf('<aside class="svc-explain svc-facts"'), 'right after the package');
    assert.ok(!section(h, 'problem').includes('svc-explain'), 'not in the problem block any more');
    let at = 0;
    for (const l of labels) { const i = box.indexOf(`<strong>${l}:</strong>`); assert.ok(i > at, l); at = i; }
    assert.ok(box.includes(when));
  }
  const d = byFile['launch-technik/index.html'];
  assert.match(d, /Texte für E-Mails und Verkaufsseiten, Werbeanzeigen, Inhalte und Videos des Kurses, Rechtstexte, die Kosten Ihrer Tools\./);
  assert.match(d, /50 % bei Auftrag, 50 % nach dem Livegang\. Rechnung per E-Mail, zahlbar innerhalb von 14 Tagen\./);
  assert.match(d, /Tests mit Testkontakten bis in den Kurs, schriftliche Dokumentation und Übergabe\./); // v8 Phase 2: launch-day window sits only under «Launch-Tag» (no contradiction)
  // R4 (December release): «Und wenn Sie ausfallen?».
  for (const [t, q, x] of [[de, 'Und wenn Sie ausfallen?', 'Alles, was ich einrichte, ist ab dem ersten Tag in Ihrem Konto dokumentiert. Damit kann auch jemand anderer weiterarbeiten.'], [en, 'And if you are unavailable?', 'Everything I set up is documented in your account from the first day. Someone else can carry on with it too.']]) {
    assert.equal(t.faq.items.find((y) => y.q === q)?.a, x);
  }
  assert.ok(d.includes('Und wenn Sie ausfallen?') && byFile['en/course-launch-tech/index.html'].includes('And if you are unavailable?') && !d.includes('krank'));
  for (const h of Object.values(byFile)) assert.ok(!/ab 5 Stunden|from 5 hours|45\s?€|€\s?45/i.test(h));
  assert.equal(de.s6.pricing.ongoing, 'Begleitung für Bestandskund:innen auf Anfrage.');
  assert.equal(en.s6.pricing.ongoing, 'Ongoing support for existing clients on request.');
  assert.ok(d.includes('Begleitung für Bestandskund:innen</option>') && byFile['en/course-launch-tech/index.html'].includes('Ongoing support for existing clients</option>'), 'v9: still a choice in the form');
});
