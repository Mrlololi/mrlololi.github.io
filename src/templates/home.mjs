// v9 «Einfach» (Iva 16.12.2026 after Claudia's feedback): a simple home page with two entries. v10.2 (Iva 24.12.2026): the
// same page again after v10.1 had grown to twice its length; new are the first screen, the prices, one narrow strip for
// courses on site, the quotes beside a larger photo, three facts under «Kurz über mich» and shorter answers. At most 800
// visible words (tests/v10-2.test.mjs). The page before: src/_alt/v10-1/.
import { esc, quoted, accent, fill, headline, extLink, holiday, hoursText, telHref } from './util.mjs';
import { mascotScene } from './mascots.mjs';
import { caseLogo } from './references.mjs';
import { contact } from './sections.mjs';
import { preview } from './previews.mjs';
import { flowFilm, signupFilm } from './flow.mjs';
import { icon } from '../../assets/js/kit/icons.mjs';

// Small figures (Iva 16.12.2026): a few hand-placed details from our own icons, never a pattern, no clicks, static.
// EDGES: beside the content on wide screens only (home.css). Per section [icon, side, x, y, size, turn]: x in % of the
// free margin from the window's edge, y in % of the section. None beside the menu bar or the big photo.
const EDGES = {
  hero: [['mail', 'l', 34, 38, 32, -8], ['key', 'l', 66, 76, 32, 12]],
  services: [['form', 'l', 62, 14, 32, 6], ['tag', 'l', 18, 39, 24, -10], ['receipt', 'l', 70, 66, 32, -6], ['unlock', 'l', 30, 90, 32, 8], ['card', 'r', 48, 26, 32, -9], ['mail-star', 'r', 20, 55, 40, 7], ['calendar', 'r', 72, 82, 32, 5]],
  references: [['calendar', 'l', 24, 24, 32, -7], ['mail', 'l', 68, 62, 32, 9], ['tag', 'r', 60, 36, 32, 8], ['blocks', 'r', 26, 80, 32, -5]],
  about: [['card', 'l', 58, 30, 32, 8], ['unlock', 'l', 22, 74, 24, -8], ['form', 'r', 30, 22, 32, -5], ['key', 'r', 66, 68, 32, -12]],
  process: [['receipt', 'l', 30, 34, 32, 6], ['tag', 'l', 70, 80, 24, -8], ['mail', 'r', 56, 56, 32, 8]],
  projects: [['calendar', 'l', 64, 50, 32, 6], ['card', 'r', 26, 34, 32, -8], ['unlock', 'r', 70, 78, 24, 8]],
  faq: [['key', 'l', 26, 46, 32, 10], ['form', 'r', 62, 66, 32, -6]],
  contact: [['mail', 'l', 60, 16, 32, -8], ['blocks', 'l', 22, 44, 32, 5], ['tag', 'l', 66, 74, 24, 9], ['receipt', 'r', 30, 22, 32, 7], ['unlock', 'r', 68, 50, 32, -7], ['card', 'r', 24, 84, 32, 8]],
};
const edge = (list) => `<span class="rim" aria-hidden="true">${list.map(([id, side, x, y, size, turn]) => icon(id, { size, tone: null }).replace('class="i ', `style="--x:${x / 100};--y:${y}%;--turn:${turn}deg" class="rim__fig rim__fig--${side} i `)).join('')}</span>`;
const withEdges = (html) => html.replace(/<section class="([^"]*)"[^>]*>/g, (tag, cls) => { const key = /id="([^"]+)"/.exec(tag)?.[1] ?? (/\bh9\b/.test(cls) ? 'hero' : ''); return EDGES[key] ? `${tag}\n${edge(EDGES[key])}` : tag; });
// Inside the content: one to three figures of a section, beside a heading, a line or in the free corner of a card
// («id:tone» where the icon's own tone is the section's colour).
const accents = (ids, cls = '') => `<span class="acc${cls && ` ${cls}`}" aria-hidden="true">${ids.map((x) => { const [id, tone] = x.split(':'); return icon(id, { size: 32, tone }); }).join('')}</span>`;

