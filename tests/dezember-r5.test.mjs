// R5 «Zum Ausprobieren» (docs/PROMPT_R5_Zum_Ausprobieren_2026-11-25.md): three clickable cards on home DE/EN.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import { pages } from '../src/build.mjs';
import { scan } from '../src/qa/wortfilter.mjs';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));

test('R5 in v9: «Zum Ausprobieren» on home DE/EN, three tiles in order with drawn previews, each one link, EN marks German targets; the third is the course booking (23.12.2026)', () => {
  for (const [f, title, kauf, report, kurs, kursHref] of [['index.html', 'Zum <em class="accent">Ausprobieren</em>', 'Ein Kauf: Was, wenn ein Teil fehlt?', 'Beispiel-Protokoll: Launch-Generalprobe', 'Buchen Sie einen Töpferkurs', '/kursanmeldung/#svc-example'], ['en/index.html', 'Try it <em class="accent">yourself</em>', '(in German)', '(in German)', 'Book a pottery class', '/en/course-booking/#svc-example']]) {
    const p = by[f].slice(by[f].indexOf('id="projects"'), by[f].indexOf('id="faq"'));
    assert.ok(p.includes(title), f);
    const tiles = p.match(/<li><a class="tile card"[\s\S]*?<\/a><\/li>/g) || [];
    assert.equal(tiles.length, 3, f);
    assert.ok(tiles[0].includes('href="/werkzeuge/ein-kauf/"') && tiles[0].includes(kauf), f);
    assert.ok(tiles[1].includes('href="/musterbericht/technik-check/"') && tiles[1].includes(report), f);
    // Same language, same site: no new tab, no language hint; the target is the demo on the page.
    assert.ok(tiles[2].includes(`href="${kursHref}"`) && tiles[2].includes(kurs) && !/target="_blank"|in German/.test(tiles[2]), f);
    assert.ok(by[`${kursHref.slice(1).split('#')[0]}index.html`].includes('id="svc-example"'), f);
    // Drawn, in one frame, described, no screenshot, «Beispiel» on each.
    for (const t of tiles) assert.ok(/<svg class="pv" data-pv="(ein-kauf|musterbericht|kurs)" viewBox="0 0 320 200" role="img" aria-label="[^"]{40,}"/.test(t) && !t.includes('<img') && />(Fiktives )?Beispiel<|>(Fictional e|E)xample</.test(t), f);
    // Style B (Iva 16.12.2026): the result in a light pill with a coloured line, never a solid dark bar.
    assert.ok(/rx="22" fill="var\(--pink-tint\)" stroke="var\(--error\)"/.test(tiles[0]) && /rx="22" fill="var\(--pist-tint\)" stroke="var\(--pist-ink\)"/.test(tiles[2]), f);
    assert.ok(!/<rect[^>]*fill="var\(--(ink|error)\)"/.test(p), f);
    for (const t of tiles) assert.equal((t.match(/<a /g) || []).length, 1, 'one link, nothing nested');
  }
});

test('R5 Wortfilter: clean on DE and EN home', () => {
  const hits = scan([{ page: '/', html: by['index.html'] }, { page: '/en/', html: by['en/index.html'] }], de);
  assert.deepEqual(hits, []);
});
