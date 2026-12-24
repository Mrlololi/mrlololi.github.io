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
const text = (h) => h.replace(/<(script|style|svg|template|noscript)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const section = (h, id) => { const a = h.search(new RegExp(`<section class="[^"]*" id="${id}"`)); return h.slice(a, h.indexOf('</section>', a)); };
const css = readFileSync(new URL('../assets/css/home.css', import.meta.url), 'utf8');

test('length: at most 2061 words (DE) and 2253 (EN), closed answers and form labels included', () => {
  // v9 (Claudia: simple) stood at 1065 and 1175. v10.1 (Iva 23.12.2026: «больше фокус на тех услугах сверху, что делается, что я
  // использую в лончах») takes the services in detail onto the page: five lists, six stops of a launch, six steps, seven answers.
  // About 200 of the words are the closed details of the form, 60 are for screen readers. The number is a ceiling for the next changes, not a goal.
  // 24.12.2026: 2060 -> 2061 and 2250 -> 2253, what added it: one button, «Alle sechs ansehen» / «Show all six» (3 words each; on phones it hides about 100 others).
  for (const [f] of HOMES) {
    const n = text(main(by[f])).split(' ').filter((x) => /[\p{L}\d]/u.test(x)).length;
    assert.ok(n <= (f === 'index.html' ? 2061 : 2253), `${f}: ${n} words`);
  }
});

test('v10.1: the services in the order of a launch, each with time, name, price or sentence, result, list and one button; the picture of a booking says that it is an example', () => {
  for (const [f, t] of HOMES) {
    const s = section(by[f], 'services');
    const v = t.v10.services;
    assert.deepEqual([...s.matchAll(/<h3 class="sv__name">([^<]+)<\/h3>/g)].map((m) => m[1]), ['launch', 'check', 'quick'].map((id) => t.pricing.groups[0].items.find((x) => x.id === id).name));
    assert.deepEqual([...s.matchAll(/<p class="sv__time">([^<]+)<\/p>/g)].map((m) => m[1]), [v.launch.time, v.check.time, v.quick.time]);
    assert.equal((s.match(/sv__mascot/g) || []).length, 3, 'one small mascot per service');
    assert.equal((s.match(/class="btn btn--primary"/g) || []).length, 3);
    // Iva 24.12.2026: setup and rehearsal belong together, the help during the launch stands apart. No line over the cards.
    assert.deepEqual([...s.matchAll(/<p class="svs__label" id="svs-(\w+)">([^<]+)<\/p>\n<ul class="svs__list" role="list" aria-labelledby="svs-\1">([\s\S]*?)\n<\/ul>\n<\/div>/g)].map((m) => [m[2], (m[3].match(/id="pkg-/g) || []).length]), [[v.groups.before, 2], [v.groups.during, 1]]);
    assert.doesNotMatch(s, /sv__bridge/);
    assert.match(s, new RegExp(`<a class="text-link" href="#pkg-quick">${v.jumps[0][1]}</a>`));
    const L = t.v10.local.ticket;
    assert.match(by[f], new RegExp(`<figure class="tk9" role="img" aria-label="${L.tag}: [\\s\\S]*?<figcaption class="fd-note">${L.tag}</figcaption>\\n</figure>`), f);
  }
});

test('small figures: hand-placed, few, never a pattern, hidden from screen readers, never a link or button', () => {
  for (const [f] of HOMES) {
    const m = main(by[f]);
    const parts = m.split(/(?=<section class=")/).slice(1);
    assert.equal(parts.length, 9);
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
    assert.equal((m.match(/<span class="rim" aria-hidden="true">/g) || []).length, 9);
    const hero = parts[0];
    assert.ok(!hero.includes('rim__fig--r'), 'none beside the photo');
  }
  // Only a handful of sizes, and no repeating background.
  assert.ok(!/background-repeat|repeat-y|(rim|acc\b)[^{}]*(:hover[^{]*)?\{[^}]*cursor: pointer|:hover[^{]*(rim|acc)/.test(css));
  assert.match(css, /\.rim \{ display: none; \}/);
  assert.ok(!readdirSync(new URL('../assets/img/', import.meta.url)).includes('edges'));
});

test('v9 polish (Iva 16.12.2026): packages share one structure, case cards one order', () => {
  for (const [f, label] of [['activecampaign-einrichten/index.html', 'Vor dem nächsten Launch'], ['en/activecampaign-setup/index.html', 'Before your next launch']]) {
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

test('home: title with launch, booking and the name (v10.1), the first picture is loaded first, home.css only on home', () => {
  assert.match(by['index.html'], /<title>Technik für Kurs-Launches und Kursbuchung \| Iva Tsatskrialashvili<\/title>/);
  for (const [f] of HOMES) assert.equal((by[f].match(/fetchpriority="high"/g) || []).length, 1, f);
  for (const [f, h] of Object.entries(by)) assert.equal(h.includes('.faq10__ask{'), HOMES.some(([x]) => x === f), f);
});
