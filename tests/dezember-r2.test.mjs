// December release R2 «Eine Tür» (docs/PROMPT_Dezember_Eine_Tuer_2026-11-24.md): Technik-Check + Musterbericht as
// one door on every page that sells, the hero link, the card wording without «Lesezugriff», the booking block and
// the quiet talk link, /qualitaet/ with the Technik-Check exit, package buttons to the page's own form.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import { pages } from '../src/build.mjs';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html.replace(/ /g, ' ')]));
const R = '/musterbericht/technik-check/';
const door = (h) => { const i = h.indexOf('<div class="svc-door'); return i < 0 ? '' : h.slice(i, h.indexOf('</div>', i)); };
const before = (h, a, b) => h.indexOf(a) >= 0 && h.indexOf(a) < h.indexOf(b);

test('1. /launch-technik/: the check door before «So läuft es ab», report and local request', () => {
  const h = by['launch-technik/index.html'];
  const d = door(h);
  assert.ok(d.includes('<p><strong>Noch nicht sicher, was fehlt?</strong> In der Launch-Generalprobe gehe ich Ihren Ablauf einen Tag lang wie eine Käuferin durch, im Testmodus bis in den Kurs. 490 € fix. Voll angerechnet, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen.</p>'));
  assert.equal(h.split('Die 490 € rechne ich voll an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen.').length - 1, 1, 'the full rule once, in the fine print');
  assert.ok(d.includes(`<a class="text-link" href="${R}">Beispiel-Protokoll ansehen</a>`));
  assert.ok(d.includes('<a class="text-link" href="/launch-technik/?paket=check#svc-form">Launch-Generalprobe anfragen</a>'));
  assert.ok(before(h, '<div class="svc-door', '>So läuft es ab</h2>'));
});

test('1. ActiveCampaign: Quick-Fix + Generalprobe; spam: Generalprobe only (no self-sell); KI, course booking and website: one link, to the example on the page', () => {
  const ac = door(by['activecampaign-einrichten/index.html']);
  assert.ok(before(ac, 'Ein klares Problem? Quick-Fix, 290 € fix.', 'Hakt es an mehreren Stellen? Launch-Generalprobe, 490 € fix.'));
  const pkg = (f) => by[f].slice(by[f].indexOf('<ul class="svc-pkgs"'), by[f].indexOf('<div class="fine svc-fine">'));
  assert.equal(pkg('activecampaign-einrichten/index.html').split(`href="${R}"`).length - 1, 1, 'the report once, in the package card (v9 polish)');
  const sp = door(by['e-mails-landen-im-spam/index.html']);
  assert.ok(!sp.includes('Quick-Fix, 290 € fix.'), 'spam page does not cross-sell Quick-Fix to itself');
  assert.ok(sp.includes('Hakt es an mehreren Stellen? Launch-Generalprobe, 490 € fix.'));
  assert.ok(sp.includes(`<a class="text-link" href="${R}">Beispiel-Protokoll ansehen</a>`));
  // 23.12.2026: these three lead to their own example instead of the rehearsal report.
  for (const [f, words] of [['website-one-pager/index.html', 'Beispiel ansehen'], ['ki-antwortentwuerfe/index.html', 'Beispiel ansehen'], ['kursanmeldung/index.html', 'Beispiel ansehen'], ['en/one-page-website/index.html', 'See the example'], ['en/ai-reply-drafts/index.html', 'See the example'], ['en/course-booking/index.html', 'See the example']]) {
    const d = pkg(f);
    assert.ok(d.includes(`<a class="text-link" href="#svc-example">${words}</a>`), f);
    assert.equal((d.match(/class="text-link"/g) || []).length, 1, `${f}: one text link only`);
    assert.equal((by[f].match(/ id="svc-example"/g) || []).length, 1, `${f}: the link has its target`);
  }
  for (const f of ['en/course-launch-tech/index.html', 'en/emails-going-to-spam/index.html', 'en/activecampaign-setup/index.html']) {
    assert.ok(pkg(f).includes(`<a class="text-link" href="${R}">See a sample report (in German)</a>`), f);
  }
});

