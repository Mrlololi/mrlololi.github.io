// December release R1 «Ehrlich» (docs/PROMPT_Dezember_Eine_Tuer_2026-11-24.md): frequency words, contradictions,
// availability from one value, B2B line, Musterbericht pricing frame, Datenschutz «Empfänger», Quick-Fix framing.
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
const AVAIL = 'Launch-Generalprobe: jetzt anfragen, Termine im Januar 2027. Launch-Setup: Projektstart ab 22. Februar 2027.';
const HOLIDAY = 'Anfragen vom 21. Dezember bis 3. Januar beantworte ich ab 4. Januar.';

test('1. frequency words: the brief\'s new sentences in, the old ones out (DE, EN twins)', () => {
  for (const s of ['Wo es bei Launches hakt', 'Kurze Antworten vor der Zusammenarbeit.', 'Einen Quick-Fix plane ich innerhalb einer Woche nach Ihrer Zusage ein.', 'Und niemand weiß genau, wo das Problem liegt.', 'Ja. Ich arbeite remote im DACH-Raum. In Graz komme ich gern persönlich vorbei.', 'Jeder dieser Fehler fällt erst auf, wenn eine Kundin schreibt.', 'Solche Stolpersteine findet eine Launch-Generalprobe.', 'für die erwartbaren Fragen', 'SPF, DKIM und DMARC sind die Grundvoraussetzung, damit Postfächer Ihre Mails annehmen. Danach teste ich die Zustellung.']) assert.ok(all.includes(s), s);
  for (const s of ['oft hakt', 'am häufigsten gefragt', 'Quick-Fixes oft', 'Oft weiß niemand', 'Fast alle Projekte', 'kostet Anmeldungen, Umsatz oder Nerven', 'typische Stolpersteine', 'häufigsten Fragen', 'kommt sie im Posteingang an']) assert.ok(!all.includes(s), s);
  for (const s of ['Where launches break', 'Short answers before we work together.', 'I schedule a quick fix within one week of your go-ahead.', 'And nobody knows exactly where the problem is.', 'Yes. I work remotely for clients in Austria, Germany and Switzerland.', 'Each of these failures only shows up when a customer writes to you.', 'SPF, DKIM and DMARC are the basic requirement for mailboxes to accept your emails. After that I test delivery.']) assert.ok(all.includes(s), s);
});

test('1. Wortfilter: frequency words on every page, inflected forms listed; the allow-list holds at most 2 phrases', () => {
  const g = RULES.groups.find((x) => x.name === 'frequency');
  assert.deepEqual(g.pages, ['*']);
  for (const w of ['oft', 'häufig', 'häufige', 'häufigen', 'häufigsten', 'typisch', 'typische', 'typischen', 'fast alle', 'often', 'typical', 'most common']) assert.ok(g.words.includes(w), w);
  assert.ok(g.allow.length <= 2, 'at most two allowed phrases');
  assert.deepEqual(g.allow, ['Häufige Fragen', 'welche Fragen oft kommen']);
});

test('2. contradictions: launch day reachability (no hourly rate), 45-minute review talk, no 20-minute line, referral in crediting note (v8)', () => {
  const l = by['launch-technik/index.html'];
  assert.ok(!l.includes('Begleitung am Launch-Tag'));
  assert.ok(l.includes('<strong>Launch-Tag:</strong> <span>Auf Wunsch bin ich am Launch-Tag in einem vereinbarten Zeitfenster erreichbar. Dieses Fenster rechne ich gesondert nach Aufwand ab, den Preis kennen Sie vorher. Außerhalb dieses Fensters antworte ich bis 15 Uhr am nächsten Tag. Ich begleite höchstens einen Launch pro Woche.</span>'));
  const c = card(by['index.html'], 'check', 'launch');
  assert.ok(c.includes('45-Minuten-Auswertungsgespräch') && !c.includes('Gespräch von 45 Minuten'));
  assert.ok(!c.includes('20-Minuten-Gespräch'), 'no 20-minute line on Launch-Generalprobe card');
  assert.ok(c.includes('Bei Auftrag eines Launch-Setups voll angerechnet (Details unten).'));
  assert.ok(by['index.html'].includes('Beauftragen Sie innerhalb von 30 Tagen nach der Generalprobe ein Launch-Setup, rechne ich die 490 € voll an. Kommen Sie auf Empfehlung einer Kundin, haben Sie 60 Tage Zeit.'));
  assert.ok(!all.includes('Auf Empfehlung einer Kundin: Der Technik-Check'), 'no separate referral line anywhere');
  assert.equal(de.s4.starter.checkReferral, undefined);
});

