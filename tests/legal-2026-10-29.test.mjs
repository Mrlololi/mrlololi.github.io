// Legal 29.10.2026 (docs/PROMPT_Legal_2026-10-29.md): UID, phone as the second contact (§ 5 ECG),
// § 25 MedienG lines, the Ratgeber tax note and advertising line, the legal date.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pages, sitemap } from '../src/build.mjs';
import { parseArticle } from '../src/ratgeber.mjs';
import config from '../src/config.json' with { type: 'json' };

const all = pages(config);
const html = (f) => all.find((p) => p.file === f).html;
const LEGAL = ['impressum/index.html', 'en/legal-notice/index.html'];

test('UID from config on both legal pages', () => {
  assert.equal(config.uid, 'ATU83778137');
  assert.match(html(LEGAL[0]), /<dt>UID-Nummer<\/dt>\n<dd>ATU83778137<\/dd>/);
  assert.match(html(LEGAL[1]), /<dt>VAT ID<\/dt>\n<dd>ATU83778137<\/dd>/);
});

test('phone directly under the e-mail on both legal pages, as a tel: link', () => {
  assert.equal(config.phone, '+43 677 634 614 04'); // written as in the contact blocks since 23.12.2026
  const link = '<a href="tel:+4367763461404">+43 677 634 614 04</a>';
  assert.ok(html(LEGAL[0]).includes(`E-Mail: <a href="mailto:hello@mrlololi.com">hello@mrlololi.com</a><br>\nTelefon: ${link}</address>`));
  assert.ok(html(LEGAL[1]).includes(`Email: <a href="mailto:hello@mrlololi.com">hello@mrlololi.com</a><br>\nPhone: ${link}</address>`));
});

