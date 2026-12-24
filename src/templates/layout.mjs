import { readFileSync } from 'node:fs';
import { esc, absUrl, join, holidayScript } from './util.mjs';
import { alternatesFor, jsonLd } from './seo.mjs';
import { lockup, wordmark, iconTight, taglineHtml, WHITE } from './brand.mjs';
import { footerMascots } from './mascots.mjs';
import { icon, iconSymbols } from '../../assets/js/kit/icons.mjs';

// Sources of truth: assets/css/components.css (tokens and shared components, Stage 6), kit.css (card
// kinds and icons, Stage 7b) and main.css, inlined in this order; comments and safe whitespace stripped.
export const minifyCss = (s) => {
  const strings = [];
  return s
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(["'])(?:\\.|(?!\1).)*\1/g, (m) => `\0${strings.push(m) - 1}\0`)
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,>~])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
    .replace(/\0(\d+)\0/g, (_, i) => strings[i])
    .trim();
};
const css = minifyCss(['components', 'kit', 'main'].map((f) => readFileSync(new URL(`../../assets/css/${f}.css`, import.meta.url), 'utf8')).join('\n'));

// page: { key, path, altPath, title, description, noindex?, ogImage?, ld? }. Every indexable page has a
// canonical; hreflang only where a DE/EN pair exists (the Ratgeber is German only).
// ratgeber: true once the Ratgeber is live (config.ratgeber_live and at least one article).
// qualitaet (17.11.2026): true when /qualitaet/ is built (src/content/qualitaet.json exists): the German
// footer then links «Prüfprotokoll» next to the legal links.
export function layout({ t, other, config, page, main, ratgeber = false, qualitaet = false }) {
  const isHome = page.key === 'home';
  // Stage 7a: the footer three are on every page; the mascot modules are preloaded only where the
  // page itself shows mascots (service pages load them later, for the footer).
  const bodyMascots = isHome || /class="[^"]*\bmascot\b/.test(main);
  const alts = alternatesFor(page.path);
  const canonical = !page.noindex;
  const ogImage = absUrl(config, page.ogImage || `/og-image-${t.lang}.png`);

  const head = join([
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    // Stage 7b: the main site has no dark theme (design system 1); the «dark» gate runs only emulate the OS.
    '<meta name="color-scheme" content="light">',
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    page.noindex && '<meta name="robots" content="noindex">',
    canonical && `<link rel="canonical" href="${absUrl(config, page.path)}">`,
    alts && `<link rel="alternate" hreflang="de" href="${absUrl(config, alts.de)}">`,
    alts && `<link rel="alternate" hreflang="en" href="${absUrl(config, alts.en)}">`,
    alts && `<link rel="alternate" hreflang="x-default" href="${absUrl(config, alts.de)}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="mrlololi">',
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    canonical && `<meta property="og:url" content="${absUrl(config, page.path)}">`,
    `<meta property="og:image" content="${ogImage}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:locale" content="${t.ogLocale}">`,
    `<meta property="og:locale:alternate" content="${other.ogLocale}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(page.title)}">`,
    `<meta name="twitter:description" content="${esc(page.description)}">`,
    `<meta name="twitter:image" content="${ogImage}">`,
    '<meta name="theme-color" content="#F4C9D3">',
    '<link rel="icon" href="/assets/brand/favicon.ico" sizes="16x16 32x32 48x48">',
    '<link rel="icon" href="/assets/brand/favicon.svg" type="image/svg+xml">',
    '<link rel="apple-touch-icon" href="/assets/brand/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">',
    '<link rel="preload" href="/assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="preload" href="/assets/fonts/atkinson-hyperlegible-next-latin.woff2" as="font" type="font/woff2" crossorigin>',
    // The h1 accent words: without this they fall back to Georgia on a cold cache (font-display: swap).
    '<link rel="preload" href="/assets/fonts/eb-garamond-italic-500.woff2" as="font" type="font/woff2" crossorigin>',
    // The stylesheet is inlined at build time (saves a render-blocking request on slow phones).
    // page.css: page-only rules (e.g. /qualitaet/), appended for that page alone.
    `<style>${css}${page.css ? `
${page.css}` : ''}</style>`,
    // Runs before first paint: marks JS as available (the CSS lays out the JS versions of the demos).
    `<script>document.documentElement.classList.add('js')</script>`,
    // v8.2: after the holidays their lines hide themselves (only on pages built during them).
    holidayScript(config),
    // main.js is fetched only after the first frame is on screen, so the headline (LCP) never
    // waits for it; the page works without it until then ("Menü" link, example result).
    // main.js in turn loads the GSAP files after load (home pages only).
    `<script type="module">requestAnimationFrame(()=>requestAnimationFrame(()=>import('/assets/js/main.js')))</script>`,
    // main.js's own imports are fetched early at low priority, so they are ready when it runs.
    ...['kit/motion', 'kit/enter', ...(bodyMascots ? ['mascots', 'kit/mascot-react', 'kit/mascot-art'] : [])].map((m) => `<link rel="modulepreload" href="/assets/js/${m}.js" fetchpriority="low">`),
    // Stage 5: the business and Iva (#business, #iva) on every page, plus the page's own nodes.
    jsonLd(t, config, page.ld || []),
  ]);

  // Stage 7b: the icon symbols this page uses through <use href="#i-…"> (design system 3.2), right after <body>.
  const top = header({ t, page, isHome, variant: config.header_variant || 'light' });
  const bottom = footer({ t, page, ratgeber, qualitaet });
  const ids = [...new Set([...(top + main + bottom).matchAll(/href="#i-([\w-]+)"/g)].map((m) => m[1]))];
  const symbols = ids.length ? `${iconSymbols(ids)}\n` : '';

  return `<!doctype html>
<html lang="${t.lang}">
<head>
${head}
</head>
<body class="page-${page.key}">
${symbols}<a class="skip" href="#main">${esc(t.ui.skip)}</a>
${top}
<main id="main" tabindex="-1">
${main}
</main>
${bottom}
<script type="application/json" id="mascot-say">${JSON.stringify({ one: t.brand.pokeOne, many: t.brand.pokeMany, and: t.brand.and }).replace(/</g, '\\u003c')}</script>
</body>
</html>
`;
}

// Stage 6f/6g: the one control for all moving pictures (WCAG 2.2.2): «Bewegung pausieren» in the
// header (next to «Menü» on phones) and in the footer, the same state (loops.js, localStorage).
// Hidden without JS (nothing moves then): CSS html:not(.js), so its place is there from the first paint.
const motionIcon = '<svg class="motion-toggle__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="motion-toggle__pause" d="M9 6v12M15 6v12"/><path class="motion-toggle__play" d="M8 5.5v13l10.5-6.5z"/></svg>';
const motionToggle = (t, cls = '') => `<button class="motion-toggle btn btn--secondary btn--sm${cls ? ` ${cls}` : ''}" type="button" aria-pressed="false" data-pause-label="${esc(t.ui.motionPause)}" data-play-label="${esc(t.ui.motionPlay)}">${motionIcon}<span class="motion-toggle__text">${esc(t.ui.motionPause)}</span></button>`;

// R7 (25.11.2026): tiny inline script right after </header> wires the phone disclosure menu before
// main.js loads, so the very first tap opens at the top (never jumps to #footer-nav). Focus stays
// inside the open menu (Tab/Shift+Tab), Escape closes it, and the header stays visible while open.
// v8.1: while open, .site-nav::before covers the page below the header; a tap there lands on the nav
// itself and only closes the menu (nothing under it is clicked, focused or opened); so does a tap on a free spot of the header.
const navScript = '<script>(()=>{const h=document.querySelector("[data-header]"),n=h&&h.querySelector(".site-nav"),b=n&&n.querySelector(".site-nav__toggle"),l=n&&n.querySelector(".site-nav__list");if(!b||!l)return;const s=o=>{n.classList.toggle("is-open",o);b.setAttribute("aria-expanded",String(o));if(o)h.classList.remove("is-hidden");};n.dataset.navInit="1";b.addEventListener("click",()=>s(b.getAttribute("aria-expanded")!=="true"));h.addEventListener("click",e=>{if(!e.target.closest("a,button")&&!l.contains(e.target))s(false);});l.addEventListener("click",e=>{if(e.target.closest("a"))s(false);});document.addEventListener("click",e=>{if(n.classList.contains("is-open")&&!h.contains(e.target))s(false);});document.addEventListener("keydown",e=>{if(!n.classList.contains("is-open"))return;if(e.key==="Escape"){s(false);b.focus();return;}if(e.key==="Tab"){const f=[b,...l.querySelectorAll("a,button")].filter(x=>!x.hidden&&x.offsetParent!==null);if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&(i<0||i>=f.length-1)){e.preventDefault();f[0].focus();}}});matchMedia("(min-width: 800px)").addEventListener("change",e=>{if(e.matches)s(false);});})();</script>';

// v8.1 point 10 (Iva 15.12.2026, variant B): below 800 px the menu is a card under the header with one tile
// per link, in the order of t.nav; from 800 px on the icons are not shown.
const NAV_ICONS = ['sliders', 'calendar', 'person', 'mail'];

// Stage 4: variant «light» (warm white bar with blur) or «halo» (pink bar, white ring around each ball).
function header({ t, page, isHome, variant }) {
  const base = isHome ? '' : t.paths.home;
  const items = t.nav.map((n, i) => `<li class="site-nav__tile"><a href="${base}${n.href}">${icon(NAV_ICONS[i])}${esc(n.label)}</a></li>`).join('\n');
  const altPath = page.altPath;
  return `<header class="site-header" data-header data-variant="${variant}">
<div class="site-header__in">
<a class="wordmark" href="${t.paths.home}">${lockup({ kind: 'header', class: 'logo', wordId: 'mrl-word', halo: variant === 'halo' })}<span class="sr-only">mrlololi ${esc(t.ui.wordmarkName)}</span></a>
<nav class="site-nav" aria-label="${esc(t.ui.navLabel)}">
<noscript><a class="site-nav__jump" href="#footer-nav">${esc(t.ui.menu)}</a></noscript>
<button class="site-nav__toggle" type="button" aria-expanded="false" aria-controls="site-nav-list">${esc(t.ui.menu)}</button>
<ul class="site-nav__list" id="site-nav-list">
${items}
<li class="site-nav__lang"><a href="${altPath}" hreflang="${t.ui.langCode}" lang="${t.ui.langCode}" aria-label="${esc(t.ui.langName)}">${esc(t.ui.langShort)}</a></li>
<li class="site-nav__motion">${motionToggle(t, 'motion-toggle--head')}</li>
</ul>
</nav>
</div>
</header>${navScript}`;
}

// Every page (v8.1 point 4, before that the home pages only): the dark lockup with the live tagline (EB Garamond italic, initials in the
// pastels of the three balls) and the three mascots waving next to it.
function footerBrand(t) {
  return `<div class="site-footer__brand">
<div class="brand-lockup">${iconTight({ line: WHITE, class: 'brand-lockup__icon' })}${wordmark({ dark: true, use: 'mrl-word', class: 'brand-lockup__word' })}<span class="sr-only">mrlololi</span>
<p class="tagline tagline--dark">${taglineHtml(esc(t.brand.tagline))}</p></div>
${footerMascots()}
</div>`;
}

// Stage 5: a «Leistungen» column with the five service pages (and the Ratgeber once it is live, DE only).
function footerServices(t, ratgeber) {
  const L = t.services.ui;
  // 23.12.2026: what people look for first stands first.
  const order = ['launch', 'kurse', 'website', 'spam', 'activecampaign', 'ki'];
  const links = [...t.services.pages].sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key)).map((p) => `<li><a href="${p.path}">${esc(p.short)}</a></li>`);
  if (ratgeber && t.ratgeber) links.push(`<li><a href="${t.ratgeber.path}">${esc(t.ratgeber.h1)}</a></li>`);
  return `<nav class="site-footer__services" aria-label="${esc(L.services)}">
<p class="site-footer__title">${esc(L.services)}</p>
<ul class="site-footer__links">
${links.join('\n')}
</ul>
</nav>`;
}

// The footer repeats the section links: it is also where the phone "Menü" link leads
// when main.js has not (yet) loaded.
function footer({ t, page, ratgeber, qualitaet }) {
  const base = page.key === 'home' ? '' : t.paths.home;
  const sections = t.nav.map((n) => `<li><a href="${base}${n.href}">${esc(n.label)}</a></li>`).join('\n');
  return `<footer class="site-footer bg-ink edge">
<div class="site-footer__in">
${footerBrand(t)}${footerServices(t, ratgeber)}
<p class="site-footer__who">${esc(t.identity)}</p>
<p class="site-footer__copy">${esc(t.footer.copyright)}</p>
<p class="site-footer__motion">${motionToggle(t)}</p>
<nav id="footer-nav" aria-label="${esc(t.ui.footerNavLabel)}">
<ul class="site-footer__links">
${sections}
<li><a href="${t.paths.legal}">${esc(t.footer.legal)}</a></li>
<li><a href="${t.paths.privacy}">${esc(t.footer.privacy)}</a></li>
${qualitaet && t.footer.protokoll && t.qualitaet ? `<li><a href="${t.qualitaet.path}">${esc(t.footer.protokoll)}</a></li>
` : ''}<li><a href="${page.altPath}" hreflang="${t.ui.langCode}" lang="${t.ui.langCode}">${esc(t.ui.langName)}</a></li>
</ul>
</nav>
</div>
</footer>`;
}