// The big photo: 4:5 beside the text, 5:4 on top on phones (the face large in both). It is the LCP picture.
const set = (name, sizes, ext) => sizes.map((w) => `/assets/img/${name}-${w}.${ext} ${w}w`).join(', ');
const WIDE = '(min-width: 1440px) 36rem, 42vw';
const heroPhoto = (alt) => `<picture>
${['avif', 'webp'].map((x) => `<source media="(min-width: 800px)" type="image/${x}" srcset="${set('hero-iva', [560, 1080], x)}" sizes="${WIDE}">
<source type="image/${x}" srcset="${set('hero-iva-m', [400, 800], x)}" sizes="calc(100vw - 2rem)">`).join('\n')}
<source media="(min-width: 800px)" srcset="${set('hero-iva', [560, 1080], 'jpg')}" sizes="${WIDE}">
<img src="/assets/img/hero-iva-m-400.jpg" srcset="${set('hero-iva-m', [400, 800], 'jpg')}" sizes="calc(100vw - 2rem)" width="800" height="640" fetchpriority="high" decoding="async" alt="${esc(alt)}">
</picture>`;

function hero(t) {
  const h = t.v9.hero;
  return `<section class="hero h9 bg-hero" aria-labelledby="hero-title">
<div class="wrap h9__grid">
<div class="h9__photo">
${heroPhoto(h.photoAlt)}
</div>
<div class="h9__text">
<h1 id="hero-title">${headline(h.h1).replace(' | ', ' <br>')}</h1>
<p class="lead">${esc(h.lead)}</p>
<div class="hero__ctas h9__ctas">
<a class="btn btn--primary" href="#contact">${esc(h.primary)}</a>
<a class="text-link" href="#services">${esc(t.hero.secondary)}</a>
</div>
<p class="hero__proof">${esc(t.hero.trust)}</p>
</div>
</div>
</section>`;
}

