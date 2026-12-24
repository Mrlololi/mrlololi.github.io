// Stage 2 (21.10.2026): accents, demos and trust blocks. Markup and copy only;
// behaviour (motion, keyboard, no JS, mobile) is checked in src/qa/demos.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { pages } from '../src/build.mjs';
import config from '../src/config.json' with { type: 'json' };
import { accent } from '../src/templates/util.mjs';

const all = pages(config, { buildDate: new Date('2026-10-21T12:00:00Z') });
const de = all.find((p) => p.file === 'index.html').html;
const en = all.find((p) => p.file === 'en/index.html').html;
const count = (html, re) => (html.match(re) || []).length;
// Page text without the inlined stylesheet and scripts.
const body = (html) => html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<script[\s\S]*?<\/script>/g, '');

test('accent: *x* becomes an italic serif em, everything escaped', () => {
  assert.equal(accent('Häufige *Fragen*'), 'Häufige <em class="accent">Fragen</em>');
  assert.equal(accent('a <b> *c & d*'), 'a &lt;b&gt; <em class="accent">c &amp; d</em>');
  assert.equal(accent('no accent'), 'no accent');
});

test('headings carry exactly one accent each', () => {
  assert.match(de, /<h1 id="hero-title">Sie geben Kurse\. <br>Ich mache die <em class="accent">Technik\.<\/em><\/h1>/);
  for (const id of ['services-title', 'line-title', 'local-title', 'refs-title', 'about-title', 'process-title', 'faq-title', 'contact-title']) {
    for (const html of [de, en]) {
      const h = html.match(new RegExp(`<h2[^>]*id="${id}"[^>]*>([\\s\\S]*?)</h2>`))[1];
      assert.equal(count(h, /<em class="accent">/g), 1, id);
    }
  }
  // 23.12.2026: the two pages with their own first and last heading keep the rule too.
  for (const p of all.filter((x) => /<body class="page-service">/.test(x.html))) {
    for (const h of [p.html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1], p.html.match(/<h2[^>]*id="svc-contact-title"[^>]*>([\s\S]*?)<\/h2>/)[1]]) assert.equal(count(h, /<em class="accent">/g), 1, `${p.file}: ${h}`);
  }
  assert.match(de, /Wobei brauchen Sie <em class="accent">Hilfe\?<\/em>/);
  assert.match(de, /Erzählen Sie mir, was <em class="accent">ansteht\.<\/em>/);
  for (const html of [de, en]) assert.ok(!/\*[^*\s<][^*<]*\*/.test(body(html)), 'no raw asterisks left');
});

test('EB Garamond italic: one self-hosted weight (500), preloaded, used by headings and quotes alike', () => {
  // v9.4 (Iva 17.12.2026): the quotes had their own 400 file, found too late for font-display: optional, so first visits saw Georgia.
  assert.ok(existsSync(new URL('../assets/fonts/eb-garamond-italic-500.woff2', import.meta.url)));
  assert.equal(count(de, /<link rel="preload"[^>]*as="font"/g), 3);
  assert.match(de, /<link rel="preload" href="\/assets\/fonts\/eb-garamond-italic-500\.woff2"/);
  for (const html of [de, en]) {
    assert.ok(!html.includes('eb-garamond-italic-400'), 'no second weight');
    const rules = html.match(/[^{}]+\{[^{}]*font-family:\s*var\(--font-accent\)[^{}]*\}/g) || [];
    assert.ok(rules.length >= 4, `${rules.length} rules`);
    for (const r of rules) assert.match(r, /font-weight:\s*500/, r.trim().slice(0, 80));
  }
});

test('hero: proof line under the buttons', () => {
  // Stage 6f: «Online-Marketing seit 2023».
  assert.match(de, /<p class="hero__proof">Aus Graz, remote im DACH-Raum · Online-Marketing seit 2023 · Gewerbe in Österreich<\/p>/);
  assert.match(en, /<p class="hero__proof">From Graz, working remotely · Online marketing since 2023 · Registered business in Austria<\/p>/);
});

test('no case study with invented numbers: config.case_study stays empty and nothing of it is on the pages', () => {
  assert.equal(config.case_study, null);
  for (const p of all) assert.ok(!p.html.includes('class="study"'), p.file);
});

test('final touches (21.10.2026): hello@ address everywhere, image files exist', () => {
  for (const p of all) assert.ok(!p.html.includes('ivikosha@gmail.com'), p.file);
  const imp = all.find((p) => p.file === 'impressum/index.html').html;
  const dsg = all.find((p) => p.file === 'datenschutz/index.html').html;
  assert.match(imp, /hello@mrlololi\.com/);
  assert.match(dsg, /hello@mrlololi\.com/);
  for (const f of ['about-340', 'about-680', 'avatar-44', 'avatar-88']) {
    for (const ext of ['avif', 'webp', 'jpg']) assert.ok(existsSync(new URL(`../assets/img/${f}.${ext}`, import.meta.url)), `${f}.${ext}`);
  }
});
