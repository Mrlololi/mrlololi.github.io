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

test('1. /launch-technik/ (v10.1): the three services in full, each with its button to the form below, the report once; no door any more', () => {
  const h = by['launch-technik/index.html'];
  assert.equal(door(h), '', 'the rehearsal is an offer of the page itself');
  assert.deepEqual([...h.matchAll(/<li class="sv sv--\w+ card" id="pkg-(\w+)">/g)].map((m) => m[1]), ['launch', 'check', 'quick']);
  for (const id of ['launch', 'check', 'quick', 'klein']) assert.ok(h.includes(`href="/launch-technik/?paket=${id}#svc-form"`), id);
  assert.equal(h.split(`href="${R}"`).length - 1, 1);
  assert.ok(before(h, 'id="pkg-quick"', 'id="svc-line"') && before(h, 'id="svc-line"', 'id="launch-tag"') && before(h, 'id="launch-tag"', '>So läuft es ab</h2>'));
});

test('1. ActiveCampaign: small repair + Generalprobe; spam: Generalprobe only (no self-sell); KI, course booking and website: one link, to the example on the page', () => {
  const ac = door(by['activecampaign-einrichten/index.html']);
  assert.ok(before(ac, 'Ein klares Problem? Den Preis erfahren Sie vorher. <a class="text-link" href="/activecampaign-einrichten/?paket=klein#svc-form">Kleine Reparatur anfragen</a>', 'Hakt es an mehreren Stellen? Launch-Generalprobe, ab 490 €.'));
  const pkg = (f) => by[f].slice(by[f].indexOf('<ul class="svc-pkgs"'), by[f].indexOf('<div class="fine svc-fine">'));
  assert.equal(pkg('activecampaign-einrichten/index.html').split(`href="${R}"`).length - 1, 1, 'the report once, in the package card (v9 polish)');
  const sp = door(by['e-mails-landen-im-spam/index.html']);
  assert.ok(!sp.includes('Kleine Reparatur'), 'the spam page does not sell the small repair to itself');
  assert.ok(sp.includes('Hakt es an mehreren Stellen? Launch-Generalprobe, ab 490 €.'));
  assert.ok(sp.includes('Ihr Launch läuft gerade? <a class="text-link" href="/launch-technik/#pkg-quick">Zum Quick-Fix</a>'));
  assert.ok(sp.includes(`<a class="text-link" href="${R}">Beispiel-Protokoll öffnen</a>`));
  // 23.12.2026: these three lead to their own example instead of the rehearsal report.
  for (const [f, words] of [['website-one-pager/index.html', 'Beispiel ansehen'], ['ki-antwortentwuerfe/index.html', 'Beispiel ansehen'], ['kursanmeldung/index.html', 'Beispiel ansehen'], ['en/one-page-website/index.html', 'See the example'], ['en/ai-reply-drafts/index.html', 'See the example'], ['en/course-booking/index.html', 'See the example']]) {
    const d = pkg(f);
    assert.ok(d.includes(`<a class="text-link" href="#svc-example">${words}</a>`), f);
    assert.equal((d.match(/class="text-link"/g) || []).length, 1, `${f}: one text link only`);
    assert.equal((by[f].match(/ id="svc-example"/g) || []).length, 1, `${f}: the link has its target`);
  }
  for (const f of ['en/emails-going-to-spam/index.html', 'en/activecampaign-setup/index.html']) {
    assert.ok(pkg(f).includes(`<a class="text-link" href="${R}">Open a sample report (in German)</a>`), f);
  }
});

test('2. home: «Preise ansehen» beside the button of the first screen; the report is a link in the offer of the rehearsal (v9, back with v10.2)', () => {
  for (const [f, more, report] of [['index.html', 'Preise ansehen', 'Beispiel-Protokoll öffnen'], ['en/index.html', 'See pricing', 'Open a sample report (in German)']]) {
    const h = by[f];
    assert.ok(h.includes('<p class="hero__proof">'));
    assert.match(h, new RegExp(`<a class="btn btn--primary" href="#contact">[^<]+</a>\\n<a class="text-link" href="#services">${more}</a>`));
    const c = h.slice(h.indexOf('id="pkg-check"'), h.indexOf('id="pkg-launch"'));
    assert.ok(c.includes(`<a class="text-link offer__more" href="${R}">${report}</a>`), f);
    // The whole tile on the launch page is one link and says so: ink frame, underlined words, an arrow (launch.css).
    const l = by[f === 'index.html' ? 'launch-technik/index.html' : 'en/course-launch-tech/index.html'];
    assert.match(l, new RegExp(`<a class="sv__report" href="${R}">\\n<svg class="pv" data-pv="musterbericht"[\\s\\S]*?<span class="sv__report-n">${report.replace(' (in German)', '')}</span>`), f);
  }
});

test('3. Launch-Generalprobe: one sentence and «ab 490 €» on home; what I do in five points and the crediting rule on /launch-technik/; no access line, no «Lesezugriff»', () => {
  const h = by['index.html'];
  const o = h.slice(h.indexOf('id="pkg-check"'), h.indexOf('id="pkg-launch"'));
  assert.ok(o.includes('Ich spiele den ganzen Kauf durch, bevor Sie live gehen.') && o.includes('<p class="offer__price">ab 490 €</p>'));
  const l = by['launch-technik/index.html'];
  const c = l.slice(l.indexOf('id="pkg-check"'), l.indexOf('id="pkg-quick"'));
  assert.ok(c.includes('Ich kaufe Ihren Kurs zur Probe, bevor es Ihre Kundschaft tut.') && c.includes('<p class="sv__price">ab 490 €</p>'));
  assert.equal((c.match(/<ul class="sv__list"[\s\S]*?<\/ul>/)[0].match(/<li>/g) || []).length, 5);
  assert.ok(!h.includes('access-line') && !h.includes('Ich bitte Sie nie um Ihr Passwort'));
  assert.ok(c.replace(/<[^>]+>/g, '').includes('Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.'));
  assert.ok(by['musterbericht/technik-check/index.html'].includes('Sonst ändere ich nichts ohne Ihre Zustimmung.'), 'one or two small fixes, nothing else without approval');
  for (const [f, x] of Object.entries(by)) assert.ok(!/Lesezugriff|read access/.test(x), f);
});

test('4. Musterbericht: booking block on top, the quiet talk link under the priced exit; Ein Kauf the same; one button each', () => {
  const m = by['musterbericht/technik-check/index.html'];
  const top = m.slice(m.indexOf('<main'), m.indexOf('</section>'));
  assert.ok(top.includes('<p class="mb-book">Launch-Generalprobe, ab 490 €. Eigener Zugang, Protokoll und 45 Minuten Gespräch. Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags. <a class="text-link" href="/?paket=check&amp;quelle=musterbericht#contact">Launch-Generalprobe anfragen</a></p>'));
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
  assert.ok(q.includes('<p class="q-exit__lead">Ihren Launch vor dem Start prüfen lassen:</p>\n<a class="btn btn--primary" href="/?paket=check&amp;quelle=qualitaet#contact">Launch-Generalprobe, ab 490 €</a>'));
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
