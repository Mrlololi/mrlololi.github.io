// v10.1 (Iva 23.12.2026, after the talk with Claudia): the services in the order of a launch, in detail. Used on the home
// page and, with more facts per service, on /launch-technik/. Texts: t.v10 (services, line, local); prices: t.pricing.
import { esc, prose, fill, telHref, hoursText } from './util.mjs';
import { mascotScene } from './mascots.mjs';
import { preview } from './previews.mjs';
import { icon } from '../../assets/js/kit/icons.mjs';

export const packagesOf = (t) => Object.fromEntries(t.pricing.groups.flatMap((g) => g.items).map((it) => [it.id, it]));
const TICK = '<svg class="tick" viewBox="0 0 16 16" focusable="false" aria-hidden="true"><circle cx="8" cy="8" r="7.5"/><path d="M4.6 8.3l2.2 2.2 4.6-5"/></svg>';
const CROSS = '<svg class="tick tick--no" viewBox="0 0 16 16" focusable="false" aria-hidden="true"><circle cx="8" cy="8" r="7.5"/><path d="M5.4 5.4l5.2 5.2M10.6 5.4l-5.2 5.2"/></svg>';
const PHONE = icon('phone', { size: 20 });

const points = (items) => `<ul class="sv__list" role="list">${items.map((x) => `<li>${prose(x)}</li>`).join('')}</ul>`;
const list = (title, items) => `<div class="sv__does"><h4 class="sv__k">${esc(title)}</h4>
${points(items)}</div>`;
// On the home page the list folds on phones, so five services stay easy to compare there; from tablets on it is open. The HTML
// is open (also without JS), FOLD closes it on phones right after the cards, before they are painted.
const fold = (title, items) => `<details class="sv__does sv__fold" open><summary class="sv__k">${esc(title)}</summary>
${points(items)}</details>`;
const FOLD = `<script>(()=>{const m=matchMedia('(min-width: 768px)'),d=[...document.querySelectorAll('.sv__fold')],s=()=>d.forEach(x=>{const h=x.firstElementChild;x.open=m.matches;if(m.matches){h.tabIndex=-1;h.setAttribute('aria-disabled','true')}else{h.removeAttribute('tabindex');h.removeAttribute('aria-disabled')}});s();m.addEventListener('change',s)})()</script>`;
// «Womit ich arbeite» (Iva 23.12.2026: «что я использую в лончах»): part by part, in the free place of the first card. Three cards
// side by side only; on phones and tablets the line of days right below names the tools.
const tools = (title, rows) => `<div class="svt"><p class="sv__k">${esc(title)}</p>
<dl>${rows.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join('')}</dl></div>`;
const gets = (title, text) => `<p class="sv__gets"><strong class="sv__k">${esc(title)}</strong> ${prose(text)}</p>`;
// An amount in the display font with what it covers under it; Quick-Fix has no amount, only the sentence.
// full: from tablets on the third column says it («Preis»); on phones that column is folded, so the line stays under the amount.
const price = (it, full = false) => (/\d/.test(it.price)
  ? `<p class="sv__price">${esc(it.price)}</p>\n<p class="sv__sub${full ? ' sv__sub--m' : ''}">${esc(it.priceSub)}</p>`
  : `<p class="sv__ask">${esc(it.price)}</p>`);
const ask = (href, id, label) => `<a class="btn btn--primary" href="${esc(`${href.path}?paket=${id}${href.hash}`)}">${esc(label)}</a>`;
const facts = (label, rows) => `<details class="sv__fold sv__more"><summary class="sv__k">${esc(label)}</summary>
<dl class="sv__facts">${rows.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${prose(x)}</dd></div>`).join('')}</dl></details>`;

// The drawn report: the whole tile is the link and says so (underlined words, an arrow).
const reportTile = (config, c) => (config.check_report_url ? `<a class="sv__report" href="${esc(config.check_report_url)}">
${preview({ key: 'musterbericht', alt: c.exampleAlt, draw: c.exampleDraw })}
<span class="sv__report-t"><span class="sv__report-n">${esc(c.example[0])}</span><span class="sv__report-l">${esc(c.example[1])}</span></span>
</a>` : '');

const MASCOT = { launch: [0, 'think'], check: [2, 'joy'], quick: [1, 'idle'] };

// The three launch services. full: the page /launch-technik/ (more facts, no links to itself); H: the heading level.
export function launchCards(t, config, { full = false, href, more = '' } = {}) {
  const v = t.v10.services;
  const pk = packagesOf(t);
  const hours = hoursText(t, config);
  const card = (id) => {
    const c = v[id];
    const it = pk[id];
    const extra = id === 'launch' ? `${gets(v.gets, c.gets)}${full ? '' : `\n${tools(v.tools, c.tools)}`}`
      : id === 'check' ? `${gets(v.gets, c.gets)}\n${reportTile(config, c)}`
        : `<dl class="sv__ways">${c.ways.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${fill(esc(x), { hours })}</dd></div>`).join('')}</dl>`;
    const links = id !== 'quick' ? (more && !full ? `<a class="text-link" href="${esc(more)}${id === 'check' ? '#pkg-check' : ''}">${esc(c.more)}</a>` : '')
      : `<a class="text-link sv__call" href="${telHref(config)}">${PHONE}<span>${esc(c.call)} <span class="tel__n">${esc(config.phone)}</span></span></a>`;
    const small = `<p class="sv__small">${prose(c.small)}${c.smallLink ? ` <a href="${esc(`${href.path}?paket=klein${href.hash}`)}">${esc(c.smallLink)}</a>` : ''}</p>`;
    const actions = `<div class="sv__actions">${ask(href, id, c.button)}${links}</div>`;
    // full: three columns that do not know each other's heights; home: rows that line up over the three cards (subgrid).
    const col = full ? ['<div class="sv__col">', '</div>\n<div class="sv__col">', '</div>'] : ['', '', ''];
    return `<li class="sv sv--${id} card" id="pkg-${id}">
${col[0]}<div class="sv__head"><p class="sv__time">${esc(c.time)}</p>${full ? '' : mascotScene(`sv-${id}`, [MASCOT[id]], 'sv__mascot')}
<h3 class="sv__name">${esc(it.name)}</h3>
<p class="sv__line2">${esc(c.sub)}</p></div>
<div class="sv__cost">${price(it, full)}</div>
<p class="sv__result">${prose(c.result)}</p>
${full ? `${actions}\n${small}` : ''}${full ? `${col[1]}${list(v.does, c.does)}` : `<div class="sv__body">${fold(v.does, c.does)}`}
<div class="sv__extra">${extra}</div>
${full ? '' : '</div>\n'}${full ? `${col[2]}\n${facts(v.facts, c.full)}` : `${actions}\n${small}`}
</li>`;
  };
  // Home (Iva 24.12.2026): the two services before a launch belong together, with a small gap between them, under one red edge;
  // the help during the launch stands apart under the blue one. The red line over all three cards (23.12.) is gone.
  const group = (key, ids) => `<div class="svs__group svs__group--${key}">
<p class="svs__label" id="svs-${key}">${esc(v.groups[key])}</p>
<ul class="svs__list" role="list" aria-labelledby="svs-${key}">
${ids.map(card).join('\n')}
</ul>
</div>`;
  return `<div class="svs${full ? ' svs--full' : ''}">
${full ? `<ul class="svs__list" role="list">
${['launch', 'check', 'quick'].map(card).join('\n')}
</ul>` : `${group('before', ['launch', 'check'])}
${group('during', ['quick'])}`}
${FOLD}
</div>`;
}