test('3. availability: one value above both contact forms (v8 removes redundant card/facts repeats); old lines gone', () => {
  const now = note(config, 'availability', 'de');
  assert.equal(`${now.check} ${now.launch}`, AVAIL);
  // v8.2 c: above a form only the dates of the packages of that page.
  const when = (f) => [...(by[f].match(/<p class="contact__when"[\s\S]*?<\/p>/)?.[0] ?? '').matchAll(/data-when="(\w+)"( hidden)?/g)].map((m) => m[1] + (m[2] ? ' hidden' : ''));
  assert.deepEqual(when('index.html'), ['quick', 'check', 'launch']);
  assert.deepEqual(when('launch-technik/index.html'), ['launch', 'check hidden']);
  for (const f of Object.keys(by).filter((x) => x.includes('ki-antwort') || x.includes('webseite'))) assert.deepEqual(when(f), [], f);
  assert.ok(by['index.html'].includes(`<span data-when="check">${now.check}</span> <span data-when="launch">${now.launch}</span></p>\n<form class="contact__form"`));
  assert.ok(text(by['en/index.html']).includes('Launch rehearsal: request now, dates in January 2027. Launch setup: project start from 22 February 2027.'));
  assert.ok(!all.includes('Termine ab Januar 2027') && !all.includes('Im Februar 2027 plane ich keine Launches ein'));
  assert.ok(!/noch \d+ frei|\d+ (Plätze|Termine) frei/.test(all), 'no counts');
  // v8.2 b: from 15.12 to 03.01 the holiday line stands beside every «innerhalb von zwei Werktagen».
  const day = (d) => note(config, 'holiday', 'de', new Date(`${d}T12:00:00Z`));
  assert.deepEqual(['2026-12-14', '2026-12-15', '2027-01-03', '2027-01-04'].map(day), ['', HOLIDAY, HOLIDAY, '']);
});

// The cheap reminder (brief R1.3): once a month named in the availability line is over, this fails, so the line
// gets new dates before it lies.
test('3. the availability line names no month that is already over', () => {
  const MONTHS = { Januar: 0, Februar: 1, März: 2, April: 3, Mai: 4, Juni: 5, Juli: 6, August: 7, September: 8, Oktober: 9, November: 10, Dezember: 11 };
  const today = new Date();
  for (const m of Object.values(config.notes.availability.de).join(' ').matchAll(/(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember) (\d{4})/g)) {
    const end = new Date(Date.UTC(Number(m[2]), MONTHS[m[1]] + 1, 1));
    assert.ok(today < end, `«${m[0]}» is over: update config.notes.availability (and its EN twin)`);
  }
});

test('4. B2B line under the prices (DE, EN); 6. Quick-Fix 2027 wording and 290 € fix, no 4-hour scope', () => {
  assert.ok(by['index.html'].includes('<p class="small tariff__b2b">Meine Leistungen richten sich an Unternehmen und Selbstständige.</p>'));
  assert.ok(by['en/index.html'].includes('<p class="small tariff__b2b">My services are for businesses and the self-employed.</p>'));
  const q = card(by['index.html'], 'quick', 'check');
  assert.ok(q.includes('<p class="item__line">Ein klar umrissener Fehler in Ihrem Kurs- oder E-Mail-Setup: behoben, getestet und dokumentiert. Festpreis, ohne laufende Uhr.</p>'));
  assert.ok(q.includes('290\u00a0€ fix') || q.includes('290 € fix'), 'Stage P price 290 € fix');
  assert.ok(!q.includes('bis zu 4 Stunden') && !q.includes('190'), 'no old scope or 190 €');
});

test('5. Musterbericht: fixed-price block without hours or 45 €, «nur zwei Befunde» at the top, winter crediting', () => {
  const m = by['musterbericht/technik-check/index.html'].replace(/\u00a0/g, ' ');
  const head = m.slice(m.indexOf('<main'), m.indexOf('</section>'));
  assert.ok(head.includes('und kann auch nur zwei Befunde haben.'));
  assert.ok(m.includes('Ein bis zwei kleine Punkte aus der Liste behebe ich bereits im Rahmen der Launch-Generalprobe direkt. Sonst ändere ich nichts ohne Ihre Zustimmung.'));
  assert.ok(m.includes('Quick-Fix für 290 € fix') && m.includes('Festpreis-Angebot nach Erstgespräch'));
  assert.ok(!/45\s?€|rund 7 Stunden|1\.190/.test(m), 'no 45 €, no 7-hour estimate, no 1.190 €');
  const winter = 'Für Generalproben bis 31. Januar 2027 gilt das bis 15. März 2027.';
  if (note(config, 'credit_winter', 'de')) {
    assert.ok(m.includes(winter), 'Musterbericht');
    assert.ok(by['index.html'].includes(`haben Sie 60 Tage Zeit. ${winter}`), 'crediting note in tariff__foot');
  }
  assert.equal(note(config, 'credit_winter', 'de', new Date('2027-02-01T12:00:00Z')), '');
});

test('8. Datenschutz #post «Empfänger»: Google named as the tool for mailbox and files (DE, EN)', () => {
  assert.ok(by['datenschutz/index.html'].includes('Für mein Postfach und meine Dateiablage nutze ich Google (Gmail, Google Drive; Google Ireland Ltd.).'));
  assert.ok(by['en/privacy/index.html'].includes('For my mailbox and file storage I use Google (Gmail, Google Drive; Google Ireland Ltd.).'));
  assert.ok(!all.includes('die als Auftragsverarbeiter für mich tätig sind: Google'));
});
