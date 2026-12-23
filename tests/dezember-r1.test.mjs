// December release R1 «Ehrlich» (docs/PROMPT_Dezember_Eine_Tuer_2026-11-24.md): frequency words, contradictions,
// no promised dates (23.12.2026), B2B line, Musterbericht pricing frame, Datenschutz «Empfänger», Quick-Fix framing.
// The German texts are the brief's, word for word.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';
import { pages } from '../src/build.mjs';
import { note } from '../src/templates/util.mjs';
import { RULES } from '../src/qa/wortfilter.mjs';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));
const text = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const all = Object.values(by).map(text).join('\n');
const card = (h, id, next) => h.slice(h.indexOf(`id="pkg-${id}"`), h.indexOf(`id="pkg-${next}"`));
const HOLIDAY = 'Anfragen vom 21. Dezember bis 3. Januar beantworte ich ab 4. Januar.';

test('1. frequency words: the brief\'s new sentences in, the old ones out (DE, EN twins)', () => {
  for (const s of ['Schreiben Sie mir, bis wann es fertig sein soll. Den Termin nenne ich Ihnen, bevor Sie zusagen.', 'Und niemand weiß genau, wo das Problem liegt.', 'Ja. Ich arbeite remote im DACH-Raum. In Graz komme ich gern persönlich vorbei.', 'Jeder dieser Fehler fällt erst auf, wenn sich jemand bei Ihnen meldet.', 'Solche Stolpersteine findet eine Launch-Generalprobe.', 'für die erwartbaren Fragen']) assert.ok(all.includes(s), s);
  for (const s of ['oft hakt', 'am häufigsten gefragt', 'Quick-Fixes oft', 'Oft weiß niemand', 'Fast alle Projekte', 'kostet Anmeldungen, Umsatz oder Nerven', 'typische Stolpersteine', 'häufigsten Fragen', 'kommt sie im Posteingang an']) assert.ok(!all.includes(s), s);
  for (const s of ['Tell me when it needs to be ready. You get the date before you agree.', 'And nobody knows exactly where the problem is.', 'Yes. I work remotely for clients in Austria, Germany and Switzerland.', 'Each of these failures only shows up when a customer writes to you.']) assert.ok(all.includes(s), s);
});

test('1. Wortfilter: frequency words on every page, inflected forms listed; the allow-list holds at most 2 phrases', () => {
  const g = RULES.groups.find((x) => x.name === 'frequency');
  assert.deepEqual(g.pages, ['*']);
  for (const w of ['oft', 'häufig', 'häufige', 'häufigen', 'häufigsten', 'typisch', 'typische', 'typischen', 'fast alle', 'often', 'typical', 'most common']) assert.ok(g.words.includes(w), w);
  assert.ok(g.allow.length <= 2, 'at most two allowed phrases');
  assert.deepEqual(g.allow, ['Häufige Fragen', 'welche Fragen oft kommen']);
});

test('2. contradictions: launch day reachability (no hourly rate), no 20-minute line, one crediting rule, once on home (23.12.2026)', () => {
  const l = by['launch-technik/index.html'];
  assert.ok(!l.includes('Begleitung am Launch-Tag'));
  assert.ok(l.includes('<strong>Launch-Tag:</strong> <span>Auf Wunsch bin ich am Launch-Tag in einem vereinbarten Zeitfenster erreichbar. Dieses Fenster rechne ich gesondert nach Aufwand ab, den Preis kennen Sie vorher. Außerhalb dieses Fensters antworte ich bis 15 Uhr am nächsten Werktag. Ich begleite höchstens einen Launch pro Woche.</span>'));
  for (const [f, h] of Object.entries(by)) assert.ok(!h.includes('20-Minuten-Gespräch'), `${f}: 30 minutes everywhere`);
  assert.equal(by['index.html'].split('Voll angerechnet, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen.').length - 1, 1, 'once, in the Launch-Generalprobe offer');
  // One rule, not two: wherever crediting is explained, the condition is the same.
  assert.equal(de.s4.starter.checkCredit, 'Die 490 € rechne ich voll an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen.');
  assert.equal(de.s4.starter.creditShort, 'Voll angerechnet, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen.');
  for (const f of ['launch-technik/index.html', 'activecampaign-einrichten/index.html', 'musterbericht/technik-check/index.html']) assert.ok(text(by[f]).replace(/\u00a0/g, ' ').includes('wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen.'), f);
  assert.ok(!all.includes('Auf Empfehlung einer Kundin: Der Technik-Check'), 'no separate referral line anywhere');
  assert.equal(de.s4.starter.checkReferral, undefined);
});

