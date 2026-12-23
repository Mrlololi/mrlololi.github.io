// R5 «Zum Ausprobieren» (25.11.2026) left the home page with v10.1 (Iva 23.12.2026: «непонятно, что делать и что это
// кликается»). What stays checked: the old anchor still lands on the services, and the home pages pass the Wortfilter.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import { pages } from '../src/build.mjs';
import { scan } from '../src/qa/wortfilter.mjs';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));

test('«Zum Ausprobieren» is gone; an old link to /#projects lands on the services; the two pages it showed are still reached', () => {
  for (const f of ['index.html', 'en/index.html']) {
    const h = by[f];
    assert.ok(!/projects-title|class="tiles"/.test(h), f);
    assert.match(h, /<section class="section services[^"]*" id="services"[^>]*>[\s\S]{0,1600}?<div class="wrap" id="projects">/, f);
    for (const [g, x] of Object.entries(by)) assert.ok(!x.includes('#projects"'), `${g}: no link to the old anchor`);
  }
  assert.ok(by['launch-technik/index.html'].includes('href="/werkzeuge/ein-kauf/"') && by['index.html'].includes('href="/kursanmeldung/#svc-example"'));
});

test('R5 Wortfilter: clean on DE and EN home', () => {
  const hits = scan([{ page: '/', html: by['index.html'] }, { page: '/en/', html: by['en/index.html'] }], de);
  assert.deepEqual(hits, []);
});
