// v9 «Einfach» (Iva 16.12.2026 after Claudia's feedback): a simple home page. v10.3 (Iva 25.12.2026) is the middle between
// v10.1 (too long) and v10.2 (too close to the page before): the services in the order of a launch as in v10.1, in two groups,
// but each card short and with the small moving picture of v9; «So arbeite ich», «Und KI?», questions in two columns; no
// «Zum Ausprobieren». 900 to 1,050 visible words (tests/v10-3.test.mjs). The pages before: src/_alt/v10-1/ and v10-2/.
import { esc, prose, quoted, accent, fill, headline, extLink, holiday, hoursText, telHref } from './util.mjs';
import { caseLogo } from './references.mjs';
import { contact } from './sections.mjs';
import { loopFilm, gapFilm } from './flow.mjs';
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

const packages = (t) => Object.fromEntries(t.pricing.groups.flatMap((g) => g.items).map((x) => [x.id, x]));
const servicePage = (t, key) => t.services.pages.find((x) => x.key === key);

// Courses on site (v10.5, Iva 25.12.2026): the question, the name of the service, what the customer gets, the price, then the
// example ticket (a picture, nothing to click) and the buttons. The example comes after the price, so nobody thinks that Iva
// sells pottery classes.
function local(t) {
  const v = t.v9.entries.local;
  const k = t.v10.local.ticket;
  return `<div class="vor card" id="vor-ort">
<div class="vor__text"><p class="vor__time">${esc(v.time)}</p>
<h3 class="vor__title">${esc(v.h3)}</h3>
<p class="vor__line">${esc(v.line)}</p></div>
<p class="vor__price sv__price">${esc(packages(t).kurse.price)}</p>
<figure class="vor__demo"><p class="vor__ticket" role="img" aria-label="${esc(k.label)}"><span class="vor__date"><b>${esc(k.day)}</b>${esc(k.month)}</span><span class="vor__mid"><span class="vor__course">${esc(k.course)}</span><span>${esc(k.when)}</span></span><span class="vor__left">${esc(k.left)}</span></p>
<figcaption>${esc(k.caption)}</figcaption></figure>
<div class="vor__actions"><a class="btn btn--sm btn--primary" href="${esc(servicePage(t, 'kurse').path)}#svc-example">${esc(v.button)}</a>
<a class="text-link" href="${esc(servicePage(t, 'website').path)}">${esc(v.more)}</a></div>
</div>`;
}

