// Editorial & Motion Upgrade (27.11.2026): regression tests for every bugfix and visual upgrade:
// 1) is-fading NEVER hides headings, prices, cards or outer .demo containers
// 2) Dual hero client quotes (Claudia Witticke + Alexandra Fry with circular portraits)
// 3) Symmetric references: Claudia & Alexandra both have scrolling previews, tool marquees, quotes with portraits; shop spans full width
// 4) Out-of-place "Support-Teams von innen" line removed (DE & EN)
// 5) KI card uses 400x250 (16:10) full-UI screenshot matching Ein Kauf and Musterbericht
// 6) Centered pricing small-print container (.tariff__foot)
// 7) Floating sticky CTA pill (.float-cta[data-float-cta]) on DE & EN home
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const de = read('index.html');
const en = read('en/index.html');
const css = read('assets/css/main.css');

test('disappearing-block bug fixed (Stage 0): .is-fading never sets opacity:0 anywhere in main.css or motion.js', () => {
  assert.ok(!/\.is-fading\b[^}]*opacity:\s*0/.test(css), 'no .is-fading rule sets opacity: 0');
  assert.ok(!/classList\.add\(['"]is-fading['"]\)/.test(read('assets/js/kit/motion.js')), 'motion.js never adds is-fading');
});

test('home quotes (v9): Claudia and Alexandra once each, with photo and logo; the quotes word for word; no CMX logo', () => {
  for (const [label, html] of [['DE', de], ['EN', en]]) {
    const refs = html.slice(html.indexOf('id="references"'), html.indexOf('id="about"'));
    // v9.2 (Iva 17.12.2026): the stronger approved quotes; on the English page their approved translations.
    const [claudia, alexandra] = label === 'DE'
      ? ['Iva hat unsere Landing Pages überarbeitet und optimiert. Die Conversion Rate ist dadurch um 70 bis 80 Prozent gestiegen.', 'Sollte ich wieder Unterstützung in Zusammenhang mit einer Website benötigen, werde ich auf jeden Fall wieder mit Iva Tsatskrialashvili arbeiten.']
      : ['Iva revised and optimised our landing pages. As a result, the conversion rate rose by 70 to 80 per cent.', 'Should I need support with a website again, I will definitely work with Iva Tsatskrialashvili again.'];
    assert.ok(refs.includes(claudia), `${label}: Claudia quote`);
    assert.ok(refs.includes(alexandra), `${label}: Alexandra quote`);
    for (const x of ['claudia-photo-56.jpg', 'alexandra-photo-56.jpg', 'claudia-logo-135.png', 'alexandra-logo-107.png']) assert.equal(html.split(x).length - 1, 1, `${label}: ${x} once`);
    assert.ok(!/cmx[^"]*logo/i.test(html), `${label}: no CMX logo`);
  }
});

test('references on home: no long cards, no support-teams line; the header never hides on scroll', () => {
  for (const [label, html] of [['DE', de], ['EN', en]]) {
    assert.ok(!/class="ref card|ref__marquee|-long-640/.test(html), `${label}: the long cards left home (v9)`);
    assert.ok(!html.includes('Support-Teams von innen') && !html.includes('support teams from the inside'), label);
  }
  assert.ok(!/\.site-header\.is-hidden/.test(css), 'header never hides on scroll');
});

test('floating CTA present on both homes; one quiet footnote under the offers (v9)', () => {
  for (const [label, html] of [['DE', de], ['EN', en]]) {
    assert.match(html, /<a class="float-cta btn btn--primary btn--sm" href="#contact" data-float-cta hidden>/, `${label}: floating sticky CTA`);
    const fine = html.match(/<div class="fine entries__fine">[\s\S]*?<\/div>/g) || [];
    assert.ok(fine.length === 1 && !/<strong|<b>/.test(fine[0]), label);
    assert.ok(!/Reverse Charge|reverse charge|Was ich nicht mache|Begleitung für Bestandskund/.test(html.slice(html.indexOf('id="services"'), html.indexOf('id="contact"'))), `${label}: only on the service pages and in the Impressum`);
  }
});
