import { readFileSync } from 'node:fs';
import { esc, fill } from './util.mjs';

// The course booking demo on /kursanmeldung/ (23.12.2026): on the left the customer's phone, on the right what the
// studio sees. Two modes: «today» (six messages for one place) and «with online booking» (choose, name, pay, done).
// The HTML is the finished booking, so the page explains itself without JavaScript; assets/js/kursdemo.js makes it
// clickable. Everything is made up; nothing is sent, paid or stored.

export const kursDemoCss = readFileSync(new URL('../../assets/css/kursdemo.css', import.meta.url), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/\n{2,}/g, '\n').trim();

const TOTAL = 8;
export const left = (t, n) => (n < 2 ? t.kursDemo.left[n] : fill(t.kursDemo.left[2], { n }));

export function kursDemo(t) {
  const k = t.kursDemo;
  const [date, time, free, before] = k.dates[0];
  const name = k.nameDefault;
  const guests = [...k.guests.slice(0, TOTAL - free).map((g) => [g, false]), [name, true]];
  const vars = { name: esc(name), price: esc(k.price), before: esc(before) };
  return `<div class="kd card" data-kd data-mode="neu" aria-label="${esc(k.label)}" role="group">
<div class="kd__top">
<div class="kd__modes" role="group" aria-label="${esc(k.label)}">
<button class="kd__mode" type="button" data-to="alt" aria-pressed="false">${esc(k.modes[0])}</button><button class="kd__mode" type="button" data-to="neu" aria-pressed="true">${esc(k.modes[1])}</button>
</div>
<span class="label label--peach">${esc(k.tag)}</span>
</div>
<div class="kd__grid">
<div class="kd__side">
<h3 class="kd__h">${esc(k.phone)}</h3>
<div class="kd__phone"><div class="kd__screen" aria-live="polite">
<p class="kd__course">${esc(k.course)}<span class="kd__price">${esc(k.price)}</span></p>
<div class="kd__done"><span class="kd__ok" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>
<p class="kd__big">${fill(esc(k.doneT), { name: esc(name) })}</p>
<p>${esc(date)}, ${esc(time)}</p>
<p>${esc(k.doneP)}</p></div>
</div></div>
</div>
<div class="kd__side kd__side--desk" id="kd-desk">
<h3 class="kd__h">${esc(k.desk)}</h3>
<div class="kd__desk">
<div class="kd__list">
<p class="kd__list-t"><strong>${fill(esc(k.listT), { date: esc(date) })}</strong> <span class="kd__count">${fill(esc(k.count), { a: guests.length, b: TOTAL })}</span></p>
<span class="kd__bar" aria-hidden="true"><i style="width:${(guests.length / TOTAL) * 100}%"></i></span>
<ul role="list">${guests.map(([g, fresh]) => `<li${fresh ? ' class="is-new"' : ''}>${esc(g)}<span class="sr-only">, ${esc(k.paid)}</span></li>`).join('')}</ul>
<p class="kd__legend">${esc(k.paid)}</p>
</div>
<ol class="kd__log" role="list">${k.log.map((x) => `<li>${fill(esc(x), vars)}</li>`).join('')}</ol>
<p class="kd__effort"><span>${esc(k.effort[0])}</span> <strong>${esc(k.effort[1])}</strong> <span>${esc(k.effort[2])}</span></p>
</div>
</div>
</div>
<p class="kd__note">${esc(k.note)}</p>
<script type="application/json" class="kd__data">${JSON.stringify({ ...k, total: TOTAL }).replace(/</g, '\\u003c')}</script>
</div>`;
}
