import { readFileSync } from 'node:fs';
import { esc as escape, headline, absUrl, note } from './util.mjs';

// Musterbericht Technik-Check (docs/PROMPT_Musterbericht_Technik-Check_2026-11-24.md): the sample report Iva
// approved on 22.11.2026, rebuilt as a calm document page in the site shell. All texts come from t.musterbericht
// (word for word); the price of the exit comes from the package data, never from this file. No mascot scene and
// no motion in the body. The PDF at t.musterbericht.pdf is printed from this page (src/tools/musterbericht-pdf.mjs,
// A4, the print rules of assets/css/musterbericht.css).

export const musterberichtCss = readFileSync(new URL('../../assets/css/musterbericht.css', import.meta.url), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\n\s*/g, '\n')
  .replace(/\n{2,}/g, '\n')
  .trim();

// A number and its unit stay on one line («45 €», «1 h», «30 min»): a no-break space, the words unchanged.
const esc = (s) => escape(s).replace(/(\d) (€|h\b|min\b)/g, '$1\u00a0$2');

// Status and risk words: the word carries the meaning, the label colour only repeats it.
const TONE = { kritisch: 'pink', beheben: 'peach', hoch: 'pink', mittel: 'peach', niedrig: 'pist' };
const word = (w) => `<span class="label label--${TONE[w]} mb-tag">${esc(w)}</span>`;

