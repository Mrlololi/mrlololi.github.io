// R5 «Zum Ausprobieren» (docs/PROMPT_R5_Zum_Ausprobieren_2026-11-25.md): three clickable cards on home DE/EN.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import { pages } from '../src/build.mjs';
import { scan } from '../src/qa/wortfilter.mjs';

const by = Object.fromEntries(pages(config, { articles: [] }).map((p) => [p.file, p.html]));

test('R5 in v9: «Zum Ausprobieren» on home DE/EN, three tiles in order with drawn previews, each one link, EN marks German targets', () => {
  for (const [f, title, kauf, report] of [['index.html', 'Zum <em class="accent">Ausprobieren</em>', 'Ein Kauf: Was, wenn ein Teil fehlt?', 'Beispiel-Protokoll: Launch-Generalprobe'], ['en/index.html', 'Try it <em class="accent">yourself</em>', '(in German)', '(in German)']]) {
    const p = by[f].slice(by[f].indexOf('id="projects"'), by[f].indexOf('id="faq"'));
    assert.ok(p.includes(title), f);
    const tiles = p.match(/<li><a class="tile card"[\s\S]*?<\/a><\/li>/g) || [];
    assert.equal(tiles.length, 3, f); // the third (KI) with Iva's three drawn previews, 16.12.2026
    assert.ok(tiles[0].includes('href="/werkzeuge/ein-kauf/"') && tiles[0].includes(kauf), f);
    assert.ok(tiles[1].includes('href="/musterbericht/technik-check/"') && tiles[1].includes(report), f);
    assert.ok(tiles[2].includes(`href="${config.projects_url}ki-kundenservice/" target="_blank" rel="noopener"`), f);
    // Drawn, in one frame, described, no screenshot, «Beispiel» on each.
    for (const t of tiles) assert.ok(/<svg class="pv" data-pv="(ein-kauf|musterbericht|ki)" viewBox="0 0 320 200" role="img" aria-label="[^"]{40,}"/.test(t) && !t.includes('<img') && />(Fiktives )?Beispiel<|>(Fictional e|E)xample</.test(t), f);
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
