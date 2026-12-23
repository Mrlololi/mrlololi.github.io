// v8.3 (Iva 16.12.2026 after Claudia's feedback): price line of the Launch-Setup, 30 minutes for the first call,
// no 30-day promise, one password question, decorative scenes and strips do not react to clicks (mascots do).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import config from '../src/config.json' with { type: 'json' };
import { pages, llmsTxt } from '../src/build.mjs';
import { chromium } from '../src/qa/browsers.mjs';
import { startServer } from '../src/qa/serve.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const all = pages(config, { articles: [] });
const by = Object.fromEntries(all.map((p) => [p.file, p.html]));
// The page without scripts and styles, but with its JSON-LD.
const bare = (h) => h.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');

test('1) Launch-Setup: «ab 2.000 €» and what it covers, never «nach Erstgespräch»; the FAQ explains the fixed price once', () => {
  for (const [f, price, sub, faq] of [
    ['index.html', 'ab 2.000 €', 'Komplettes Setup: E-Mails, Automationen, Zahlung, Kurszugang.', null],
    ['launch-technik/index.html', 'ab 2.000 €', 'Komplettes Setup: E-Mails, Automationen, Zahlung, Kurszugang.', 'Ab 2.000 €. Den genauen Festpreis bekommen Sie nach dem kostenlosen Erstgespräch.'],
    ['en/index.html', 'from €2,000', 'Complete setup: emails, automations, payment, course access.', null],
    ['en/course-launch-tech/index.html', 'from €2,000', 'Complete setup: emails, automations, payment, course access.', 'From €2,000. You get the exact fixed price after the free intro call.'],
  ]) {
    assert.ok(by[f].includes(price) && by[f].replace(/<span class="nowrap">([^<]+)<\/span>/g, '$1').includes(sub), f);
    assert.ok(!/Festpreis nach Erstgespräch|fixed price after an intro call/i.test(by[f]), f);
    if (faq) assert.ok(by[f].includes(`<p>${faq}</p>`), f);
  }
  const llms = llmsTxt(config);
  assert.ok(llms.includes('Launch-Setup (ab 2.000 €)') && !llms.includes('Festpreis nach Erstgespräch'));
});

test('2) 3) 4) 7) no 20 minutes, no 30-day promise, the password in one question per page at most, the new wording', () => {
  for (const p of all) {
    const h = bare(p.html);
    assert.ok(!/20[ -]Minuten|20[ -]minutes?\b/.test(h), `${p.file}: 20 minutes`);
    assert.ok(!/30-Tage-Zusage|30-day promise|ersten 30 Tagen|first 30 days/.test(h), `${p.file}: 30-day promise`);
    const body = h.slice(h.indexOf('<body')).replace(/<script[\s\S]*?<\/script>/g, '');
    const asked = (body.match(/Passw[oö]rt|passwords?\b/g) || []).length;
    assert.ok(asked <= 1, `${p.file}: ${asked} mentions of the password`);
  }
  for (const f of ['index.html', 'en/index.html']) assert.equal((by[f].match(/<summary>(Brauchen Sie meine Passwörter\?|Do you need my passwords\?)<\/summary>/g) || []).length, 1, f);
  assert.ok(by['index.html'].includes('So können wir <em class="accent">zusammenarbeiten</em>') && by['en/index.html'].includes('How we can work <em class="accent">together</em>'));
  assert.ok(by['index.html'].includes('Ich spiele den ganzen Kauf durch, bevor Ihr Launch live geht.') && by['en/index.html'].includes('I test your launch like a buyer before it goes live.'));
  for (const f of ['index.html', 'launch-technik/index.html', 'e-mails-landen-im-spam/index.html', 'activecampaign-einrichten/index.html', 'ki-antwortentwuerfe/index.html', 'website-one-pager/index.html']) assert.ok(by[f].includes('Kostenloses Erstgespräch, 30 Minuten.'), f);
});

test('5) 6) in the browser: a click on a picture, a card, the steps or a small figure does nothing, the arrow stays, the mascots jump', async () => {
  const srv = await startServer({ root });
  const br = await chromium.launch();
  try {
    for (const [url, width] of [['/', 1440], ['/', 390], ['/ki-antwortentwuerfe/', 1440]]) {
      const page = await br.newPage({ viewport: { width, height: 864 } });
      await page.goto(srv.url + url, { waitUntil: 'load' });
      await page.waitForTimeout(1200);
      for (const sel of url === '/' ? ['.h9__photo', '.entry__cases', '.voice', '.steps', '.rely', '.acc'] : ['.kidemo__grid']) {
        const el = page.locator(sel).first();
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        await el.click({ position: { x: 5, y: 5 }, force: sel === '.acc' }); // .acc lets every click through
        const r = await el.evaluate((e) => {
          const bad = [e, ...e.querySelectorAll('*')].filter((x) => !x.closest('a, button, [data-poke], .mascot-spot'));
          return { pointer: bad.filter((x) => getComputedStyle(x).cursor === 'pointer').length, role: bad.filter((x) => x.matches('[role="button"], [tabindex]')).length, own: e.matches('[data-tap], .is-flash') };
        });
        assert.deepEqual(r, { pointer: 0, role: 0, own: false }, `${url} @${width} ${sel}`);
      }
      const kept = await page.evaluate(() => ({ tap: document.querySelectorAll('[data-tap]').length, paused: Object.keys(sessionStorage).filter((k) => k.startsWith('demo-paused')) }));
      assert.deepEqual(kept, { tap: 0, paused: [] }, `${url} @${width}`);
      if (url === '/' && width === 1440) {
        // The mascots keep their jump (Iva: «пусть прыгают»).
        const m = page.locator('.entry__mascot').first();
        await m.scrollIntoViewIfNeeded();
        await page.waitForTimeout(600);
        await m.click();
        const jumps = await page.waitForFunction(() => document.querySelector('.entry__mascot svg[data-jumping]') || document.querySelector('.entry__mascot svg')?.getAnimations({ subtree: true }).length > 0, null, { timeout: 2000 }).then(() => true, () => false);
        assert.ok(jumps, 'the mascot answers the click');
      }
      await page.close();
    }
  } finally { await br.close(); await srv.close(); }
});
