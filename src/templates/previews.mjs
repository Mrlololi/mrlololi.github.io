// «Zum Ausprobieren» (Iva 16.12.2026, point 4): three drawn previews instead of screenshots, one idea each, in one frame
// with the same colours and the same line. Two styles for Iva's choice: A flat picture, B simplified screen with large
// parts (MRL_PREVIEW=B node src/build.mjs). Real text in the page's own fonts, nobody's name and no customer data.
import { esc } from './util.mjs';
import { ICONS } from '../../assets/js/kit/icons.mjs';

const STYLE = process.env.MRL_PREVIEW === 'B' ? 'B' : 'A';
const INK = 'var(--ink)', SOFT = 'var(--ink-soft)', WHITE = 'var(--card)', BAD = 'var(--error)', WIRE = 'var(--wire)', OK = 'var(--done)';
const tone = (n, k = '') => `var(--${n}${k})`;

const text = (x, y, s, { size = 14, weight = 700, fill = INK, anchor = 'start' } = {}) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
const box = (x, y, w, h, r, fill, stroke = INK, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="2"` : ''}${more}/>`;
const line = (d, stroke = INK, more = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
// An icon of the kit, its line drawn 2 units wide at any size.
const glyph = (id, x, y, size, { fill = 'none', stroke = INK } = {}) => `<g transform="translate(${x} ${y}) scale(${size / 24})" fill="none" stroke="${stroke}" stroke-width="${(48 / size).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" style="--i-fill: ${fill}">${ICONS[id].body.replace(/ class="m"/g, '')}</g>`;
const tag = (s, w) => `${box(12, 12, w, 24, 12, WHITE, WIRE)}${text(12 + w / 2, 28.5, s, { size: 13, anchor: 'middle', fill: SOFT })}`;
const tick = (x, y, r = 9, fill = OK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>${line(`M${x - r * 0.45} ${y + r * 0.05}l${r * 0.33} ${r * 0.33} ${r * 0.58}-${r * 0.68}`, WHITE)}`;

const STEPS = [['form', 'pink'], ['card', 'blue'], ['receipt', 'blue'], ['tag', 'pink'], ['unlock', 'pist'], ['mail-star', 'pist']];
const RISK = { 0: ['pink', BAD], 1: ['peach', tone('peach', '-ink')], 2: ['pist', tone('pist', '-ink')] };
const risk = (i, s, x, y, w = 62) => `${box(x, y, w, 24, 12, tone(RISK[i][0]), RISK[i][1])}${text(x + w / 2, y + 17, s, { size: 13, anchor: 'middle' })}`;

const DRAW = {
  A: {
    'ein-kauf': (p) => {
      const x = (i) => 35 + i * 50;
      return `${tag(p.tag, 76)}${line(`M${x(0)} 84H${x(3)}`)}${line(`M${x(3) + 24} 84H${x(5)}`, SOFT, ' stroke-dasharray="1 7"')}
${STEPS.map(([id, c], i) => `<circle cx="${x(i)}" cy="84" r="20" fill="${i === 4 ? WHITE : i === 5 ? tone('lav', '-tint') : tone(c)}" stroke="${i === 4 ? BAD : i === 5 ? SOFT : INK}" stroke-width="2"${i > 3 ? ' stroke-dasharray="4 4"' : ''}/>${glyph(id, x(i) - 11, 73, 22, { stroke: i === 4 ? BAD : i === 5 ? SOFT : INK, fill: i > 3 ? 'none' : WHITE })}`).join('\n')}
${line(`M${x(4)} 106V132`, BAD)}${box(98, 132, 206, 46, 23, tone('pink', '-tint'), BAD)}<circle cx="124" cy="155" r="12" fill="${BAD}"/>${line('M119.5 150.5l9 9M128.5 150.500l-9 9', WHITE)}${text(146, 161.5, p.missing, { size: 18 })}`;
    },
    musterbericht: (p) => `${box(112, 24, 178, 158, 12, tone('lav'), INK, ' transform="rotate(3 200 103)"')}${box(108, 20, 182, 164, 12, WHITE)}${box(167, 11, 64, 18, 9, tone('lav'))}
${line('M126 48h80')}${[0, 1, 2].map((i) => { const y = 64 + i * 38; return `${line(`M126 ${y + 7}h${[62, 70, 54][i]}`, SOFT)}${line(`M126 ${y + 18}h${[42, 36, 48][i]}`, WIRE)}${risk(i, p.risk[i], 208, y, 70)}`; }).join('\n')}
<g transform="rotate(-6 76 159)">${box(8, 146, 136, 30, 15, tone('peach', '-tint'), tone('peach', '-ink'))}${text(76, 166, p.tag, { size: 14, anchor: 'middle', fill: tone('peach', '-ink') })}</g>`,
    ki: (p) => `${tag(p.tag, 76)}${box(20, 60, 76, 52, 8, tone('blue'))}${line('M22 64l36 27 36-27')}${line('M104 86h18M116 80l6 6-6 6')}
${box(130, 50, 60, 72, 8, WHITE)}${line('M141 66h38M141 78h38M141 90h24', SOFT)}${line('M198 86h18M210 80l6 6-6 6')}
<circle cx="260" cy="84" r="36" fill="${tone('pist')}" stroke="${INK}" stroke-width="2"/>${glyph('person', 238, 60, 44, { fill: WHITE })}${tick(290, 112, 12)}
${text(58, 138, p.mail, { size: 13, anchor: 'middle', fill: SOFT })}${text(160, 138, p.draft, { size: 13, anchor: 'middle', fill: SOFT })}
${box(20, 150, 280, 36, 18, WHITE)}${text(160, 173, p.approve, { size: 15, anchor: 'middle' })}`,
  },
  B: {
    'ein-kauf': (p) => `${tag(p.tag, 76)}${STEPS.map(([, c], i) => { const x = 12 + (i % 3) * 100, y = 46 + Math.floor(i / 3) * 46, off = i === 4; return `${box(x, y, 96, 38, 10, off ? WHITE : tone(c, '-tint'), off ? BAD : INK, off ? ' stroke-dasharray="5 4"' : '')}${text(x + 8, y + 23.5, p.steps[i], { size: 12.5, fill: off ? BAD : INK })}${off ? line(`M${x + 78} ${y + 14.5}l9 9M${x + 87} ${y + 14.5}l-9 9`, BAD) : tick(x + 85, y + 19, 6.5)}`; }).join('\n')}
${box(12, 144, 296, 44, 12, BAD, BAD)}${line('M96 160.500l11 11M107 160.500l-11 11', WHITE)}${text(120, 172, p.missing, { size: 18, fill: WHITE })}`,
    musterbericht: (p) => `${tag(p.tag, 132)}${[0, 1, 2].map((i) => { const y = 46 + i * 48; return `${box(12, y, 296, 42, 10, WHITE)}${text(24, y + 26, p.found[i], { size: 14.5 })}${risk(i, p.risk[i], 234, y + 9)}`; }).join('\n')}`,
    ki: (p) => `${tag(p.tag, 76)}${box(12, 44, 226, 40, 12, tone('blue', '-tint'))}${glyph('mail', 22, 52, 24, { fill: tone('blue') })}${text(54, 69, p.question, { size: 14.5 })}
${box(62, 92, 246, 42, 12, WHITE)}${text(76, 118, p.draft, { size: 14.5 })}${line('M146 107h146M146 119h96', WIRE)}
${box(12, 144, 296, 44, 12, INK)}${tick(34, 166, 10)}${text(170, 171.5, p.approve, { size: 15.5, fill: WHITE, anchor: 'middle' })}`,
  },
};

// One preview, 8:5. The picture says what it shows (role img); the card's name and line stand under it.
export const preview = (it, style = STYLE) => `<svg class="pv" viewBox="0 0 320 200" role="img" aria-label="${esc(it.alt)}" focusable="false">${DRAW[style][it.key](it.draw)}</svg>`;
