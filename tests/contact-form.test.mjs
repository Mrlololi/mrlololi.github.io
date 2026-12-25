// Kontaktformular 30.10.2026 (docs/PROMPT_Kontaktformular_2026-10-30.md): static checks. Validation,
// payload, success, error, timeout and keyboard run in the browser with the Make hook mocked
// (src/qa/stage6.mjs, tests/stage6-browser.test.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };

const all = pages(config, { live: {} });
const byFile = Object.fromEntries(all.map((p) => [p.file, p.html]));
// v10.2 (Iva 24.12.2026: «Kontakt: как на живом сайте»): home has the short form, the service pages keep the hints.
const LAUNCH = byFile['launch-technik/index.html'].slice(byFile['launch-technik/index.html'].indexOf('id="contact-form"'));
const contact = (f) => byFile[f].slice(byFile[f].indexOf('id="contact"'), byFile[f].indexOf('<div class="contact__side">'));
const js = readFileSync(new URL('../assets/js/contact.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../assets/css/main.css', import.meta.url), 'utf8');

test('form: the brief builder stays, then name, e-mail, optional text, consent, «Anfrage senden» (DE)', () => {
  const c = contact('index.html');
  // 24.12.2026 (spam): no address in the HTML; the inline guard holds clicks until contact.js is there.
  assert.match(c, /<form class="contact__form" id="contact-form" method="post" onsubmit="return window\.__cfReady===true" data-z="[A-Za-z0-9+/=]+" data-lang="de"/);
  assert.equal((c.match(/<select class="brief__select"/g) || []).length, 4);
  assert.match(c, /<label for="cf-name">Ihr Name<\/label><input id="cf-name" name="name" type="text" autocomplete="name"[^>]* required aria-describedby="cf-name-err">/);
  assert.match(c, /<label for="cf-email">Ihre E-Mail-Adresse<\/label><input id="cf-email" name="email" type="email" autocomplete="email"[^>]* required aria-describedby="cf-email-err">/);
  // R4 (December release): the one required sentence; the consent box became an information line (lit. b).
  // v10.3 (25.12.2026, Iva: no «Ein Satz reicht»): the question of v10.1 with one line of hints.
  assert.match(c, /<label for="cf-text">Worum geht es\?<\/label>\n<p class="field__hint" id="cf-text-hint">Was verkaufen Sie, wann ist der Launch oder Kurs, welche Programme verwenden Sie\?<\/p>\n<textarea id="cf-text" name="text" rows="3" maxlength="3000" required aria-describedby="cf-text-hint cf-text-err"><\/textarea>/);
  assert.match(LAUNCH, /<label for="cf-text">Worum geht es\?<\/label>\n<div class="field__hint" id="cf-text-hint"><p>Damit Ihnen meine Antwort gleich weiterhilft:<\/p><ul>(<li>[^<]+<\/li>){3}<\/ul><\/div>\n<textarea id="cf-text" name="text" rows="5" maxlength="3000" required placeholder="z\. B\. [^"]+" aria-describedby="cf-text-hint cf-text-err"><\/textarea>/);
  assert.match(c, /<input type="hidden" name="consent" value="true">/);
  assert.ok(!c.includes('type="checkbox"'), 'no consent box');
  // v10.4 (Iva 25.12.2026): «ohne Cookies», no longer «und Tracking», since the site counts visits itself.
  // v8 Phase 3 (Sichtprüfung 14): one honest line under the submit button matching Datenschutz.
  assert.match(c, /<button class="btn btn--primary contact__send" type="submit">Anfrage senden<\/button>\n<p class="contact__info small">Sie bekommen per E-Mail zwei, drei Vorschläge für ein Gespräch: über Zoom, am Telefon oder in Graz persönlich\. Ihre Anfrage kommt über Make und Gmail per E-Mail bei mir an, ohne Cookies\. Mehr in der <a class="contact__privacy" href="\/datenschutz\/#form">Datenschutzerklärung<\/a>\.<\/p>/);
  assert.match(LAUNCH, /<p class="contact__info small">Sie bekommen per E-Mail zwei, drei Vorschläge für ein Gespräch: über Zoom, am Telefon oder in Graz persönlich\. Ihre Anfrage kommt über Make und Gmail per E-Mail bei mir an, ohne Cookies\. Mehr in der </);
  assert.ok(!/gesendet oder gespeichert/.test(c), 'the old note is gone (the run-log demo keeps its own «Nur eine Vorschau»)');
  assert.match(c, /data-sending="Wird gesendet…"/);
});

test('form (EN): the same fields and lines in English, privacy link to /en/privacy/', () => {
  const c = contact('en/index.html');
  assert.match(c, /data-lang="en"/);
  for (const s of ['Your name', 'Your email address', 'What is it about?', 'What do you sell, when is the launch or class, which tools do you use?', 'More details (optional)', 'Send request', 'Your enquiry reaches me by email via Make and Gmail, without cookies.']) assert.ok(c.includes(s), s);
  assert.match(c, /<a class="contact__privacy" href="\/en\/privacy\/#form">privacy policy<\/a>/);
  assert.ok(!/sent or stored/.test(c));
});

