// v8.1 (docs/PROMPT_ClaudeCode_v8-1_2026-12-14.md): the remaining bugs after v8, one block per point.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Runs fn(open) with a local server and a browser; open(url, width, options) gives a page.
async function browse(fn, { args = [] } = {}) {
  const { chromium } = await import('../src/qa/browsers.mjs');
  const { startServer } = await import('../src/qa/serve.mjs');
  const server = await startServer({ root });
  const browser = await chromium.launch({ args });
  try {
    await fn(async (url, width, { height = 844, ...o } = {}) => {
      const ctx = await browser.newContext({ viewport: { width, height }, hasTouch: width < 800, isMobile: width < 800, ...o });
      await ctx.route('https://hook.eu1.make.com/**', (r) => r.abort());
      const page = await ctx.newPage();
      await page.goto(`${server.url}${url}`, { waitUntil: 'load' });
      await page.waitForFunction(() => document.documentElement.dataset.motion);
      return page;
    });
  } finally { await browser.close(); await server.close(); }
}
const middle = (page, sel) => page.evaluate((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel);

test('1. phone menu: a tap outside only closes it; the field or link under it is not touched, the next tap works', { timeout: 60000 }, async () => {
  await browse(async (open) => {
    for (const url of ['/', '/en/']) {
      const page = await open(url, 390);
      await page.evaluate(() => document.querySelector('#cf-name').scrollIntoView({ block: 'end' }));
      await page.waitForTimeout(400);
      await page.touchscreen.tap(...await middle(page, '.site-nav__toggle'));
      const at = await middle(page, '#cf-name');
      const state = () => page.evaluate(() => ({ open: document.querySelector('.site-nav').classList.contains('is-open'), focus: document.activeElement.id }));
      assert.equal((await state()).open, true, `${url}: menu open`);
      await page.touchscreen.tap(...at);
      await page.waitForTimeout(150);
      assert.deepEqual(await state(), { open: false, focus: '' }, `${url}: the outside tap closes the menu and nothing else`);
      await page.touchscreen.tap(...at);
      await page.waitForTimeout(150);
      assert.equal((await state()).focus, 'cf-name', `${url}: the next tap reaches the field`);
      await page.context().close();
    }
  });
});
