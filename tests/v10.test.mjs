// v10 (Iva 23.12.2026, docs/v10/PROMPT.md): phone with hours, one crediting rule everywhere, EN follows DE.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const by = Object.fromEntries(pages(config).map((p) => [p.file, p.html]));
const WITH_FORM = Object.keys(by).filter((f) => by[f].includes('id="contact-form"'));
const text = (h) => h.replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');

test('phone: beside the e-mail in every contact block, with the hours; not in the header, not as a button', () => {
  assert.equal(WITH_FORM.length, 14, 'home and six service pages, DE and EN');
  for (const f of WITH_FORM) {
    const h = by[f];
    const say = f.startsWith('en/') ? 'Phone: +43 677 634 614 04, Monday to Thursday, 2 to 6 pm (Graz time)' : 'Telefon: +43 677 634 614 04, Montag bis Donnerstag, 14 bis 18 Uhr';
    const [line] = h.match(/<li class="tel">.*?<\/li>/);
    assert.ok(text(line).startsWith(say), `${f}: ${text(line)}`);
    // During the holidays the line says from when; it hides itself afterwards like every holiday line.
    const rest = text(line).slice(say.length);
    assert.equal(rest, new Date().toISOString().slice(0, 10) <= config.notes.holiday.until ? `, ${config.notes.holiday.phone[f.startsWith('en/') ? 'en' : 'de']}` : '', f);
    assert.match(h, /mailto:[^>]*>hello@mrlololi\.com<\/a><\/li>\n<li class="tel">/, `${f}: right after the e-mail`);
    assert.ok(!h.slice(h.indexOf('<header'), h.indexOf('</header>')).includes('tel:'), f);
    assert.ok(!/class="[^"]*btn[^"]*"[^>]*href="tel:|href="tel:[^>]*class="[^"]*btn/.test(h), f);
  }
});

test('phone: the structured data say the same number and the same hours as the page', () => {
  const { days, opens, closes } = config.phone_hours;
  for (const f of Object.keys(by).filter((x) => by[x].includes('"ProfessionalService"'))) {
    const biz = JSON.parse(by[f].match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find((n) => n['@type'] === 'ProfessionalService');
    assert.equal(biz.telephone, config.phone.replace(/ /g, ''), f);
    assert.deepEqual(biz.openingHoursSpecification, [{ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes }], f);
  }
  const day = (name, locale) => new Intl.DateTimeFormat(locale, { weekday: 'long', timeZone: 'UTC' }).format(Date.UTC(2027, 0, 4 + ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].indexOf(name)));
  const [a, b] = [parseInt(opens, 10), parseInt(closes, 10)];
  assert.equal(de.contact.phone.hours, `${day(days[0], 'de')} bis ${day(days.at(-1), 'de')}, ${a} bis ${b} Uhr`);
  assert.equal(en.contact.phone.hours, `${day(days[0], 'en')} to ${day(days.at(-1), 'en')}, ${a - 12} to ${b - 12} pm (Graz time)`);
});

test('one crediting rule (16.12.2026) on every page, no old one left; no «running meter»', () => {
  for (const [f, h] of Object.entries(by)) assert.ok(!/bei Auftrag angerechnet|Bei Auftrag eines|innerhalb von 30 Tagen nach|within 30 days|15\. März|laufende Uhr|meter running/.test(h), f);
  // v10.1: credited up to the price of the new order, never «voll».
  for (const [f, h] of Object.entries(by)) assert.ok(!/[Vv]oll angerechnet|rechne ich voll an|[Cc]redited in full|in full if you book/.test(h), f);
  assert.ok(by['musterbericht/technik-check/index.html'].includes('Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.'));
});

test('headings: widths in em, never in ch (the «0» of the fallback is narrower, so the box jumped when the font came)', () => {
  for (const f of ['main', 'home', 'components', 'kursdemo', 'musterbericht', 'qualitaet', 'werkzeug']) assert.ok(!/max-width: [\d.]+ch/.test(readFileSync(new URL(`../assets/css/${f}.css`, import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')), f);
});

test('EN says what DE says: working day, someone else, first the mail and then the draft', () => {
  assert.ok(by['launch-technik/index.html'].includes('Außerhalb des Zeitfensters antworte ich in der Regel am nächsten Werktag.') && by['en/course-launch-tech/index.html'].includes('Outside the slot I usually reply on the next working day.'));
  assert.ok(by['en/course-launch-tech/index.html'].includes('Someone else can carry on with it too.'));
  assert.ok(by['ki-antwortentwuerfe/index.html'].includes('Zuerst die Kundenmail, dann der Entwurf.') && by['en/ai-reply-drafts/index.html'].includes('First the customer email, then the draft.'));
});
