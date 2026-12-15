import { esc } from './util.mjs';
import { hero, tools } from './hero.mjs';
import { problems } from './problems.mjs';
import { videoBlock, stepStrip } from './video.mjs';
import { pricing } from './pricing.mjs';
import { references, projects } from './references.mjs';
import { processSteps, about, faq, contact } from './sections.mjs';

// v8.1 point 9: one drawn object per section in the free margin, only from 1440 px (CSS .rand; below that the images
// are not rendered, so they are never fetched). Pure decoration: empty alt, hidden from screen readers, no motion.
const MARGIN = [
  ['class="hero ', 'plug', 'l', 44], ['id="problems"', 'cable-reel', 'r', 50], ['id="video"', 'portal', 'l', 50], ['id="services"', 'checklist', 'r', 34],
  ['id="process"', 'key', 'l', 50], ['id="references"', 'card', 'r', 40], ['id="about"', 'stopwatch', 'l', 50], ['id="faq"', 'loupe', 'l', 55], ['id="contact"', 'mail-trio', 'r', 50],
];
function withMargin(html) {
  return MARGIN.reduce((h, [mark, name, side, top]) => h.replace(new RegExp(`<section [^>]*${mark}[^>]*>`), (tag) => `${tag}\n<img class="rand rand--${side}" style="top:${top}%" src="/assets/img/breit/obj-${name}.svg" width="160" height="160" loading="lazy" decoding="async" alt="" aria-hidden="true">`), html);
}

// Stage 6 order: one message per block, one main action (the free first call). Block 3 is the
// video on the German page; the English page shows the four steps until its video exists.
// Stage 6f (4.11.2026): «Über mich» before «Eigene Projekte»; the second CTA band is gone.
export function home(t, config) {
  return withMargin([
    hero(t, config),
    tools(t),
    problems(t),
    t.s6.video ? videoBlock(t) : stepStrip(t),
    pricing(t, config),
    processSteps(t),
    references(t, config),
    about(t, config),
    projects(t, config),
    faq(t),
    contact(t, config),
    `<a class="float-cta btn btn--primary btn--sm" href="#contact" data-float-cta hidden>${esc(t.hero.floatCta || t.hero.primary)}</a>`,
  ].join('\n'));
}
