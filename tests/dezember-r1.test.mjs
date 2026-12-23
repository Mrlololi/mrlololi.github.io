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
  // v10.1: the launch day is a section of its own; its price is known before, no word of hours or effort.
  assert.ok(l.includes('id="launch-tag"') && l.includes('Den Preis für das Zeitfenster kennen Sie vorher.') && !/nach Aufwand/.test(l));
  for (const [f, h] of Object.entries(by)) assert.ok(!h.includes('20-Minuten-Gespräch'), `${f}: 30 minutes everywhere`);
  assert.equal(text(by['index.html']).split('Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen').length - 1, 1, 'once, in the Launch-Generalprobe offer');
  // One rule, not two: wherever crediting is explained, the condition is the same.
  assert.equal(de.s4.starter.checkCredit, 'Den Betrag der Generalprobe rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.');
  assert.equal(de.s4.starter.creditShort, 'Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.');
  assert.equal(de.v10.services.check.small, de.s4.starter.creditShort, 'the same words on home');
  for (const f of ['launch-technik/index.html', 'activecampaign-einrichten/index.html', 'musterbericht/technik-check/index.html']) assert.ok(text(by[f]).replace(/\u00a0/g, ' ').replace(/ +/g, ' ').includes('wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.'), f);
  assert.ok(!all.includes('Auf Empfehlung einer Kundin: Der Technik-Check'), 'no separate referral line anywhere');
  assert.equal(de.s4.starter.checkReferral, undefined);
});

// 23.12.2026 (Iva): no promised start dates and no deadlines on the site. v10.1: the hints above the field ask for the
// customer's own date (they replace the line above every form).
test('3. no promised start dates or deadlines: the hints of every form ask for the date, nothing per package', () => {
  for (const t of [de, en]) {
    for (const [f, h] of Object.entries(by)) {
      if (!h.includes(`<html lang="${t.lang}">`)) continue;
      assert.ok(!h.includes('contact__when"'), f);
      assert.equal((h.match(/<div class="field__hint" id="cf-text-hint">/g) || []).length, h.includes('id="contact-form"') ? 1 : 0, f);
    }
  }
  assert.ok(de.s4.contact.form.hints[0].includes('wann ist der Launch oder Kurs?') && en.s4.contact.form.hints[0].includes('when is the launch or class?'));
  assert.deepEqual(Object.keys(config.notes), ['holiday'], 'no availability or winter value left in the config');
  for (const [f, h] of Object.entries(by)) {
    assert.ok(!/<[^>]* data-when=/.test(h), f);
    const x = text(h);
    for (const gone of [/Projektstart ab|project start from/i, /Termine (im|ab) |dates in (January|February)/, /innerhalb einer Woche|within one week/, /30 Tagen|within 30 days/, /haben Sie 60 Tage|you have 60 days/, /15\. März|15 March/, /\{creditWinter\}/]) assert.ok(!gone.test(x), `${f}: ${gone}`);
  }
  assert.ok(!all.includes('Termine ab Januar 2027') && !all.includes('Im Februar 2027 plane ich keine Launches ein'));
  assert.ok(!/noch \d+ frei|\d+ Termine frei/.test(all), 'no counts of free dates');
  // v8.2 b: from 15.12 to 03.01 the holiday line stands beside every «innerhalb von 48 Stunden».
  const day = (d) => note(config, 'holiday', 'de', new Date(`${d}T12:00:00Z`));
  assert.deepEqual(['2026-12-14', '2026-12-15', '2027-01-03', '2027-01-04'].map(day), ['', HOLIDAY, HOLIDAY, '']);
});

test('4. tax and B2B line under the prices (DE, EN), no «Endpreise» beside «ab»; 6. Quick-Fix without an amount', () => {
  // v10.1 (v101/pravo.md): the exact price in writing, the reason for no VAT, businesses only.
  assert.ok(by['index.html'].includes('<p>Den genauen Preis bekommen Sie schriftlich, bevor ich anfange. Keine Umsatzsteuer, weil ich Kleinunternehmer bin (§ 6 Abs. 1 Z 27 UStG). Für Unternehmen und Selbstständige.</p>'));
  assert.match(by['en/index.html'], /<p>You get the exact price in writing before I start\.[^<]*For businesses and the self-employed\.<\/p>/);
  for (const [f, h] of Object.entries(by)) assert.ok(!/Endpreis|Prices are final/.test(h), f);
  const h = by['index.html'];
  const q = text(h.slice(h.indexOf('id="pkg-quick"'), h.indexOf('</li>\n</ul>', h.indexOf('id="pkg-quick"'))));
  assert.ok(q.includes('Hilfe, während Ihr Launch läuft') && q.includes('Den Preis nenne ich Ihnen, bevor ich anfange.'));
  assert.ok(!/€|Woche einplanen|24\/7|Notfall|SOS/.test(q), q);
});

test('5. Musterbericht: fixed-price block without hours or 45 €, «nur zwei Befunde» at the top, the one crediting rule', () => {
  const m = by['musterbericht/technik-check/index.html'].replace(/\u00a0/g, ' ');
  const head = m.slice(m.indexOf('<main'), m.indexOf('</section>'));
  assert.ok(head.includes('und kann auch nur zwei Befunde haben.'));
  assert.ok(m.includes('Ein bis zwei kleine Punkte aus der Liste behebe ich bereits im Rahmen der Launch-Generalprobe direkt. Sonst ändere ich nichts ohne Ihre Zustimmung.'));
  assert.ok(m.includes('nenne ich Ihnen den Preis, bevor ich anfange. Für größere Umbauten') && !/290|Festpreis/.test(m));
  assert.ok(!/45\s?€|rund 7 Stunden|1\.190/.test(m), 'no 45 €, no 7-hour estimate, no 1.190 €');
  assert.ok(m.includes('<p>Die Launch-Generalprobe gibt es ab 490 €. Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.</p>'), 'the crediting rule');
  assert.ok(!/Für Generalproben bis/.test(m), 'no winter exception (23.12.2026)');
});

test('8. Datenschutz #post «Empfänger»: Google named as the tool for mailbox and files (DE, EN)', () => {
  assert.ok(by['datenschutz/index.html'].includes('<strong>Empfänger:</strong> Google für mein Postfach und meine Dateiablage (Gmail, Google Drive; Google Ireland Ltd.), GitHub für einen Entwurf (siehe «Hosting») und die Post für die Zustellung. Sonst gebe ich nichts weiter.'));
  assert.ok(by['en/privacy/index.html'].includes('<strong>Recipients:</strong> Google for my mailbox and file storage (Gmail, Google Drive; Google Ireland Ltd.), GitHub for a draft (see “Hosting”) and the postal service for delivery. I pass on nothing else.'));
  assert.ok(!all.includes('die als Auftragsverarbeiter für mich tätig sind: Google'));
});