// One offer: name, price, one sentence, «Anfragen» (opens the form with the package chosen) and one small link.
const packages = (t) => Object.fromEntries(t.pricing.groups.flatMap((g) => g.items).map((x) => [x.id, x]));
const servicePage = (t, key) => t.services.pages.find((x) => x.key === key);
function offer(t, it, { line, price = it.price, credit = '', link }) {
  return `<div class="offer" id="pkg-${it.id}">
<h4 class="offer__name">${esc(it.name)}</h4>
<p class="offer__price">${esc(price)}</p>
<p class="offer__line">${esc(line).replace(/E-Mails/g, '<span class="nowrap">E-Mails</span>')}</p>${credit ? `
<p class="offer__credit">${esc(credit)}</p>` : ''}
<div class="offer__actions">
<a class="btn btn--sm btn--primary" href="${esc(`${t.paths.home}?paket=${it.id}#contact`)}">${esc(t.pricing.cta)}<span class="sr-only">: ${esc(it.name)}</span></a>
${link[0] ? `<a class="text-link offer__more" href="${esc(link[0])}">${esc(link[1])}</a>\n` : ''}</div>
</div>`;
}

// v10.2: one narrow strip for courses on site. Left a course ticket (a picture, nothing to click), then one sentence, the
// price and the way to the sample booking.
function local(t) {
  const v = t.v9.entries.local;
  const k = t.v10.local.ticket;
  return `<div class="vor card" id="vor-ort">
<p class="vor__ticket" role="img" aria-label="${esc(`${k.tag}: ${k.course}, ${k.date}, ${k.left}`)}"><span class="vor__course">${esc(k.course)}</span><span>${esc(k.date)}</span><span class="vor__left">${esc(k.left)}</span><span class="vor__tag">${esc(k.tag)}</span></p>
<div class="vor__text"><h3 class="vor__title">${esc(v.h3)}</h3>
<p>${esc(v.line)}</p></div>
<p class="vor__price offer__price">${esc(packages(t).kurse.price)}</p>
<div class="vor__actions"><a class="btn btn--sm btn--primary" href="${esc(servicePage(t, 'kurse').path)}#svc-example">${esc(v.button)}</a>
<a class="text-link offer__more" href="${esc(servicePage(t, 'website').path)}">${esc(v.more)}</a></div>
</div>`;
}

function entries(t, config) {
  const v = t.v9.entries;
  const it = packages(t);
  const page = (key) => { const p = servicePage(t, key); return [p.path, p.moreLabel ?? `${t.services.ui.more} ${p.short}`]; };
  const head = (title, scene, member) => `<div class="entry__head"><h3 class="entry__title">${esc(title)}</h3>${mascotScene(scene, [member], 'entry__mascot')}</div>`;
  return `<section class="section services bg-pink edge" id="services" aria-labelledby="services-title">
<div class="wrap">
<div class="section__head">
<h2 id="services-title" data-enter="lines">${accent(v.h2)}</h2>
${accents(['card', 'unlock', 'mail-star'])}
</div>
<div class="entries" id="pricing">
<article class="entry entry--fix card">
${head(v.fix.title, 'entry-fix', [1, 'idle'])}
<ul class="entry__cases" role="list">${v.fix.cases.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
${signupFilm(t)}
${offer(t, it.quick, { line: v.fix.line, price: v.fix.price, link: page('spam') })}
</article>
<article class="entry entry--launch card">
${head(v.launch.title, 'entry-launch', [2, 'joy'])}
${flowFilm(t)}
<div class="entry__offers">
${offer(t, it.check, { line: t.s6.pricing.cards.check.line, credit: v.launch.credit, link: [config.check_report_url, t.s4.starter.checkReport] })}
${offer(t, it.launch, { line: v.launch.line, link: page('launch') })}
</div>
</article>
</div>
${local(t)}
<p class="entries__else">${esc(t.s6.cta.text)} <a class="text-link" href="#contact">${esc(t.v9.talk)}</a></p>
<p class="fine entries__fine">${esc(v.fine)}</p>
</div>
</section>`;
}

// v10.2: the photo (96 px) on the left, the quote beside it over the whole width, under it the name and «Zum Projekt», the
// client's logo small in the bottom right corner. Both cards have the same height and the same lines (subgrid).
function proof(t, config) {
  const v = t.v9.proof;
  const r = t.refs;
  // Iva 17.12.2026: on the English page the quote stands in English (the approved translation).
  const said = (q) => (q.translation ? { text: q.translation, lang: t.lang, source: `${q.source} (${v.translated})` } : q);
  const face = (n) => `<picture class="voice__photo"><source type="image/avif" srcset="/assets/img/${n}-96.avif 1x, /assets/img/${n}-192.avif 2x"><source type="image/webp" srcset="/assets/img/${n}-96.webp 1x, /assets/img/${n}-192.webp 2x"><img src="/assets/img/${n}-96.jpg" srcset="/assets/img/${n}-192.jpg 2x" width="96" height="96" loading="lazy" decoding="async" alt=""></picture>`;
  // The logo leads to the client's own website (Iva 17.12.2026), «Zum Projekt» to the case on this site.
  const card = ({ key, url, logo, photo, quote, page, name }) => {
    const q = said(quote);
    return `<li class="voice voice--${key} card">
<figure class="quote voice__in">
${face(photo)}
<blockquote${q.lang !== t.lang ? ` lang="${q.lang}"` : ''}><p>${esc(quoted(q.text, q.lang))}</p></blockquote>
<figcaption class="voice__foot"><span class="voice__name">${esc(q.source).replace(/FRY-CPC GmbH/, '<span class="nowrap">$&</span>')}</span>
<a class="text-link voice__more" href="${esc(servicePage(t, page).path)}">${esc(v.more)}<span class="sr-only">: ${esc(name)}</span></a></figcaption>
</figure>
${extLink(url, logo, t, { cls: 'voice__logo' })}
</li>`;
  };
  return `<section class="section refs bg-pist edge" id="references" aria-labelledby="refs-title">
<div class="wrap">
<div class="section__head">
<h2 id="refs-title" data-enter="lines">${accent(v.h2)}</h2>
</div>
<ul class="voices" role="list" data-enter="stagger">
${card({ key: 'claudia', url: config.case2_url, logo: caseLogo('claudia-logo', 135, 48, r.case2.logoAlt), photo: 'claudia-photo', quote: r.case2.homeQuote, page: 'launch', name: 'Claudia Witticke' })}
${card({ key: 'alex', url: config.case1_url, logo: caseLogo('alexandra-logo', 107, 60, r.case1.logoAlt), photo: 'alexandra-photo', quote: r.case1.quote, page: 'website', name: 'Alexandra Fry' })}
</ul>
</div>
</section>`;
}

// «Worauf Sie sich verlassen können»: a calm list, no buttons. v10.2: three large facts under the text.
const RELY_ICONS = ['person', 'offer', 'speech'];
function about(t) {
  const v = t.v9.about;
  const sizes = '21rem';
  const rely = `<div class="a9__rely"><h3 class="rely__title">${esc(v.relyLabel)}</h3>
<ul class="rely" role="list">${v.rely.map((x, i) => `<li>${icon(RELY_ICONS[i], { size: 24 })}<span>${esc(x)}</span></li>`).join('')}</ul></div>`;
  return `<section class="section about bg-peach edge" id="about" aria-labelledby="about-title">
<div class="wrap a9">
<div class="a9__photo" data-enter><picture>
${['avif', 'webp'].map((x) => `<source media="(max-width: 799.98px)" type="image/${x}" srcset="${set('about-m', [400, 640], x)}" sizes="calc(100vw - 2rem)">
<source type="image/${x}" srcset="${set('about', [340, 680], x)}" sizes="${sizes}">`).join('\n')}
<source media="(max-width: 799.98px)" srcset="${set('about-m', [400, 640], 'jpg')}" sizes="calc(100vw - 2rem)">
<img src="/assets/img/about-340.jpg" srcset="${set('about', [340, 680], 'jpg')}" sizes="${sizes}" width="340" height="425" loading="lazy" decoding="async" alt="${esc(v.photoAlt)}">
</picture><p class="a9__place">${esc(v.place)}</p></div>
<div class="a9__text">
<div class="a9__head">
<h2 id="about-title" data-enter="lines">${accent(v.h2)}</h2>
${accents(['receipt', 'tag'])}
</div>
<p>${esc(v.text)}</p>
<ul class="facts" role="list">${v.facts.map(([a, b]) => `<li><strong class="facts__a">${esc(a)}</strong> <span>${esc(b)}</span></li>`).join('')}</ul>
</div>
${rely}
</div>
</section>`;
}

const STEP_ICONS = ['calendar', 'price-offer', 'key'];
function steps(t) {
  return `<section class="section process bg-blue edge" id="process" aria-labelledby="process-title">
<div class="wrap">
<div class="section__head">
<h2 id="process-title" data-enter="lines">${accent(t.v9.process.h2)}</h2>
</div>
<div class="steps-wrap demo" data-demo="process">
<span class="steps__line" aria-hidden="true"><span></span></span>
<ol class="steps" role="list">
${t.v9.process.steps.map(([title, text], i) => `<li class="step">
<span class="step__n" aria-hidden="true">${i + 1}</span>
<div class="step__card card">
${icon(STEP_ICONS[i], { size: 40, inline: true }).replace('class="i ', 'class="step__icon i ')}
<h3 class="step__title">${esc(title)}</h3>
<p>${esc(text)}</p>
</div>
</li>`).join('\n')}
</ol>
</div>
</div>
</section>`;
}

function tryIt(t, config) {
  const p = t.v9.tryIt;
  const tile = (it) => `<li><a class="tile card" href="${esc(it.external ? `${config.projects_url}${it.path}` : it.href)}"${it.external ? ' target="_blank" rel="noopener"' : ''}>
${preview(it)}
<span class="tile__text"><span class="tile__name">${esc(it.name)}</span><span class="tile__line">${esc(it.text)}</span>${it.external ? `<span class="sr-only"> ${esc(t.ui.newTab)}</span>` : ''}</span>
</a></li>`;
  return `<section class="section projects bg-lav edge" id="projects" aria-labelledby="projects-title">
<div class="wrap">
<div class="section__head">
<h2 id="projects-title" data-enter="lines">${accent(p.h2)}</h2>
${accents(['tap', 'sliders'])}
</div>
<ul class="tiles" role="list" data-enter="stagger">
${p.items.map(tile).join('\n')}
</ul>
</div>
</section>`;
}

// The questions as plain text for the structured data (the same words as on the page).
export const homeFaq = (t, config) => t.v9.faq.map(([q, a]) => [q, fill(a, { hours: t.contact.phone.hours, phone: config.phone })]);
function faq(t, config) {
  // One soft card, one column (Iva 17.12.2026), the first question open, at the end the way to ask. From 1100 px the
  // way to ask is a small card beside the questions instead (Iva 17.12.2026, v9.3).
  const hours = hoursText(t, config);
  const phone = `<a class="tel__n" href="${telHref(config)}">${esc(config.phone)}</a>`;
  const item = ([question, a], n) => `<details class="faq__item" id="faq-${n + 1}"${n === 0 ? ' open' : ''}>
<summary>${esc(question)}</summary>
<div class="faq__a"><p>${fill(esc(a), { hours, phone })}</p></div>
</details>`;
  const [q, link] = t.s4.faq.ask;
  const face = (a, b, size) => {
    const pic = (x) => `srcset="/assets/img/avatar-${a}.${x} 1x, /assets/img/avatar-${b}.${x} 2x"`;
    return `<picture><source type="image/avif" ${pic('avif')}><source type="image/webp" ${pic('webp')}><img src="/assets/img/avatar-${a}.jpg" srcset="/assets/img/avatar-${b}.jpg 2x" width="${size}" height="${size}" loading="lazy" decoding="async" alt=""></picture>`;
  };
  return `<section class="section faq bg-paper edge" id="faq" aria-labelledby="faq-title">
<div class="wrap faq__wrap">
<div class="faq__head">
<h2 id="faq-title" data-enter="lines">${accent(t.faq.h2)}</h2>
</div>
<div class="faqs faq9">
<div class="faqs__card">
${t.v9.faq.map(item).join('\n')}
<a class="faq9__ask" href="#contact">${face(44, 88, 44)}<span>${esc(q)} <span class="text-link">${esc(link)}</span></span></a>
</div>
</div>
<div class="faq9__card card">
${face(88, 128, 72)}
<p class="faq9__q">${esc(q)}</p>
<p>${esc(t.s4.faq.askLine)}${holiday(config, t.lang)}</p>
<a class="btn btn--primary" href="#contact">${esc(t.v9.talk)}</a>
</div>
</div>
</section>`;
}

export function home(t, config) {
  return withEdges([
    hero(t),
    entries(t, config),
    proof(t, config),
    about(t),
    steps(t),
    tryIt(t, config),
    faq(t, config),
    contact(t, config).replace(/<h2 class="contact__title"[\s\S]*?<\/h2>/, (h2) => `<div class="contact9__head">${h2}\n${accents(['mail-star'])}</div>`),
    `<a class="float-cta btn btn--primary btn--sm" href="#contact" data-float-cta hidden>${esc(t.hero.floatCta || t.hero.primary)}</a>`,
  ].join('\n'));
}
