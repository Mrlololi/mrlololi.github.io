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

test('short: at most 1000 words (DE) and 1150 (EN), closed answers and form labels included', () => {
  for (const [f] of HOMES) {
    const n = text(main(by[f])).split(' ').filter((x) => /[\p{L}\d]/u.test(x)).length;
    assert.ok(n <= (f === 'index.html' ? 1000 : 1150), `${f}: ${n} words`);
  }
});

test('two entries with Iva\'s words, three plain sentences without check marks', () => {
  for (const [f, t] of HOMES) {
    const s = section(by[f], 'services');
    assert.deepEqual([...s.matchAll(/<h3 class="entry__title">([^<]+)<\/h3>/g)].map((m) => m[1]), [t.v9.entries.fix.title, t.v9.entries.launch.title]);
    assert.equal((s.match(/<ul class="entry__cases"/g) || []).length, 1);
    assert.equal((s.match(/<ul class="entry__cases"[\s\S]*?<\/ul>/)[0].match(/<li>/g) || []).length, 3);
    assert.ok(!/data-icon="check"|#i-check/.test(s));
    assert.equal((s.match(/class="mascots? [^"]*entry__mascot|entry__mascot/g) || []).length, 2, 'one small mascot per entry');
  }
  assert.equal(de.v9.entries.fix.title, 'Etwas funktioniert nicht');
  assert.equal(de.v9.entries.launch.title, 'Ihr Launch steht bevor');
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

test('moved, not lost: the questions that left home are on a service page in both languages', () => {
  for (const [f, qs] of [['launch-technik/index.html', ['Gibt es einen Auftragsverarbeitungsvertrag?', 'Und wenn Sie ausfallen?']], ['activecampaign-einrichten/index.html', ['Mein Setup ist schon da, aber unübersichtlich. Räumen Sie auch auf?']], ['en/course-launch-tech/index.html', ['Is there a data processing agreement?', 'And if you are unavailable?']]]) {
    for (const q of qs) assert.ok(by[f].includes(`<summary>${q}</summary>`), `${f}: ${q}`);
  }
});

test('home: title and description unchanged, the first picture is loaded first, home.css only on home', () => {
  assert.match(by['index.html'], /<title>[^<]*Launch-Technik für Online-Kurse/);
  for (const [f] of HOMES) assert.equal((by[f].match(/fetchpriority="high"/g) || []).length, 1, f);
  for (const [f, h] of Object.entries(by)) assert.equal(h.includes('.entry__cases'), HOMES.some(([x]) => x === f), f);
});
