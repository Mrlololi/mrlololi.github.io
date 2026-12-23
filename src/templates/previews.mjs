// «Zum Ausprobieren» (Iva 16.12.2026): three drawn previews instead of screenshots, one idea each, in one frame with the
// same colours and the same line: a simplified screen with real words. The result stands in a light pill with a coloured
// line, never in a solid bar. Real text in the page's own fonts, nobody's name and no customer data.
// v9.2 (Iva 17.12.2026): each picture is a short film; what is drawn here is its last frame (assets/js/films.js).
import { esc } from './util.mjs';
import { ICONS } from '../../assets/js/kit/icons.mjs';

const INK = 'var(--ink)', SOFT = 'var(--ink-soft)', WHITE = 'var(--card)', BAD = 'var(--error)', WIRE = 'var(--wire)', OK = 'var(--done)';
const tone = (n, k = '') => `var(--${n}${k})`;

const text = (x, y, s, { size = 14, weight = 700, fill = INK, anchor = 'start' } = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const box = (x, y, w, h, r, fill, stroke = INK, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="2"` : ''}${more}/>`;
const line = (d, stroke = INK, more = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
// An icon of the kit, its line drawn 2 units wide at any size.
const glyph = (id, x, y, size, { fill = 'none', stroke = INK } = {}) => `<g transform="translate(${x} ${y}) scale(${size / 24})" fill="none" stroke="${stroke}" stroke-width="${(48 / size).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" style="--i-fill: ${fill}">${ICONS[id].body.replace(/ class="m"/g, '')}</g>`;
const tag = (s, w) => `${box(12, 12, w, 24, 12, WHITE, WIRE)}${text(12 + w / 2, 28.5, s, { size: 13, anchor: 'middle', fill: SOFT })}`;
const tick = (x, y, r = 9, fill = OK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>${line(`M${x - r * 0.45} ${y + r * 0.05}l${r * 0.33} ${r * 0.33} ${r * 0.58}-${r * 0.68}`, WHITE)}`;

const STEPS = ['pink', 'blue', 'blue', 'pink', 'pist', 'pist'];
const RISK = { 0: ['pink', BAD], 1: ['peach', tone('peach', '-ink')], 2: ['pist', tone('pist', '-ink')] };
const risk = (i, s, x, y, w = 62) => `${box(x, y, w, 24, 12, tone(RISK[i][0]), RISK[i][1])}${text(x + w / 2, y + 17, s, { size: 13, anchor: 'middle' })}`;
// A part of the film (v9.2): kind says how it stands in the first frame (home.css, .fx--*), at when it moves (s).
const fx = (kind, at, html) => `<g class="fx fx--${kind}" style="--at:${at}s">${html}</g>`;

const DRAW = {
  // One step after the other gets its tick; «Zugang» switches off; the result appears.
  'ein-kauf': (p) => `${tag(p.tag, 76)}${STEPS.map((c, i) => {
    const x = 12 + (i % 3) * 100, y = 46 + Math.floor(i / 3) * 46, at = [0.2, 0.55, 0.9, 1.25, 2.1, 1.6][i], name = (fill) => text(x + 8, y + 23.5, p.steps[i], { size: 12.5, fill });
    if (i !== 4) return `${box(x, y, 96, 38, 10, tone(c, '-tint'))}${name(INK)}${fx('tick', at, tick(x + 85, y + 19, 6.5))}`;
    return `${fx('gone', at, box(x, y, 96, 38, 10, tone(c, '-tint')))}${fx('in', at, `${box(x, y, 96, 38, 10, WHITE, BAD, ' stroke-dasharray="5 4"')}${line(`M${x + 78} ${y + 14.5}l9 9M${x + 87} ${y + 14.5}l-9 9`, BAD)}`)}${fx('turn', at, name(BAD))}`;
  }).join('\n')}
${fx('pop', 2.8, `${box(12, 144, 296, 44, 22, tone('pink', '-tint'), BAD)}<circle cx="96" cy="166" r="11" fill="${BAD}"/>${line('M92 162l8 8M100 162l-8 8', WHITE)}${text(116, 172, p.missing, { size: 18, fill: BAD })}`)}`,
  // The three findings slide in, each gets its label.
  musterbericht: (p) => `${tag(p.tag, 132)}${[0, 1, 2].map((i) => { const y = 46 + i * 48, at = 0.2 + i * 0.6; return fx('slide', at, `${box(12, y, 296, 42, 10, WHITE)}${text(24, y + 26, p.found[i], { size: 14.5 })}${fx('pop', at + 0.35, risk(i, p.risk[i], 234, y + 9))}`); }).join('\n')}`,
  // A course date, one tap, paid, the place is booked (23.12.2026).
  kurs: (p) => `${tag(p.tag, 76)}${fx('slide', 0.2, `${box(12, 46, 296, 44, 12, tone('peach', '-tint'))}${glyph('calendar', 22, 56, 24, { fill: tone('peach') })}${text(54, 73, p.date, { size: 14.5 })}${text(296, 73, p.left, { size: 13, fill: SOFT, anchor: 'end' })}`)}
${fx('slide', 0.9, `${box(12, 98, 296, 38, 12, WHITE)}${glyph('card', 22, 105, 24, { fill: tone('blue') })}${text(54, 122, p.pay, { size: 14.5 })}`)}${fx('tick', 1.4, tick(288, 117, 9))}
${box(12, 144, 296, 44, 22, tone('pist', '-tint'), tone('pist', '-ink'))}${fx('tick', 2.1, tick(36, 166, 11))}${text(172, 171.5, p.ok, { size: 15.5, fill: tone('pist', '-ink'), anchor: 'middle' })}`,
  // The mail arrives, the draft is written, a person approves.
  ki: (p) => `${tag(p.tag, 76)}${fx('slide', 0.2, `${box(12, 44, 226, 40, 12, tone('blue', '-tint'))}${glyph('mail', 22, 52, 24, { fill: tone('blue') })}${text(54, 69, p.question, { size: 14.5 })}`)}
${fx('in', 0.9, `${box(62, 92, 246, 42, 12, WHITE)}${text(76, 118, p.draft, { size: 14.5 })}`)}${fx('draw', 1.2, line('M146 107h146', WIRE))}${fx('draw', 1.5, line('M146 119h96', WIRE))}
${box(12, 144, 296, 44, 22, tone('pist', '-tint'), tone('pist', '-ink'))}${fx('tick', 2.3, tick(36, 166, 11))}${text(172, 171.5, p.approve, { size: 15.5, fill: tone('pist', '-ink'), anchor: 'middle' })}`,
};

// One preview, 8:5. The picture says what it shows (role img); the card's name and line stand under it.
export const preview = (it) => `<svg class="pv" data-pv="${it.key}" viewBox="0 0 320 200" role="img" aria-label="${esc(it.alt)}" focusable="false">${DRAW[it.key](it.draw)}</svg>`;