export function musterberichtPage(t, config) {
  const M = t.musterbericht;
  const pkg = t.pricing.groups.flatMap((g) => g.items).find((it) => it.id === M.exitPackage);
  const email = config.contact_email;
  const [cNr, cArea, cFind, cRisk, cEffort, cWho] = M.cols;
  const glance = M.glance.map(([area, status, line]) => `<li class="mb-glance__row">
<span class="mb-glance__area">${esc(area)}</span>${word(status)}<span class="mb-glance__line">${esc(line)}</span>
</li>`).join('\n');
  const renderRows = (list) => list.map(([nr, area, text, how, risk, effort, who]) => `<tr>
<th scope="row" class="mb-nr">${nr}</th>
<td>${esc(area)}</td>
<td>${esc(text)}<span class="mb-how">${esc(how)}</span></td>
<td>${word(risk)}</td>
<td class="mb-effort">${esc(effort)}</td>
<td>${esc(who)}</td>
</tr>`).join('\n');
  const topRows = renderRows(M.findings.slice(0, 3));
  const restRows = renderRows(M.findings.slice(3));
  const thead = `<thead><tr><th scope="col">${esc(cNr)}</th><th scope="col">${esc(cArea)}</th><th scope="col">${esc(cFind)}</th><th scope="col">${esc(cRisk)}</th><th scope="col">${esc(cEffort)}</th><th scope="col">${esc(cWho)}</th></tr></thead>`;
  const plan = M.plan.map(([when, what]) => `<tr><th scope="row">${esc(when)}</th><td>${esc(what)}</td></tr>`).join('\n');
  const sep = '<span class="crumbs__sep" aria-hidden="true">›</span>';
  const crumbs = `<nav class="crumbs mb-crumbs" aria-label="${esc(t.services.ui.crumbs)}">
<ol role="list">
<li><a href="/">${esc(M.crumbs[0])}</a></li>
<li>${sep}<span>${esc(M.crumbs[1])}</span></li>
<li>${sep}<span aria-current="page">${esc(M.crumbs[2])}</span></li>
</ol>
</nav>`;
  return `<article class="mb" data-entry="${M.id}" aria-labelledby="mb-h">
<section class="mb-head bg-hero">
<div class="wrap mb-wrap sub-hero__grid">
<div class="sub-hero__main">
${crumbs}
<p class="mb-meta"><strong>${esc(M.head.title)}</strong>${M.head.lines.map((l) => `<span>${esc(l)}</span>`).join('')}</p>
<h1 id="mb-h">${headline(M.h1Accent || M.h1)}</h1>
<p class="mb-fake card card--note"><strong>${esc(M.fake[0])}</strong> ${esc(M.fake[1])}</p>
</div>
<aside class="sub-summary card mb-summary" aria-label="${esc(M.head.title)}">
<p class="sub-summary__k">${esc(M.head.title)}</p>
<p class="mb-book">${esc(M.book[0])} <a class="text-link" href="${esc(M.bookHref)}">${esc(M.book[1])}</a></p>
<p class="mb-pdf"><a class="text-link" href="${esc(M.pdf)}">${esc(M.pdfLink)}</a></p>
</aside>
</div>
</section>
<section class="mb-sec" aria-labelledby="mb-glance-h">
<div class="wrap mb-wrap">
<ul class="mb-cards" role="list">
${M.cards.map(([k, text]) => `<li class="card card--row mb-card"><div class="mb-card__body"><p class="mb-card__k">${esc(k)}</p><p>${esc(text)}</p></div></li>`).join('\n')}
</ul>
<h2 id="mb-glance-h">${esc(M.glanceTitle)}</h2>
<ul class="mb-glance" role="list">
${glance}
</ul>
<div class="card card--note mb-top3">
<h3>${esc(M.top3Title)}</h3>
<ol>
${M.top3.map(([lead, text]) => `<li><strong>${esc(lead)}</strong> ${esc(text)}</li>`).join('\n')}
</ol>
</div>
</div>
</section>
<section class="mb-sec mb-sec--findings" aria-labelledby="mb-find-h">
<div class="wrap mb-wrap">
<h2 id="mb-find-h">${esc(M.findingsTitle)}</h2>
<p class="mb-note">${esc(M.findingsNote)}</p>
<div class="mb-scroll" role="region" aria-labelledby="mb-find-h" tabindex="0">
<table class="mb-table">
${thead}
<tbody>
${topRows}
</tbody>
</table>
</div>
<details class="mb-more">
<summary class="btn btn--secondary btn--sm mb-more__btn">${esc(M.moreBtn)}</summary>
<div class="mb-scroll mb-scroll--more" role="region" aria-label="${esc(M.moreRegion)}" tabindex="0">
<table class="mb-table">
${thead}
<tbody>
${restRows}
</tbody>
</table>
</div>
</details>
</div>
</section>
<section class="mb-sec mb-sec--plan" aria-labelledby="mb-plan-h">
<div class="wrap mb-wrap">
<h2 id="mb-plan-h">${esc(M.planTitle)}</h2>
<div class="card card--row mb-box">
<table class="mb-plan">
<tbody>
${plan}
</tbody>
</table>
</div>
<div class="card card--note mb-price">
<h3>${esc(M.priceTitle)}</h3>
${M.price.map((p, i) => `<p>${esc(i === M.price.length - 1 && note(config, 'credit_winter', 'de') ? `${p} ${note(config, 'credit_winter', 'de')}` : p)}</p>`).join('\n')}
</div>
<div class="card card--row mb-box">
<div class="mb-box__body">
<h2>${esc(M.notTitle)}</h2>
<p class="mb-note">${esc(M.not)}</p>
</div>
</div>
<p class="mb-sig">${esc(M.sigLead)} <a href="mailto:${esc(email)}"><strong>${esc(email)}</strong></a> · mrlololi.com<span>${esc(M.sigLine)}</span></p>
<div class="mb-exit">
<p class="mb-exit__lead">${esc(M.exitLead)}</p>
<a class="btn btn--primary" href="${esc(M.exitHref)}">${esc(pkg.name)}, ${esc(pkg.price.replace(/\s*fix$/, ''))}</a>
<p class="mb-talk"><a class="text-link" href="${esc(M.talkHref)}">${esc(M.talk)}</a></p>
</div>
</div>
</section>
</article>`;
}

// JSON-LD: the report as a CreativeWork by the Person, about the Technik-Check; the PDF as its second encoding.
// No rating markup, no isBasedOn.
export function musterberichtLd(t, config) {
  const M = t.musterbericht;
  const pkg = t.pricing.groups.flatMap((g) => g.items).find((it) => it.id === M.exitPackage);
  return [{
    '@type': 'CreativeWork',
    name: M.h1,
    headline: M.h1,
    description: M.description,
    url: absUrl(config, M.path),
    inLanguage: 'de',
    dateModified: config.page_dates.musterbericht,
    author: { '@id': absUrl(config, '/#iva') },
    about: { '@type': 'Service', name: pkg.name, provider: { '@id': absUrl(config, '/#business') } },
    encoding: { '@type': 'MediaObject', contentUrl: absUrl(config, M.pdf), encodingFormat: 'application/pdf' },
  }];
}