// 23.12.2026 (Iva): no promised start dates and no deadlines on the site. Above every form stands one line that asks for
// the customer's own date. This replaces the availability values per package and the reminder that watched their months.
test('3. no promised start dates or deadlines: one line above every form asks for the date, nothing per package', () => {
  for (const t of [de, en]) {
    for (const [f, h] of Object.entries(by)) {
      if (!h.includes(`<html lang="${t.lang}">`)) continue;
      const lines = h.match(/<p class="contact__when"[\s\S]*?<\/p>/g) || [];
      assert.deepEqual(lines, h.includes('id="contact-form"') ? [`<p class="contact__when">${t.contact.when}</p>`] : [], f);
      if (lines.length) assert.match(h, /<p class="contact__when">[^<]+<\/p>\n<form class="contact__form/, `${f}: right above the form`);
    }
  }
  assert.equal(de.contact.when, 'Soll es bis zu einem bestimmten Tag fertig sein? Schreiben Sie das Datum dazu.');
  assert.equal(en.contact.when, 'Does it have to be ready by a certain day? Add the date.');
  assert.deepEqual(Object.keys(config.notes), ['holiday'], 'no availability or winter value left in the config');
  for (const [f, h] of Object.entries(by)) {
    assert.ok(!/<[^>]* data-when=/.test(h), f);
    const x = text(h);
    for (const gone of [/Projektstart ab|project start from/i, /Termine (im|ab) |dates in (January|February)/, /innerhalb einer Woche|within one week/, /30 Tagen|within 30 days/, /haben Sie 60 Tage|you have 60 days/, /15\. März|15 March/, /\{creditWinter\}/]) assert.ok(!gone.test(x), `${f}: ${gone}`);
  }
  assert.ok(!all.includes('Termine ab Januar 2027') && !all.includes('Im Februar 2027 plane ich keine Launches ein'));
  assert.ok(!/noch \d+ frei|\d+ Termine frei/.test(all), 'no counts of free dates');
  // v8.2 b: from 15.12 to 03.01 the holiday line stands beside every «innerhalb von zwei Werktagen».
  const day = (d) => note(config, 'holiday', 'de', new Date(`${d}T12:00:00Z`));
  assert.deepEqual(['2026-12-14', '2026-12-15', '2027-01-03', '2027-01-04'].map(day), ['', HOLIDAY, HOLIDAY, '']);
});

test('4. B2B line under the prices (DE, EN); 6. Quick-Fix 2027 wording and 290 € fix, no 4-hour scope', () => {
  // Iva 16.12.2026 (v9 polish): tax and B2B in one quiet line of the footnote.
  assert.ok(by['index.html'].includes('<p>Alle Preise sind Endpreise. Kleinunternehmer gemäß § 6 Abs. 1 Z 27 UStG, keine Umsatzsteuer. Für Unternehmen und Selbstständige.</p>'));
  assert.match(by['en/index.html'], /<p>Prices are final\.[^<]*For businesses and the self-employed\.<\/p>/);
  const q = card(by['index.html'], 'quick', 'check');
  assert.ok(q.includes('<p class="offer__line">Ein klar umrissener Fehler: behoben, getestet und dokumentiert.</p>'));
  assert.ok(/290[\u00a0 ]€ fix/.test(q), 'Stage P price 290 € fix');
  assert.ok(!q.includes('bis zu 4 Stunden') && !q.includes('190'), 'no old scope or 190 €');
});

test('5. Musterbericht: fixed-price block without hours or 45 €, «nur zwei Befunde» at the top, the one crediting rule', () => {
  const m = by['musterbericht/technik-check/index.html'].replace(/\u00a0/g, ' ');
  const head = m.slice(m.indexOf('<main'), m.indexOf('</section>'));
  assert.ok(head.includes('und kann auch nur zwei Befunde haben.'));
  assert.ok(m.includes('Ein bis zwei kleine Punkte aus der Liste behebe ich bereits im Rahmen der Launch-Generalprobe direkt. Sonst ändere ich nichts ohne Ihre Zustimmung.'));
  assert.ok(m.includes('Quick-Fix für 290 € fix') && m.includes('Festpreis-Angebot nach Erstgespräch'));
  assert.ok(!/45\s?€|rund 7 Stunden|1\.190/.test(m), 'no 45 €, no 7-hour estimate, no 1.190 €');
  assert.ok(m.includes('<p>Die Launch-Generalprobe kostet 490 € fix. Die 490 € rechne ich voll an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen.</p>'), 'the crediting rule');
  assert.ok(!/Für Generalproben bis/.test(m), 'no winter exception (23.12.2026)');
});

test('8. Datenschutz #post «Empfänger»: Google named as the tool for mailbox and files (DE, EN)', () => {
  assert.ok(by['datenschutz/index.html'].includes('<strong>Empfänger:</strong> Google für mein Postfach und meine Dateiablage (Gmail, Google Drive; Google Ireland Ltd.), GitHub für einen Entwurf (siehe «Hosting») und die Post für die Zustellung. Sonst gebe ich nichts weiter.'));
  assert.ok(by['en/privacy/index.html'].includes('<strong>Recipients:</strong> Google for my mailbox and file storage (Gmail, Google Drive; Google Ireland Ltd.), GitHub for a draft (see “Hosting”) and the postal service for delivery. I pass on nothing else.'));
  assert.ok(!all.includes('die als Auftragsverarbeiter für mich tätig sind: Google'));
});