// One launch service: the small film, when, name, one line, price, four points, one button (opens the form with the package
// chosen) and one link.
function card(t, id, film, link) {
  const c = t.v9.entries[id];
  const it = packages(t)[id];
  return `<li class="sv sv--${id} card" id="pkg-${id}">
${film}
<div class="sv__head"><p class="sv__time">${esc(c.time)}</p>
<h3 class="sv__name">${esc(it.name)}</h3>
<p class="sv__line2">${esc(c.line)}</p></div>
<p class="sv__price">${esc(c.price ?? it.price)}</p>
<ul class="sv__list" role="list">${c.does.map((x) => `<li>${prose(x)}</li>`).join('')}</ul>
<div class="sv__actions"><a class="btn btn--primary" href="${esc(`${t.paths.home}?paket=${id}#contact`)}">${esc(c.button)}</a>
${link}</div>
</li>`;
}

// Two groups (Iva 24.12.2026, picture 3; confirmed 25.12.): before the launch two cards close together, the help
// during the launch stands apart. v10.5: the section is light paper, every card has its own full colour (home.css). Where «Zum Ausprobieren» was, old links (#projects) land here.
function services(t, config) {
  const v = t.v9.entries;
  const more = (id, href) => (!href ? '' : `<a class="text-link" href="${esc(href)}">${esc(v[id].more)}</a>`);
  const group = (key, cards) => `<div class="svs__group svs__group--${key}">
<p class="svs__label" id="svs-${key}">${esc(v.groups[key])}</p>
<ul class="svs__list" role="list" aria-labelledby="svs-${key}">
${cards.join('\n')}
</ul>
</div>`;
  return `<section class="section services bg-paper edge" id="services" aria-labelledby="services-title">
<div class="wrap" id="projects">
<div class="section__head">
<h2 id="services-title" data-enter="lines">${accent(v.h2)}</h2>
${accents(['card', 'unlock', 'mail-star'])}
</div>
<div class="svs" id="pricing">
${group('before', [
    card(t, 'launch', loopFilm(t, 'setup', v.launch.film), more('launch', servicePage(t, 'launch').path)),
    card(t, 'check', loopFilm(t, 'test', v.check.film), more('check', config.check_report_url)),
  ])}
${group('during', [
    card(t, 'quick', gapFilm(t, v.quick.film), `<a class="text-link" href="${telHref(config)}">${esc(v.quick.more)} <span class="tel__n">${esc(config.phone)}</span></a>`),
  ])}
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

// «So arbeite ich»: a calm list, no buttons. Under the text three large facts (v10.2), under everything one card «Und KI?»
// (v10.3, Iva 25.12.2026).
const WORK_ICONS = ['price-offer', 'mail', 'offer'];
function about(t) {
  const v = t.v9.about;
  const sizes = '21rem';
  const work = `<div class="a9__rely"><h3 class="rely__title">${esc(v.workLabel)}</h3>
<ul class="rely" role="list">${v.work.map((x, i) => `<li>${icon(WORK_ICONS[i], { size: 24 })}<span>${esc(x)}</span></li>`).join('')}</ul></div>`;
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
${work}
<div class="kib card" id="ki"><h3 class="kib__title">${accent(v.ki.h3)}</h3>
<div class="kib__text"><p>${esc(v.ki.text)}</p>
<p><a class="text-link" href="${esc(servicePage(t, 'ki').path)}">${esc(v.ki.link)}</a></p></div></div>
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

// The questions as plain text for the structured data (the same words as on the page).
export const homeFaq = (t, config) => t.v9.faq.map(([q, a]) => [q, fill(a, { hours: t.contact.phone.hours, phone: config.phone })]);
// The seven questions, each in its own card with a small picture (v10.1), folded, the first one open (Iva 25.12.2026). From 900 px
// on two columns that open on their own; the way to ask is the last card.
function faq(t, config) {
  const hours = hoursText(t, config);
  const phone = `<a class="tel__n" href="${telHref(config)}">${esc(config.phone)}</a>`;
  const item = ([q, a, ico], n) => `<details class="faq10__item" id="faq-${n + 1}"${n === 0 ? ' open' : ''}>
<summary>${icon(ico, { size: 32 })}<span>${esc(q)}</span></summary>
<div class="faq10__a"><p>${fill(prose(a), { hours, phone })}</p></div>
</details>`;
  const pic = (x) => `srcset="/assets/img/avatar-88.${x} 1x, /assets/img/avatar-128.${x} 2x"`;
  const items = t.v9.faq.map(item);
  return `<section class="section faq bg-paper edge" id="faq" aria-labelledby="faq-title">
<div class="wrap">
<div class="section__head">
<h2 id="faq-title" data-enter="lines">${accent(t.faq.h2)}</h2>
</div>
<div class="faq10">
<div class="faq10__col">
${items.slice(0, 4).join('\n')}
</div>
<div class="faq10__col">
${items.slice(4).join('\n')}
<div class="faq10__ask">
<picture><source type="image/avif" ${pic('avif')}><source type="image/webp" ${pic('webp')}><img src="/assets/img/avatar-88.jpg" srcset="/assets/img/avatar-128.jpg 2x" width="72" height="72" loading="lazy" decoding="async" alt=""></picture>
<div><p class="faq10__q">${esc(t.s4.faq.ask[0])}</p>
<p>${esc(t.s4.faq.askLine)}${holiday(config, t.lang)}</p>
<a class="btn btn--secondary btn--sm" href="#contact">${esc(t.v9.talk)}</a></div>
</div>
</div>
</div>
</div>
</section>`;
}

export function home(t, config) {
  return withEdges([
    hero(t),
    services(t, config),
    proof(t, config),
    about(t),
    steps(t),
    faq(t, config),
    contact(t, config).replace(/<h2 class="contact__title"[\s\S]*?<\/h2>/, (h2) => `<div class="contact9__head">${h2}\n${accents(['mail-star'])}</div>`),
    `<a class="float-cta btn btn--primary btn--sm" href="#contact" data-float-cta hidden>${esc(t.hero.floatCta || t.hero.primary)}</a>`,
  ].join('\n'));
}
