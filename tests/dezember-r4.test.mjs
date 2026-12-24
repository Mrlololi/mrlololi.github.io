// December release R4 «Kontaktformular» (docs/PROMPT_Dezember_Eine_Tuer_2026-11-24.md): required only name, e-mail
// and one sentence («Worum geht es?» with three hints since v10.1); the builder and the other fields in «Mehr Details (freiwillig)»; the new options
// with their own sentences; the information line instead of the consent box; «Und wenn Sie ausfallen?».
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';
import { pages } from '../src/build.mjs';
import { briefMail } from '../assets/js/pure.js';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));
const form = (f) => { const h = by[f]; const i = h.indexOf('<form class="contact__form'); return h.slice(i, h.indexOf('</form>', i)); };
const js = readFileSync(new URL('../assets/js/contact.js', import.meta.url), 'utf8');
const frame = (t) => ({ ...t.s4.contact, subject: 's' });
const sentence = (t, choices) => briefMail(frame(t), choices).body.split('\n\n')[1];
const base = { what: 'einen Online-Kurs', via: 'Leadpages', issue: 'Zahlungen', start: 'in 3 bis 6 Wochen' };

test('required are only name, e-mail and one sentence; everything else folds into «Mehr Details (freiwillig)»', () => {
  for (const f of ['index.html', 'launch-technik/index.html']) {
    const c = form(f);
    assert.deepEqual([...c.matchAll(/<(?:input|textarea|select)[^>]* id="([^"]+)"[^>]*\srequired/g)].map((m) => m[1]), ['cf-name', 'cf-email', 'cf-text'], f);
    const more = c.slice(c.indexOf('<details class="cf-more'), c.indexOf('</details>'));
    assert.ok(more.includes('<summary class="cf-more__sum">Mehr Details (freiwillig)</summary>'), f);
    for (const id of ['brief-what', 'brief-via', 'brief-issue', 'brief-start', 'cf-paket', 'cf-termin', 'cf-gefunden']) assert.ok(more.includes(`id="${id}"`), `${f} ${id}`);
  }
  // 23.12.2026: the pages about spam, KI, courses and small websites ask their own question, with the same field.
  for (const [f, ask] of [['index.html', de.s4.contact.form.text], ['launch-technik/index.html', de.s4.contact.form.text], ...de.services.pages.filter((p) => p.formText).map((p) => [`${p.path.slice(1)}index.html`, p.formText])]) assert.ok(form(f).includes(`<label for="cf-text">${ask}</label>`), f);
  assert.deepEqual(de.services.pages.filter((p) => p.formText).map((p) => p.key), ['spam', 'ki', 'kurse', 'website']);
  // Design v7 Stage 4 (UX-07): the preview sits cleanly inside «Mehr Details (freiwillig)».
  assert.ok(form('index.html').includes('<div class="brief__preview">\n<p class="brief__preview-title">So kommt Ihre Anfrage bei mir an</p>'));
  assert.ok(js.includes("if (key === 'text') return v ? '' : f.dataset.errText;"));
});

test('the new options, each with its own sentence (DE and EN)', () => {
  assert.equal(sentence(de, { ...base, issue: 'dem Kurszugang nach dem Kauf' }), 'ich verkaufe einen Online-Kurs über Leadpages. Es hakt beim Kurszugang nach dem Kauf. Start: in 3 bis 6 Wochen.');
  assert.equal(sentence(de, { ...base, issue: 'weiß ich noch nicht' }), 'ich verkaufe einen Online-Kurs über Leadpages. Wo es hakt, weiß ich noch nicht. Start: in 3 bis 6 Wochen.');
  assert.equal(sentence(de, { ...base, what: 'Ich frage für ein Kundenprojekt an (Agentur, OBM)' }), 'ich frage für ein Kundenprojekt an (Agentur, OBM). Verkauft wird über Leadpages. Es hakt bei Zahlungen. Start: in 3 bis 6 Wochen.');
  assert.equal(sentence(de, { ...base, what: 'Ich frage für ein Kundenprojekt an (Agentur, OBM)', via: 'noch offen' }), 'ich frage für ein Kundenprojekt an (Agentur, OBM). Die Plattform ist noch offen. Es hakt bei Zahlungen. Start: in 3 bis 6 Wochen.');
  assert.equal(sentence(de, base), 'ich verkaufe einen Online-Kurs über Leadpages. Es hakt bei Zahlungen. Start: in 3 bis 6 Wochen.', 'the old sentence is unchanged');
  const e = { what: 'an online course', via: 'Leadpages', issue: 'payments', start: 'in 3 to 6 weeks' };
  assert.equal(sentence(en, { ...e, issue: 'not sure yet' }), 'I sell an online course via Leadpages. I am not sure yet where the problem is. Start: in 3 to 6 weeks.');
  assert.equal(sentence(en, { ...e, issue: 'the course access after purchase' }), 'I sell an online course via Leadpages. The course access after purchase is not working. Start: in 3 to 6 weeks.');
  assert.equal(sentence(en, { ...e, what: 'I am asking for a client (agency, OBM)' }), 'I am asking for a client (agency, OBM). The client sells via Leadpages. The problem is payments. Start: in 3 to 6 weeks.');
  for (const o of ['Ich frage für ein Kundenprojekt an (Agentur, OBM)', 'dem Kurszugang nach dem Kauf', 'weiß ich noch nicht', 'Kurse vor Ort', 'Termine vor Ort']) assert.ok(form('index.html').includes(`<option>${o}</option>`), o);
});

test('the consent box became one honest information line under submit; the key goes on for the Make scenario; the Datenschutz text matches (v8 Phase 3)', () => {
  const c = form('index.html');
  assert.ok(!c.includes('type="checkbox"'));
  assert.ok(c.includes('<p class="contact__info small">Sie bekommen per E-Mail zwei, drei Vorschläge für ein Gespräch: über Zoom, am Telefon oder in Graz persönlich. Ihre Anfrage kommt über Make und Gmail per E-Mail bei mir an, ohne Cookies und Tracking. Mehr in der <a class="contact__privacy" href="/datenschutz/#form">Datenschutzerklärung</a>.</p>'));
  assert.ok(c.includes('<input type="hidden" name="consent" value="true">'));
  assert.ok(js.includes('consent: true,'));
  const p = by['datenschutz/index.html'];
  assert.ok(p.includes('Ihre Beschreibung, worum es geht, die optional ausgewählten Satzteile') && p.includes('(Art. 6 Abs. 1 lit. b DSGVO)'));
  assert.ok(!/einverstanden|Einwilligung in die Verarbeitung meiner Anfrage/.test(c));
});

// 23.12.2026 (Iva): «no tel: link» is lifted, the phone stands beside the e-mail with its hours (tests/v10.test.mjs).
// The form stays the main way: no phone inside it, in the header or as a button.
test('no phone and no fixed call slots in the form, but for the hidden note when a launch is running (v10.1); «Und wenn Sie ausfallen?»', () => {
  const NOTE = /<p class="contact__running" data-running="[^"]+" role="status" hidden>[\s\S]*?<\/p>/;
  for (const f of ['index.html', 'launch-technik/index.html', 'en/index.html']) { assert.match(form(f), NOTE, f); assert.ok(!form(f).replace(NOTE, '').includes('tel:'), f); }
  assert.ok(form('index.html').match(NOTE)[0].includes(`data-running="${de.s4.contact.fields.start[1][0]}"`) && js.includes('note.hidden = start.value !== note.dataset.running;'));
  assert.ok(!/Dienstag|um \d{1,2} Uhr/.test(form('index.html').replace(NOTE, '').replace('z. B. vormittags, Di oder Do', '')));
  for (const [t, q] of [[de, 'Und wenn Sie ausfallen?'], [en, 'And if you are unavailable?']]) assert.ok(t.services.pages.find((p) => p.key === 'launch').faq.some(([x]) => x === q), q);
});

