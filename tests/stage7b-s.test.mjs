// Stage 7b-S «Sichtbarkeit» (docs/PROMPT_Stage7b_S_Sichtbarkeit_2026-11-13.md): one identity, clean
// Webprojekte URLs, form sources, referral and estimate lines, IndexNow, client names. The rendered-HTML
// check of the Webprojekte pages (JS on, DE and EN locale) is tests/stage7b-s-browser.test.mjs.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import config from '../src/config.json' with { type: 'json' };
import de from '../src/content/de.mjs';
import en from '../src/content/en.mjs';
import { pages } from '../src/build.mjs';
import { sitemap, robots, llmsTxt } from '../src/templates/seo.mjs';
import { payload } from '../src/tools/indexnow.mjs';

const built = pages(config, { articles: [] });
const by = Object.fromEntries(built.map((p) => [p.file, p.html]));
const WP = new URL('../../../webprojekte/site/', import.meta.url);
const wp = (p) => readFileSync(new URL(p, WP), 'utf8');
const ld = (h) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => { const j = JSON.parse(m[1]); return j['@graph'] || [j]; });
const ID_DE = 'Iva Tsatskrialashvili (er/ihm), online als mrlololi, ist selbstständiger Techniker für Marketing-Automation in Graz. Er richtet für alle, die Kurse geben, Anmeldung, Zahlung und E-Mails ein und testet alles, bevor die Kundschaft kommt.'; // 23.12.2026

