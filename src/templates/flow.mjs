// The three small films of the service cards on the home page (v10.3, Iva 25.12.2026), after the loop and the counter of v9.2.
// All three have the same frame. The HTML is the finished picture; assets/js/films.js plays it once when it comes into view and
// again on a tap (kit/film.js, home.css). v10.2: src/_alt/v10-2/flow.mjs.
import { esc, fill } from './util.mjs';
import { heroMascots } from './mascots.mjs';

const tick = '<svg class="tick" viewBox="0 0 16 16" focusable="false" aria-hidden="true"><circle cx="8" cy="8" r="7.5"/><path d="M4.6 8.3l2.2 2.2 4.6-5"/></svg>';
const film = (t, kind, label, html) => `<figure class="film film--${kind}">
<div class="film__pic fl9" role="group" aria-label="${esc(label)}">
${html}
</div>
<figcaption class="fd-note">${esc(t.s6.b.simplified)}</figcaption>
</figure>`;

// «Formular, ActiveCampaign, Zahlung, Kurs offen», two by two. setup: the boxes appear one after the other and get connected,
// Logik and Lösung stand on the first two. test: everything is connected already, a dot runs through and every box gets its
// tick, Live waits at the end.
export function loopFilm(t, kind, label) {
  const test = kind === 'test';
  const mascots = (n) => ((test ? n === 4 : n < 3) ? heroMascots(t, n) : '');
  const stop = (name, i) => `<span class="fl9__stop fl9__stop--${i + 1}">${mascots(i + 1)}<span class="fl9__slot"><span class="fl9__node">${esc(name)}</span>${test ? tick : ''}</span></span>`;
  const wire = (i) => `<span class="fl9__wire fl9__wire--${i}"><span class="fl9__line"></span>${test ? '<span class="fl9__run"></span>' : ''}</span>`;
  return film(t, kind, label, t.hero.flow.nodes.map((name, i) => `${i ? `${wire(i)}\n` : ''}${stop(name, i)}`).join('\n'));
}

// «Formular, CRM»: the line has a gap, then it closes and the counter runs to «47/47 angekommen». Lösung stands on the CRM.
export function gapFilm(t, label) {
  const d = t.s4.fixDemo.signup;
  const [num, ...word] = d.count.split(' ');
  const node = (n, name) => `<span class="fl9__stop fl9__stop--${n}">${n === 2 ? heroMascots(t, 2, '-gap') : ''}<span class="fl9__slot"><span class="fl9__node">${esc(name)}</span></span></span>`;
  return film(t, 'gap', label, `${node(1, d.from)}
<span class="fl9__wire fl9__wire--1"><span class="fl9__line"></span><span class="fl9__gap"></span><span class="fl9__run"></span></span>
${node(2, d.to)}
<p class="film__count">${tick}<span class="film__num">${fill(esc(num), { n: '<span class="film__n">47</span>' })}</span> ${esc(word.join(' '))}</p>`);
}
