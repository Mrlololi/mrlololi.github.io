// Fixes 21.10.2026 (docs/PROMPT_Fixes_2026-10-21.md): SEO, publishing, legal and wording.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { pages, sitemap } from '../src/build.mjs';
import { robots } from '../src/templates/seo.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const at = (date) => pages(config, { buildDate: new Date(date) });
const all = at('2026-10-21T12:00:00Z');
const html = (file) => all.find((p) => p.file === file).html;
const deHome = html('index.html');
const enHome = html('en/index.html');
const root = (f) => new URL(`../${f}`, import.meta.url);

test('JSON-LD: business with @id, city/country (no street/postal/phone), logo, sameAs, IT; a WebSite node; no inLanguage on the business', () => {
  const data = JSON.parse(deHome.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const biz = data['@graph'].find((n) => n['@type'] === 'ProfessionalService');
  const site = data['@graph'].find((n) => n['@type'] === 'WebSite');
  assert.equal(data['@context'], 'https://schema.org');
  assert.equal(biz['@id'], 'https://mrlololi.com/#business');
  assert.equal(biz.inLanguage, undefined);
  assert.equal(biz.address.streetAddress, undefined);
  assert.equal(biz.address.postalCode, undefined);
  assert.equal(biz.address.addressLocality, 'Graz');
  assert.equal(biz.address.addressCountry, 'AT');
  assert.equal(biz.telephone, undefined);
  assert.match(biz.logo, /^https:\/\/mrlololi\.com\/assets\/brand\/.+\.(png|svg)$/);
  assert.deepEqual(biz.sameAs, [config.linkedin, config.malt]);
  assert.deepEqual(biz.areaServed, ['AT', 'DE', 'CH']); // Iva 14.12.2026: DACH only
  assert.equal(site['@id'], 'https://mrlololi.com/#website');
  assert.equal(site.url, 'https://mrlololi.com/');
  assert.equal(site.publisher['@id'], biz['@id']);
  assert.equal(site.inLanguage, 'de');
});

test('robots.txt keeps the source tree out of search', () => {
  const r = robots(config);
  for (const p of ['/src/', '/tests/', '/README.md', '/package.json', '/package-lock.json']) assert.match(r, new RegExp(`^Disallow: ${p.replace(/\./g, '\\.')}$`, 'm'));
  assert.match(r, /^Sitemap: https:\/\/mrlololi\.com\/sitemap\.xml$/m);
  assert.ok(readFileSync(root('README.md'), 'utf8').trim().split('\n').length <= 3, 'public README is one line');
});

test('favicon.ico at the root and a web manifest', () => {
  assert.ok(existsSync(root('favicon.ico')));
  const m = JSON.parse(readFileSync(root('site.webmanifest'), 'utf8'));
  assert.equal(m.name, 'mrlololi');
  assert.equal(m.theme_color, '#F4C9D3');
  assert.ok(m.icons.length >= 2);
  assert.match(deHome, /<link rel="manifest" href="\/site\.webmanifest">/);
});

test('dates come from the content, not from the build day', () => {
  const later = at('2027-03-01T12:00:00Z');
  for (const f of ['datenschutz/index.html', 'en/privacy/index.html']) {
    assert.equal(later.find((p) => p.file === f).html, html(f), f);
  }
  assert.match(html('datenschutz/index.html'), /Stand: 25.11.2026/); // Stage 6h: «Kontaktaufnahme per Post», 5.11.2026
  assert.equal(sitemap(config, new Date('2027-03-01')), sitemap(config, new Date('2026-01-01')));
  assert.equal((sitemap(config).match(/<lastmod>2026-10-21<\/lastmod>/g) || []).length, 0, 'Impressum and legal notice moved to 29.10 (Legal 29.10.2026)');
  assert.equal((sitemap(config).match(/<lastmod>2026-10-28<\/lastmod>/g) || []).length, 0, 'the website pages moved to R1 (availability line above the form)');
  // 18.11.2026 (Wortfilter, four texts): home, ki and spam moved; /qualitaet/ is new.
  assert.equal((sitemap(config).match(/<lastmod>2026-10-29<\/lastmod>/g) || []).length, 0, 'Impressum and legal notice (Legal); ActiveCampaign moved to 24.11 (report link)');
  assert.equal((sitemap(config).match(/<lastmod>2026-11-05<\/lastmod>/g) || []).length, 0, 'privacy and launch moved to R1 (December release)');
  assert.equal((sitemap(config).match(/<lastmod>2026-11-18<\/lastmod>/g) || []).length, 0, 'ki and spam moved to R1, /qualitaet/ to R2');
  // 24.11.2026 (Musterbericht): home and ActiveCampaign (DE and EN share the date), Ein Kauf (report link), the report.
  assert.equal((sitemap(config).match(/<lastmod>2026-11-24<\/lastmod>/g) || []).length, 0, 'moved to R1, Ein Kauf to R2');
  // R1-R7 + Referenz Claudia (27.11.2026): home, launch, activecampaign, website (DE/EN), Ein Kauf, /qualitaet/ moved to 2026-11-27.
  assert.equal((sitemap(config).match(/<lastmod>2026-11-25<\/lastmod>/g) || []).length, 2, 'privacy DE/EN (v8 changed only quote marks and the title there, so the «Stand» date stays)');
  assert.equal((sitemap(config).match(/<lastmod>2026-11-27<\/lastmod>/g) || []).length, 0, 'home, launch, activecampaign, website (DE/EN), Ein Kauf, /qualitaet/');
  // v8 (14.12.2026): every page except the privacy policy changed against main (design and texts).
  assert.equal((sitemap(config).match(/<lastmod>2026-12-14<\/lastmod>/g) || []).length, 3, 'v8: the pages v8.2 and v8.3 did not change (Impressum DE/EN, /qualitaet/)');
  // v8.2 (16.12.2026): home, the service pages (DE/EN) and the Musterbericht.
  assert.equal((sitemap(config).match(/<lastmod>2026-12-16<\/lastmod>/g) || []).length, 17 - 3, 'v8.2, v8.3 (Ein Kauf: 30 minutes)');
});

test('external links open in a new tab and say so', () => {
  for (const [page, hint] of [[deHome, '(öffnet in neuem Tab)'], [enHome, '(opens in a new tab)']]) {
    const ext = [...page.matchAll(/<a [^>]*href="(https?:\/\/[^"]+)"[^>]*>[\s\S]*?<\/a>/g)].filter((m) => !m[1].startsWith('https://mrlololi.com/') || m[1].includes('/Webprojekte/'));
    assert.ok(ext.length >= 4, `${ext.length} external links`);
    for (const [a] of ext) {
      assert.match(a, /target="_blank"/, a);
      assert.match(a, /rel="(me )?noopener"/, a); // Stage 7b-S: rel="me" on Iva's own profiles
      assert.ok(a.includes(`<span class="sr-only"> ${hint}</span>`), a);
    }
  }
});

test('footers: same structure and the agreed copyright lines', () => {
  const foot = (p) => p.match(/<footer[\s\S]*?<\/footer>/)[0];
  const shape = (f) => f.replace(/>[^<]*</g, '><').replace(/ (href|hreflang|lang|aria-label|data-pause-label|data-play-label)="[^"]*"/g, '');
  // Qualität 17.11.2026: the German footer has one more legal link, «Prüfprotokoll» (/qualitaet/).
  assert.equal(shape(foot(deHome).replace(/<li><a href="\/qualitaet\/">Prüfprotokoll<\/a><\/li>\s*/, '')), shape(foot(enHome)));
  // Stage 6f: «Werbeagentur» only in the Impressum.
  assert.match(foot(deHome), /© 2026 Iva Tsatskrialashvili · Graz, Österreich/);
  assert.match(foot(enHome), /© 2026 Iva Tsatskrialashvili · Graz, Austria/);
  assert.ok(!/Werbeagentur|Advertising agency/.test(foot(deHome) + foot(enHome)));
});

test('performance hints: three font preloads incl. the accent, module preloads, one .calc__fields rule set', () => {
  assert.equal((deHome.match(/<link rel="preload"[^>]*as="font"/g) || []).length, 3);
  assert.match(deHome, /<link rel="preload" href="\/assets\/fonts\/eb-garamond-italic-500\.woff2" as="font" type="font\/woff2" crossorigin>/);
  // Stage 6: the demo controller; the rest comes lazily with its section.
  for (const m of ['kit/motion']) assert.match(deHome, new RegExp(`<link rel="modulepreload" href="/assets/js/${m}\\.js"`));
  const css = readFileSync(root('assets/css/main.css'), 'utf8');
  assert.equal((css.match(/^\.calc__fields \{/gm) || []).length, 1);
});

test('wording: new strings exist in DE and EN alike', () => {
  for (const t of [de, en]) {
    assert.equal(t.pricing.groups[1].items[0].bullets.length, 5);
    assert.ok(t.contact.free.includes('30'));
    assert.ok(!/Cart-Open|cart open|\(DSGVO\)\.|\(GDPR\)\.|Strecke/.test(JSON.stringify(t)));
  }
  assert.match(deHome, /<p class="contact__free">Kostenloses Erstgespräch, 30 Minuten\.<\/p>/);
  assert.match(deHome, /„\[…\] halten wir Iva Tsatskrialashvili/);
  assert.match(deHome, /Übersetzung: „Er war außerdem sehr anpassungsfähig/);
  assert.match(enHome, /subject=Enquiry%20via%20mrlololi\.com/);
});

// WCAG relative luminance and contrast ratio for #RRGGBB.
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

test('«Freigegeben» button: white on the darker green reaches 4.5:1', () => {
  const css = readFileSync(root('assets/css/main.css'), 'utf8');
  const bg = css.match(/\.kidemo__approve\.is-done \{[^}]*background: (#[0-9A-Fa-f]{6})/)[1];
  assert.equal(bg, '#3F7531');
  assert.ok(ratio('#FFFFFF', bg) >= 4.5, ratio('#FFFFFF', bg).toFixed(2));
});
