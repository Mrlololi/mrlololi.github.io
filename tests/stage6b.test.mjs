// Stage 6b (docs/PROMPT_Stage6b_Korrekturen_2026-10-29.md): corrections after the review.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const all = pages(config, { live: {} });
const byFile = Object.fromEntries(all.map((p) => [p.file, p.html]));
const root = (p) => new URL(`../${p}`, import.meta.url);

test('photos (Stage 6g 1a, Iva 5.11.2026): badge and contact from the Hallstatt lake portrait, «Über mich» Hallstatt; earlier sources kept', () => {
  const images = readFileSync(root('src/tools/images.mjs'), 'utf8');
  assert.match(images, /src\('iva-hallstatt-see\.jpg'\), 'avatar'/);
  assert.ok(!/'contact-iva'/.test(images), 'its larger version left with v9.2 (Iva 17.12.2026)');
  assert.match(images, /src\('about-hallstatt\.jpg'\), 'about'/);
  assert.ok(!/iva-(badge-31|about-graz|contact-kaffee|og-38)/.test(images.replace(/\/\/.*$/gm, '')), 'the other AI portraits are not used');
  for (const f of ['src/images/avatar-iva-badge-F1.jpg', 'src/images/about-hallstatt.jpg', 'src/_alt/stage5/img/avatar-laecheln.jpg', 'src/_alt/stage6b/img/about-iva-2026-10-29.jpg', 'src/_alt/stage6b/img/about-680.jpg', 'src/_alt/stage6b/img/avatar-iva-2026-10-29.jpg', 'src/_alt/stage6b/img/avatar-88.jpg']) assert.ok(existsSync(root(f)), f);
  assert.ok(!existsSync(root('src/images/about-iva-2026-10-29.jpg')) && !existsSync(root('src/images/avatar-iva-2026-10-29.jpg')), 'the 6b photos are no longer sources');
  for (const f of ['avatar-44', 'avatar-88', 'about-340', 'about-680']) for (const ext of ['avif', 'webp', 'jpg']) assert.ok(existsSync(root(`assets/img/${f}.${ext}`)), `${f}.${ext}`);
  assert.match(byFile['index.html'], /alt="Iva Tsatskrialashvili"/);
  assert.match(byFile['en/index.html'], /alt="Iva Tsatskrialashvili"/);
});

test('softer claims: no «nichts bricht», no «nie Ihr Passwort», no course clients in four countries, the welcome mail is sent', () => {
  for (const { file, html } of all) {
    assert.ok(!/nichts bricht|nothing breaks|nie Ihr Passwort|never your password|in bis zu 4 Stunden erledigt|done in up to 4 hours/.test(html), file);
    assert.ok(!/Online-Kursanbieter:innen in Deutschland|online course creators in Germany/.test(html), `${file}: course clients in four countries`);
  }
  assert.ok(de.hero.flow.lines[1].includes('Willkommens-Mail wird verschickt'));
  assert.match(byFile['launch-technik/index.html'], /damit zum Verkaufsstart keine Anmeldung verloren geht\./);
  // Stage P (Preise 2027): Quick-Fix lead line without the 4-hour scope.
  assert.equal(de.s6.pricing.cards.quick.line, 'Ein klar umrissener Fehler in Ihrem Kurs- oder E-Mail-Setup: behoben, getestet und dokumentiert. Festpreis statt Stundensatz.');
  assert.equal(de.s6.pricing.cards.quick.scope, undefined);
  assert.equal(de.s6.pricing.cards.quick.bullets[0], 'E-Mail-Zustellung (SPF, DKIM, DMARC)');
});

test('references: no invented numbers, no out-of-place support line, no video link in the cards (v9)', () => {
  const h = byFile['index.html'];
  const refs = h.slice(h.indexOf('id="references"'), h.indexOf('id="about"'));
  assert.ok(!/Ablauf im Video ansehen|href="#video"|Workflows, 0/.test(refs));
  assert.ok(!h.includes('Daher kenne ich Support-Teams von innen'), 'removed out-of-place support line');
  assert.match(h, /<h2 id="refs-title" data-enter="lines">Stimmen zur <em class="accent">Zusammenarbeit<\/em><\/h2>/);
});

test('video: flat posters from the film, not on home (v9)', () => {
  const tools = readFileSync(root('src/tools/stage6-images.mjs'), 'utf8');
  assert.match(tools, /video-poster-16x9\.png/);
  assert.ok(!/a_cover\.png/.test(tools), 'no 3D cover poster');
  assert.ok(!/class="vid__/.test(byFile['index.html'].slice(byFile['index.html'].indexOf('<main'))), 'v9: the video is on the launch page only');
});

test('404: the text and links first, then the picture with «Repariert. Hier geht es weiter:» (Stage 6f)', () => {
  const h = byFile['404.html'];
  assert.match(h, /<div class="nf__text">\n<h1>Hier ist die Leitung unterbrochen\.<\/h1>/);
  assert.ok(h.indexOf('<h1>') < h.indexOf('class="nf__scene'), 'text before the picture');
  assert.match(h, /<\/div>\n<p class="nf__caption">Repariert\. Hier geht es weiter:<\/p>\n<\/div>/);
  assert.match(h, /location\.pathname\.startsWith\('\/en\/'\)/, 'English first under /en/');
});

test('contact mail in EN: «not decided yet» as its own sentence', async () => {
  const { briefMail } = await import('../assets/js/pure.js');
  const m = briefMail(en.s4.contact, { what: 'a workshop', via: 'not decided yet', issue: 'payments', start: 'right away' });
  assert.match(m.body, /^Hello Iva,\n\nI sell a workshop\. The platform is not decided yet\./);
});