test('honeypot «website»: off-screen, tabindex -1, autocomplete off, aria-hidden, label «Bitte leer lassen»', () => {
  const c = contact('index.html');
  assert.match(c, /<div class="hp" aria-hidden="true"><label for="cf-website">Bitte leer lassen<\/label><input id="cf-website" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true"><\/div>/);
  assert.match(css, /\.hp \{ position: absolute; left: -10000px;/);
});

test('success and error: the panel with Live (joy), the error line with the address, mail fallback only on error', () => {
  const c = contact('index.html');
  assert.match(c, /<div class="contact__done" role="status" tabindex="-1" hidden data-text="Danke, \{name\}! Sie bekommen gleich eine Bestätigung per E-Mail\. Meine Antwort kommt in der Regel innerhalb von 48 Stunden \(Montag bis Freitag\), mit zwei, drei Terminen für ein Gespräch\. Danach schicke ich Ihnen ein Angebot mit Preis und Ablaufplan\."(?: data-holiday="Anfragen vom 21\. Dezember bis 6\. Januar beantworte ich ab 7\. Januar\.")?>/);
  assert.match(c, /data-scene="contact-done"[\s\S]*data-base="joy"/);
  assert.match(c, /<p class="contact__failed" role="alert" tabindex="-1" hidden>Das hat leider nicht geklappt\. Schreiben Sie mir direkt an <a href="mailto:hello@mrlololi\.com[^"]*">hello@mrlololi\.com<\/a><\/p>/);
  assert.match(css, /\.js \.contact__alt:not\(\.is-open\) \{ display: none; \}/);
  assert.ok(!/html:not\(\.js\) \.contact__fields/.test(css), 'Stage 6f: the form works without JS');
});

test('contact.js: one POST as JSON with keepalive, 10 s timeout, exactly the agreed fields, no cookies', () => {
  assert.match(js, /const TIMEOUT = 10000;/);
  assert.match(js, /method: 'POST', headers: \{ 'Content-Type': 'application\/json' \}, body: JSON\.stringify\(payload\), credentials: 'omit', keepalive: true/);
  // Stage 6f: the selects carry the payload names themselves (the native post matches the JSON).
  for (const [k, n] of [['what', 'was'], ['via', 'plattform'], ['issue', 'problem'], ['start', 'start']]) assert.ok(byFile['index.html'].includes(`name="${n}" data-key="${k}"`), n);
  const block = js.slice(js.indexOf('const payload = {'), js.indexOf('};', js.indexOf('const payload = {')));
  const keys = [...block.matchAll(/^\s{6}(\w+):/gm)].map((m) => m[1]);
  assert.deepEqual(keys, ['name', 'email', 'text', 'termin', 'gefunden', 'quelle', 'consent', 'website', 'elapsed_ms', 'lang', 'page']); // Stage 6h: gefunden, quelle
  assert.ok(!/document\.cookie|localStorage|sessionStorage/.test(js));
});

test('Datenschutz: section «Kontaktformular» / «Contact form» before «Terminbuchung», linked from the form', () => {
  for (const [f, title, parts] of [
    ['datenschutz/index.html', 'Kontaktformular', ['Art. 6 Abs. 1 lit. b DSGVO', 'einen Dienst von Celonis (Celonis Inc., New York, USA, und ihre Tochtergesellschaften)', 'EU-Region', 'EU-US Data Privacy Framework', 'Google Gmail', '<a href="#email">Kontakt per E-Mail</a>', 'Sie müssen das Formular nicht nutzen']],
    ['en/privacy/index.html', 'Contact form', ['Art. 6(1)(b) GDPR', 'Make, a service of Celonis (Celonis Inc., New York, USA, and its subsidiaries)', 'EU region', 'EU-US Data Privacy Framework', 'Google Gmail', '<a href="#email">Contact by email</a>', 'You do not have to use the form']],
  ]) {
    const h = byFile[f];
    const sec = h.match(new RegExp(`<section id="form">\\n<h2 data-enter="lines">${title}</h2>\\n<p>([\\s\\S]*?)</p>\\n</section>`));
    assert.ok(sec, f);
    for (const p of parts) assert.ok(sec[1].includes(p), `${f}: ${p}`);
    assert.ok(h.includes('<section id="email">'));
  }
});

test('prices on home: no access line, no 30-day promise (v8.3), no «Weitere Leistungen», no chooser; their modules are gone', () => {
  const h = byFile['index.html'];
  assert.ok(!/tariff__trust|access-line|class="promise"/.test(h), 'v8.3 (Iva 16.12.2026): both blocks gone');
  const body = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
  assert.ok(!body.includes('more__fold') && !body.includes('Weitere Leistungen') && !body.includes('data-wf16') && !body.includes('pkgs-wrap'), 'v9: the entries with their offers, nothing else');
  assert.ok(!/\.tariff__trust|\.access-line|\.promise|\.days/.test(css));
  // 23.12.2026: chooser and tariff scenes are on no page since v9, so prices.js and scenes.js left too (JS budget).
  for (const { file, html } of all) assert.ok(!/class="(wf16|pkgs-wrap)\b/.test(html), `${file}: needs prices.js or scenes.js again`);
  assert.ok(!/prices\.js|scenes\.js/.test(readFileSync(new URL('../assets/js/main.js', import.meta.url), 'utf8')));
});

