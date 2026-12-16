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
import { note } from '../src/templates/util.mjs';

const all = pages(config, { live: {} });
const byFile = Object.fromEntries(all.map((p) => [p.file, p.html]));
const deHome = byFile['index.html'];
const enHome = byFile['en/index.html'];
const section = (h, id) => h.match(new RegExp(`<section id="${id}">[\\s\\S]*?</section>`))?.[0] || '';

test('1. Datenschutz #post (DE/EN) with all its sub-headings, the link to the e-mail section', () => {
  const d = section(byFile['datenschutz/index.html'], 'post');
  assert.match(d, /<h2 data-enter="lines">Kontaktaufnahme mit Unternehmen per Post \(Direktwerbung\)<\/h2>/);
  for (const h of ['Quelle', 'Rechtsgrundlage', 'Empfänger', 'Speicherdauer', 'Widerspruch']) assert.ok(d.includes(`<strong>${h}:</strong>`), h);
  for (const x of ['einmalig einen Brief', 'Art. 6 Abs. 1 lit. f DSGVO, Erwägungsgrund 47', 'höchstens einmal in 12 Monaten', 'Google Ireland Ltd.', 'EU-US Data Privacy Framework (Art. 45 DSGVO)', 'Sperrvermerk (Firma, Domain, Datum)', 'Art. 21 Abs. 2 DSGVO', 'Bis 4. November 2026']) assert.ok(d.includes(x), x);
  assert.match(d, /gelten die Fristen unter «<a href="#email">Kontakt per E-Mail<\/a>»/);
  assert.match(d, /per E-Mail an <a href="mailto:hello@mrlololi\.com">hello@mrlololi\.com<\/a> oder per Post/);
  assert.ok(!/Anthropic/.test(d));
  const e = section(byFile['en/privacy/index.html'], 'post');
  assert.match(e, /<h2 data-enter="lines">Contacting businesses by post \(direct marketing\)<\/h2>/);
  for (const h of ['Source', 'Legal basis', 'Recipients', 'Storage', 'Objection']) assert.ok(e.includes(`<strong>${h}:</strong>`), h);
  assert.match(e, /<a href="#email">Contact by email<\/a>/);
  assert.equal(config.page_dates.privacy, '2026-11-25'); // R1
});

