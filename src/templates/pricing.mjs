import { esc, accent, note } from './util.mjs';

// Stage 6 / v8 Phase 3: «Leistungen und Preise» in one glance (<= 640 px card height so WF-16 + 3 cards
// fit inside 1536 x 860). .viz sits first in the DOM (no order:-1); 3 cards share 5 subgrid rows on
// desktop; access line and 30-day promise sit side by side in full width below; small print is plain text.
const check = '<svg class="viz-check" viewBox="0 0 16 16" focusable="false"><circle cx="8" cy="8" r="7.5"/><path d="M4.6 8.3l2.2 2.2 4.6-5"/></svg>';
const MAIN = ['quick', 'check', 'launch'];

// Pictures of the solved state (HTML = end frame). Stage 3: lazy loaded via assets/js/scenes.js.
const VIZ = {
  quick: (t) => {
    const q = t.s4.starter.quick;
    return `<div class="viz viz--quick" aria-hidden="true">
<p class="mini-co__title">${esc(q.title)}</p>
<p class="mini-co__row"><span class="mini-co__line"></span><span class="mini-co__state"><span class="mini-co__bad">${esc(q.broken)}</span><span class="mini-co__ok">${check}${esc(q.fixed)}</span></span></p>
<p class="mini-co__pay">${esc(q.pay)}</p>
</div>`;
  },
  // Design v7 Stage 3 / v8 Phase 3 (MRL-05): readable >= 13 px chips with light beam.
  check: (t) => {
    const s = t.s6.pricing.scanner;
    return `<div class="viz viz--check viz--scan" aria-hidden="true"><span class="scan-ex">${esc(s.label)}</span><div class="scan-stage"><span class="scan-beam"></span><ul class="scan-nodes" role="list"><li class="scan-node scan-node--ok">${esc(s.nodes[0])}</li><li class="scan-node scan-node--target"><span>${esc(s.nodes[1])}</span><span class="scan-pill" data-bad="${esc(s.bad)}" data-ok="${esc(s.ok)}">${esc(s.ok)}</span></li><li class="scan-node scan-node--ok">${esc(s.nodes[2])}</li></ul></div></div>`;
  },
  // Design v7 Stage 3 (EXT-09): growing thin vertical thread from payment trigger to reminder flow + «Gesendet».
  launch: (t) => {
    const th = t.s6.pricing.thread;
    return `<div class="viz viz--flow viz--thread" aria-hidden="true">
<p class="thread__trig">${esc(th.trigger)}</p>
<span class="thread__stem"></span>
<p class="thread__out"><span class="thread__act">${esc(th.action)}</span><span class="thread__badge">${esc(th.sent)}</span></p>
</div>`;
  },
};

// Stage 6f: «Anfragen» opens the form with the package preselected (contact.js reads ?paket=).
const ask = (t, email, it) => `${t.paths.home}?paket=${it.id}#contact`;
const pageFor = (t, id) => t.services.pages.find((p) => p.key === t.services.byPackage[id]);
const NO_MORE = new Set(['check']);
const moreLink = (t, id, cls) => {
  const page = pageFor(t, id);
  return NO_MORE.has(id) || !page ? '' : `<a class="${cls}" href="${page.path}">${esc(page.moreLabel ?? `${t.services.ui.more} ${page.short}`)}</a>`;
};

// Sichtprüfung point 8: Launch-Setup shows «Festpreis» / «Fixed price» in the display price font
// and «nach Erstgespräch» / «after intro call» small underneath so it never wraps into two heavy lines.
function priceMarkup(it) {
  const m = it.price.match(/^(Festpreis|Fixed price)\s+(.+)$/);
  if (!m) return `<p class="item__price">${esc(it.price)}</p>`;
  return `<p class="item__price">${esc(m[1])} <span class="item__price-sub">${esc(m[2])}</span></p>`;
}

