// R5 «Zum Ausprobieren» (25.11.2026): off the home page with v10.3 (Iva 25.12.2026). The examples stay reachable, each where it
// belongs; old links to /#projects land on the services. The home pages pass the Wortfilter.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import { pages } from '../src/build.mjs';
import { scan } from '../src/qa/wortfilter.mjs';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));

test('«Zum Ausprobieren» is off home, its examples are linked where they belong; /#projects lands on the services', () => {
  const part = (h, id) => h.slice(h.indexOf(`id="${id}"`), h.indexOf('</div>\n</div>', h.indexOf(`id="${id}"`)));
  for (const [f, launch, kurse, ki] of [['index.html', 'launch-technik/index.html', '/kursanmeldung/#svc-example', '/ki-antwortentwuerfe/'], ['en/index.html', 'en/course-launch-tech/index.html', '/en/course-booking/#svc-example', '/en/ai-reply-drafts/']]) {
    const h = by[f];
    assert.ok(!/Zum <em class="accent">Ausprobieren|projects-title|class="tile/.test(h), f);
    assert.match(h, /<section class="section services[^"]*" id="services"[\s\S]{0,4000}?<div class="wrap" id="projects">/, f);
    assert.ok(part(h, 'pkg-check').includes('href="/musterbericht/technik-check/"') && part(h, 'vor-ort').includes(`href="${kurse}"`) && part(h, 'ki').includes(`href="${ki}"`), f);
    assert.ok(by[launch].includes('href="/werkzeuge/ein-kauf/"'), `${launch}: «Ein Kauf»`);
  }
});

test('R5 Wortfilter: clean on DE and EN home', () => {
  const hits = scan([{ page: '/', html: by['index.html'] }, { page: '/en/', html: by['en/index.html'] }], de);
  assert.deepEqual(hits, []);
});
