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
  assert.ok(d.includes('<p><strong>Noch nicht sicher, was fehlt?</strong> In der Launch-Generalprobe gehe ich Ihren Ablauf einen Tag lang wie eine Käuferin durch, im Testmodus bis in den Kurs. 490 € fix. Beauftragen Sie innerhalb von 30 Tagen nach der Generalprobe ein Launch-Setup, rechne ich die 490 € voll an. Kommen Sie auf Empfehlung einer Kundin, haben Sie 60 Tage Zeit.'));
  assert.ok(d.includes(`<a class="text-link" href="${R}">Beispiel-Protokoll ansehen</a>`));
  assert.ok(d.includes('<a class="text-link" href="/launch-technik/?paket=check#svc-form">Launch-Generalprobe anfragen</a>'));
  assert.ok(before(h, '<div class="svc-door', '>So läuft es ab</h2>'));
});

test('1. ActiveCampaign: Quick-Fix + Generalprobe; spam: Generalprobe only (no self-sell); KI and website: one link', () => {
  const ac = door(by['activecampaign-einrichten/index.html']);
  assert.ok(before(ac, 'Ein klares Problem? Quick-Fix, 290 € fix.', 'Hakt es an mehreren Stellen? Launch-Generalprobe, 490 € fix.'));
  assert.ok(ac.includes(`<a class="text-link" href="${R}">Beispiel-Protokoll ansehen</a>`));
  const sp = door(by['e-mails-landen-im-spam/index.html']);
  assert.ok(!sp.includes('Quick-Fix, 290 € fix.'), 'spam page does not cross-sell Quick-Fix to itself');
  assert.ok(sp.includes('Hakt es an mehreren Stellen? Launch-Generalprobe, 490 € fix.'));
  assert.ok(sp.includes(`<a class="text-link" href="${R}">Beispiel-Protokoll ansehen</a>`));
  for (const f of ['website-one-pager/index.html', 'ki-antwortentwuerfe/index.html']) {
    const d = door(by[f]);
    assert.ok(d.includes(`<a class="text-link" href="${R}">Beispiel-Protokoll ansehen</a>`), f);
    assert.equal((d.match(/<a /g) || []).length, 1, `${f}: one text link only`);
  }
  for (const f of ['en/course-launch-tech/index.html', 'en/emails-going-to-spam/index.html', 'en/activecampaign-setup/index.html', 'en/ai-reply-drafts/index.html', 'en/one-page-website/index.html']) {
    assert.ok(door(by[f]).includes(`<a class="text-link" href="${R}">See a sample report (in German)</a>`), f);
  }
});

test('2. home hero: «Preise ansehen» and «Beispiel-Protokoll ansehen» sit side by side under the CTA (v8 Phase 3, Sichtprüfung 12)', () => {
  const h = by['index.html'];
  assert.ok(h.includes('<p class="hero__proof">'));
  assert.ok(h.includes(`<p class="hero__links"><a class="text-link" href="#pricing">Preise ansehen</a> <a class="text-link hero__report" href="${R}">Beispiel-Protokoll ansehen</a></p>`));
  assert.ok(by['en/index.html'].includes(`<p class="hero__links"><a class="text-link" href="#pricing">See pricing</a> <a class="text-link hero__report" href="${R}">See a sample report (in German)</a></p>`));
});

test('3. Launch-Generalprobe card & access line: buyer sentence, password sentence once in access-line, no «Lesezugriff»; 490 € fix, talk, 1-2 fixes and crediting', () => {
  const h = by['index.html'];
  const c = h.slice(h.indexOf('id="pkg-check"'), h.indexOf('id="pkg-launch"'));
  assert.ok(c.includes('Ich gehe Ihren Kauf wie eine Käuferin durch: im Testmodus, bis in den Kurs hinein.'));
  assert.ok(h.includes('<p class="access-line__lead">Ich bitte Sie nie um Ihr Passwort.</p>\n<p class="access-line__sub small">Wo ein Tool keinen eigenen Zugang kennt, arbeiten wir gemeinsam per Bildschirmfreigabe.</p>'));
  assert.ok(c.includes('490 € fix') && c.includes('45-Minuten-Auswertungsgespräch') && c.includes('Ein bis zwei kleine Punkte behebe ich direkt. Sonst ändere ich nichts ohne Ihre Zustimmung.') && c.includes('Bei Auftrag eines Launch-Setups voll angerechnet (Details unten).'));
  assert.ok(h.includes('Beauftragen Sie innerhalb von 30 Tagen nach der Generalprobe ein Launch-Setup, rechne ich die 490 € voll an. Kommen Sie auf Empfehlung einer Kundin, haben Sie 60 Tage Zeit.'));
  for (const [f, x] of Object.entries(by)) assert.ok(!/Lesezugriff|read access/.test(x), f);
});

test('4. Musterbericht: booking block on top, the quiet talk link under the priced exit; Ein Kauf the same; one button each', () => {
  const m = by['musterbericht/technik-check/index.html'];
  const top = m.slice(m.indexOf('<main'), m.indexOf('</section>'));
  assert.ok(top.includes('<p class="mb-book">Launch-Generalprobe, 490 € fix. Ein Tag, eigener Zugang, bei Auftrag angerechnet. <a class="text-link" href="/?paket=check&amp;quelle=musterbericht#contact">Launch-Generalprobe anfragen</a></p>'));
  assert.ok(m.includes('</a>\n<p class="mb-talk"><a class="text-link" href="/?quelle=musterbericht#contact">Lieber erst reden? 20 Minuten, kostenlos</a></p>'));
  const e = by['werkzeuge/ein-kauf/index.html'];
  assert.ok(e.includes('</a>\n<p class="ek-talk"><a class="text-link" href="/?quelle=ein-kauf#contact">Lieber erst reden? 20 Minuten, kostenlos</a></p>'));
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
