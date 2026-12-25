// Stage 6i (docs/PROMPT_Stage6i_Springen_Faecher_2026-11-05.md): static checks. Scrolling without
// layout shifts and the fan entrance run in the browser (src/qa/stage6.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const all = pages(config, { live: {} });
const byFile = Object.fromEntries(all.map((p) => [p.file, p.html]));
const css = readFileSync(new URL('../assets/css/main.css', import.meta.url), 'utf8');
const js = (f) => readFileSync(new URL(`../assets/js/${f}`, import.meta.url), 'utf8');

test('1. nothing changes height near the video: no content-visibility, steady counter and bubble', () => {
  assert.ok(!/content-visibility:\s*auto/.test(css), 'no section is measured at a placeholder height');
  assert.match(css, /\.sig__n \{ display: inline-block; min-width: 2ch;/);
  assert.match(js('contact.js'), /contact__ghost/);
  assert.match(css, /\.contact__ghost \{ color: transparent; \}/);
  assert.ok(!/\.faqbox\.is-chat/.test(css));
});

// v10.4 (25.12.2026): no page has the fan of quotes since v10.3, so its script left (JS budget; copy in src/_alt/v10-4/). If a
// page shows .qcards again, the script has to come back with it.
test('2. quote fan: the styles still move by transforms only; no page has it, so no script either', () => {
  assert.match(css, /\.qcards\.is-stacked \.qcard \{ transform: translate\(var\(--sx, 0\), var\(--sy, 0\)\) rotate\(var\(--st, 0deg\)\); transition: none; \}/);
  assert.match(css, /\.qcards\.is-fanning \.qcard \{ transition: transform 0\.6s var\(--ease-soft\) calc\(var\(--i, 0\) \* 0\.15s\); \}/);
  for (const [f, h] of Object.entries(byFile)) assert.ok(!/class="[^"]*\b(qcards|ref--scroll|aboutrow|about__photo|path__stop)\b/.test(h), `${f} needs the old code of sections.js again`);
  assert.ok(!/quoteFan|browserPan|pathLine/.test(js('sections.js')));
});

test('3. FAQ themes (Design v7 Stage 4): the names of the three groups on the service pages', () => {
  assert.deepEqual(de.s4.faq.cats.groups.map(([n]) => n), ['Zugang und Sicherheit', 'Ablauf und Preis', 'Technik']);
  assert.deepEqual(en.s4.faq.cats.groups.map(([n]) => n), ['Access and security', 'Process and pricing', 'Tech']);
  // v9: home shows six of them; these two moved to the launch page.
  assert.match(byFile['launch-technik/index.html'], /<summary>Und wenn Sie ausfallen\?<\/summary>/);
  assert.match(byFile['launch-technik/index.html'], /<summary>Gibt es einen Auftragsverarbeitungsvertrag\?/);
});

test('3. one rounded focus ring on a question', () => {
  assert.match(css, /\.faq__item summary:focus-visible \{ outline: none; \}/);
  assert.match(css, /\.faq__item:has\(> summary:focus-visible\) \{ outline: 3px solid var\(--ink\); outline-offset: -1px; \}/);
});
