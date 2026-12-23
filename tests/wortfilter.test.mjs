// Wortfilter (docs/PROMPT_Qualitaet_und_Wortfilter_2026-11-17.md, part A) inside npm test: the built pages
// against src/qa/wortfilter.json, with the ratchet src/qa/wortfilter-baseline.json; plus planted fixtures
// that must fail (a listed word, a wrong price, a «beispiel» entry without its label).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';
import { scan, builtPages, hitKey, visibleText, RULES } from '../src/qa/wortfilter.mjs';

const baseline = JSON.parse(readFileSync(new URL('../src/qa/wortfilter-baseline.json', import.meta.url), 'utf8'));
const page = (p, body, head = '') => ({ page: p, html: `<!doctype html><html lang="de"><head>${head}</head><body>${body}</body></html>` });
const hitsOf = (pages, opts) => scan(pages, de, opts);

test('built site: no hit outside the baseline, and the baseline only shrinks', () => {
  const pages = builtPages();
  assert.ok(pages.length >= 17, `${pages.length} pages`);
  const keys = scan(pages, de).map(hitKey);
  const fresh = keys.filter((k) => !baseline.hits.includes(k));
  assert.deepEqual(fresh, [], `new Wortfilter hits (fix the text or report to the chat via Iva):\n${fresh.join('\n')}`);
  const gone = baseline.hits.filter((k) => !keys.includes(k));
  assert.deepEqual(gone, [], `baseline entries that no longer occur: remove them from src/qa/wortfilter-baseline.json\n${gone.join('\n')}`);
  assert.ok(baseline.hits.length <= baseline.max && baseline.max === 0, 'the ratchet may only shrink (empty since 18.11.2026)');
  // The main site itself is clean since the four changes of 17.11.
  assert.deepEqual(keys.filter((k) => !k.startsWith('/Webprojekte/')), []);
});

test('the four texts of 17.11 (DE and EN): new wording in, old wording out', () => {
  const all = JSON.stringify([de, en]);
  for (const x of ['Mit einem geprüften Entwurf brauchen Sie pro Standardantwort 30 % der bisherigen Zeit.', 'Pannen fangen wir möglichst vorher ab:', 'Viele Kursplattformen lassen sich', 'Dieser Fehler kostet bei einem Launch Anmeldungen, Umsatz oder Nerven.',
    'with a reviewed draft you need 30% of the previous time per standard reply.', 'We catch problems beforehand wherever possible:', 'Many course platforms connect', 'At a launch, this failure costs sign-ups, revenue and a lot of stress.']) assert.ok(all.includes(x), x);
  for (const x of ['spart 70', 'saves 70', 'Die meisten Pannen', 'Die meisten Kursplattformen', 'sehe ich bei Launches oft', 'We catch most problems', 'Most course platforms', 'I often see this failure']) assert.ok(!all.includes(x), x);
});

test('a planted listed word fails (global, tools group, brief group, qualitaet group)', () => {
  assert.equal(hitsOf([page('/', '<p>Ihr Launch ist garantiert fehlerfrei.</p>')]).length, 2);
  assert.equal(hitsOf([page('/', '<p>100 % sicher</p>')]).length, 1);
  assert.equal(hitsOf([page('/werkzeuge/ein-kauf/', '<p>Das passiert oft.</p>')]).filter((h) => h.word === 'oft').length, 3, 'tools list, the Ein-Kauf never-list and (R1) the frequency group');
  assert.equal(hitsOf([page('/', '<p>Das passiert oft.</p>')]).length, 1, 'R1 (December release): frequency words on every page');
  assert.equal(hitsOf([page('/brief/', '<p>Sie haben eingewilligt.</p>')]).length, 1);
  assert.equal(hitsOf([page('/qualitaet/', '<p>Das ist gesetzlich vorgeschrieben.</p>')]).length, 2);
  // In alt, aria-label, title and the meta description, too; never in a <script>.
  assert.equal(hitsOf([page('/', '<img alt="garantiert" src="x.png">', '<meta name="description" content="risikolos">')]).length, 2);
  assert.equal(hitsOf([page('/', '<script>const x = "garantiert";</script><p>ok</p>')]).length, 0);
});

test('whole words only; allow-list by phrase', () => {
  assert.equal(hitsOf([page('/', '<p>Zeit gespart, Zustellgarantie, Garantien.</p>')]).length, 0);
  assert.equal(hitsOf([page('/', '<p>Es gibt keine Garantie dafür.</p>')]).length, 0);
  assert.equal(hitsOf([page('/', '<p>Es gibt eine Garantie.</p>')]).length, 1);
  assert.equal(hitsOf([page('/datenschutz/', '<p>GitHub ist unter dem EU-US Data Privacy Framework zertifiziert.</p>')]).length, 0);
  assert.equal(hitsOf([page('/impressum/', '<p>GitHub ist unter dem EU-US Data Privacy Framework zertifiziert.</p>')]).length, 1, 'allowed on /datenschutz/ only');
});