test('payload keys unchanged; the sentence values only when chosen (v8.2 a)', () => {
  for (const k of ['name:', 'email:', 'text:', 'termin:', 'gefunden:', 'quelle:', 'consent:', 'website:', 'elapsed_ms:', 'lang:', 'page:']) assert.ok(js.includes(`      ${k}`), k);
  assert.ok(js.includes("[...f.querySelectorAll('.brief__select')].map((s) => [s.name, s.value])"));
  for (const f of ['index.html', 'launch-technik/index.html', 'en/index.html']) assert.equal((form(f).match(/<select class="brief__select"[^>]*><option value="">/g) || []).length, 4, `${f}: the first option is empty`);
  const none = { what: '', via: '', issue: '', start: '' };
  assert.equal(briefMail(frame(de), none).body, 'Hallo Iva,\n\nViele Grüße');
  assert.equal(sentence(de, { ...none, what: 'einen Workshop', start: 'läuft gerade' }), 'ich verkaufe einen Workshop. Start: läuft gerade.');
  assert.equal(sentence(de, { ...none, via: 'Wix' }), 'Plattform: Wix.');
  assert.equal(sentence(en, { ...none, via: 'Wix', issue: 'payments' }), 'Platform: Wix. The problem is payments.');
  assert.equal(briefMail(frame(de), null).body, 'Hallo Iva,\n\nViele Grüße');
});
