import { esc, accent, headline, absUrl, extLink, holiday, phoneLine } from './util.mjs';
import { faqLd } from './seo.mjs';
import { toolRow } from './hero.mjs';
import { shotFrame, alexandraLogo, claudiaLogo, claudiaQuote, clientQuote } from './references.mjs';
import { icon } from '../../assets/js/kit/icons.mjs';
import { kiDemo, calculator } from './ki.mjs';
import { videoFigure, videoLd } from './video.mjs';
import { contactForm } from './sections.mjs';
import { kursDemo } from './kursdemo.mjs';
import { packagesOf, launchCards, launchLine, launchDay } from './launch.mjs';

// Stage 5 / v8 Phase 2: unified two-column service page template (DE and EN).
// Desktop (>= 960 px): sticky H2 left (4fr), structured content right (8fr); video, KI demo and
// calculator full width. At most two pastel colour bands (bg-blue, bg-pink) plus neutral bg-paper.
// No mascots on service pages so pages with prices stay fast (Lighthouse mobile >= 95).

// «Focus phrase | mrlololi», or explicit s.title when H1 would pass 60 characters.
export const serviceTitle = (s) => (s.title || (`${s.h1} | mrlololi`.length <= 60 ? `${s.h1} | mrlololi` : s.h1));

const amount = (price) => Number(price.replace(/[^\d]/g, ''));

// v10.1 (23.12.2026): every amount on the site is an «ab» price, so it goes out as minPrice, never as the exact price;
// packages without an amount («Den Preis nenne ich Ihnen, bevor ich anfange.», «Auf Anfrage») carry the words only.
function offer(t, it, url) {
  if (!/\d/.test(it.price)) return { '@type': 'Offer', name: it.name, url, description: it.price };
  return { '@type': 'Offer', name: it.name, url, priceCurrency: 'EUR', description: [it.price, it.priceSub].filter(Boolean).join('. '), priceSpecification: { '@type': 'PriceSpecification', minPrice: amount(it.price), priceCurrency: 'EUR' } };
}

export function serviceLd(t, config, s) {
  const url = absUrl(config, s.path);
  const pk = packagesOf(t);
  const offers = s.packages.map((id) => offer(t, pk[id], url));
  const L = t.services.ui;
  const faqPairs = s.faq;
  return [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: s.h1,
      serviceType: s.short,
      description: s.description,
      url,
      inLanguage: t.lang,
      provider: { '@id': absUrl(config, '/#business') },
      areaServed: ['AT', 'DE', 'CH'].map((name) => ({ '@type': 'Country', name })),
      offers: offers.length === 1 ? offers[0] : offers,
      ...(s.key === 'launch' && t.s6.video ? { subjectOf: { '@id': videoLd(t, config)['@id'] } } : {}),
    },
    ...(s.key === 'launch' && t.s6.video ? [videoLd(t, config)] : []),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: L.home, item: absUrl(config, t.paths.home) },
        { '@type': 'ListItem', position: 2, name: L.services, item: absUrl(config, `${t.paths.home}#services`) },
        { '@type': 'ListItem', position: 3, name: s.short, item: url },
      ],
    },
    ...(faqPairs.length ? [faqLd(faqPairs, t.lang)] : []),
  ];
}

const sep = '<span class="crumbs__sep" aria-hidden="true">›</span>';
function crumbs(t, s) {
  const L = t.services.ui;
  return `<nav class="crumbs" aria-label="${esc(L.crumbs)}">
<ol role="list">
<li><a href="${t.paths.home}">${esc(L.home)}</a></li>
<li>${sep}<a href="${t.paths.home}#services">${esc(L.services)}</a></li>
<li>${sep}<span aria-current="page">${esc(s.short)}</span></li>
</ol>
</nav>`;
}

// Small under an amount: what it covers. A package without an amount shows its sentence in the size of a sentence.
const priceSub = (it) => (it.priceSub ? ` <span class="item__price-sub">${esc(it.priceSub)}</span>` : '');
const priceLine = (it) => (/\d/.test(it.price) ? `<p class="svc-pkg__price">${esc(it.price)}${priceSub(it)}</p>` : `<p class="sv__ask">${esc(it.price)}</p>`);
// «Auf einen Blick»: name and price; what the price covers stands there only when the page has one package.
const priceChip = (it, i, all) => `<p class="svc-price"><span class="label label--pist">${esc(it.name)}</span> <span class="${/\d/.test(it.price) ? 'svc-price__value' : 'svc-price__word'}">${esc(it.priceShort ?? it.price)}</span>${all.length === 1 ? priceSub(it) : ''}</p>`;