// 23.12.2026 (Iva: «Телефон рядом с почтой, с часами»): the rule «phone only in the Impressum» is lifted. The number
// stands in every contact block too, always as the same link; the hours and the structured data: tests/v10.test.mjs.
test('phone: in the Impressum and in the contact blocks, the same link everywhere, never as plain text', () => {
  for (const { file, html: h } of all) {
    // v10.1: once more in the hidden note of the form («läuft gerade»), in the first answer of the home page and beside Quick-Fix
    // (with the number, so it can be read on a computer too). 24.12.2026: once more in the line for browsers without JavaScript.
    const page = h.replace(/<script[\s\S]*?<\/script>/g, '');
    const links = (page.match(/<a (?:class="tel__n" )?href="tel:[^>]*>[^<]*<\/a>/g) || []).map((a) => a.replace('class="tel__n" ', ''));
    const faq = h.includes('class="faq10"') ? 1 : 0;
    const quick = h.includes('id="pkg-quick"') ? 1 : 0; // v10.3: beside Quick-Fix on home again, and on the launch pages
    assert.equal(links.length, h.includes('id="contact-form"') ? 3 + faq : LEGAL.includes(file) ? 1 : 0, file);
    assert.equal((h.match(/<a class="text-link(?: sv__call)?" href="tel:\+4367763461404">/g) || []).length, quick, file);
    for (const a of links) assert.equal(a, '<a href="tel:+4367763461404">+43 677 634 614 04</a>', file);
    assert.equal((page.match(/677 634/g) || []).length, links.length + quick, file);
  }
});

test('Offenlegung gemäß § 25 MedienG: owner unchanged, business and editorial line', () => {
  const de = html(LEGAL[0]).split('id="disclosure"')[1];
  assert.match(de, /<dt>Medieninhaber<\/dt>\n<dd>Iva Tsatskrialashvili, Herbersteinstraße 4\/4181, 8020 Graz, Österreich<\/dd>/);
  assert.match(de, /<dt>Unternehmensgegenstand<\/dt>\n<dd>Werbeagentur \(E-Mail-Marketing, Online-Kurs-Technik, Marketing-Automatisierung\)<\/dd>/);
  assert.match(de, /<dt>Grundlegende Richtung<\/dt>\n<dd>Information über die Dienstleistungen von mrlololi sowie fachliche Beiträge zu E-Mail-Marketing, Online-Kurs-Technik und Marketing-Automatisierung\.<\/dd>/);
  const en = html(LEGAL[1]).split('id="disclosure"')[1];
  assert.match(en, /<dt>Media owner<\/dt>\n<dd>Iva Tsatskrialashvili, Herbersteinstraße 4\/4181, 8020 Graz, Austria<\/dd>/);
  assert.match(en, /<dt>Business<\/dt>\n<dd>advertising agency \(email marketing, online course tech, marketing automation\)<\/dd>/);
  assert.match(en, /<dt>Basic editorial line<\/dt>\n<dd>Information about the services of mrlololi and articles on email marketing, online course tech and marketing automation\.<\/dd>/);
});

test('tax line: short on home, the reverse charge in the fine print of the service pages and in the Impressum (Iva 16.12.2026)', () => {
  const RC = /Sitzt Ihr Unternehmen in einem anderen EU-Land, führen Sie die Umsatzsteuer dort selbst ab \(Reverse Charge\)\./;
  assert.match(html('index.html'), /Keine Umsatzsteuer \(Kleinunternehmer\)\. Für Unternehmen und Selbstständige\./); // v10.2 (Iva 24.12.2026)
  assert.match(html('launch-technik/index.html'), /Keine Umsatzsteuer, weil ich Kleinunternehmer bin \(§ 6 Abs\. 1 Z 27 UStG\)\./);
  assert.doesNotMatch(html('index.html'), RC);
  assert.match(html('impressum/index.html'), /geht die Steuerschuld auf den Leistungsempfänger über \(Reverse Charge\)\./);
  for (const f of ['launch-technik', 'activecampaign-einrichten', 'e-mails-landen-im-spam', 'ki-antwortentwuerfe', 'website-one-pager']) assert.match(html(`${f}/index.html`), RC, f);
});

test('legal date 29.10.2026 and sitemap lastmod for Impressum and legal notice', () => {
  assert.equal(config.page_dates.legal, '2026-12-25'); // EN: owner line and description (Iva 25.12.2026)
  const xml = sitemap(config);
  for (const loc of ['impressum/', 'en/legal-notice/']) assert.match(xml, new RegExp(`<loc>https://mrlololi\\.com/${loc}</loc>\\s*<lastmod>2026-12-25</lastmod>`), loc);
});

const article = (extra) => parseArticle(`---
title: Testartikel Steuer
description: Platzhalter, wird nie veröffentlicht.
slug: steuer-test
datePublished: 2026-11-02
dateModified: 2026-12-03
package: launch
${extra}---
Einleitung.
`);
const render = (a) => pages({ ...config, ratgeber_live: true }, { articles: [a] }).find((p) => p.file === `ratgeber/${a.slug}/index.html`).html;

test('Ratgeber: tax: true adds the note box with Stand from dateModified', () => {
  const h = render(article('tax: true\n'));
  assert.ok(h.includes('<p class="ratgeber-note">Dieser Beitrag dient der allgemeinen Information und ersetzt keine Steuer- oder Rechtsberatung. Stand: Dezember 2026.</p>'));
  assert.ok(h.indexOf('class="ratgeber-note"') > h.indexOf('class="ratgeber__body"'), 'at the end of the article');
});

test('Ratgeber: affiliate: true shows the advertising line under the title', () => {
  const h = render(article('affiliate: true\n'));
  assert.match(h, /<h1>Testartikel Steuer<\/h1>\n<p class="ratgeber__ad small">Enthält Werbung \/ Affiliate-Links<\/p>/);
});

test('Ratgeber: neither box without the flags', () => {
  const h = render(article(''));
  assert.ok(!h.includes('class="ratgeber-note"'));
  assert.ok(!h.includes('Affiliate-Links'));
});
