// Datenschutz-Ergänzung 28.10.2026: section «Language Starter (Webprojekte)» on /datenschutz/ and /en/privacy/.
// Stage 7b: the section heads of the legal pages carry data-enter="lines" (design system 5.2).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pages, sitemap } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };

const all = pages(config);
const html = (f) => all.find((p) => p.file === f).html;

// Second version (Iva, 28.10): first person, like the rest of the page.
const DE = 'Die Funktion „Anhören“ in Language Starter (mrlololi.com/Webprojekte/language-starter) nutzt die Sprachausgabe Ihres Browsers bzw. Geräts. Bei manchen Stimmen, zum Beispiel den „Google“-Stimmen in Google Chrome, wird der vorzulesende Satz zur Umwandlung in Sprache an den Sprachdienst des Browserherstellers übertragen. Ich selbst übermittle dabei keine Daten. Die App setzt keine Cookies, verwendet kein Tracking und speichert den Lernfortschritt nur lokal in Ihrem Browser (localStorage).';

test('datenschutz: the Language Starter section, word for word, before «Ihre Rechte»', () => {
  const h = html('datenschutz/index.html');
  assert.ok(h.includes(`<section id="langstarter">\n<h2 data-enter="lines">Language Starter (Webprojekte)</h2>\n<p>${DE}</p>\n</section>`));
  assert.ok(h.indexOf('Language Starter (Webprojekte)') > h.indexOf('<h2 data-enter="lines">Externe Links</h2>') && h.indexOf('Language Starter (Webprojekte)') < h.indexOf('<h2 data-enter="lines">Ihre Rechte</h2>'));
});

test('privacy (EN): the same section in English, before «Your rights»', () => {
  const h = html('en/privacy/index.html');
  const sec = h.match(/<section id="langstarter">\n<h2 data-enter="lines">Language Starter \(Webprojekte\)<\/h2>\n<p>([^<]+)<\/p>\n<\/section>/);
  assert.ok(sec, 'section present');
  for (const part of ['mrlololi.com/Webprojekte/language-starter', 'Google Chrome', 'localStorage', 'no cookies', 'no tracking', 'I do not transmit any data myself.']) assert.ok(sec[1].includes(part), part);
  assert.ok(!/\b[Ww]e\b/.test(sec[1]), 'first person, no «we»');
  assert.ok(h.indexOf('Language Starter') < h.indexOf('<h2 data-enter="lines">Your rights</h2>'));
});

test('datenschutz: first person only, no «wir» in the new section', () => {
  const sec = html('datenschutz/index.html').match(/<h2 data-enter="lines">Language Starter \(Webprojekte\)<\/h2>\n<p>([^<]+)<\/p>/)[1];
  assert.ok(!/\b[Ww]ir\b/.test(sec));
  assert.match(sec, /Ich selbst übermittle dabei keine Daten\./);
});

// 23.12.2026: the section about letters by post is new in both languages, so the «Stand» moves with it.
test('privacy date: «Stand», «Last updated» and the sitemap lastmod are the one date of the config', () => {
  assert.equal(config.page_dates.privacy, '2026-12-25');
  assert.match(html('datenschutz/index.html'), /Stand: 25.12.2026/);
  assert.match(html('en/privacy/index.html'), /Last updated: 25 December 2026/);
  const xml = sitemap(config);
  for (const loc of ['datenschutz/', 'en/privacy/']) assert.match(xml, new RegExp(`<loc>https://mrlololi\\.com/${loc}</loc>\\s*<lastmod>2026-12-25</lastmod>`), loc);
  assert.equal(config.page_dates.home, '2026-12-25'); // home v10.3
});

// Iva 25.12.2026: two additions, word for word (mail through SMTP2GO; the counter of the draft pages).
test('privacy: SMTP2GO at the end of the e-mail section, the counter right after the draft, the exception under «no cookies» (DE, EN)', () => {
  const part = (f, id) => html(f).match(new RegExp(`<section id="${id}">[\\s\\S]*?</section>`))[0];
  for (const [f, mail, post, except] of [
    ['datenschutz/index.html', 'Für Neuseeland gilt ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO). SMTP2GO löscht die E-Mail-Daten nach 35 Tagen.</p>', /auf Wunsch sofort\.<\/p>\n<p><strong>Zähler:<\/strong> Damit ich weiß, ob mein Brief angekommen ist, .* keine Cookies und speichert keine IP-Adresse\. .* nach 120 Tagen\. Sie können jederzeit widersprechen, dann nehme ich den Entwurf vom Netz\.<\/p>\n<p><strong>Rechtsgrundlage:/, 'Eine Ausnahme sind Entwürfe zu meinen Briefen, siehe „Kontaktaufnahme mit Unternehmen per Post“.'],
    ['en/privacy/index.html', 'New Zealand is covered by an adequacy decision of the European Commission (Art. 45 GDPR). SMTP2GO deletes the email data after 35 days.</p>', /right away on request\.<\/p>\n<p><strong>Counter:<\/strong> To know whether my letter has arrived, .* sets no cookies and stores no IP address\. .* after 120 days\. You can object at any time, and I will take the draft offline\.<\/p>\n<p><strong>Legal basis:/, 'The only exception is draft pages for my letters, see “Contacting businesses by post”.'],
  ]) {
    assert.ok(part(f, 'email').includes(mail), `${f}: SMTP2GO`);
    assert.match(part(f, 'post'), post, `${f}: counter`);
    assert.ok(part(f, 'cookies').includes(except), `${f}: exception`);
  }
});
