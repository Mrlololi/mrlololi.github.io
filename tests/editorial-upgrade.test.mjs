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

test('Hero dual quotes + separate Alexandra case quote + Ditoma logo only next to Ditoma quote (no CMX logo); Alexandra logo once, in her card (v8.1, Iva 16.12.2026)', () => {
  for (const [label, html] of [['DE', de], ['EN', en]]) {
    const hero = html.slice(html.indexOf('<section class="hero'), html.indexOf('</section>'));
    assert.ok(hero.includes('hero__quotes'), `${label}: dual quotes in hero`);
    assert.ok(hero.includes('claudia-photo-56.jpg') && hero.includes('Iva ist ein angenehmer und lösungsorientierter Partner.'), `${label}: Claudia quote in hero`);
    assert.ok(hero.includes('alexandra-photo-56.jpg') && hero.includes('Sehr gerne bestätige ich, dass Iva Tsatskrialashvili diese Aufgabe hervorragend erfüllt und die Erwartungen übertroffen hat.'), `${label}: Alexandra hero quote`);
    const refs = html.slice(html.indexOf('id="references"'), html.indexOf('id="about"'));
    assert.equal((refs.match(/claudia-photo-56\.jpg/g) || []).length, 1, `${label}: Claudia quoted once in references`);
    assert.equal((refs.match(/alexandra-photo-56\.jpg/g) || []).length, 1, `${label}: Alexandra quoted once in references`);
    assert.ok(refs.includes('Sollte ich wieder Unterstützung in Zusammenhang mit einer Website benötigen, werde ich auf jeden Fall wieder mit Iva Tsatskrialashvili arbeiten.'), `${label}: Alexandra distinct 05.08.2026 quote in case card`);
    assert.ok(!refs.includes('Sehr gerne bestätige ich'), `${label}: Alexandra hero quote not repeated in case card`);
    assert.ok((html.match(/alexandra-logo-107\.png/g) || []).length === 1 && refs.includes('alexandra-logo-107.png'), `${label}: Alexandra logo once, in her case card`);
    assert.equal((html.match(/ditoma-logo-110\.png/g) || []).length, 1, `${label}: Ditoma logo appears once`);
    assert.match(refs, /class="quote quote--ditoma">[\s\S]*ditoma-logo-110\.png[\s\S]*Ditoma GmbH, Ludwigsburg/, `${label}: Ditoma logo only next to Ditoma quote`);
    assert.ok(!/cmx[^"]*logo/i.test(html), `${label}: no CMX logo`);
  }
});

test('references: Claudia and Alexandra are symmetric with scrolling previews, tool marquees and portrait quotes; Support-Teams line gone', () => {
  for (const [label, html] of [['DE', de], ['EN', en]]) {
    const refs = html.slice(html.indexOf('id="references"'), html.indexOf('id="about"'));
    assert.equal((refs.match(/class="ref card [^"]*ref--scroll"/g) || []).length, 2, `${label}: both Claudia and Alexandra scroll`);
    // Iva 14.12.2026: static wrapping tags, no marquee.
    assert.equal((refs.match(/class="ref__marquee"/g) || []).length, 0, `${label}: no tool marquee`);
    assert.equal((refs.match(/<ul class="ref__tools" role="list">/g) || []).length, 2, `${label}: both cases have their static tags`);
    assert.ok(refs.includes('case-claudia-long-640.jpg'), `${label}: Claudia long scrolling screenshot`);
    assert.ok(refs.includes('case-alexandrafry-long-640.jpg'), `${label}: Alexandra long scrolling screenshot`);
    assert.ok(refs.includes('alexandra-photo-56.jpg'), `${label}: Alexandra portrait in reference card`);
    assert.ok(refs.includes(label === 'DE' ? '<li>Animationen</li>' : '<li>Animations</li>'), `${label}: Alexandra Animationen tag`);
    assert.ok(!html.includes('Support-Teams von innen'), `${label}: DE Support-Teams line removed`);
    assert.ok(!html.includes('support teams from the inside'), `${label}: EN support teams line removed`);
  }
  assert.match(css, /\.tools__list\.tools__copy \{ display: none; \}/, 'tools copy stays hidden when marquee is not running');
  assert.match(css, /grid-template-rows: subgrid;/, 'reference cards aligned via subgrid on desktop');
  assert.ok(!/\.site-header\.is-hidden/.test(css), 'header never hides on scroll');
});

test('Zum Ausprobieren KI card uses 400x250 16:10 full-UI preview; pricing small-print in plain .tariff__foot; floating CTA present (v8 Phase 3)', () => {
  for (const [label, html] of [['DE', de], ['EN', en]]) {
    assert.match(html, /project-ki-400\.jpg"[^>]*width="400" height="250"/, `${label}: KI preview 400x250`);
    assert.match(html, /<div class="tariff__foot">[\s\S]*class="small tariff__credit"[\s\S]*class="tariff__ongoing small"[\s\S]*class="small tariff__tax"[\s\S]*class="small tariff__b2b"/, `${label}: plain tariff__foot`);
    assert.match(html, /<a class="float-cta btn btn--primary btn--sm" href="#contact" data-float-cta hidden>/, `${label}: floating sticky CTA`);
  }
});