// «Spam -> Posteingang»: the drawing is the finished picture (the mail sits in the inbox, the three records are
// ticked); assets/js/spam.js plays it once (v9.2). It carries its own text alternative.
function spamSvg(t) {
  const d = t.s4.fixDemo.spam;
  const tick = (x, y, at, cls = '') => `<g class="sp__tick${cls}" style="--at:${at}s"><circle cx="${x}" cy="${y}" r="9" fill="#4E8A3E"/><path d="M${x - 4.5} ${y + 0.3}l3 3 5.6-6.2" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const badges = d.badges.map((b, i) => {
    const x = 6 + i * 104;
    return `<rect x="${x}" y="124" width="96" height="36" rx="8" fill="#fff" stroke="#D6D3DC"/>${tick(x + 20, 142, (0.5 + i * 0.5).toFixed(1))}<text x="${x + 36}" y="147" font-size="15" font-weight="700" fill="#2B2A33">${esc(b)}</text>`;
  }).join('');
  return `<svg class="svc-spam" viewBox="0 0 320 166" role="img" aria-label="${esc(t.services.ui.spamAlt)}" focusable="false">
<rect x="1" y="1" width="156" height="108" rx="14" fill="#fff" stroke="#D6D3DC"/>
<rect x="163" y="1" width="156" height="108" rx="14" fill="#FBE7EC" stroke="#D6D3DC"/>
<text x="79" y="96" text-anchor="middle" font-size="14" fill="#4A4753">${esc(d.inbox)}</text>
<text x="241" y="96" text-anchor="middle" font-size="14" fill="#8A2F45">${esc(d.spam)}</text>
<g class="sp__way"><path d="M226 52C206 26 168 24 128 38" fill="none" stroke="#8A2F45" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round"/>
<path d="M136 31l-9 7 10 4" fill="none" stroke="#8A2F45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>
<g class="sp__mail"><g transform="translate(54 24)"><rect x="1.5" y="1.5" width="48" height="34" rx="5" fill="#fff" stroke="#2B2A33" stroke-width="2.5"/><path d="M4 5l21.5 15L47 5" fill="none" stroke="#2B2A33" stroke-width="2.5" stroke-linejoin="round"/></g></g>
${tick(106, 26, 3.4, ' sp__tick--in')}
${badges}
</svg>`;
}

// One case card for every page (Iva 16.12.2026): label + logo, title, link, screenshot, quote with the name and one result
// line, then the text, the tools and the year. The parts are grid areas (main.css), so nothing variable pushes them.
const caseCard = ({ cls, label, logo, title, link, shots = '', quote: q, result = '', info = '', tools, toolsLabel, honest }) => `<article class="svc-case ${cls} card">
<div class="svc-case__head">
<div class="ref__head"><span class="label label--lav">${esc(label)}</span>${logo}</div>
<h3>${esc(title)}</h3>
${link}
</div>${shots ? `
<div class="svc-case__shots">
${shots}
</div>` : ''}
<div class="svc-case__proof">
${q}${result ? `
<p class="svc-case__result">${icon('blocks', { size: 32 })}<span>${esc(result)}</span></p>` : ''}
</div>
<div class="svc-case__info">
${info}
<p class="ref__tools"><strong>${esc(toolsLabel)}:</strong> ${esc(tools.join(', '))}</p>
<p class="ref__honest">${esc(honest)}</p>
</div>
</article>`;

function example(t, config, s, live) {
  if (s.example === 'case2') {
    // Referenz Claudia (25.11.2026): the full case on /launch-technik/, the short card on /activecampaign-einrichten/.
    const c = t.refs.case2;
    const base = { label: c.tag, logo: claudiaLogo(c), title: c.title, link: extLink(config.case2_url, esc(c.domain), t, { cls: 'ref__site' }), tools: c.tools, toolsLabel: t.v10.line.tools, honest: c.honest };
    if (s.key !== 'launch') return caseCard({ ...base, cls: 'svc-case--short', quote: claudiaQuote(t, c, c.acQuote) });
    return caseCard({
      ...base,
      cls: 'svc-case--claudia',
      shots: c.shots.map(([n, alt]) => shotFrame(n, c.domain, alt, '(min-width: 800px) 18rem, 46vw')).join('\n'),
      quote: claudiaQuote(t, c, c.longQuote),
      info: `<p>${esc(c.text)}</p>
<h4>${esc(c.changesTitle)}</h4>
<ul class="svc-list">${c.changes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`,
    });
  }
  if (s.example === 'case1') {
    const c = t.refs.case1;
    return caseCard({
      cls: 'svc-case--alex',
      label: t.s6.refs.labels.site,
      logo: alexandraLogo(c),
      title: c.title,
      link: extLink(config.case1_url, esc(c.domain), t, { cls: 'ref__site' }),
      shots: shotFrame('case-alexandrafry', c.domain, t.ui.caseImageAlt, '(min-width: 800px) 26rem, 100vw'),
      quote: clientQuote(t, 'alexandra-photo', c.quote),
      result: c.result,
      info: `<p>${esc(c.also)}</p>`,
      tools: c.tools,
      toolsLabel: t.v10.day.extra[0].replace(':', ''),
      honest: c.honest,
    });
  }
  if (s.example === 'spam') return `<div class="svc-spam-wrap card">
${s.exampleText ? `<p class="svc-text">${esc(s.exampleText)}</p>\n` : ''}<figure class="svc-figure">${spamSvg(t)}</figure>
</div>`;
  if (s.example === 'kurse') return kursDemo(t);
  if (s.example === 'ki') return `${kiDemo(t, config, { live })}
${calculator(t)}`;
  return '';
}

const row = (id, title, body, { full = false, split = false } = {}) => `<div class="svc-row${full ? ' svc-row--full' : ''}${split ? ' svc-row--split' : ''}" aria-labelledby="svc-${id}">
<h2 id="svc-${id}" class="svc-row__h" data-enter="lines">${esc(title)}</h2>
<div class="svc-sec__body">
${body}
</div>
</div>`;

// v10.1: the doors at the end of Band 1. activecampaign: small repair or rehearsal; spam: rehearsal, and the short way when a
// launch is running; ki, kurse and website: a link to the example further down stands in the package card.
function door(t, config, s) {
  const D = t.services.ui.door;
  const report = config.check_report_url;
  if (!s.door || s.door === 'example' || !report) return '';
  const launch = t.services.pages.find((x) => x.key === 'launch').path;
  return `<div class="svc-door">
${s.door === 'quickcheck' ? `<p>${esc(D.small[0])} <a class="text-link" href="${esc(s.path)}?paket=klein#svc-form">${esc(D.small[1])}</a></p>\n` : ''}<p>${esc(D.several)}</p>
<p>${esc(D.hurry[0])} <a class="text-link" href="${launch}#pkg-quick">${esc(D.hurry[1])}</a></p>${s.door === 'quickcheck' ? '' : `
<p class="svc-door__links"><a class="text-link" href="${esc(report)}">${esc(D.report)}</a></p>`}
</div>`;
}

// /launch-technik/: the launch as a line of days, then the launch day as a booking.
function launchBand(t, config, s) {
  const L = t.v10.line;
  const D = t.v10.day;
  return `<section class="svc-sec bg-lav edge" aria-labelledby="svc-line">
<div class="wrap svc-band">
<div class="svc-row svc-row--full" aria-labelledby="svc-line">
<div class="svc-row__head">
<h2 id="svc-line" data-enter="lines">${accent(L.h2)}</h2>
<p class="svc-text">${esc(L.line)}</p>
</div>
${launchLine(t)}${config.werkzeug_ein_kauf_path ? `
<p><a class="text-link" href="${esc(config.werkzeug_ein_kauf_path)}">${esc(t.s6.r.kaufLink)}</a></p>` : ''}
</div>
<div class="svc-row svc-row--split" id="launch-tag" aria-labelledby="svc-day">
<div class="svc-row__head svc-row__h">
<h2 id="svc-day" data-enter="lines">${headline(D.h2)}</h2>
<p class="svc-text">${esc(D.line)}</p>
</div>
<div class="svc-sec__body">
${launchDay(t, { path: s.path, hash: '#svc-form' })}
</div>
</div>
</div>
</section>
`;
}

export function servicePage(t, config, s, { live = {} } = {}) {
  const L = t.services.ui;
  const pk = packagesOf(t);
  const pkgs = s.packages.map((id) => pk[id]);
  const list = s.does ?? [];
  const text = [...(s.doesText ?? []), ...(!s.does || s.withSummary ? pkgs.map((it) => it.summary) : [])];
  // One structure for every package (Iva 16.12.2026): one label, name and price, one sentence, a short list, button and
  // link. A page with one package holds its whole «Was ich mache» list in the card.
  const LABELS = { check: t.s4.starter.recommended };
  const isLaunch = s.key === 'launch';
  const report = config.check_report_url;
  const one = pkgs.length === 1;
  const li = (items) => `<ul class="svc-list">${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const extra = `${text.map((p) => `\n<p class="svc-text">${esc(p)}</p>`).join('')}${s.need ? `\n<p class="svc-text svc-need"><strong>${esc(s.need[0])}</strong> ${esc(s.need[1])}</p>` : ''}`;
  const cards = pkgs.map((it) => {
    const c = t.s6.pricing.cards[it.id];
    const bullets = one ? list : it.id === 'check' ? c.bullets.slice(0, 3) : [];
    const link = report && it.id === 'check' ? `<a class="text-link" href="${esc(report)}">${esc(t.services.ui.door.report)}</a>`
      : s.door === 'example' ? `<a class="text-link" href="#svc-example">${esc(t.services.ui.door.example)}</a>` : '';
    return `<li class="svc-pkg">${LABELS[it.id] ? `
<p class="label label--lav svc-pkg__label">${esc(LABELS[it.id])}</p>` : ''}
<h3 class="svc-pkg__name">${esc(it.name)}</h3>
${priceLine(it)}${c || !one ? `
<p class="svc-pkg__line">${esc(c?.line ?? it.summary)}</p>` : ''}${bullets.length ? `
${li(bullets)}` : ''}${one ? extra : ''}${it.id === 'check' ? `
<p class="svc-pkg__credit">${esc(t.s4.starter.creditShort)}</p>` : ''}
<div class="svc-pkg__actions"><a class="btn btn--sm btn--primary" href="${esc(`${s.path}?paket=${it.id}#svc-form`)}">${esc(t.pricing.cta)}<span class="sr-only">: ${esc(it.name)}</span></a>${link}</div>
</li>`;
  }).join('\n');
  // The fine print under the prices: the crediting rule where the rehearsal is offered, tax and reverse charge.
  const fine = `<div class="fine svc-fine">
<p>${esc(t.pricing.smallPrint)} ${esc(t.pricing.reverse)}</p>${s.key === 'launch' ? `
<p>${esc(t.s6.b.notDo)}</p>` : ''}
</div>`;
  const steps = s.steps.map(([title, line], i) => `<li class="svc-step card card--row"><span class="svc-step__n" aria-hidden="true">${i + 1}</span><div class="svc-step__body"><h3>${esc(title.replace(/\.$/, ''))}</h3><p>${esc(line)}</p></div></li>`).join('\n');
  // The questions: one card per group with its own heading (pages with six questions), else one card.
  const ask = ([q, a]) => `<details class="faq__item svc-faq__item">
<summary>${esc(q)}</summary>
<p>${esc(a)}</p>
</details>`;
  const names = t.s4.faq.cats.groups.map(([name]) => name);
  const faq = s.faqGroups
    ? s.faqGroups.map(([g, ids]) => `<div class="svc-faq__group">
<h3 class="svc-faq__title">${esc(names[g])}</h3>
<div class="faqs__card">
${ids.map((i) => ask(s.faq[i])).join('\n')}
</div>
</div>`).join('\n')
    : `<div class="faqs__card">
${s.faq.map(ask).join('\n')}
</div>`;
  const related = s.related.map((k) => t.services.pages.find((p) => p.key === k)).map((p) => `<li><a class="svc-rel" href="${p.path}">${esc(p.h1)}</a></li>`).join('\n');
  const ex = example(t, config, s, live);
  // 23.12.2026: on /kursanmeldung/ the demo comes first, right after the headline (people try, they do not read).
  const first = s.example === 'kurse';
  const subjectOnly = `mailto:${config.contact_email}?subject=${t.contact.subject}`;
  const summaryNote = s.summaryNote ?? pkgs[0].summary;

  const problemBody = `<div class="card card--row svc-box"><p class="svc-text">${s.problem.map(esc).join(' ')}</p></div>${s.explain && !s.explain.place ? `
<aside class="svc-explain" aria-labelledby="svc-explain">
<h3 id="svc-explain">${esc(s.explain.title)}</h3>
<p>${esc(s.explain.text)}${s.explain.note ? ` ${esc(note(config, s.explain.note, t.lang))}` : ''}</p>
</aside>` : ''}`;

  const facts = s.explain?.place === 'does' ? `
<aside class="svc-explain svc-facts" aria-labelledby="svc-explain">
<h3 id="svc-explain">${esc(s.explain.title)}</h3>
<ul class="svc-facts__list" role="list">${s.explain.parts.map(([label, x]) => `<li class="svc-fact"><strong>${esc(label)}:</strong> <span>${esc(x)}</span></li>`).join('')}</ul>
</aside>` : '';

  // /launch-technik/: the three services in full, one below the other, then the facts; every other page: its package cards.
  const doesBody = isLaunch ? `${launchCards(t, config, { full: true, href: { path: s.path, hash: '#svc-form' } })}${facts}
${fine}` : `${one ? '' : `<div class="card card--row svc-box"><div class="svc-box__body">${li(list)}${extra}</div></div>
`}<ul class="svc-pkgs" role="list">
${cards}
</ul>
${door(t, config, s)}
${fine}`;

  const videoRow = s.key === 'launch' && t.s6.video ? `<div class="svc-row svc-row--full svc-video" aria-labelledby="svc-video">
<div class="svc-row__head">
<h2 id="svc-video" data-enter="lines">${accent(t.s6.video.h2)}</h2>
<p class="svc-text">${esc(t.s6.video.text)}</p>
</div>
<div class="svc-sec__body">
${videoFigure(t)}
</div>
</div>` : '';

  const stepsBody = `<ol class="svc-steps" role="list">
${steps}
</ol>${s.testLink && live.qualitaet ? `
<p class="svc-testlink"><a class="text-link" href="/qualitaet/">${esc(s.testLink)}</a></p>` : ''}`;

  return `<section class="svc-hero bg-hero">
<div class="wrap svc-hero__in sub-hero__grid">
<div class="sub-hero__main">
${crumbs(t, s)}
<h1>${headline(s.h1Accent || s.h1)}</h1>
<p class="lead">${esc(s.promise)}</p>${s.promise2 ? `
<p class="svc-text">${esc(s.promise2)}</p>` : ''}
<p><a class="btn btn--primary" href="#svc-form">${esc(t.pricing.ask)}<span class="sr-only">: ${esc(pkgs[0].name)}</span></a></p>
</div>
<aside class="sub-summary card" aria-label="${esc(L.summaryTitle)}">
<p class="sub-summary__k">${esc(L.summaryTitle)}</p>
<div class="svc-prices${one ? '' : ' svc-prices--many'}">
${pkgs.map(priceChip).join('\n')}
</div>
<p class="sub-summary__note">${esc(summaryNote)}</p>
</aside>
</div>
</section>
${s.key === 'launch' && config.tool_row ? `${toolRow(t)}
` : ''}${first ? `<section class="svc-sec bg-paper edge" aria-labelledby="svc-example">
<div class="wrap svc-band">
<div class="svc-row__head">
<h2 id="svc-example" data-enter="lines">${accent(s.exampleTitle)}</h2>
<p class="svc-text">${esc(s.exampleText)}</p>
</div>
${ex}
</div>
</section>
` : ''}<section class="svc-sec bg-blue edge" aria-labelledby="${first ? 'svc-does' : 'svc-problem'}">
<div class="wrap svc-band">
${first ? '' : row('problem', L.problem, problemBody)}
${row('does', L.does, doesBody, { split: !first, full: isLaunch })}
</div>
</section>
${isLaunch ? launchBand(t, config, s) : ''}<section class="svc-sec bg-paper edge" aria-labelledby="${videoRow ? 'svc-video' : 'svc-steps'}">
<div class="wrap svc-band">
${videoRow}
${row('steps', L.steps, stepsBody, { split: Boolean(videoRow) })}
${ex && !first ? row('example', L.example, ex, { full: s.example === 'ki' || s.key === 'launch', split: true }) : ''}
${row('faq', L.faq, `<div class="svc-faq">\n${faq}\n</div>`, { split: true })}
</div>
</section>
<section class="svc-sec bg-pink edge" id="svc-contact" aria-labelledby="svc-related">
<div class="wrap svc-band">
${row('related', L.related, `<ul class="svc-rels" role="list">\n${related}\n</ul>`)}
<div class="svc-row svc-row--split svc-contact-row" aria-labelledby="svc-contact-title">
<div class="svc-contact__intro">
<h2 class="svc-contact__title" id="svc-contact-title">${accent(s.contactH2 ?? t.contact.h2)}</h2>
<p class="lead">${esc(t.contact.text)}${holiday(config, t.lang)}</p>
<p class="contact__free">${esc(t.contact.free)}</p>
<ul class="svc-links" role="list">
<li><a class="text-link" href="${esc(subjectOnly)}">${esc(config.contact_email)}</a></li>
${phoneLine(t, config)}
<li>${extLink(config.linkedin, esc(t.contact.linkedin), t, { me: true })}</li>
<li>${extLink(config.malt, esc(t.contact.malt), t, { me: true })}</li>
</ul>
</div>
<div class="svc-sec__body">
<div class="svc-form" id="svc-form">
${contactForm(t, config, { page: s.path, paket: pkgs[0].id, compact: true, ask: s.formText, hints: s.formHints, example: s.formExample })}
</div>
</div>
</div>
</div>
</section>`;
}