test('2. honest numbers: «vereinfachtes Beispiel» at the counters, assumptions labelled, no «AVV mit allen Anbietern»', () => {
  const sig = deHome.slice(deHome.indexOf('fixdemo--signup'), deHome.indexOf('</figure>', deHome.indexOf('fixdemo--signup')));
  assert.match(sig, /<p class="fd-note" aria-hidden="true">Vereinfachtes Beispiel<\/p>/);
  assert.match(sig, /<figcaption class="sr-only">[^<]*Vereinfachtes Beispiel\.<\/figcaption>/);
  assert.match(deHome, /<p class="vid__note">Vereinfachtes Beispiel<\/p>/);
  assert.match(deHome, /<video [^>]*aria-label="[^"]*, Vereinfachtes Beispiel"/);
  assert.match(enHome, /Simplified example/);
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

test('3. showcase: the KI card first, «Spielwiese und Lernprojekte» with GeoAPP and Language Starter, no KittyCats on home', () => {
  const p = deHome.slice(deHome.indexOf('id="projects"'), deHome.indexOf('id="faq"'));
  // R3 (December release): only the KI card on home; the others stay on /Webprojekte/ («Weitere Projekte»).
  assert.ok(p.includes('KI im Kundenservice') && !/Spielwiese|Language Starter|GeoAPP|KittyCats|kittycats/.test(p));
  assert.ok(!/Playground and learning projects/.test(enHome) && enHome.includes('>More projects<'));
  assert.ok(de.s6.projects.items.some((x) => x.key === 'geoapp' && x.home === false), 'kept in the sources');
  assert.ok(!de.s6.projects.items.some((x) => x.key === 'kittycats'), 'Stage 7a: KittyCats gone from the sources');
});

test('4. Launch-Generalprobe card: badge, own button, report link only with a URL (availability sits once above the contact form)', () => {
  const c = deHome.slice(deHome.indexOf('id="pkg-check"'), deHome.indexOf('id="pkg-launch"'));
  assert.match(c, /<span class="label label--lav item__badge">Vor dem nächsten Launch<\/span>/);
  // Iva 14.12.2026: «Anfragen» like the other two cards, the package name for screen readers.
  assert.match(c, /<a class="btn btn--sm btn--primary item__cta" href="\/\?paket=check#contact">Anfragen<span class="sr-only">: Launch-Generalprobe<\/span><\/a>/);
  // R1 / v8 Phase 3: no 20-minute line; availability once above contact form (not duplicated on Check card).
  assert.ok(!c.includes('item__call') && !c.includes('20-Minuten-Gespräch') && !c.includes('item__when'));
  assert.match(deHome, /<p class="contact__when"><span data-when="quick">[\s\S]*?<\/span> <span data-when="check">Launch-Generalprobe: jetzt anfragen, Termine im Januar 2027\.<\/span> <span data-when="launch">Launch-Setup: Projektstart ab 22\. Februar 2027\.<\/span><\/p>/);
  // Musterbericht / v8 Phase 3: report link sits cleanly beside CTA; with an empty URL it is not rendered.
  assert.match(c, /<a class="item__more item__report" href="\/musterbericht\/technik-check\/">Beispiel-Protokoll ansehen<\/a>/);
  const noReport = pages({ ...config, check_report_url: '' }, { live: {} }).find((x) => x.file === 'index.html').html;
  assert.ok(!/item__report/.test(noReport.slice(noReport.indexOf('id="pkg-check"'), noReport.indexOf('id="pkg-launch"'))), 'no report link while the URL is empty');
  assert.match(enHome, /Before your next launch[\s\S]*?class="btn btn--sm btn--primary item__cta" href="\/en\/\?paket=check#contact">[^<]+<span class="sr-only">: [^<]+<\/span>[\s\S]*?Launch rehearsal: request now, dates in January 2027\./); // 14.12: the card asks like the others
  assert.equal(note(config, 'availability', 'de', new Date('2027-02-01T12:00:00Z')), '', 'gone after 31.01.2027');
  const withReport = pages({ ...config, check_report_url: 'https://example.com/bericht.pdf' }, { live: {} }).find((x) => x.file === 'index.html').html;
  assert.match(withReport, /<a class="item__more item__report" href="https:\/\/example\.com\/bericht\.pdf">Beispiel-Protokoll ansehen<\/a>/);
});

test('4. launch day: unified FAQ answer (DE/EN, no hourly rate, no «Cart Close») and «Gut zu wissen» on /launch-technik/', () => {
  const a = de.faq.items.find((x) => x.q === 'Sind Sie am Launch-Tag erreichbar?').a;
  assert.equal(a, 'Auf Wunsch bin ich am Launch-Tag in einem vereinbarten Zeitfenster erreichbar, zum Beispiel zwei Stunden ab Verkaufsstart und die letzten zwei Stunden vor Verkaufsende. Dieses Fenster rechne ich gesondert nach Aufwand ab, den Preis kennen Sie vorher. Außerhalb dieses Fensters antworte ich bis 15 Uhr am nächsten Tag. Pannen fangen wir möglichst vorher ab: mit Testkontakten, Testkäufen und einer Notfallkarte mit fertigen Antworten für Ihre Kundinnen.');
  assert.ok(deHome.includes('Notfallkarte mit fertigen Antworten') && !deHome.includes('Cart Close'));
  assert.match(en.faq.items.find((x) => x.q === 'Are you available on launch day?').a, /On request, I am available on launch day in an agreed time window[\s\S]*you know the price beforehand/);
  // v8 Phase 2/3: availability sits once above the contact form on /launch-technik/.
  assert.match(byFile['launch-technik/index.html'], /svc-form[\s\S]*?Launch-Setup: Projektstart ab 22\. Februar 2027\./);
  assert.ok(!JSON.stringify(config.notes).includes('Im Februar 2027 plane ich keine Launches ein'));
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

test('6. one positioning line: hero, meta and OG description (Launch-Generalprobe card uses distinct copy in v8 Phase 3)', () => {
  const line = 'Ich teste Ihren Launch, bevor es Ihre Kundschaft tut.';
  assert.ok(de.hero.lead.startsWith(line));
  assert.equal(de.s6.pricing.cards.check.line, 'Ein Tag Analyse im Testmodus: ich gehe Ihren Launch vor dem Start durch.');
  assert.match(deHome, new RegExp(`<meta name="description" content="${line.replace(/\./g, '\\.')}`));
  assert.match(deHome, new RegExp(`<meta property="og:description" content="${line.replace(/\./g, '\\.')}`));
  assert.ok(en.hero.lead.startsWith('I test your launch before your customers do.'));
  assert.match(enHome, /<meta name="description" content="I test your launch before your customers do\./);
  assert.ok(deHome.includes('Logik, Lösung, Live'), 'the brand slogan stays');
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
  assert.match(d, /Tests mit Testkontakten bis in den Kurs, schriftliche Dokumentation, Übergabe und die 30-Tage-Zusage\./); // v8 Phase 2: launch-day window sits only under «Launch-Tag» (no contradiction)
  // R4 (December release): «Und wenn Sie ausfallen?».
  for (const [t, q, x] of [[de, 'Und wenn Sie ausfallen?', 'Alles, was ich einrichte, ist ab dem ersten Tag in Ihrem Konto dokumentiert. Ihre Assistenz kann damit weiterarbeiten.'], [en, 'And if you are unavailable?', 'Everything I set up is documented in your account from the first day. Your assistant can carry on with it.']]) {
    assert.equal(t.faq.items.find((y) => y.q === q)?.a, x);
  }
  assert.ok(deHome.includes('Und wenn Sie ausfallen?') && enHome.includes('And if you are unavailable?') && !deHome.includes('krank'));
  for (const h of Object.values(byFile)) assert.ok(!/ab 5 Stunden|from 5 hours|45\s?€|€\s?45/i.test(h));
  assert.equal(de.s6.pricing.ongoing, 'Begleitung für Bestandskund:innen auf Anfrage.');
  assert.equal(en.s6.pricing.ongoing, 'Ongoing support for existing clients on request.');
  assert.ok(deHome.includes('Begleitung für Bestandskund:innen auf Anfrage.') && enHome.includes('Ongoing support for existing clients on request.'));
});
