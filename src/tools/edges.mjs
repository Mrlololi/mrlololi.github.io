// v9 (Iva 16.12.2026): the screen edges of wide screens, three variants to choose from. Small figures from our own icon
// module (same 24 grid and line weight), low contrast, drawn into repeating SVG tiles. Usage: node src/tools/edges.mjs
// a-l / a-r: many small scattered figures; b-l / b-r: soft bands (used as a mask, the section gives the colour);
// c-l / c-r: a few tiny accents. The side next to the content is x = 0 on the right tile and x = 272 on the left one.
import { writeFile, mkdir } from 'node:fs/promises';
import { ICONS } from '../../assets/js/kit/icons.mjs';

const out = new URL('../../assets/img/edges/', import.meta.url);
await mkdir(out, { recursive: true });
const INK = '#2B2A33';
const body = (id) => ICONS[id].body.replace(/style="fill: var\(--i-fill, none\)"/g, 'fill="#fff" fill-opacity=".75"').replace(/ class="m"| pathLength="1"/g, '');
const fig = (id, x, y, s, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${(s / 24).toFixed(3)}) translate(-12 -12)" stroke-width="${(1.75 * 24 / s * 1.15).toFixed(2)}">${body(id)}</g>`;
const spark = (x, y, s) => `<path d="M${x} ${y - s}L${x + s * 0.25} ${y - s * 0.25}L${x + s} ${y}L${x + s * 0.25} ${y + s * 0.25}L${x} ${y + s}L${x - s * 0.25} ${y + s * 0.25}L${x - s} ${y}L${x - s * 0.25} ${y - s * 0.25}Z" fill="#fff" fill-opacity=".75" stroke-width="1.6"/>`;
const dot = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/>`;
const ring = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".75" stroke-width="1.6"/>`;
const svg = (w, h, inner, op) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"><g opacity="${op}">${inner}</g></svg>\n`;

// A: distance from the content in x; the left tile is mirrored. Inner column 22-108 (fits from 1440 px), outer 140-250.
const A = {
  r: [['mail', 46, 50, 38, -8], ['tag', 96, 118, 32, 6], ['unlock', 38, 190, 36, 8], ['receipt', 92, 262, 34, -6], ['calendar', 42, 338, 38, 5], ['card', 94, 412, 36, -9], ['mail-star', 44, 486, 38, 7], ['form', 92, 560, 34, -5], ['key', 42, 632, 38, 10],
    ['form', 168, 84, 36, 8], ['key', 226, 152, 34, -12], ['calendar', 166, 226, 34, -6], ['mail', 228, 300, 36, 9], ['blocks', 168, 376, 36, -4], ['tag', 226, 448, 32, 8], ['receipt', 170, 522, 36, 6], ['card', 226, 596, 36, -8], ['unlock', 168, 664, 34, -7]],
  l: [['card', 44, 78, 38, 8], ['calendar', 94, 150, 34, -7], ['mail', 40, 222, 36, -6], ['key', 94, 298, 36, 12], ['form', 42, 372, 36, 6], ['unlock', 92, 444, 34, -8], ['tag', 42, 516, 34, 8], ['blocks', 94, 590, 36, 5], ['receipt', 42, 660, 36, -7],
    ['mail-star', 168, 46, 38, -6], ['unlock', 226, 116, 34, 8], ['tag', 168, 188, 32, -8], ['blocks', 228, 262, 36, 6], ['receipt', 168, 336, 34, 8], ['mail', 226, 410, 36, -9], ['card', 168, 482, 36, 7], ['calendar', 228, 556, 36, -5], ['form', 168, 628, 34, 9]],
};
const bits = [[72, 84], [20, 138], [70, 224], [118, 300], [66, 450], [16, 560], [120, 640], [196, 120], [250, 220], [196, 340], [252, 380], [198, 560], [254, 520]];
for (const side of ['l', 'r']) {
  const x = (v) => (side === 'l' ? 272 - v : v);
  const figs = A[side].map(([id, a, y, s, r]) => fig(id, x(a), y, s, r)).join('');
  const small = bits.map(([a, y], i) => (i % 3 === 0 ? spark(x(a), y, 7) : i % 3 === 1 ? dot(x(a), y, 2.4) : ring(x(a), y, 4))).join('');
  await writeFile(new URL(`a-${side}.svg`, out), svg(272, 720, figs + small, 0.34));
  // B: two waves that meet themselves after 900 px; only the alpha counts (mask).
  const m = side === 'l' ? '' : ' transform="translate(320 0) scale(-1 1)"';
  const wave = (a, b, c) => `M0 0H${a}C${a + b} 150 ${a + c} 300 ${a - 20} 450S${a - b} 750 ${a} 900H0Z`;
  await writeFile(new URL(`b-${side}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 900" preserveAspectRatio="none"><g${m}><path d="${wave(236, 70, 60)}" fill="#000" fill-opacity=".45"/><path d="${wave(150, -60, -40)}" fill="#000" fill-opacity=".55"/></g></svg>\n`);
  // C: five tiny accents per section.
  const c = side === 'l' ? [[40, 70, 0], [82, 118, 1], [58, 300, 2], [96, 352, 0]] : [[70, 150, 0], [34, 196, 1], [88, 226, 2], [52, 400, 0]];
  await writeFile(new URL(`c-${side}.svg`, out), svg(272, 460, c.map(([a, y, k]) => (k === 0 ? spark(x(a), y, 10) : k === 1 ? dot(x(a), y, 3) : ring(x(a), y, 5.5))).join(''), 0.4));
}
console.log('edges: a, b, c written');
