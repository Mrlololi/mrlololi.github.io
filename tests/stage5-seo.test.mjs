// Stage 5 (28.10.2026): SEO. Entity (Person #iva), five service pages in DE and EN, the Ratgeber
// template (unpublished while config.ratgeber_live is false), sitemap and robots.
import { INDEXABLE } from './pages-manifest.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, build, sitemap } from '../src/build.mjs';
import { robots } from '../src/templates/seo.mjs';
import { parseArticle } from '../src/ratgeber.mjs';
import { checkSeo } from '../src/qa/seo.mjs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://mrlololi.com';
const all = pages(config);
const byFile = Object.fromEntries(all.map((p) => [p.file, p.html]));
const fileOf = (p) => `${p.slice(1)}index.html`;
const SERVICES = [...de.services.pages, ...en.services.pages].map((s) => ({ ...s, file: fileOf(s.path), t: de.services.pages.includes(s) ? de : en }));
const PATHS = {
  de: ['/launch-technik/', '/e-mails-landen-im-spam/', '/activecampaign-einrichten/', '/ki-antwortentwuerfe/', '/kursanmeldung/', '/website-one-pager/'],
  en: ['/en/course-launch-tech/', '/en/emails-going-to-spam/', '/en/activecampaign-setup/', '/en/ai-reply-drafts/', '/en/course-booking/', '/en/one-page-website/'],
};
const tag = (h, re) => (h.match(re) || [])[1];
const titleOf = (h) => tag(h, /<title>([^<]*)<\/title>/);
const descOf = (h) => tag(h, /<meta name="description" content="([^"]*)">/);
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const ld = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => JSON.parse(m[1])['@graph']);
const items = (t) => Object.fromEntries(t.pricing.groups.flatMap((g) => g.items).map((it) => [it.id, it]));

const SAMPLE = parseArticle(`---
title: Beispielartikel nur für Tests
description: Platzhalter, wird nie veröffentlicht.
slug: beispiel
datePublished: 2026-11-02
dateModified: 2026-11-05
package: spam
---
Einleitung mit Platzhaltertext.

## Erster Abschnitt

Platzhalter für den ersten Abschnitt mit **fettem** Wort und einem [Link](/launch-technik/).

## Zweiter Abschnitt

- Punkt eins
- Punkt zwei
`);

/* ---------- 1. Entity: Iva as a Person node on every page ---------- */
test('every page carries #business and #iva, identical on all pages', () => {
  let first;
  const byLang = {};
  for (const { file, html } of all) {
    const graph = ld(html);
    const biz = graph.find((n) => n['@id'] === `${SITE}/#business`);
    const iva = graph.find((n) => n['@id'] === `${SITE}/#iva`);
    assert.ok(biz && iva, `${file}: #business or #iva missing`);
    assert.equal(biz['@type'], 'ProfessionalService');
    assert.deepEqual(biz.founder, { '@id': `${SITE}/#iva` });
    // Stage 7b-S: #iva speaks the page language (pronouns, job title, description); identical within a language.
    const lang = html.match(/<html lang="([a-z]+)"/)[1];
    first ??= { biz, iva };
    byLang[lang] ??= iva;
    // Iva 25.12.2026: the picture is in the language of the page, everything else is the same everywhere.
    assert.equal(biz.image, `${SITE}/og-image-${lang}.png`, `${file}: picture of #business`);
    assert.deepEqual({ ...biz, image: 0 }, { ...first.biz, image: 0 }, `${file}: #business differs`);
    assert.deepEqual(iva, byLang[lang], `${file}: #iva differs within ${lang}`);
    assert.deepEqual({ ...iva, pronouns: 0, jobTitle: 0, description: 0 }, { ...first.iva, pronouns: 0, jobTitle: 0, description: 0 }, `${file}: #iva differs beyond its language`);
  }
  const iva = first.iva;
  assert.equal(iva['@type'], 'Person');
  assert.equal(iva.name, 'Iva Tsatskrialashvili');
  assert.equal(iva.jobTitle, 'Techniker für Marketing-Automation'); // Stage 7b-S (German pages; EN: Marketing Automation Technician)
  assert.deepEqual(iva.knowsAbout, ['ActiveCampaign', 'Zapier', 'Make', 'Leadpages', 'Stripe', 'E-Mail-Zustellbarkeit', 'Marketing-Automation']);
  assert.deepEqual(iva.address, { '@type': 'PostalAddress', addressLocality: 'Graz', addressCountry: 'AT' });
  assert.equal(iva.image, `${SITE}/assets/img/about-680.jpg`); // Stage 6g 1a: unchanged
  assert.ok(existsSync(path.join(root, 'assets/img/about-680.jpg')));
  assert.equal(iva.url, `${SITE}/`);
  assert.deepEqual(iva.sameAs, [config.linkedin, config.malt, 'https://github.com/Mrlololi', 'https://www.instagram.com/mrlololi/']);
});