function card(t, it, email, config) {
  const c = t.s6.pricing.cards[it.id];
  const s = t.s4.starter;
  const isCheck = it.id === 'check';
  const badge = isCheck ? `<span class="label label--lav item__badge">${esc(s.recommended)}</span>` : '';
  const reportLink = isCheck && config.check_report_url ? `<a class="item__more item__report" href="${esc(config.check_report_url)}">${esc(s.checkReport)}</a>` : '';
  const sideLink = moreLink(t, it.id, 'item__more') || reportLink;
  // Iva 14.12.2026: all three cards ask with «Anfragen» on one line; the check card's sample report sits beside it.
  const cta = `<a class="btn btn--sm btn--primary item__cta" href="${ask(t, email, it)}">${esc(t.pricing.cta)}<span class="sr-only">: ${esc(it.name)}</span></a>`;
  return `<li class="item item--${it.id} card card--lift" id="pkg-${it.id}">
${VIZ[it.id](t)}
<div class="item__head">${badge}<h3 class="item__name">${esc(it.name)}</h3>
${priceMarkup(it)}</div>
<p class="item__line">${esc(c.line)}${c.scope ? `<span class="item__scope">${esc(c.scope)}</span>` : ''}</p>
<ul class="item__bullets" role="list">${c.bullets.map((b) => `<li><span>${esc(b)}</span></li>`).join('')}</ul>
<div class="item__actions">
${cta}
${sideLink}
</div>
</li>`;
}

export function pricing(t, config) {
  const p = t.s6.pricing;
  const w = p.wf16;
  const items = Object.fromEntries(t.pricing.groups.flatMap((g) => g.items).map((it) => [it.id, it]));
  const firstId = w.options[0][0];
  const winter = note(config, 'credit_winter', t.lang);
  const creditFull = [t.s4.starter.checkCredit, winter].filter(Boolean).join(' ');
  const wf16 = `<div class="wf16 card" data-wf16 data-home="${esc(t.paths.home)}">
<p class="wf16__row"><label class="wf16__prefix" for="wf16-goal">${esc(w.prefix)}</label><select class="wf16__select" id="wf16-goal" aria-label="${esc(w.label)}">${w.options.map(([id, text]) => `<option value="${id}" data-name="${esc(items[id].name)}">${esc(text)}</option>`).join('')}</select></p>
<p class="wf16__out" aria-live="polite"><span class="wf16__match">${esc(w.match)}</span> <strong class="wf16__name">${esc(items[firstId].name)}</strong> <a class="btn btn--secondary btn--sm wf16__go" href="${esc(`${t.paths.home}?paket=${firstId}#contact`)}">${esc(w.go)}</a></p>
</div>`;
  const access = `<div class="access-line card" data-enter data-enter-phone role="group" aria-label="${esc(p.access.label)}">
<div class="access-line__head">
<p class="access-line__lead">${esc(p.access.lead)}</p>${p.access.sub ? `
<p class="access-line__sub small">${esc(p.access.sub)}</p>` : ''}
</div>
<ol class="access-line__steps" role="list">${p.access.steps.map((s, i) => `<li class="access-line__step access-line__step--${i + 1}"><span class="access-line__dot" aria-hidden="true"></span><span>${esc(s)}</span></li>`).join('')}</ol>
</div>`;
  return `<section class="section services bg-pink edge" id="services" aria-labelledby="services-title">
<div class="wrap">
<div class="section__head">
<h2 id="services-title" data-enter="lines">${accent(t.pricing.h2)}</h2>
<p class="lead">${esc(p.intro)}</p>${p.audience ? `
<p class="services__audience">${esc(p.audience)}</p>` : ''}
</div>
<div class="tariff" id="pricing">
${wf16}
<div class="pkgs-wrap demo" data-demo="prices">
<ul class="pkgs" role="list">
${MAIN.map((id) => card(t, items[id], config.contact_email, config)).join('\n')}
</ul>
<div class="tariff__trust">
${access}
<div class="promise"><p>${esc(p.promise)}</p>
<ol class="days" role="list" aria-hidden="true">${t.s6.c.days.map((d) => `<li>${esc(d)}</li>`).join('')}</ol>
</div>
</div>
</div>
<div class="tariff__foot">
<p class="small tariff__credit"><strong>${esc(items.check.name)}:</strong> ${esc(creditFull)}</p>
<p class="tariff__ongoing small">${esc(p.ongoing)} ${esc(t.s6.b.notDo)}</p>
<p class="small tariff__tax">${esc(t.pricing.smallPrint)}</p>
<p class="small tariff__b2b">${esc(p.b2b)}</p>
</div>
</div>
</div>
</section>`;
}

// «Nicht sicher, was passt?» strip: closes «So arbeiten wir zusammen».
export function ctaStrip(t) {
  return `<div class="ctastrip">
<p class="ctastrip__text">${esc(t.s6.cta.text)}</p>
<a class="btn btn--primary" href="#contact">${esc(t.s6.cta.button)}</a>
</div>`;
}
