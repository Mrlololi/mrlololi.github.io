// v9 «Einfach» (docs/PROMPT_ClaudeCode_v9_Einfach_2026-12-16.md, Iva 16.12.2026 after Claudia's feedback): the simple
// home page. Texts, length, the small figures. Geometry, taps and motion run in the browser (tests/v9-browser.test.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const by = Object.fromEntries(pages(config, { live: {} }).map((p) => [p.file, p.html]));
const HOMES = [['index.html', de], ['en/index.html', en]];
const main = (h) => h.slice(h.indexOf('<main'), h.indexOf('</main>'));
const text = (h) => h.replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const section = (h, id) => { const a = h.search(new RegExp(`<section class="[^"]*" id="${id}"`)); return h.slice(a, h.indexOf('</section>', a)); };
const css = readFileSync(new URL('../assets/css/home.css', import.meta.url), 'utf8');

test('short: at most 1065 words (DE) and 1175 (EN), closed answers and form labels included', () => {
  // 1000 -> 1020 (EN 1150 -> 1175) with Iva's polish round of 16.12.2026: the third tile (12 words), the result line of Alexandra (19), two more
  // labels with their heading (12); the shorter tax line gave some back.
  // 1020 -> 1050 (DE only) with v9.3 (Iva 17.12.2026), 34 words more: the hint of two logo links for screen readers (8), the contact card beside
  // the questions (14, hidden where the row in the card stands) and its holiday line (12, gone after 3 January).
  // 1050 -> 1065 (DE only) with v10 (Iva 23.12.2026), 16 words more: the phone with its hours beside the e-mail (3 of them gone after 3 January).
  for (const [f] of HOMES) {
    const n = text(main(by[f])).split(' ').filter((x) => /[\p{L}\d]/u.test(x)).length;
    assert.ok(n <= (f === 'index.html' ? 1065 : 1175), `${f}: ${n} words`);
  }
});

test('three entries with Iva\'s words, three plain sentences without check marks', () => {
  for (const [f, t] of HOMES) {
    const s = section(by[f], 'services');
    assert.deepEqual([...s.matchAll(/<h3 class="entry__title">([^<]+)<\/h3>/g)].map((m) => m[1]), [t.v9.entries.fix.title, t.v9.entries.launch.title, t.v9.entries.local.title]);
    assert.equal((s.match(/<ul class="entry__cases"/g) || []).length, 1);
    assert.equal((s.match(/<ul class="entry__cases"[\s\S]*?<\/ul>/)[0].match(/<li>/g) || []).length, 3);
    assert.ok(!/data-icon="check"|#i-check/.test(s));
    assert.equal((s.match(/class="mascots? [^"]*entry__mascot|entry__mascot/g) || []).length, 3, 'one small mascot per entry');
  }
  assert.equal(de.v9.entries.fix.title, 'Etwas funktioniert nicht');
  assert.equal(de.v9.entries.launch.title, 'Ihr Launch steht bevor');
  assert.equal(de.v9.entries.local.title, 'Ihre Kurse sollen online buchbar sein'); // 23.12.2026
  // Its picture is a made-up booking and says so, to eyes and screen readers.
  for (const [f, t] of HOMES) assert.match(by[f], new RegExp(`<figure class="tk9" role="img" aria-label="${t.v9.entries.local.tag}: [\\s\\S]*?<figcaption class="fd-note">${t.v9.entries.local.tag}</figcaption>\\n</figure>`), f);
});