test('Über mich starts with the full name and pronouns', () => {
  assert.match(de.about.paragraphs[0], /^Ich bin Iva Tsatskrialashvili \(er\/ihm\) und lebe in Graz\. Ich habe Informationstechnologie/);
  // Iva 29.10.2026: «Austria» stays in the English sentence.
  assert.match(en.about.paragraphs[0], /^I'm Iva Tsatskrialashvili \(he\/him\) and I live in Graz, Austria\. I studied information technology/);
  // Stage 7b: paragraphs never get an entrance (design system 5.2); the heading and the photo do.
  assert.match(byFile['index.html'], /<p>Ich bin Iva Tsatskrialashvili \(er\/ihm\) und lebe in Graz\./);
  assert.match(byFile['en/index.html'], /<p>I&#39;m Iva Tsatskrialashvili \(he\/him\)|<p>I'm Iva Tsatskrialashvili \(he\/him\)/);
});

/* ---------- 2. Twelve service pages (ten since Stage 5, the course booking since 23.12.2026) ---------- */
test('the twelve service pages exist at the brief\'s URLs', () => {
  assert.deepEqual(de.services.pages.map((s) => s.path), PATHS.de);
  assert.deepEqual(en.services.pages.map((s) => s.path), PATHS.en);
  for (const p of [...PATHS.de, ...PATHS.en]) assert.ok(byFile[fileOf(p)], p);
});

test('service pages: title of at most 60 characters', () => {
  const long = SERVICES.map((s) => [s.path, unesc(titleOf(byFile[s.file])).length]).filter(([, n]) => n > 60);
  assert.deepEqual(long, []);
});

test('service pages: unique title («Focus phrase | mrlololi») and description (<= 155), one H1 with the focus phrase', () => {
  const titles = new Set();
  const descs = new Set();
  for (const s of SERVICES) {
    const h = byFile[s.file];
    const title = unesc(titleOf(h));
    const desc = unesc(descOf(h));
    assert.ok(desc.length <= 155 && desc.length >= 70, `${s.path}: description ${desc.length} chars`);
    assert.ok(title === `${s.h1} | mrlololi` || (title === s.h1 && `${s.h1} | mrlololi`.length > 60) || (s.title && title === s.title && title.endsWith(' | mrlololi')), `${s.path}: title pattern`);
    titles.add(title);
    descs.add(desc);
    assert.equal((h.match(/<h1[\s>]/g) || []).length, 1, `${s.path}: one h1`);
    // The heading may carry protected and thin spaces, the words are the same.
    assert.equal(unesc(tag(h, /<h1[^>]*>([\s\S]*?)<\/h1>/).replace(/<[^>]+>/g, '')).replace(/[\s\u00a0\u2009]+/g, ' '), s.h1);
  }
  assert.equal(titles.size, SERVICES.length);
  assert.equal(descs.size, SERVICES.length);
  assert.equal(de.services.pages.find((s) => s.key === 'launch').h1, 'Launch-Technik für Online-Kurse');
  assert.equal(de.services.pages.find((s) => s.key === 'spam').h1, 'E-Mails landen im Spam? SPF, DKIM und DMARC einrichten');
  assert.equal(de.services.pages.find((s) => s.key === 'spam').title, 'E-Mails landen im Spam? SPF, DKIM, DMARC | mrlololi'); // Iva 25.12.2026
  assert.equal(de.services.pages.find((s) => s.key === 'activecampaign').h1, 'ActiveCampaign einrichten und betreuen');
  assert.equal(de.services.pages.find((s) => s.key === 'ki').h1, 'KI-Antwortentwürfe für Ihren Kundenservice');
  assert.equal(de.services.pages.find((s) => s.key === 'website').h1, 'Ihre kleine Website mit Buchungsknopf'); // 23.12.2026
  assert.equal(de.services.pages.find((s) => s.key === 'kurse').h1, 'Kursanmeldung online: Platz wählen, zahlen, fertig');
});

test('canonical and reciprocal hreflang pairs, checked over a real build output', async () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), 'mrl-seo-'));
  try {
    await build({ outDir: dir, probe: false, quiet: true });
    const r = await checkSeo(dir, SITE);
    assert.deepEqual(r.problems, []);
    assert.equal(r.indexable, INDEXABLE, 'tests/pages-manifest.mjs');
    assert.ok(!existsSync(path.join(dir, 'ratgeber')), 'no /ratgeber/ in the output while the flag is false');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('service pages: Service JSON-LD with provider, area and EUR offer; BreadcrumbList', () => {
  for (const s of SERVICES) {
    const graph = ld(byFile[s.file]);
    const svc = graph.find((n) => n['@type'] === 'Service');
    assert.ok(svc, `${s.path}: Service missing`);
    assert.deepEqual(svc.provider, { '@id': `${SITE}/#business` });
    assert.deepEqual(svc.areaServed.map((a) => a.name), ['AT', 'DE', 'CH']);
    assert.equal(svc.url, SITE + s.path);
    const offers = [].concat(svc.offers);
    const pk = items(s.t);
    assert.equal(offers.length, s.packages.length);
    offers.forEach((o, i) => {
      const it = pk[s.packages[i]];
      assert.equal(o['@type'], 'Offer');
      if (/\d/.test(it.price)) {
        assert.equal(o.priceCurrency, 'EUR');
        const n = Number(it.price.replace(/[^\d]/g, ''));
        if (/^(ab|from) /.test(it.price)) assert.equal(o.priceSpecification.minPrice, n, `${s.path} minPrice`);
        else assert.equal(o.price ?? o.priceSpecification.price, n, `${s.path} price`);
      } else {
        assert.equal(o.description, it.price, `${s.path} offer description`);
      }
    });
    const crumbs = graph.find((n) => n['@type'] === 'BreadcrumbList');
    assert.deepEqual(crumbs.itemListElement.map((c) => c.position), [1, 2, 3]);
    assert.equal(crumbs.itemListElement[0].item, SITE + s.t.paths.home);
    assert.equal(crumbs.itemListElement[1].item, `${SITE}${s.t.paths.home}#services`);
    assert.equal(crumbs.itemListElement[2].item, SITE + s.path);
    const faq = graph.find((n) => n['@type'] === 'FAQPage');
    assert.ok(faq && faq.mainEntity.length === s.faq.length, `${s.path}: FAQPage matches visible FAQ`);
    assert.ok(!/AggregateRating|"Review"/.test(byFile[s.file]), 'no rating or review markup');
  }
});

test('service pages: visible breadcrumb «Startseite › Leistungen › …»', () => {
  for (const s of SERVICES) {
    const h = byFile[s.file];
    const nav = tag(h, /(<nav class="crumbs"[\s\S]*?<\/nav>)/);
    assert.ok(nav, s.path);
    const text = nav.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const [home, services] = s.t.lang === 'de' ? ['Startseite', 'Leistungen'] : ['Home', 'Services'];
    assert.equal(unesc(text), `${home} › ${services} › ${s.short}`);
    assert.match(nav, new RegExp(`href="${s.t.paths.home}#services"`));
    assert.match(nav, /aria-current="page"/);
  }
});

test('prices on the service pages match pricing.groups and never introduce unknown euro amounts', () => {
  const HOME_CARDS = new Set(['quick', 'check', 'launch', 'kurse', 'website']);
  for (const s of SERVICES) {
    const h = byFile[s.file];
    const home = byFile[fileOf(s.t.paths.home)];
    const pk = items(s.t);
    const homePrices = [...home.matchAll(/<p class="(?:vor__price )?sv__price">([\s\S]*?)<\/p>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
    for (const id of s.packages) {
      const price = pk[id].price;
      if (!/\d/.test(price)) { assert.ok(h.includes(`<span class="svc-price__word">${pk[id].priceShort ?? price}</span>`), `${s.path}: ${price}`); continue; }
      if (HOME_CARDS.has(id)) assert.ok(homePrices.some((p) => p === price || p.startsWith(`${price} `)), `home shows ${price}`);
      assert.ok(h.includes(`<span class="svc-price__value">${price}</span>`), `${s.path} shows ${price}`);
    }
    // No other euro amount than the ones on the home page.
    const homeAmounts = new Set(home.replace(/<[^>]+>/g, ' ').match(/€\s?\d+(?:[.,]\d+)*|\d+(?:[.,]\d+)*\s?€/g));
    // Stage 6: the calculator's example result (KI page) is a saving, not a price.
    // 23.12.2026: the booking demo sells an invented course (its price is guarded by the Wortfilter: 89 €, only there).
    const main = h.slice(h.indexOf('<main'), h.indexOf('</main>')).replace(/<script[\s\S]*?<\/script>/g, '').replace(/<form class="calc[\s\S]*?<\/form>/, '').replace(/<div class="kd card"[\s\S]*?<p class="kd__note">/, '').replace(/<[^>]+>/g, ' ');
    for (const a of main.match(/€\s?\d+(?:[.,]\d+)*|\d+(?:[.,]\d+)*\s?€/g) || []) assert.ok(homeAmounts.has(a), `${s.path}: ${a} not on the home page`);
  }
});

// Stage 6f: «Anfragen» leads to the form with the package preselected; the page closes with the compact form.
// R2 (December release): the package buttons go to the page's own form, the package preselected.
test('service pages: «Anfragen» to <page>?paket=<id>#svc-form, the compact form at the end', () => {
  for (const s of SERVICES) {
    const it = items(s.t)[s.packages[0]];
    const href = `${s.path}?paket=${it.id}#svc-form`;
    assert.ok(byFile[s.file].includes(`href="${href}"`), s.path);
    assert.ok(byFile[s.file].includes('<form class="contact__form contact__form--compact" id="contact-form"'), s.path);
    assert.ok(!byFile[s.file].includes('href="mailto:hello@mrlololi.com?subject=Anfrage%3A'), s.path);
  }
});

// Stage 7a: the footer three are on every page now; the page body itself stays without mascots.
test('service pages: no mascots in the page body', () => {
  for (const s of SERVICES) {
    const h = byFile[s.file];
    const main = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
    assert.ok(!/class="[^"]*\b(mascot|mscene|footer-mascots|trio)/.test(main), `${s.path}: mascot markup`);
    assert.match(h, /<div class="site-footer__brand">[\s\S]*?<span class="footer-mascots" data-say="footer"/, `${s.path}: footer three`);
    assert.ok(!h.includes('mascot-art.js') && !h.includes('/mascots.js'), `${s.path}: mascot module`);
  }
});

test('service pages: structure (problem, what I do, steps, example, 3 to 6 FAQ, related, contact); the course booking opens with its demo and answers 8 questions', () => {
  for (const s of SERVICES) {
    const h = byFile[s.file];
    const L = s.t.services.ui;
    // 23.12.2026: /kursanmeldung/ shows the demo in place of the problem, right after the headline.
    const demo = s.key === 'kurse';
    const at = [demo ? 'id="svc-example"' : `>${L.problem}</h2>`, `>${L.does}</h2>`, `>${L.steps}</h2>`, `>${L.faq}</h2>`, `>${L.related}</h2>`].map((x) => h.indexOf(x));
    assert.ok(at.every((x, i) => x > 0 && (!i || x > at[i - 1])), `${s.path}: sections in order ${at}`);
    assert.equal(h.includes(`>${L.problem}</h2>`), !demo, `${s.path}: ${L.problem}`);
    assert.equal((h.match(/<li class="svc-step\b/g) || []).length, 4, `${s.path}: 4 steps`);
    const faq = (h.match(/<details class="svc-faq__item"/g) || []).length;
    if (demo) assert.equal(faq, 8, `${s.path}: ${faq} FAQ items`);
    else assert.ok(faq >= 3 && faq <= 6, `${s.path}: ${faq} FAQ items`); // v9: questions moved over from home
    assert.equal(s.related.length, 2);
    for (const k of s.related) {
      const target = s.t.services.pages.find((p) => p.key === k);
      assert.ok(target && k !== s.key);
      assert.ok(h.includes(`href="${target.path}"`), `${s.path} -> ${target.path}`);
    }
    assert.match(h, /<section class="[^"]*" id="svc-contact"/);
  }
  const by = (t, k) => byFile[fileOf(t.services.pages.find((p) => p.key === k).path)];
  assert.ok(by(de, 'website').includes('alexandrafry.ch'));
  assert.ok(by(en, 'website').includes('alexandrafry.ch'));
  assert.ok(by(de, 'launch').includes(de.refs.case2.text));
  assert.ok(by(en, 'launch').includes(en.refs.case2.text));
  assert.match(by(de, 'spam'), /<svg class="svc-spam"[^>]*role="img"/);
  // Stage 6: the one KI demo and the calculator live on the KI page, not on the home page.
  assert.match(by(de, 'ki'), /<section class="kidemo card demo" id="ki-demo"/);
  assert.match(by(en, 'ki'), /<section class="kidemo card demo" id="ki-demo"/);
  assert.ok(!byFile['index.html'].includes('id="ki-demo"'));
  // The portfolio demo link appears only when the URL answered 200 at build time.
  assert.ok(!by(de, 'ki').includes(config.ki_portfolio_url));
  const live = pages(config, { live: { kiPortfolio: true } });
  assert.ok(live.find((p) => p.file === 'ki-antwortentwuerfe/index.html').html.includes(`href="${config.ki_portfolio_url}"`));
  // Iva 29.10.2026: the anonymous launch reference also on the ActiveCampaign pages.
  for (const t of [de, en]) assert.ok(by(t, 'activecampaign').includes(`<h3>${t.refs.case2.title}</h3>`), `${t.lang} activecampaign example`);
  // Iva 29.10.2026: «Kurz erklärt» right after «Das Problem» on the spam pages, wording from Iva.
  // Stage 7b / v8 Phase 2: section heads carry data-enter="lines", problem + does share Band 1 (svc-row).
  const explain = (h) => tag(h, /<h2 id="svc-problem"[^>]*data-enter="lines">[\s\S]*?(<aside class="svc-explain"[\s\S]*?<\/aside>)\n<\/div>\n<\/div>/);
  const deBox = explain(by(de, 'spam'));
  assert.ok(deBox, 'DE box right after the problem');
  assert.ok(deBox.includes('>Kurz erklärt</h3>'));
  assert.ok(deBox.includes('SPF legt fest, welche Server im Namen Ihrer Domain senden dürfen. DKIM signiert jede Mail, damit der Empfänger sieht, dass sie unterwegs nicht verändert wurde. DMARC sagt dem Empfänger, was mit Mails passieren soll, die die Prüfung nicht bestehen, und schickt Ihnen Berichte. Seit 2024 verlangen Gmail und Yahoo von Absendern mit vielen Mails alle drei Einträge, seit 2025 auch Microsoft für Outlook und Hotmail.'));
  const enBox = explain(by(en, 'spam'));
  assert.ok(enBox && enBox.includes('>In short</h3>') && /Since 2024 Gmail and Yahoo/.test(enBox) && /since 2025 Microsoft/.test(enBox));
  for (const k of ['activecampaign', 'ki', 'website']) assert.ok(!by(de, k).includes('<aside class="svc-explain"'), k);
  // v10.1: /launch-technik/ has the facts about Launch-Setup, and the launch day as a section of its own.
  assert.match(by(de, 'launch'), /<h3 id="svc-explain">Gut zu wissen zum Launch-Setup<\/h3>\n<ul class="svc-facts__list" role="list"><li class="svc-fact"><strong>Enthalten:<\/strong>/);
  assert.match(by(en, 'launch'), /<h3 id="svc-explain">Good to know about Launch setup<\/h3>/);
  for (const t of [de, en]) for (const [k, x] of t.v10.day.steps) assert.ok(by(t, 'launch').includes(`<h3 class="day__name">${k}</h3>`), `${t.lang}: ${x}`);
  // ActiveCampaign page names the three countries once.
  const ac = by(de, 'activecampaign').replace(/<[^>]+>/g, ' ');
  assert.equal((ac.match(/Österreich, Deutschland und der Schweiz/g) || []).length, 1);
});

test('service pages: own OG image, canonical, hreflang and x-default (DE)', () => {
  for (const s of SERVICES) {
    const h = byFile[s.file];
    const other = (s.t === de ? en : de).services.pages.find((p) => p.key === s.key);
    const [dePath, enPath] = s.t === de ? [s.path, other.path] : [other.path, s.path];
    assert.ok(h.includes(`<link rel="canonical" href="${SITE}${s.path}">`));
    assert.ok(h.includes(`<link rel="alternate" hreflang="de" href="${SITE}${dePath}">`));
    assert.ok(h.includes(`<link rel="alternate" hreflang="en" href="${SITE}${enPath}">`));
    assert.ok(h.includes(`<link rel="alternate" hreflang="x-default" href="${SITE}${dePath}">`));
    const og = tag(h, /<meta property="og:image" content="([^"]+)">/);
    assert.equal(og, `${SITE}/assets/og/${s.t.lang}-${s.key}.png`);
    assert.ok(existsSync(path.join(root, og.replace(SITE, ''))), `${og} missing (run node src/tools/og.mjs)`);
  }
});

/* ---------- Home page links ---------- */
test('home: Launch-Setup, course booking and small website lead to their page; the home title stays', () => {
  for (const t of [de, en]) {
    const h = byFile[fileOf(t.paths.home)];
    const page = (key) => t.services.pages.find((x) => x.key === key).path;
    // v10.2 (Iva 24.12.2026): the launch in its card, the two for courses on site in the strip under the cards.
    const L = t.v9.entries.local;
    const strip = h.slice(h.indexOf('id="vor-ort"'), h.indexOf('class="entries__else"'));
    assert.ok(h.slice(h.indexOf('id="pkg-launch"'), h.indexOf('id="pkg-check"')).includes(`<a class="text-link" href="${page('launch')}">`), t.lang);
    assert.ok(strip.includes(`<a class="btn btn--sm btn--primary" href="${page('kurse')}#svc-example">${L.button}</a>`) && strip.includes(`<a class="text-link" href="${page('website')}">${L.more}</a>`), t.lang);
    assert.equal(unesc(titleOf(h)), t.meta.title, 'home title stays');
    assert.ok(t.meta.title.length <= 65, `${t.meta.title.length}`);
  }
  assert.deepEqual(Object.keys(de.services.byPackage).sort(), ['check', 'ki', 'klein', 'kurse', 'launch', 'quick', 'support', 'website']);
});

test('footer: a «Leistungen» column with every service page on every page', () => {
  for (const { file, html } of all) {
    const t = html.includes('<html lang="en"') ? en : de;
    const col = tag(html, /(<nav class="site-footer__services"[\s\S]*?<\/nav>)/);
    assert.ok(col, file);
    assert.ok(col.includes(`>${t.services.ui.services}<`), file);
    for (const p of t.services.pages) assert.ok(col.includes(`href="${p.path}"`), `${file}: ${p.path}`);
  }
});

/* ---------- 3. Ratgeber ---------- */
test('Ratgeber: absent from output, sitemap and navigation while ratgeber_live is false', () => {
  assert.equal(config.ratgeber_live, false);
  const off = pages(config, { articles: [SAMPLE] });
  assert.ok(!off.some((p) => p.file.startsWith('ratgeber/')));
  assert.ok(!off.some((p) => p.html.includes('href="/ratgeber/')));
  assert.ok(!sitemap(config, [SAMPLE]).includes('/ratgeber/'));
});

test('Ratgeber template (flag on, sample article only in this test): index, article, BlogPosting', () => {
  const cfg = { ...config, ratgeber_live: true };
  const on = pages(cfg, { articles: [SAMPLE] });
  const index = on.find((p) => p.file === 'ratgeber/index.html').html;
  const art = on.find((p) => p.file === 'ratgeber/beispiel/index.html').html;
  assert.match(index, /<html lang="de"/);
  assert.ok(index.includes('href="/ratgeber/beispiel/"'));
  for (const h of [index, art]) {
    assert.ok(!/<link rel="alternate" hreflang/.test(h), 'DE only, no EN alternates');
    assert.equal((h.match(/<h1[\s>]/g) || []).length, 1);
  }
  assert.match(art, /<h1[^>]*>Beispielartikel nur für Tests<\/h1>/);
  assert.match(art, /<time datetime="2026-11-02">02\.11\.2026<\/time>/);
  assert.match(art, /von <a href="\/#about">Iva Tsatskrialashvili<\/a>/);
  assert.match(art, /1 Min\. Lesezeit/);
  assert.match(art, /<nav class="toc"[\s\S]*href="#erster-abschnitt"[\s\S]*href="#zweiter-abschnitt"/);
  assert.match(art, /<h2 id="erster-abschnitt">Erster Abschnitt<\/h2>/);
  assert.match(art, /<strong>fettem<\/strong>/);
  assert.match(art, /class="ratgeber-cta"[\s\S]*href="\/e-mails-landen-im-spam\/"/);
  assert.match(art, />Weiterlesen</);
  const post = ld(art).find((n) => n['@type'] === 'BlogPosting');
  assert.deepEqual(post.author, { '@id': `${SITE}/#iva` });
  assert.equal(post.datePublished, '2026-11-02');
  assert.equal(post.dateModified, '2026-11-05');
  assert.ok(on.some((p) => p.html.includes('href="/ratgeber/"')), 'linked once live');
  const xml = sitemap(cfg, [SAMPLE]);
  assert.ok(xml.includes(`<loc>${SITE}/ratgeber/</loc>`));
  assert.ok(xml.includes(`<loc>${SITE}/ratgeber/beispiel/</loc>`));
});

test('Ratgeber: no articles are written yet', async () => {
  const { loadArticles } = await import('../src/ratgeber.mjs');
  assert.deepEqual(loadArticles(), []);
});

/* ---------- 4. Sitemap and robots ---------- */
test('sitemap contains exactly the live pages, with lastmod from page_dates', () => {
  const xml = sitemap(config);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
  const live = all
    .filter((p) => !p.html.includes('<meta name="robots" content="noindex">'))
    .map((p) => tag(p.html, /<link rel="canonical" href="([^"]+)">/))
    .sort();
  assert.deepEqual(locs, live);
  assert.equal(locs.length, INDEXABLE); // tests/pages-manifest.mjs
  // 23.12.2026: every service page changed (new audience, no start dates, new crediting rule), the course booking is new.
  for (const k of ['ki', 'activecampaign']) assert.equal(config.page_dates[k], '2026-12-23', k);
  assert.equal(config.page_dates.launch, '2026-12-31'); // second half after handover
  for (const k of ['website', 'kurse']) assert.equal(config.page_dates[k], '2027-01-01', k); // FAQ: the quote says how long a fault is fixed for free (Iva)
  assert.equal(config.page_dates.spam, '2026-12-25'); // new title of the German page (Iva)
  assert.match(xml, new RegExp(`<loc>${SITE}/en/course-launch-tech/</loc>\\s*<lastmod>2026-12-31</lastmod>\\s*<xhtml:link rel="alternate" hreflang="de" href="${SITE}/launch-technik/"/>`));
});

test('robots.txt names the Webprojekte sitemap only when it answered 200', () => {
  assert.ok(!robots(config).includes('Webprojekte'));
  assert.match(robots(config, { webprojekteSitemap: true }), /^Sitemap: https:\/\/mrlololi\.com\/Webprojekte\/sitemap\.xml$/m);
});

// Found 23.12.2026: a build without network drops the sitemap line and, less visibly, «Alle 20 Beispiele» on the KI pages.
test('the committed pages come from one build with network: robots.txt and both KI pages agree on what Webprojekte answered', () => {
  const read = (f) => readFileSync(path.join(root, f), 'utf8');
  const online = read('robots.txt').includes('Webprojekte/sitemap.xml');
  for (const f of ['ki-antwortentwuerfe/index.html', 'en/ai-reply-drafts/index.html']) assert.equal(read(f).includes(`<p class="kidemo__all"><a class="ext" href="${config.ki_portfolio_url}"`), online, `${f}: run npm run build with network`);
});

/* ---------- 5. Internal links and small fixes ---------- */
test('404 links to every service page', () => {
  const h = byFile['404.html'];
  for (const p of [...de.services.pages, ...en.services.pages]) assert.ok(h.includes(`href="${p.path}"`), p.path);
});

test('every page: exactly one H1, heading levels never skip, every img has alt', () => {
  for (const { file, html } of all) {
    const main = html.replace(/<template[\s\S]*?<\/template>/g, '');
    const levels = [...main.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    assert.equal(levels.filter((l) => l === 1).length, 1, `${file}: one h1`);
    assert.equal(levels[0], 1, `${file}: starts with h1`);
    for (let i = 1; i < levels.length; i++) assert.ok(levels[i] <= levels[i - 1] + 1, `${file}: h${levels[i - 1]} -> h${levels[i]}`);
    for (const img of main.match(/<img\b[^>]*>/g) || []) assert.match(img, /\balt="[^"]*"/, `${file}: ${img.slice(0, 80)}`);
  }
});

test('«Leistungen» in the header of subpages goes to /#services', () => {
  for (const s of SERVICES) {
    const header = tag(byFile[s.file], /(<header[\s\S]*?<\/header>)/);
    assert.ok(header.replace(/<svg class="i [\s\S]*?<\/svg>/g, "").includes(`<a href="${s.t.paths.home}#services">${s.t.nav[0].label}</a>`), s.path);
  }
  assert.match(byFile["impressum/index.html"], /<a href="\/#services">(<svg class="i [\s\S]*?<\/svg>)?Leistungen<\/a>/);
});

/* ---------- Rules ---------- */
test('service copy: no long dashes, no emoji, no «Partner», «Sie» in German', () => {
  const EMOJI = /(?![©®™])\p{Extended_Pictographic}/u;
  for (const s of SERVICES) {
    const text = byFile[s.file].replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
    assert.ok(!/[–—]/.test(text), `${s.path}: long dash`);
    assert.ok(!EMOJI.test(text), `${s.path}: emoji`);
    assert.ok(!/\bPartner\b/.test(text), `${s.path}: «Partner»`);
    const prose = text.replace(/<section class="kidemo[\s\S]*?<\/section>/, '').replace(/<[^>]+>/g, ' ');
    if (s.t === de) assert.ok(!/\b(du|dich|dein|deine|dir)\b/.test(prose), `${s.path}: du-Form`);
  }
});