test('prices (Stage P): only 290 €, 490 €, 990 € (23.12.2026) and «ab 2.000 €» (v8.2) pass; all old and invented prices fail; calculator pages allowed', () => {
  assert.equal(hitsOf([page('/', '<p>Nur 123 € statt 490 €.</p>')]).map((h) => h.word).join(), '123 €');
  assert.equal(hitsOf([page('/en/', '<p>€290 fixed or €490 fixed</p>')]).length, 0);
  assert.equal(hitsOf([page('/', '<p>290 € fix, 490 € fix, ab 2.000 €</p>')]).length, 0);
  assert.equal(hitsOf([page('/en/', '<p>from €2,000</p>')]).length, 0);
  assert.equal(hitsOf([page('/', '<p>990 € fix</p>'), page('/en/', '<p>€990 fixed</p>')]).length, 0);
  // The invented course of the booking demo costs 89 €: there and nowhere else, and no other amount there.
  assert.equal(hitsOf([page('/kursanmeldung/', '<p>89 €</p>'), page('/en/course-booking/', '<p>€89</p>')]).length, 0);
  assert.equal(hitsOf([page('/', '<p>89 €</p>'), page('/kursanmeldung/', '<p>79 €</p>')]).length, 2);
  assert.equal(hitsOf([page('/', '<p>2.500 €</p>')]).length, 1, 'no other launch price');
  // Every retired 2026 price must fail Wortfilter now:
  for (const old of ['190 €', '45 €', '90 €', '590 €', '1.190 €', '€190', '€45', '€90', '€590', '€1,190']) {
    assert.equal(hitsOf([page('/', `<p>${old}</p>`)]).length, 1, `old price must fail: ${old}`);
  }
  assert.equal(hitsOf([page('/ki-antwortentwuerfe/', '<p>Ersparnis: 546 € pro Monat</p>')]).length, 0);
  assert.equal(hitsOf([page('/brief/', '<p>490 €</p>')]).length, 1, '/brief/: no price at all');
  assert.equal(RULES.prices.hourly, null);
});

test('labels: a «beispiel» entry without its label fails, a «drittanbieter» entry needs «Stand: <Datum>»', () => {
  const entries = [{ id: 'case-a', beispiel: true }, { id: 'tool-b', drittanbieter: true }];
  const bad = [page('/x/', '<div data-entry="case-a"><p>Kundin X</p></div><div data-entry="tool-b"><p>Preis bei Anbieter</p></div>')];
  assert.deepEqual(hitsOf(bad, { entries }).map((h) => h.word).sort(), ['Beispiel', 'Stand']);
  const good = [page('/x/', '<div data-entry="case-a"><p>Kundin X</p><span>fiktives Beispiel</span></div><div data-entry="tool-b"><p>Preis</p><small>Stand: 17.11.2026</small></div>')];
  assert.deepEqual(hitsOf(good, { entries }), []);
  assert.equal(hitsOf([page('/x/', '<p>ohne</p>')], { entries: [{ beispiel: true }] }).length, 1, 'a flagged entry needs an id');
});

test('visible text: entities decoded, scripts and styles out', () => {
  const t = visibleText('<p>A&nbsp;&amp;&#8239;B</p><style>.x{}</style><script>y</script><a title="T">L</a>');
  assert.match(t, /A & B/);
  assert.ok(!/\.x\{\}|\by\b/.test(t));
  assert.match(t, /\bT\b/);
});

// December release R0 (24.11.2026), Claudia's condition: the reference never reads as an ongoing collaboration.
test('reference claudia: «Laufende Zusammenarbeit», «Ongoing work», «seit April 2026» fail on every page, DE and EN', () => {
  const g = RULES.groups.find((x) => x.name === 'reference claudia');
  assert.deepEqual(g.pages, ['*']);
  assert.deepEqual(g.words, ['Laufende Zusammenarbeit', 'Ongoing work', 'seit April 2026']);
  for (const [p, t] of [['/', 'Laufende Zusammenarbeit mit einer Kursanbieterin'], ['/en/', 'Ongoing work for a course creator'], ['/launch-technik/', 'Betreuung seit April 2026']]) {
    assert.equal(hitsOf([page(p, `<p>${t}</p>`)]).filter((h) => h.list === 'reference claudia').length, 1, t);
  }
});