// The two services for courses on site, in the same structure.
export function localCards(t, { href, links }) {
  const v = t.v10.services;
  const L = t.v10.local;
  const pk = packagesOf(t);
  return `<ul class="svs__list svs__list--two" role="list">
${['kurse', 'website'].map((id) => `<li class="sv sv--${id} card" id="pkg-${id}">
<div class="sv__head"><h3 class="sv__name">${esc(pk[id].name)}</h3></div>
<div class="sv__cost">${price(pk[id])}</div>
<p class="sv__result">${prose(L[id].result)}</p>
${fold(v.does, L[id].does)}
<div class="sv__extra">${gets(v.gets, L[id].gets)}</div>
<div class="sv__actions">${ask(href, id, L[id].button)}<a class="text-link" href="${esc(links[id])}">${esc(L[id].more)}</a></div>
</li>`).join('\n')}
</ul>
${FOLD}`;
}

// Home on phones (24.12.2026): the first two stops, then a button for all six. As with FOLD the HTML is open (also without JS)
// and the script right after the list closes it before it is painted; from 768 px on it stays open. After the button the
// focus stands on the third stop.
const SHORT = `<script>(()=>{const m=matchMedia('(min-width: 768px)'),l=document.currentScript.previousElementSibling,b=l.querySelector('.ll__all');let o=false;const s=()=>{b.hidden=m.matches||o;l.classList.toggle('ll--short',!b.hidden)};s();m.addEventListener('change',s);b.addEventListener('click',()=>{o=true;s();const h=l.querySelectorAll('.ll__name')[2];h.tabIndex=-1;h.focus({preventScroll:true})})})()</script>`;

// The launch as a line of days: six stops, what can go wrong there, what is checked before, with which tools.
// A picture with text, nothing to click but the button under it (short: home on phones).
export function launchLine(t, { short = false } = {}) {
  const L = t.v10.line;
  return `<div class="ll card">
<p class="ll__legend"><span>${CROSS}${esc(L.risk)}</span><span>${TICK}${esc(L.test)}</span></p>
<ol class="ll__list" role="list">
${L.stops.map((s) => `<li class="ll__stop">
<p class="ll__day">${esc(s.day)}</p>
<span class="ll__dot">${icon(s.icon, { size: 32 })}</span>
<h3 class="ll__name">${esc(s.name)}</h3>
<p class="ll__risk">${CROSS}<span><span class="sr-only">${esc(L.risk)}: </span>${prose(s.risk)}</span></p>
<p class="ll__test">${TICK}<span><span class="sr-only">${esc(L.test)}: </span>${prose(s.test)}</span></p>
<p class="ll__tools"><strong>${esc(L.tools)}:</strong> ${esc(s.tools)}</p>
</li>`).join('\n')}
</ol>${short ? `
<button class="ll__all" type="button" hidden>${esc(L.all)}</button>` : ''}
</div>${short ? `
${SHORT}` : ''}`;
}

// /launch-technik/: the launch day as a booking («Den Launch-Tag reservieren»).
export function launchDay(t, href) {
  const D = t.v10.day;
  return `<ol class="day" role="list">
${D.steps.map(([k, x], i) => `<li class="day__step card"><span class="svc-step__n" aria-hidden="true">${i + 1}</span><div><h3 class="day__name">${esc(k)}</h3><p>${esc(x)}</p></div></li>`).join('\n')}
</ol>
<p class="day__extra"><strong>${esc(D.extra[0])}</strong> ${esc(D.extra[1])}</p>
<div class="card svc-box day__know"><h3>${esc(D.know)}</h3>
<ul class="svc-list">${D.facts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
<p>${ask(href, 'quick', D.button)}</p>`;
}

