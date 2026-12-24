// R5 «Zum Ausprobieren» (25.11.2026): off with v10.1, back with v10.2 (Iva 24.12.2026: «живой блок с тремя картинками»).
// Three drawn tiles, each a link to a page that shows the thing; the home pages pass the Wortfilter.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';
import { pages } from '../src/build.mjs';
import { scan } from '../src/qa/wortfilter.mjs';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));

test('«Zum Ausprobieren»: three tiles with a picture, a name and one line; the menu leads there; the anchor /#projects is the section again', () => {
  for (const [f, t] of [['index.html', de], ['en/index.html', en]]) {
    const h = by[f];
    const s = h.slice(h.indexOf('<section class="section projects'), h.indexOf('</section>', h.indexOf('<section class="section projects')));
    assert.match(s, /^<section class="section projects[^"]*" id="projects" aria-labelledby="projects-title">/, f);
    assert.equal((s.match(/<a class="tile card"[^>]*>\n<svg class="pv" data-pv="[\w-]+"/g) || []).length, 3, f);
    assert.deepEqual([...s.matchAll(/<span class="tile__name">([^<]+)<\/span><span class="tile__line">([^<]+)</g)].map((m) => [m[1], m[2]]), t.v9.tryIt.items.map((x) => [x.name, x.text]), f);
    assert.match(h, /<li><a href="#projects">/, f);
  }
  assert.ok(by['launch-technik/index.html'].includes('href="/werkzeuge/ein-kauf/"') && by['index.html'].includes('href="/kursanmeldung/#svc-example"'));
});

test('R5 Wortfilter: clean on DE and EN home', () => {
  const hits = scan([{ page: '/', html: by['index.html'] }, { page: '/en/', html: by['en/index.html'] }], de);
  assert.deepEqual(hits, []);
});
