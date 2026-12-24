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

test('1) Launch-Setup: «ab 2.000 €» and what it covers, never «nach Erstgespräch»; the FAQ explains the price once', () => {
  for (const [f, price, sub, faq] of [
    ['index.html', 'ab 2.000 €', 'E-Mails von der Bestätigung bis zur letzten Erinnerung', null],
    ['launch-technik/index.html', 'ab 2.000 €', 'Raten, mehrere Preise, ein Webinar oder der Umzug von einem anderen Programm kommen dazu.', 'Ab 2.000 € für einen Kurs mit einer Anmeldeseite und einem Preis. Raten, mehrere Preise oder ein Webinar kommen dazu. Den genauen Preis bekommen Sie nach dem kostenlosen Erstgespräch schriftlich.'],
    ['en/index.html', 'from €2,000', 'Emails from the confirmation to the last reminder', null],
    ['en/course-launch-tech/index.html', 'from €2,000', 'Instalments, several prices, a webinar or a move from another tool are extra.', 'From €2,000 for one course with one sign-up page and one price. Instalments, several prices or a webinar are extra. You get the exact price in writing after the free intro call.'],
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
  assert.ok(by['index.html'].includes('Ihre Passwörter brauche ich nicht.') && by['en/index.html'].includes("I don't need your passwords."));
  assert.ok(by['index.html'].includes('Kostenloses Erstgespräch, 30 Minuten.</h3>') && by['index.html'].includes('<p class="contact__free">Das Erstgespräch dauert 30 Minuten und ist kostenlos.</p>'));
  for (const f of ['launch-technik/index.html', 'e-mails-landen-im-spam/index.html', 'activecampaign-einrichten/index.html', 'ki-antwortentwuerfe/index.html', 'website-one-pager/index.html']) assert.ok(by[f].includes('Kostenloses Erstgespräch, 30 Minuten</h3>'), f);
});

test('5) 6) in the browser: a click on a picture, a card, the steps or a small figure does nothing, the arrow stays, the mascots jump', async () => {
  const srv = await startServer({ root });
  const br = await chromium.launch();
  try {
    for (const [url, width] of [['/', 1440], ['/', 390], ['/ki-antwortentwuerfe/', 1440]]) {
      const page = await br.newPage({ viewport: { width, height: 864 } });
      await page.goto(srv.url + url, { waitUntil: 'load' });
      await page.waitForTimeout(1200);
      for (const sel of url === '/' ? ['.h9__photo', '.sv__list', '.vor__ticket', '.voice__photo', '.steps', '.rely', '.facts', '.acc'] : ['.kidemo__grid']) {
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
        const m = page.locator('.film--setup .mascot-spot').first();
        await m.scrollIntoViewIfNeeded();
        await page.waitForTimeout(600);
        await m.click();
        const jumps = await page.waitForFunction(() => document.querySelector('.film--setup svg[data-jumping]') || document.querySelector('.film--setup .mascot-spot svg')?.getAnimations({ subtree: true }).length > 0, null, { timeout: 2000 }).then(() => true, () => false);
        assert.ok(jumps, 'the mascot answers the click');
      }
      await page.close();
    }
  } finally { await br.close(); await srv.close(); }
});