test('1. Webprojekte sitemap: five clean URLs, no «?» in any <loc> of either sitemap', () => {
  const x = wp('sitemap.xml');
  const locs = [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, ['https://mrlololi.com/Webprojekte/', 'https://mrlololi.com/Webprojekte/geoapp/', 'https://mrlololi.com/Webprojekte/language-starter/', 'https://mrlololi.com/Webprojekte/language-starter/trainer/', 'https://mrlololi.com/Webprojekte/ki-kundenservice/']);
  assert.ok(![...x.matchAll(/href="([^"]+)"/g)].some((m) => m[1].includes('?')), 'no alternate to a parameter URL');
  assert.ok(![...sitemap(config).matchAll(/<loc>([^<]+)<\/loc>/g)].some((m) => m[1].includes('?')));
});

test('1. Webprojekte: no JavaScript sets canonical, title, description, og:url or hreflang', () => {
  for (const f of ['assets/js/landing.js', 'geoapp/js/app.js', 'language-starter/js/app.js', 'index.html', 'language-starter/trainer/index.html', '404.html']) {
    // Code only: tags and comments out (a comment may name what the code must not do).
    const s = wp(f).replace(/<link [^>]*>|<meta [^>]*>/g, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
    assert.ok(!/document\.title\s*=|link\[rel="canonical"\]|meta\[name="description"\]|og:url|setAttribute\('hreflang'/.test(s), f);
  }
  // Without ?lang and without a stored choice the hub and the trainer stay German.
  for (const f of ['index.html', 'language-starter/trainer/index.html']) assert.match(wp(f), /if \(lang !== 'de' && lang !== 'en'\) lang = 'de';/, f);
});

test('2. one Person node: same @id on both sites, gender, pronouns, alternateName, description in the page language', () => {
  const pde = ld(by['index.html']).find((n) => n['@type'] === 'Person');
  const pen = ld(by['en/index.html']).find((n) => n['@type'] === 'Person');
  const pwp = ld(wp('index.html')).find((n) => n['@type'] === 'Person');
  for (const p of [pde, pen, pwp]) {
    assert.equal(p['@id'], 'https://mrlololi.com/#iva');
    assert.equal(p.gender, 'Male');
    assert.equal(p.alternateName, 'mrlololi');
    assert.equal(p.image, 'https://mrlololi.com/assets/img/about-680.jpg');
    assert.deepEqual(p.knowsAbout, pde.knowsAbout);
    assert.deepEqual(p.sameAs, [config.linkedin, config.malt, config.github, config.instagram]);
  }
  assert.equal(pde.pronouns, 'er/ihm'); assert.equal(pde.jobTitle, 'Techniker für Marketing-Automation'); assert.equal(pde.description, ID_DE);
  assert.equal(pen.pronouns, 'he/him'); assert.equal(pen.jobTitle, 'Marketing Automation Technician'); assert.equal(pen.description, en.identity);
  assert.deepEqual({ ...pwp }, { ...pde }, 'the Webprojekte node equals the German one');
  for (const h of Object.values(by)) assert.ok(!/"@type":"(AggregateRating|Review)"/.test(h));
});

test('3. identity line in every footer, home title and description (23.12.2026: for all courses), Impressum owner line', () => {
  for (const [f, h] of Object.entries(by)) {
    const lang = h.match(/<html lang="([a-z]+)"/)[1];
    assert.ok(h.includes(`<p class="site-footer__who">${lang === 'en' ? en.identity : de.identity}</p>`), f);
  }
  assert.equal(de.identity, ID_DE);
  assert.match(by['index.html'], /<title>Technik für Kurs-Launches und Kursbuchung \| Iva Tsatskrialashvili<\/title>/);
  assert.match(by['en/index.html'], /<title>Tech for course launches and booking \| Iva Tsatskrialashvili<\/title>/);
  assert.ok(de.meta.description.endsWith('Iva Tsatskrialashvili, Graz.') && de.meta.description.length <= 160, de.meta.description.length);
  assert.ok(en.meta.description.endsWith('Iva Tsatskrialashvili, Graz.') && en.meta.description.length <= 160);
  assert.match(by['impressum/index.html'], /<\/address>\n<p class="doc__owner">Inhaber: Iva Tsatskrialashvili \(er\/ihm\)<\/p>/);
  // Iva 25.12.2026: the English page has the same line and no «advertising agency» in its description.
  assert.match(by['en/legal-notice/index.html'], /\+43 677 634 614 04<\/a><\/address>\n<p class="doc__owner">Owner: Iva Tsatskrialashvili \(he\/him\)<\/p>/);
  assert.match(by['en/legal-notice/index.html'], /<meta name="description" content="[^"]*marketing automation technician in Graz\.">/);
  // «Werbeagentur» only on the Impressum page (trade-law lines and its meta description, see the report).
  const where = Object.entries(by).filter(([, h]) => h.includes('Werbeagentur')).map(([f]) => f);
  assert.deepEqual(where, ['impressum/index.html']);
  // rel="me" on Iva's own profiles.
  assert.ok(by['index.html'].includes(`href="${config.linkedin}" target="_blank" rel="me noopener"`));
});

test('4. form sources in the new order (DE and EN), the letter option still preselected by ?quelle=brief…', () => {
  assert.deepEqual(de.s4.contact.form.gefundenOptions, ['Google-Suche', 'KI-Assistent (ChatGPT, Perplexity, Gemini)', 'LinkedIn', 'Malt', 'Empfehlung', 'Instagram', 'Brief per Post', 'Google Maps', 'Sonstiges']);
  assert.deepEqual(en.s4.contact.form.gefundenOptions, ['Google search', 'AI assistant (ChatGPT, Perplexity, Gemini)', 'LinkedIn', 'Malt', 'Referral', 'Instagram', 'Letter by post', 'Google Maps', 'Other']);
  assert.ok(by['index.html'].includes('<option data-letter>Brief per Post</option>'));
  assert.ok(by['index.html'].includes("if(q.indexOf('brief')===0){var o=[].find.call(f.elements.gefunden.options,function(x){return x.hasAttribute('data-letter')});if(o)o.selected=true;}"));
});

test('5. the crediting rule under Launch-Generalprobe (not on home since v10.3, 25.12.2026), ongoing support on request (Stage P)', () => {
  const plain = (f) => by[f].replace(/<[^>]+>/g, '');
  for (const f of ['launch-technik/index.html', 'activecampaign-einrichten/index.html']) assert.ok(plain(f).includes('Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.'), f);
  for (const f of ['en/course-launch-tech/index.html', 'en/activecampaign-setup/index.html']) assert.match(plain(f), /I credit the amount if you book the fixes or a [Ll]aunch setup with me before the launch, up to the price of the new order\./, f);
  for (const [f, h] of Object.entries(by)) assert.ok(!/Auf Empfehlung einer Kundin|If a client referred you/.test(h), `${f}: no second rule for referrals`);
  assert.equal(de.pricing.hourly, 'Begleitung nach dem Projekt auf Anfrage.');
  assert.ok(de.services.pages.find((p) => p.key === 'activecampaign').faq.some(([, a]) => a.includes('Nach dem Projekt biete ich laufende Pflege und Anpassungen auf Anfrage an.')));
});

test('6. IndexNow: key in config, key file at both roots, a server-to-server payload; robots.txt blocks no AI or search bot', () => {
  const k = config.indexnow_key;
  assert.match(k, /^[0-9a-f]{32}$/);
  assert.equal(readFileSync(new URL(`../${k}.txt`, import.meta.url), 'utf8'), k);
  assert.ok(existsSync(new URL(`${k}.txt`, WP)) && wp(`${k}.txt`).trim() === k);
  assert.deepEqual(payload(['https://mrlololi.com/']), { host: 'mrlololi.com', key: k, keyLocation: `https://mrlololi.com/${k}.txt`, urlList: ['https://mrlololi.com/'] });
  assert.throws(() => payload(['https://example.com/']));
  const r = robots(config);
  assert.ok(r.includes('Disallow: /_icons/'), 'robots.txt disallows /_icons/');
  for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended']) {
    assert.ok(r.includes(`User-agent: ${bot}\nAllow: /`), bot);
  }
  assert.match(r, /User-agent: \*\nAllow: \//);
  const llms = llmsTxt(config);
  // 24.12.2026 (v10.1, Iva 23.12.): every amount is an «ab» price and Quick-Fix has none; until now this line asked for «290 € fix».
  assert.ok(llms.includes('Launch-Setup (ab 2.000 €)') && llms.includes('Launch-Generalprobe (ab 490 €)') && llms.includes('Quick-Fix (Preis auf Anfrage)') && !llms.includes('€ fix'));
  assert.ok(llms.includes('/musterbericht/technik-check/') && llms.includes('/launch-technik/#launch-tag')); // v10.1: Quick-Fix has its own place now, was /#services
  for (const forbidden of ['Brevo', 'MailerLite', 'Help Scout', 'IONOS', 'Strato', '12 Prüfpunkte', 'tel:', '+43']) {
    assert.ok(!llms.includes(forbidden), `llms.txt must not contain ${forbidden}`);
  }
});

test('7. internal links: home footer links all five service pages; home body links launch; spam is linked from the footer and the launch page (v10.3, 25.12.2026)', () => {
  const body = (h) => h.slice(h.indexOf('<main'), h.indexOf('</main>'));
  assert.ok(body(by['index.html']).includes('href="/launch-technik/"'));
  assert.ok(by['index.html'].includes('href="/e-mails-landen-im-spam/"') && body(by['launch-technik/index.html']).includes('href="/e-mails-landen-im-spam/"'));
  for (const p of de.services.pages) assert.ok(by['index.html'].includes(`href="${p.path}"`), p.path);
  for (const p of en.services.pages) assert.ok(by['en/index.html'].includes(`href="${p.path}"`), p.path);
});

// Section 8, UPDATE 25.11.2026: Claudia Witticke approved her named reference (docs/PROMPT_Referenz_Claudia_live_2026-11-25.md).
test('8. clients: case2 named Claudia Witticke (no «seit April», no «laufend»); case1 with its site link', () => {
  for (const [f, h] of Object.entries(by)) {
    for (const w of ['seit April', 'since April', 'Laufende Zusammenarbeit', 'Ongoing work', 'Name nicht genannt', 'name not disclosed']) assert.ok(!h.toLowerCase().includes(w.toLowerCase()), `${f}: ${w}`);
  }
  assert.ok(by['launch-technik/index.html'].includes('<h3>Launch-Technik für die Online-Nähkurse von Claudia Witticke</h3>'));
  assert.ok(by['en/course-launch-tech/index.html'].includes("<h3>Launch tech for Claudia Witticke&#39;s online sewing courses</h3>") || by['en/course-launch-tech/index.html'].includes("<h3>Launch tech for Claudia Witticke's online sewing courses</h3>"));
  assert.ok(by['launch-technik/index.html'].includes('Zusammenarbeit 2026.') && by['en/course-launch-tech/index.html'].includes('Collaboration in 2026.'));
  assert.ok(by['index.html'].includes('zuerst für Onlineshops, 2026 auch für die Online-Kursanbieterin Claudia Witticke.'));
  assert.ok(by['en/index.html'].includes('first for online shops, in 2026 also for the online course creator Claudia Witticke.'));
  assert.ok(by['website-one-pager/index.html'].includes('<h3>Website für eine Executive-Coachin in Bern</h3>'));
  assert.ok(!Object.values(by).some((h) => h.includes('<h3>undefined</h3>')), 'every case title is there');
  assert.equal(config.case2_url, 'https://claudiawitticke.com/');
  assert.equal(de.refs.study.title, 'Fallbeispiel: Online-Kursanbieterin');
});
