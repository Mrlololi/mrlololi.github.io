// Runs current QA checks for mrlololi.com and writes mrlololi-site/qa/report.md.
// Legacy Stage 1-4 runner archived in src/_alt/run-all.stage1-4.mjs.
// Usage: npm run qa  (--no-lighthouse skips Lighthouse; --full also runs stage6 + gates.mjs all)
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import config from '../config.json' with { type: 'json' };
import de from '../content/de.mjs';
import { chromium, repoRoot, qaDir } from './browsers.mjs';
import { startServer } from './serve.mjs';
import { checkOverflow, PAGES, SERVICE_PAGES } from './overflow.mjs';
import { checkSeo } from './seo.mjs';
import { network, copy, budget } from './checks.mjs';
import { builtPages, scan, hitKey } from './wortfilter.mjs';
import { countDebt, baseline, risen } from './design-debt.mjs';
import { lighthouseCheck } from './lighthouse.mjs';

const skipLighthouse = process.argv.includes('--no-lighthouse');
const fullMode = process.argv.includes('--full');
const AXE_PAGES = ['/', '/en/', '/launch-technik/', '/musterbericht/technik-check/', '/werkzeuge/ein-kauf/', '/qualitaet/', '/impressum/', '/datenschutz/', '/404.html'];

const server = await startServer({ root: repoRoot });
const browser = await chromium.launch();
const sections = [];
const run = async (title, fn) => {
  process.stdout.write(`${title}... `);
  let results;
  try { results = await fn(); } catch (e) { results = [{ name: `${title}: the check itself broke`, pass: false, details: String(e.message || e).split('\n').slice(0, 3).join(' ') }]; }
  sections.push({ title, results });
  console.log(results.every((r) => r.pass) ? 'ok' : 'FAIL');
};

await run('Layout (no horizontal scroll)', async () => {
  const problems = await checkOverflow(browser, server.url);
  return [{ name: `no horizontal scroll on ${PAGES.length} pages at 360/390/768/1024/1280/1440, plus EN/DE 360-400 after main.js`, pass: problems.length === 0, details: problems.join('\n') }];
});
await run('SEO (canonical, hreflang)', async () => {
  const r = await checkSeo(repoRoot);
  return [{ name: `seo: ${r.indexable} indexable pages with canonical and reciprocal hreflang`, pass: r.problems.length === 0, details: r.problems.join('\n') }];
});
await run('Wortfilter', async () => {
  const pages = builtPages();
  const hits = scan(pages, de);
  return [{ name: `wortfilter: 0 hits on ${pages.length} built pages`, pass: hits.length === 0, details: hits.map(hitKey).join('\n') }];
});
await run('Design-debt ratchet', async () => {
  const now = countDebt();
  const up = risen(now);
  return [{ name: 'design-debt: no count above src/qa/design-debt.json', pass: up.length === 0, details: up.length ? JSON.stringify(up) : '' }];
});
await run('Network', () => network(browser, server.url));
await run('Accessibility (WCAG 2.2 AA, axe 0 serious/critical)', async () => {
  const out = [];
  for (const width of [390, 1280]) {
    for (const p of AXE_PAGES) {
      const ctx = await browser.newContext({ viewport: { width, height: 860 } });
      const page = await ctx.newPage();
      await page.goto(server.url + p, { waitUntil: 'load' });
      await page.waitForTimeout(600);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      const bad = r.violations.filter((v) => ['serious', 'critical'].includes(v.impact));
      out.push({ name: `axe ${p} @${width}: 0 serious/critical`, pass: bad.length === 0, details: bad.map((v) => `${v.id}: ${v.nodes.length}`).join('; ') });
      await ctx.close();
    }
  }
  return out;
});
await run('Home DOM ratchet', async () => {
  const limit = baseline().weight.homeDom;
  const out = [];
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  for (const p of ['/', '/en/']) {
    await page.goto(server.url + p, { waitUntil: 'load' });
    await page.waitForTimeout(1200);
    await page.waitForFunction(() => !document.querySelector('[data-fading], svg.mascot[data-jumping]') && [...document.querySelectorAll('svg.mascot[data-base]')].every((m) => m.dataset.emo === m.dataset.base), null, { timeout: 10000, polling: 50 }).catch(() => {});
    const n = await page.evaluate(() => document.querySelectorAll('*').length);
    out.push({ name: `home DOM ${p}: ${n} <= ${limit}`, pass: n <= limit, details: n > limit ? `${n} > ${limit}` : '' });
  }
  await page.close();
  return out;
});
await run('Copy (no long dashes or emoji)', () => copy(browser, server.url));
await run('JS budget', () => budget());

if (fullMode) {
  const { checkStage6 } = await import('./stage6.mjs');
  await run('Stage 6 browser suite', () => checkStage6(browser, server.url));
}

await browser.close();
await server.close();

if (fullMode) {
  const { runGates } = await import('./gates.mjs');
  await run('Gates (main + Webprojekte + glatt)', () => runGates({ which: 'all', log: () => {} }));
}

if (!skipLighthouse) {
  const lhServer = await startServer({ root: repoRoot, rewriteOrigin: config.site_url });
  await run('Lighthouse (mobile)', () => lighthouseCheck(lhServer.url, ['/', '/en/', '/impressum/', ...SERVICE_PAGES]));
  await lhServer.close();
}

const lines = [`# QA report mrlololi`, '', `Run: ${new Date().toISOString()}`, ''];
for (const s of sections) {
  lines.push(`## ${s.title}`, '');
  for (const r of s.results) {
    lines.push(`- ${r.pass ? 'PASS' : 'FAIL'} ${r.name}`);
    if (r.details) lines.push('', '  ```', ...String(r.details).split('\n').map((l) => `  ${l}`), '  ```', '');
  }
  lines.push('');
}
await writeFile(path.join(qaDir, 'report.md'), lines.join('\n'), 'utf8');
const failed = sections.flatMap((s) => s.results).filter((r) => !r.pass);
console.log(`\n${failed.length ? `${failed.length} FAILED` : 'ALL PASSED'} -> ${path.join(qaDir, 'report.md')}`);
for (const f of failed) console.log(`FAIL ${f.name}\n     ${String(f.details).slice(0, 400)}`);
process.exit(failed.length ? 1 : 0);
