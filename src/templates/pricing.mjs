import { esc, accent, note } from './util.mjs';

// Stage 6: «Leistungen und Preise» in one glance. On top the five «Welches Paket passt?» lines as
// jump links (the target card gets a short ring, CSS :target). Three main cards (name, price, one
// calm picture of the solved state, one sentence, at most four bullets, «Mehr zu …», «Anfragen»),
// then «Weitere Leistungen» as plain rows, the 30-day promise as one line, the tax line as small print.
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
  // Design v7 Stage 3 (MRL-05): scanner passes Formular, SPF & Mail, Kurszugang; red node turns green «geprüft».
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
// Stage 6b: the Technik-Check card gets no «Mehr …» link (the card says enough); the others in the right
// case («Mehr zu KI-Antwortentwürfen»). Stage 7b-S: the Betreuung row links its page (/activecampaign-einrichten/),
// so the home body links all five service pages.
const NO_MORE = new Set(['check']);
const moreLink = (t, id, cls) => {
  const page = pageFor(t, id);
  return NO_MORE.has(id) || !page ? '' : `<a class="${cls}" href="${page.path}">${esc(page.moreLabel ?? `${t.services.ui.more} ${page.short}`)}</a>`;
};

function card(t, it, email, config) {
  const c = t.s6.pricing.cards[it.id];
  const s = t.s4.starter;
  // Stage 6h: the Technik-Check card asks in its own words; its availability comes from config.notes.
  // R1 (December release): the 20-minute line and the separate referral line are gone (the referral is in
  // the crediting bullet, with the dated winter note); the one availability value.
  const isCheck = it.id === 'check';
  const when = isCheck ? note(config, 'availability', t.lang) : '';
  const winter = isCheck ? note(config, 'credit_winter', t.lang) : '';
  const bullets = c.bullets.map((b, i) => (winter && i === c.bullets.length - 1 ? `${b} ${winter}` : b));
  const extra = isCheck ? `${c.note ? `<p class="item__note small">${esc(c.note)}</p>\n` : ''}${when ? `<p class="item__when">${esc(when)}</p>` : ''}${config.check_report_url && t.lang === 'de' ? `\n<a class="item__report text-link" href="${esc(config.check_report_url)}">${esc(s.checkReport)}</a>` : ''}` : '';
  const badge = it.id === 'check' ? `<span class="label label--lav item__badge">${esc(t.s4.starter.recommended)}</span>` : '';
  return `<li class="item item--${it.id} card card--lift" id="pkg-${it.id}">
<div class="item__head">${badge}<h3 class="item__name">${esc(it.name)}</h3>
<p class="item__price">${esc(it.price)}</p></div>
${VIZ[it.id](t)}
<p class="item__line">${esc(c.line)}${c.scope ? `<span class="item__scope">${esc(c.scope)}</span>` : ''}</p>
<ul class="item__bullets" role="list">${bullets.map((b) => `<li><span>${esc(b)}</span></li>`).join('')}</ul>
<div class="item__actions">
${moreLink(t, it.id, 'item__more')}
${isCheck ? `<a class="btn btn--sm btn--primary item__cta" href="${ask(t, email, it)}">${esc(s.checkAsk)}</a>` : `<a class="btn btn--sm btn--primary item__cta" href="${ask(t, email, it)}">${esc(t.pricing.cta)}<span class="sr-only">: ${esc(it.name)}</span></a>`}
${extra}
</div>
</li>`;
}

export function pricing(t, config) {
  const p = t.s6.pricing;
  const w = p.wf16;
  const items = Object.fromEntries(t.pricing.groups.flatMap((g) => g.items).map((it) => [it.id, it]));
  const firstId = w.options[0][0];
  const wf16 = `<div class="wf16 card" data-wf16 data-home="${esc(t.paths.home)}">
<p class="wf16__row"><label class="wf16__prefix" for="wf16-goal">${esc(w.prefix)}</label><select class="wf16__select" id="wf16-goal" aria-label="${esc(w.label)}">${w.options.map(([id, text]) => `<option value="${id}" data-name="${esc(items[id].name)}">${esc(text)}</option>`).join('')}</select></p>
<p class="wf16__out" aria-live="polite"><span class="wf16__match">${esc(w.match)}</span> <strong class="wf16__name">${esc(items[firstId].name)}</strong> <a class="btn btn--secondary btn--sm wf16__go" href="${esc(`${t.paths.home}?paket=${firstId}#contact`)}">${esc(w.go)}</a></p>
</div>`;
  const access = `<div class="access-line card" data-enter role="group" aria-label="${esc(p.access.label)}">
<p class="access-line__lead">${esc(p.access.lead)}</p>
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
${access}
<div class="promise-row">
<div class="promise"><p>${esc(p.promise)}</p>
<ol class="days" role="list" aria-hidden="true">${t.s6.c.days.map((d) => `<li>${esc(d)}</li>`).join('')}</ol>
</div>
</div>
</div>
<div class="tariff__foot">
<p class="tariff__ongoing">${esc(p.ongoing)}</p>
<p class="notdo-line">${esc(t.s6.b.notDo)}</p>
<p class="small tariff__tax">${esc(t.pricing.smallPrint)}</p>
<p class="tariff__b2b">${esc(p.b2b)}</p>
</div>
</div>
</div>
</section>`;
}

// «Nicht sicher, was passt?» strip: closes «So arbeiten wir zusammen» and the references.
export function ctaStrip(t) {
  return `<div class="ctastrip">
<p class="ctastrip__text">${esc(t.s6.cta.text)}</p>
<a class="btn btn--primary" href="#contact">${esc(t.s6.cta.button)}</a>
</div>`;
}