test('2. home: «Preise ansehen» beside the button of the first screen, «Beispiel-Protokoll ansehen» with the Launch-Generalprobe (v9)', () => {
  for (const [f, prices, report] of [['index.html', 'Preise ansehen', 'Beispiel-Protokoll ansehen'], ['en/index.html', 'See pricing', 'See a sample report (in German)']]) {
    const h = by[f];
    assert.ok(h.includes('<p class="hero__proof">'));
    assert.match(h, new RegExp(`<a class="btn btn--primary" href="#contact">[^<]+</a>\\n<a class="text-link" href="#services">${prices}</a>`));
    const c = h.slice(h.indexOf('id="pkg-check"'), h.indexOf('id="pkg-launch"'));
    assert.ok(c.includes(`<a class="text-link offer__more" href="${R}">${report}</a>`), f);
  }
});

test('3. Launch-Generalprobe on home: buyer sentence (v8.3), no access line, no «Lesezugriff»; 490 € fix and crediting', () => {
  const h = by['index.html'];
  const c = h.slice(h.indexOf('id="pkg-check"'), h.indexOf('id="pkg-launch"'));
  assert.ok(c.includes('Ich teste Ihren Launch wie eine Käuferin, bevor er live geht.') && c.includes('490 € fix'));
  assert.ok(!h.includes('access-line') && !h.includes('Ich bitte Sie nie um Ihr Passwort'));
  assert.ok(c.includes('<p class="offer__credit">Voll angerechnet, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen.</p>'));
  assert.ok(by['musterbericht/technik-check/index.html'].includes('Sonst ändere ich nichts ohne Ihre Zustimmung.'), 'one or two small fixes, nothing else without approval');
  for (const [f, x] of Object.entries(by)) assert.ok(!/Lesezugriff|read access/.test(x), f);
});

test('4. Musterbericht: booking block on top, the quiet talk link under the priced exit; Ein Kauf the same; one button each', () => {
  const m = by['musterbericht/technik-check/index.html'];
  const top = m.slice(m.indexOf('<main'), m.indexOf('</section>'));
  assert.ok(top.includes('<p class="mb-book">Launch-Generalprobe, 490 € fix. Ein Tag, eigener Zugang. Voll angerechnet, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen. <a class="text-link" href="/?paket=check&amp;quelle=musterbericht#contact">Launch-Generalprobe anfragen</a></p>'));
  assert.ok(m.includes('</a>\n<p class="mb-talk"><a class="text-link" href="/?quelle=musterbericht#contact">Lieber erst reden? 30 Minuten, kostenlos</a></p>'));
  const e = by['werkzeuge/ein-kauf/index.html'];
  assert.ok(e.includes('</a>\n<p class="ek-talk"><a class="text-link" href="/?quelle=ein-kauf#contact">Lieber erst reden? 30 Minuten, kostenlos</a></p>'));
  for (const h of [m, e]) {
    const main = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
    assert.equal((main.match(/class="btn btn--primary"/g) || []).length, 1, 'the priced exit stays the only button');
  }
});

test('5. /qualitaet/: the claim under the H1, the Launch-Generalprobe exit; linked from the footer only', () => {
  const q = by['qualitaet/index.html'];
  assert.ok(q.includes('<h1 id="q-h">Prüfprotokoll dieser Website</h1>\n<p class="q-claim">So arbeite ich auch in Ihren Konten: erst prüfen, dann veröffentlichen.</p>'));
  assert.ok(q.includes('<p class="q-exit__lead">Ihren Launch vor dem Start prüfen lassen:</p>\n<a class="btn btn--primary" href="/?paket=check&amp;quelle=qualitaet#contact">Launch-Generalprobe, 490 € fix</a>'));
  for (const [f, h] of Object.entries(by)) {
    // The website pages keep their «So teste ich diese Website» link (svc-testlink, Stage 7b-S); no other body link.
    if (f === 'qualitaet/index.html' || /svc-testlink/.test(h)) continue;
    const body = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
    assert.ok(!body.includes('href="/qualitaet/"'), `${f}: /qualitaet/ only in the footer`);
  }
});

test('6. service pages: package «Anfragen» buttons to the own form, package preselected by ?paket=', () => {
  for (const s of de.services.pages) {
    const h = by[`${s.path.slice(1)}index.html`];
    for (const id of s.packages) assert.ok(h.includes(`href="${s.path}?paket=${id}#svc-form"`), `${s.path} ${id}`);
    assert.ok(!/class="btn btn--sm btn--primary" href="\/\?paket=/.test(h), `${s.path}: no package button to the home page`);
  }
});
