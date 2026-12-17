// The two small films of the home page (v9.2, Iva 17.12.2026), back from v8 in a calm form. The HTML is the finished
// picture; assets/js/films.js plays it (kit/film.js).
import { esc, fill } from './util.mjs';
import { heroMascots } from './mascots.mjs';
import { icon } from '../../assets/js/kit/icons.mjs';

const tick = '<svg class="tick" viewBox="0 0 16 16" focusable="false"><circle cx="8" cy="8" r="7.5"/><path d="M4.6 8.3l2.2 2.2 4.6-5"/></svg>';

// «Formular, ActiveCampaign, Zahlung, Kurs offen»: the line runs on, each stop lights up; Logik, Lösung and Live stand
// on their stops (they hop when theirs lights up and answer a tap).
// loop: two by two on every width (beside the taller card with the counter).
export function flowFilm(t, { loop = false } = {}) {
  const { nodes, label } = t.hero.flow;
  const stop = (name, i) => `<span class="fl9__stop fl9__stop--${i + 1}">${heroMascots(t, i + 1) || `<span class="fl9__icon">${icon('card', { size: 32 })}</span>`}<span class="fl9__node">${esc(name)}${tick}</span></span>`;
  const wire = (i) => `<span class="fl9__wire fl9__wire--${i}"><span></span></span>`;
  return `<figure class="fl9${loop ? ' fl9--loop' : ''}" aria-label="${esc(label)}">
${nodes.map((name, i) => `${i ? `${wire(i)}\n` : ''}${stop(name, i)}`).join('\n')}
</figure>`;
}

// «0/47 -> 47/47 angekommen»: sign-ups fly from the form to the CRM, two get lost, «Prüfen + Wiederholen» brings them.
export function signupFilm(t) {
  const d = t.s4.fixDemo.signup;
  const [num, ...word] = d.count.split(' ');
  const dots = [0, 1, 2, 3, 4, 5].map((i) => `<span class="sig__lane${i === 1 || i === 4 ? ' sig__lane--lost' : ''}" style="--i:${i}"><span class="sig__dot"></span></span>`).join('');
  return `<figure class="fixdemo fixdemo--signup sig9">
<div role="img" aria-label="${esc(d.alt)}">
<div class="sig">
<span class="sig__box">${esc(d.from)}</span>
<span class="sig__pipe"><span class="sig__fill"></span><span class="sig__gap"></span><span class="sig__track">${dots}</span></span>
<span class="sig__box sig__box--to">${esc(d.to)}</span>
<span class="sig__retry">${esc(d.retry)}</span>
</div>
<p class="sig__count"><span class="fd-was">${esc(t.s6.b.before.signup)}</span><span class="fd-to">→</span>${tick}<span class="sig__num">${fill(esc(num), { n: '<span class="sig__n">47</span>' })}</span> <span class="sig__word">${esc(word.join(' '))}</span></p>
</div>
<figcaption class="fd-note">${esc(t.s6.b.simplified)}</figcaption>
</figure>`;
}