test('small figures: hand-placed, few, never a pattern, hidden from screen readers, never a link or button', () => {
  for (const [f] of HOMES) {
    const m = main(by[f]);
    const parts = m.split(/(?=<section class=")/).slice(1);
    assert.equal(parts.length, 8);
    let edges = 0; let inside = 0;
    for (const p of parts) {
      const e = (p.match(/class="rim__fig /g) || []).length;
      const a = [...p.matchAll(/<span class="acc[^"]*" aria-hidden="true">([\s\S]*?)<\/span>/g)].reduce((n, x) => n + (x[1].match(/<svg /g) || []).length, 0);
      assert.ok(e >= 2 && e <= 7, `${f}: ${e} figures at the edges of a section`);
      assert.ok(a <= 3, `${f}: ${a} figures inside a section`);
      edges += e; inside += a;
    }
    assert.ok(edges + inside <= 60, `${f}: ${edges} + ${inside}`);
    assert.ok(!/img\/edges|img\/breit|rim--[abc]/.test(m), 'no variants, no large objects');
    for (const x of m.match(/<(a|button)\b[\s\S]*?<\/\1>/g)) assert.ok(!/rim__fig|class="acc/.test(x));
    assert.equal((m.match(/<span class="rim" aria-hidden="true">/g) || []).length, 8);
    const hero = parts[0];
    assert.ok(!hero.includes('rim__fig--r'), 'none beside the photo');
  }
  // Only a handful of sizes, and no repeating background.
  assert.ok(!/background-repeat|repeat-y|cursor: pointer|:hover[^{]*(rim|acc)/.test(css));
  assert.match(css, /\.rim \{ display: none; \}/);
  assert.ok(!readdirSync(new URL('../assets/img/', import.meta.url)).includes('edges'));
});

test('v9 polish (Iva 16.12.2026): packages share one structure, case cards one order', () => {
  for (const [f, label] of [['launch-technik/index.html', 'Ihr Launch steht bevor'], ['activecampaign-einrichten/index.html', 'Vor dem nächsten Launch'], ['e-mails-landen-im-spam/index.html', 'Etwas funktioniert nicht'], ['en/course-launch-tech/index.html', 'Your launch is coming up']]) {
    const c = by[f].match(/<li class="svc-pkg">[\s\S]*?<\/div>\n<\/li>/)[0];
    const order = ['svc-pkg__label', 'svc-pkg__name', 'svc-pkg__price', 'svc-pkg__line', 'class="svc-list"', 'svc-pkg__actions'].map((x) => c.indexOf(x));
    assert.ok(order.every((x, i) => x > 0 && (!i || x > order[i - 1])), `${f}: ${order}`);
    assert.ok(c.includes(`>${label}</p>`) && (c.match(/class="label/g) || []).length === 1 && !/#i-check|viz/.test(c), f);
  }
  for (const [f, shot] of [['launch-technik/index.html', true], ['website-one-pager/index.html', true], ['activecampaign-einrichten/index.html', false]]) {
    const c = by[f].match(/<article class="svc-case [\s\S]*?<\/article>/)[0];
    const order = ['class="label', 'class="ref__logo"', '<h3>', 'ref__site', ...(shot ? ['svc-case__shots'] : []), '<blockquote', 'ref__tools', 'ref__honest'].map((x) => c.indexOf(x));
    assert.ok(order.every((x, i) => x > 0 && (!i || x > order[i - 1])), `${f}: ${order}`);
  }
});

test('moved, not lost: the questions that left home are on a service page in both languages', () => {
  for (const [f, qs] of [['launch-technik/index.html', ['Gibt es einen Auftragsverarbeitungsvertrag?', 'Und wenn Sie ausfallen?']], ['activecampaign-einrichten/index.html', ['Mein Setup ist schon da, aber unübersichtlich. Räumen Sie auch auf?']], ['en/course-launch-tech/index.html', ['Is there a data processing agreement?', 'And if you are unavailable?']]]) {
    for (const q of qs) assert.ok(by[f].includes(`<summary>${q}</summary>`), `${f}: ${q}`);
  }
});

test('home: title for all courses (23.12.2026), the first picture is loaded first, home.css only on home', () => {
  assert.match(by['index.html'], /<title>Technik für Kurse: Anmeldung, Zahlung, E-Mails/);
  for (const [f] of HOMES) assert.equal((by[f].match(/fetchpriority="high"/g) || []).length, 1, f);
  for (const [f, h] of Object.entries(by)) assert.equal(h.includes('.entry__cases'), HOMES.some(([x]) => x === f), f);
});
