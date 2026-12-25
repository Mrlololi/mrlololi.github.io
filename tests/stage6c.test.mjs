// Stage 6c/6d/6e (docs/PROMPT_Stage6c_Animationen, 6d_Zurueck, 6e_Rueckkehr): static checks. The
// behaviour (loops, pause, reveals, slider, run-log, FAQ typing, quote stack) is checked in the browser
// by src/qa/stage6.mjs (tests/stage6-browser.test.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const all = pages(config, { live: {} });
const byFile = Object.fromEntries(all.map((p) => [p.file, p.html]));
const deHome = byFile['index.html'];
const js = (f) => readFileSync(new URL(`../assets/js/${f}`, import.meta.url), 'utf8');

// Stage 6g (Iva 4.11.2026: «слишком много»): no pause button on the pictures; one global toggle in the
// header and the footer (WCAG 2.2.2); text controls only on the KI demo
// and the run-log.
test('pause: no button on the pictures, the global toggle in header and footer, text controls only on the two demos', () => {
  assert.deepEqual([...deHome.matchAll(/data-demo="(\w+)"/g)].map((m) => m[1]), ['process'], 'v9: one quiet scene on home');
  for (const f of ['index.html', 'en/index.html', '404.html']) assert.ok(!/class="loopctl/.test(byFile[f]), f);
  for (const f of ['index.html', 'en/index.html', 'impressum/index.html', '404.html']) assert.equal((byFile[f].match(/<button class="motion-toggle/g) || []).length, 2, f);
  assert.match(deHome, /<button class="motion-toggle btn btn--secondary btn--sm motion-toggle--head" type="button" aria-pressed="false"/);
  assert.match(byFile['ki-antwortentwuerfe/index.html'], /class="loopctl btn btn--secondary btn--sm" type="button"/);
  assert.ok(!deHome.includes('class="rl__ctl"'), 'R3: the run-log left home (teaser card)');
  assert.ok(!/class="replay\b/.test(deHome), 'no «Nochmal ansehen» button while it loops');
  // v8.3 (Iva 16.12.2026, Claudia clicked on them): scenes and strips do not react to clicks.
  for (const f of ['main.js', 'kursdemo.js', 'sections.js', 'kidemo.js', 'notfound.js', 'runlog.js']) assert.ok(!/\btap: (?!false)/.test(js(f)), f);
});

test('loops.js: loop while visible, pause kept for the visit, no cap on plays', () => {
  const l = js('kit/motion.js');
  assert.match(l, /sessionStorage/);
  assert.ok(!/MAX_AUTO/.test(l), 'no cap of two plays');
  assert.match(l, /function cycle\(d\)/);
  // Stage 6f / Design v7 Stage 0: nearest the centre, at least 2.5 s rest, state reset without fade-to-0,
  // max 3 rounds default, no loops below 800 px (v8.1: once there), global pause in localStorage.
  assert.match(l, /const MIN_REST = 2500;/);
  assert.match(l, /rounds = 3/);
  assert.match(l, /max-width: 799\.98px/);
  assert.ok(!/is-fading/.test(l), 'Stage 0: no is-fading fade-to-transparency');
  assert.match(l, /localStorage\.getItem\('motion-paused'\)/);
  assert.match(l, /distance\(a\) - distance\(b\)/);
});

test('no upward drift on any section', () => {
  assert.ok(!/0\.06 \* innerHeight/.test(js('motion.js')));
});

test('offers: no pictures, no 30-day strip, the card is not one big link (v9)', () => {
  const homeBody = deHome.slice(deHome.indexOf('<main'), deHome.indexOf('</main>'));
  assert.ok(!/class="viz|class="days"/.test(homeBody));
  assert.ok(!/(item__cta|offer__actions[^{]*)::after/.test(readFileSync(new URL('../assets/css/main.css', import.meta.url), 'utf8') + readFileSync(new URL('../assets/css/home.css', import.meta.url), 'utf8')));
});

test('problems: directly the three problem cards under H2 (wires and .cable archived in _alt/)', () => {
  const p = deHome.slice(deHome.indexOf('id="problems"'), deHome.indexOf('<ul class="pcs"'));
  assert.ok(!/<figure class="ba">/.test(p), 'old Vorher/Nachher slider removed');
  assert.ok(!/<figure class="wires/.test(p), 'MRL-04 wires card removed and archived');
  assert.ok(!/class="cable"/.test(deHome), 'decorative .cable dividers removed and archived');
});

// R3 (December release): the embedded run-log became one teaser card (the tool page and the sample report);
// runlog.js stays for /werkzeuge/ein-kauf/.
test('run-log: not on home, not linked there; its beat is the kit\'s', () => {
  for (const h of [deHome, byFile['en/index.html']]) {
    assert.ok(!h.includes('class="vtabs') && !h.includes('<li class="rl__step'), 'no tabs, no run-log');
    assert.ok(!/runlog\.(css|js)/.test(h), 'runlog.js is not linked in the page');
  }
  const r = js('runlog.js');
  // Stage 7b: one beat is the kit's BEAT (1800 ms) instead of the run-log's own 1 s step.
  assert.match(r, /import \{[^}]*\bBEAT\b[^}]*\} from '\.\/kit\/motion\.js';/);
  assert.match(js('kit/motion.js'), /export const BEAT = 1800;/);
  assert.match(r, /const HOLD = 4000;/);
});

test('old run-log behind «Ablauf selbst ausprobieren» (Stage 6e): kept in src/_alt only', () => {
  assert.ok(readFileSync(new URL('../src/_alt/stage6e/runlog.js', import.meta.url), 'utf8').includes('export function open'));
});

test('«So arbeite ich» (v10.3, Iva 25.12.2026): three sentences beside the person, then «Und KI?»; no «Festpreis», nothing about passwords', () => {
  const rely = (h) => [...h.match(/<ul class="rely"[\s\S]*?<\/ul>/)[0].matchAll(/<span>([^<]+)<\/span>/g)].map((m) => m[1]);
  assert.match(deHome, /<h3 class="rely__title">So arbeite ich<\/h3>/);
  assert.deepEqual(rely(deHome), ['Den genauen Preis bekommen Sie schriftlich, bevor ich anfange.', 'Ich probiere alles mit Testadressen aus, bevor echte Anmeldungen kommen.', 'Zum Schluss bekommen Sie eine schriftliche Anleitung.']);
  assert.equal(rely(byFile['en/index.html']).length, 3);
  assert.ok(deHome.includes('<p>Ich arbeite viel mit KI und kenne mich gut damit aus. Ergebnisse prüfe ich selbst, und was an Ihre Kundschaft geht, gibt ein Mensch frei.</p>\n<p><a class="text-link" href="/ki-antwortentwuerfe/">KI-Antwortentwürfe ansehen</a></p>'));
  assert.deepEqual([...deHome.matchAll(/<strong class="facts__a">([^<]+)<\/strong> <span>([^<]+)<\/span>/g)].map((m) => `${m[1]} ${m[2]}`), ['seit 2023 im Online-Marketing', '4 Sprachen', 'Gewerbe in Österreich']);
  for (const h of [deHome, byFile['en/index.html']]) assert.ok(!/nie Ihr Passwort|never your password|Festpreis|[Ff]ixed price/.test(h));
});

test('no scroll-scrubbed motion on what people read', () => {
  // v10.4 (25.12.2026): the photo reveal left with the other code no page uses since v10.3 (src/_alt/v10-4/sections.js).
  const code = js('sections.js').replace(/\/\/.*$/gm, '');
  assert.ok(!/scrub/.test(code));
});

test('reveals: once, as soon as any part is on screen, never reversed', () => {
  const m = js('motion.js');
  // Stage 7b: 12 % inside the window (design system 5.2); the rest of the entrances moved to kit/enter.js.
  assert.match(m, /start: 'top 88%', once: true/);
  assert.match(js('kit/enter.js'), /rootMargin: '0px 0px -12% 0px'/);
  assert.ok(!/toggleActions: 'play none none reverse'/.test(m.slice(m.indexOf('function entrances'))));
});
