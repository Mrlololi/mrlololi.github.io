// v9 «Einfach» (Iva 16.12.2026), rebuilt in v10.1 (Iva 23.12.2026, after the talk with Claudia): photo and one sentence,
// the three launch services in the order of a launch, the launch as a line of days with the tools, KI, courses on site, the
// two quotes, about, six steps, seven questions, the form. No section «Zum Ausprobieren» any more: one example stands in
// the card it belongs to. The page before: src/_alt/v10/.
import { esc, prose, accent, fill, headline, extLink, holiday, hoursText } from './util.mjs';
import { mascotScene } from './mascots.mjs';
import { clientQuote, caseLogo } from './references.mjs';
import { contact } from './sections.mjs';
import { preview } from './previews.mjs';
import { launchCards, launchLine, localCards } from './launch.mjs';
import { icon } from '../../assets/js/kit/icons.mjs';

// Small figures (Iva 16.12.2026): a few hand-placed details from our own icons, never a pattern, no clicks, static.
// EDGES: beside the content on wide screens only (home.css). Per section [icon, side, x, y, size, turn]: x in % of the
// free margin from the window's edge, y in % of the section. None beside the menu bar or the big photo.
const EDGES = {
  hero: [['mail', 'l', 34, 38, 32, -8], ['key', 'l', 66, 76, 32, 12]],
  services: [['form', 'l', 62, 14, 32, 6], ['tag', 'l', 18, 39, 24, -10], ['receipt', 'l', 70, 66, 32, -6], ['card', 'r', 48, 26, 32, -9], ['mail-star', 'r', 20, 55, 40, 7], ['calendar', 'r', 72, 82, 32, 5]],
  'launch-linie': [['mail', 'l', 40, 30, 32, -7], ['blocks', 'l', 66, 74, 32, 6], ['key', 'r', 34, 26, 32, 9], ['card', 'r', 70, 66, 32, -6]],
  'vor-ort': [['calendar', 'l', 58, 22, 32, 6], ['unlock', 'l', 24, 70, 32, -8], ['tag', 'r', 56, 34, 24, 10], ['receipt', 'r', 26, 76, 32, -5]],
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

// A course ticket that is booked: chosen, paid, confirmed. A picture, no clicks.
const ticket = (v) => `<figure class="tk9" role="img" aria-label="${esc(v.alt)}">
<span class="tk9__card"><span class="tk9__name">${esc(v.course)}</span><span class="tk9__date">${esc(v.date)}</span><span class="tk9__left">${esc(v.left)}</span></span>
<span class="tk9__steps">${v.steps.map((s, i) => `<span class="tk9__step" style="--at:${0.3 + i * 0.7}s">${TICK}${esc(s)}</span>`).join('')}</span>
<figcaption class="fd-note">${esc(v.tag)}</figcaption>
</figure>`;
const TICK = '<svg class="tick" viewBox="0 0 16 16" focusable="false" aria-hidden="true"><circle cx="8" cy="8" r="7.5"/><path d="M4.6 8.3l2.2 2.2 4.6-5"/></svg>';

// Where the buttons of the cards lead: the form of this page with the package chosen.
const toForm = (t) => ({ path: t.paths.home, hash: '#contact' });
const pageOf = (t, key) => t.services.pages.find((x) => x.key === key).path;

// #projects: the old anchor of «Zum Ausprobieren», so links from elsewhere still land on the services.
function services(t, config) {
  const v = t.v10.services;
  return `<section class="section services bg-pink edge" id="services" aria-labelledby="services-title">
<div class="wrap" id="projects">
<div class="section__head">
<h2 id="services-title" data-enter="lines">${accent(v.h2)}</h2>
${accents(['card', 'unlock', 'mail-star'])}
</div>
<ul class="jumps" role="list">${v.jumps.map(([q, link, href]) => `<li>${esc(q)} <a class="text-link" href="${href}">${esc(link)}</a></li>`).join('')}</ul>
<div class="svs__head"><p class="svs__title">${esc(v.h3)}</p><p>${esc(v.line)}</p></div>
<div id="pricing">
${launchCards(t, config, { href: toForm(t), more: pageOf(t, 'launch') })}
</div>
<p class="svs__else">${esc(v.unsure[0])} <a class="text-link" href="#contact">${esc(v.unsure[1])}</a></p>
<div class="fine svs__fine">
<p>${esc(t.pricing.smallPrint)}</p>
</div>
</div>
</section>`;
}

function launchStops(t) {
  const L = t.v10.line;
  const K = t.v10.ki;
  return `<section class="section launchline bg-lav edge" id="launch-linie" aria-labelledby="line-title">
<div class="wrap">
<div class="section__head">
<h2 id="line-title" data-enter="lines">${accent(L.h2)}</h2>
<p class="lead">${esc(L.line)}</p>
</div>
${launchLine(t)}
<p class="ll__more">${esc(L.more)} ${['spam', 'activecampaign'].map((k) => `<a class="text-link" href="${pageOf(t, k)}">${esc(t.services.pages.find((x) => x.key === k).short)}</a>`).join(' ')}</p>
<div class="kib card" id="ki">
<div class="kib__pic">${preview({ key: 'ki', alt: K.alt, draw: K.draw })}</div>
<div class="kib__text">
<h3 class="kib__title">${accent(K.h3)}</h3>
<p>${esc(K.text)}</p>
<p><a class="text-link" href="${pageOf(t, 'ki')}">${esc(K.link)}</a></p>
</div>
</div>
</div>
</section>`;
}

function local(t) {
  const L = t.v10.local;
  return `<section class="section vorort bg-blue edge" id="vor-ort" aria-labelledby="local-title">
<div class="wrap vorort__grid">
<div class="vorort__side">
<h2 id="local-title" data-enter="lines">${accent(L.h2)}</h2>
<p class="lead">${esc(L.line)}</p>
${ticket(L.ticket)}
</div>
<div class="vorort__main">
${localCards(t, { href: toForm(t), links: { kurse: `${pageOf(t, 'kurse')}#svc-example`, website: pageOf(t, 'website') } })}
</div>
<div class="vorort__foot">
<p class="vorort__b2b"><strong>${esc(L.agencies[0])}</strong> ${prose(L.agencies[1])}</p>
<div class="fine"><p>${esc(t.pricing.smallShort)}</p></div>
</div>
</div>
</section>`;
}

function proof(t, config) {
  const v = t.v9.proof;
  const r = t.refs;
  const path = (key) => t.services.pages.find((x) => x.key === key).path;
  // Iva 17.12.2026: the quote is the main thing. On the English page it stands in English (the approved translation).
  const said = (q) => (q.translation ? { ...q, lang: t.lang, text: q.translation, translation: '', source: `${q.source} (${v.translated})` } : q);
  // The logo leads to the client's own website (Iva 17.12.2026), «Zum Projekt» to the case on this site.
  const site = (url, logo) => extLink(url, logo, t, { cls: 'voice__logo' });
  const card = (cls, logo, photo, q, project, href, name) => `<li class="voice card ${cls}">
${logo}
${clientQuote(t, photo, said(q))}
<p class="voice__project"><span>${esc(v.project)} ${esc(project)}</span> <a class="text-link voice__more" href="${href}">${esc(v.more)}<span class="sr-only">: ${esc(name)}</span></a></p>
</li>`;
  return `<section class="section refs bg-pist edge" id="references" aria-labelledby="refs-title">
<div class="wrap">
<div class="section__head">
<h2 id="refs-title" data-enter="lines">${accent(v.h2)}</h2>
</div>
<ul class="voices" role="list" data-enter="stagger">
${card('voice--claudia', site(config.case2_url, caseLogo('claudia-logo', 135, 48, r.case2.logoAlt)), 'claudia-photo', r.case2.homeQuote, r.case2.project, path('launch'), 'Claudia Witticke')}
${card('voice--alex', site(config.case1_url, caseLogo('alexandra-logo', 107, 60, r.case1.logoAlt)), 'alexandra-photo', r.case1.quote, r.case1.project, path('website'), 'Alexandra Fry')}
</ul>
</div>
</section>`;
}

// «So arbeite ich»: four things he does anyway, a calm list, no buttons.
const WORK_ICONS = ['price-offer', 'mail', 'offer', 'speech'];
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
</div>
${work}
</div>
</section>`;
}

// Six steps in two parts: what is free, and what comes after the yes. A line runs through each part, first the red one, then
// the blue one, the same two as at the services.
const STEP_ICONS = [['mail', 'calendar', 'price-offer'], ['blocks', 'form', 'key']];
function steps(t) {
  const P = t.v10.process;
  let n = 0;
  return `<section class="section process bg-blue edge" id="process" aria-labelledby="process-title">
<div class="wrap">
<div class="section__head">
<h2 id="process-title" data-enter="lines">${accent(P.h2)}</h2>
</div>
<div class="steps-wrap demo" data-demo="process">
${P.parts.map((part, k) => `<div class="stepsrow stepsrow--${k + 1}" role="group" aria-labelledby="steps-${k + 1}">
<h3 class="stepsrow__label" id="steps-${k + 1}">${esc(part.label)}</h3>
<div class="stepsrow__in"><span class="steps__line" aria-hidden="true"><span></span></span>
<ol class="steps" role="list" start="${n + 1}">
${part.steps.map(([title, text], i) => `<li class="step">
<span class="step__n" aria-hidden="true">${(n += 1)}</span>
<div class="step__card card">
${icon(STEP_ICONS[k][i], { size: 40, inline: true }).replace('class="i ', 'class="step__icon i ')}
<h4 class="step__title">${esc(title)}</h4>
<p>${prose(text)}</p>
</div>
</li>`).join('\n')}
</ol></div>
</div>`).join('\n')}
</div>
<p class="svs__else">${esc(P.hurry[0])} <a class="text-link" href="#pkg-quick">${esc(P.hurry[1])}</a></p>
</div>
</section>`;
}

// The seven questions (t.v10.faq), each in its own card with a small picture. From 900 px on two columns with every
// answer open (short answers need no hiding) and the way to ask as the eighth card; on phones they fold, the first one open.
// The script after the list opens them on wide windows before they are painted, and takes the folding away there.
const FAQ_WIDE = `<script>(()=>{const m=matchMedia('(min-width: 900px)'),d=[...document.querySelectorAll('.faq10 details')],s=()=>d.forEach((x,i)=>{const h=x.firstElementChild;x.open=m.matches||i===0;if(m.matches){h.tabIndex=-1;h.setAttribute('aria-disabled','true')}else{h.removeAttribute('tabindex');h.removeAttribute('aria-disabled')}});s();m.addEventListener('change',s)})()</script>`;
function faq(t, config) {
  const hours = hoursText(t, config);
  const item = ([q, a, ico], n) => `<details class="faq10__item" id="faq-${n + 1}"${n === 0 ? ' open' : ''}>
<summary>${icon(ico, { size: 32 })}<span>${esc(q)}</span></summary>
<div class="faq10__a"><p>${fill(prose(a), { hours })}</p></div>
</details>`;
  const pic = (x) => `srcset="/assets/img/avatar-88.${x} 1x, /assets/img/avatar-128.${x} 2x"`;
  return `<section class="section faq bg-paper edge" id="faq" aria-labelledby="faq-title">
<div class="wrap">
<div class="section__head">
<h2 id="faq-title" data-enter="lines">${accent(t.faq.h2)}</h2>
</div>
<div class="faq10">
${t.v10.faq.map(item).join('\n')}
<div class="faq10__ask">
<picture><source type="image/avif" ${pic('avif')}><source type="image/webp" ${pic('webp')}><img src="/assets/img/avatar-88.jpg" srcset="/assets/img/avatar-128.jpg 2x" width="72" height="72" loading="lazy" decoding="async" alt=""></picture>
<div><p class="faq10__q">${esc(t.s4.faq.ask[0])}</p>
<p>${esc(t.s4.faq.askLine)}${holiday(config, t.lang)}</p>
<a class="btn btn--primary btn--sm" href="#contact">${esc(t.v9.talk)}</a></div>
</div>
</div>
${FAQ_WIDE}
</div>
</section>`;
}

// The questions as plain text for the structured data (the same words as on the page).
export const homeFaq = (t) => t.v10.faq.map(([q, a]) => [q, fill(a, { hours: t.contact.phone.hours })]);

export function home(t, config) {
  return withEdges([
    hero(t),
    services(t, config),
    launchStops(t),
    local(t),
    proof(t, config),
    about(t),
    steps(t),
    faq(t, config),
    contact(t, config).replace(/<h2 class="contact__title"[\s\S]*?<\/h2>/, (h2) => `<div class="contact9__head">${h2}\n${accents(['mail-star'])}</div>`),
    `<a class="float-cta btn btn--primary btn--sm" href="#contact" data-float-cta hidden>${esc(t.hero.floatCta || t.hero.primary)}</a>`,
  ].join('\n'));
}
