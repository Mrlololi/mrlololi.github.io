import { esc, accent, extLink, fill, absUrl, note } from './util.mjs';
import { mascotScene } from './mascots.mjs';
import { ctaStrip } from './pricing.mjs';
import { briefMail } from '../../assets/js/pure.js';
import { MASCOTS, mascotSvg } from '../../assets/js/kit/mascot-art.js';
import { icon } from '../../assets/js/kit/icons.mjs';

// Stage 7b: the four step pictograms come from the icon module (design system 3.6), written inline at
// 40 px with their tones so their one moving part (class m) can play once per round (main.css, process).
const STEP_ICONS = ['calendar', 'offer', 'blocks', 'key'];
const stepIcon = (i) => icon(STEP_ICONS[i], { size: 40, inline: true }).replace('class="i ', 'class="step__icon i '); // the step's class beside the icon classes

// «So arbeiten wir zusammen» (moved up under the prices, text unchanged), closed by the «Nicht sicher,
// was passt?» strip. Stage 6c: the line draws again, each number fills when the line reaches it and
// its pictogram moves; it loops while visible (loops.js) with its pause button. HTML: line full.
export function processSteps(t) {
  const steps = t.process.steps
    .map(
      (s, i) => `<li class="step">
<span class="step__n" aria-hidden="true">${i + 1}</span>
${stepIcon(i)}
<h3 class="step__title">${esc(s.title)}</h3>
<p>${esc(s.text)}</p>
</li>`
    )
    .join('\n');
  return `<section class="section process bg-blue edge" id="process" aria-labelledby="process-title">
<div class="wrap">
<div class="section__head">
<h2 id="process-title" data-enter="lines">${accent(t.process.h2)}</h2>
</div>
<div class="steps-wrap demo" data-demo="process">
<span class="steps__line" aria-hidden="true"><span></span></span>
<ol class="steps" role="list">
${steps}
</ol>
</div>
${ctaStrip(t)}
</div>
</section>`;
}

// «Logik, Lösung, Live: so arbeite ich.»: the first two letters of the three words in their ink.
function brandLine(text) {
  const cls = ['tl-pink', 'tl-blue', 'tl-pist'];
  let w = 0;
  return esc(text).replace(/\p{L}+/gu, (word) => (w < 3 ? `<span class="${cls[w++]}">${word.slice(0, 2)}</span>${word.slice(2)}` : word));
}

// Stage 6: two short paragraphs, the photo and the four-point timeline. Stage 6e: a calm moving row
// again, with what matters to clients instead of tools (same component as the tool row).
export function about(t) {
  const s = t.s4.about;
  return `<section class="section about bg-peach edge" id="about" aria-labelledby="about-title">
<div class="wrap about__grid">
<div class="about__photo" data-enter>
<span class="about__blob" aria-hidden="true"></span>
<div class="about__mask">
<picture>
<source type="image/avif" srcset="/assets/img/about-340.avif 340w, /assets/img/about-680.avif 680w" sizes="(min-width: 800px) 21rem, 80vw">
<source type="image/webp" srcset="/assets/img/about-340.webp 340w, /assets/img/about-680.webp 680w" sizes="(min-width: 800px) 21rem, 80vw">
<img src="/assets/img/about-340.jpg" srcset="/assets/img/about-340.jpg 340w, /assets/img/about-680.jpg 680w" sizes="(min-width: 800px) 21rem, 80vw" width="340" height="425" loading="lazy" decoding="async" alt="${esc(t.about.photoAlt)}">
</picture>
</div>
</div>
<div class="about__text">
<h2 id="about-title" data-enter="lines">${accent(t.about.h2)}</h2>
<p class="about__line">${brandLine(s.line)}</p>
${t.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n')}
<div class="aboutrow demo" data-demo="about" role="group" aria-labelledby="aboutrow-label">
<p class="aboutrow__label" id="aboutrow-label">${esc(t.s6.e.aboutLabel)}</p>
<ul class="aboutrow__chips" role="list">${t.s6.e.aboutRow.map((x) => `<li class="trust">${esc(x)}</li>`).join('')}</ul>
</div>
<ol class="path" role="list" aria-label="${esc(t.about.pathLabel)}">
${t.about.path.map((stop, i) => `<li class="path__stop"><span class="path__label">${esc(stop)}</span><p class="path__story" id="path-story-${i + 1}">${esc(s.stories[i])}</p></li>`).join('\n')}
</ol>
</div>
</div>
</section>`;
}

// FAQ (Stage 6d: the chat panel is back). All questions visible as <details> (no inner scroll box).
// Wide screens: the chosen question as a bubble on the right, Logik (40 px) types for about 0.8 s,
// then Iva's answer (F1 photo) and «Auch gefragt» chips. Phones: the accordion with the same
// typing beat on the first open. Reduced motion: instant (assets/js/faq.js). Without JS: details.
// Stage 6i: category chips above the list (real buttons, aria-pressed; hidden without JS, where all
// questions stay visible). The chat panel is in the HTML from the start, so the three columns stand
// before faq.js arrives and nothing below moves.
export function faq(t) {
  const s = t.s4.faq;
  const catOf = (i) => s.cats.groups.findIndex(([, ids]) => ids.includes(i)) + 1;
  const cats = `<div class="faq__cats" role="group" aria-label="${esc(s.cats.label)}"><button class="chip faq__cat" type="button" data-cat="0" aria-pressed="true">${esc(s.cats.all)}</button>${s.cats.groups.map(([name], k) => `<button class="chip faq__cat" type="button" data-cat="${k + 1}" aria-pressed="false">${esc(name)}</button>`).join('')}</div>`;
  const items = t.faq.items
    .map(
      (f, i) => `<details class="faq__item" id="faq-${i + 1}" data-cat="${catOf(i)}">
<summary>${esc(f.q)}</summary>
<div class="faq__a"><p>${esc(f.a)}</p></div>
</details>`
    )
    .join('\n');
  const reader = mascotSvg(0, 'think', `class="mascot mascot--${MASCOTS[0].key} faq__logik" data-base="think" focusable="false"`, '-faq');
  return `<section class="section faq bg-lav edge" id="faq" aria-labelledby="faq-title">
<div class="wrap faq__grid faqbox" data-also="${esc(s.also)}" data-related="${esc(JSON.stringify(s.related))}" data-photo="/assets/img/avatar-88.webp" data-typing="${esc(t.s6.c.faqTyping)}">
<div class="faq__side">
<h2 id="faq-title" data-enter="lines">${accent(t.faq.h2)}</h2>
<p class="faq__intro">${esc(s.intro)}</p>
<a class="faq__more" href="#contact">${esc(s.missing)}</a>
</div>
${cats}
<div class="faq__list">
${items}
</div>
<div class="faq__chat" aria-hidden="true"></div>
<template id="faq-reader"><span class="faq__reading" aria-hidden="true">${reader}<span class="faq__dots"><i></i><i></i><i></i></span></span></template>
</div>
</section>`;
}

// Kontakt (Stage 4). Left: a fill-in brief («Ich verkaufe [..] über [..]. Es hakt bei [..]. Start: [..].»)
// with a live preview of what arrives. Kontaktformular 30.10.2026: name, e-mail, optional text and consent
// below it; «Anfrage senden» posts JSON to a Make scenario (config.contact_hook, assets/js/contact.js).
// «E-Mail öffnen» and «Text kopieren» show only when sending fails. Right: Iva's photo with a speech
// bubble, Graz time, LinkedIn and Malt, and «Was nach dem Klick passiert».
// Stage 6f (4.11.2026): «Mir geht es um» (package, preselected by ?paket=), «Wann passt es Ihnen?»,
// the next step under the button, an error summary. Without JS the form posts natively to the hook
// (nojs=1, Make answers 302 to /danke/); with JS a click before contact.js has loaded does nothing.
// The same form, without the preview, closes every service page (compact).
// The four choices carry the payload's field names, so the native (no JS) post matches the JSON one.
const PAYLOAD = { what: 'was', via: 'plattform', issue: 'problem', start: 'start' };

// Stage 6h: ?quelle=<code> (e.g. the QR code in a letter: ?quelle=brief-nov#contact) goes into the hidden
// field, only [a-z0-9-], at most 40 characters; «brief…» preselects «Brief per Post». It runs inline,
// so it works before contact.js has loaded; without JS the field stays empty. No cookies, no storage.
const QUELLE = `<script>(function(){var q=(new URLSearchParams(location.search).get('quelle')||'').toLowerCase();if(!/^[a-z0-9-]{1,40}$/.test(q))return;var f=document.getElementById('contact-form');f.elements.quelle.value=q;if(q.indexOf('brief')===0){var o=[].find.call(f.elements.gefunden.options,function(x){return x.hasAttribute('data-letter')});if(o)o.selected=true;}})();</script>`;

export function contactForm(t, config, { page, paket = '', compact = false } = {}) {
  const c = t.s4.contact;
  const email = config.contact_email;
  const subjectOnly = `mailto:${email}?subject=${t.contact.subject}`;
  const first = Object.fromEntries(Object.entries(c.fields).map(([k, [, opts]]) => [k, opts[0]]));
  // R4: the preview starts with the frame only; the sentence comes when «Mehr Details» is opened.
  const mail = briefMail(c, null);
  const select = (key) => {
    const [label, opts] = c.fields[key];
    return `<label class="sr-only" for="brief-${key}">${esc(label)}</label><select class="brief__select" id="brief-${key}" name="${PAYLOAD[key]}" data-key="${key}">${opts.map((o) => `<option>${esc(o)}</option>`).join('')}</select>`;
  };
  const sentence = fill(esc(c.sentence), Object.fromEntries(Object.keys(c.fields).map((k) => [k, select(k)])));
  const booking = config.booking_url ? `<a class="btn btn--ghost" href="${esc(config.booking_url)}" rel="noopener">${esc(t.contact.booking)}</a>` : '';
  const f = c.form;
  const errs = Object.entries(f.errors).map(([k, v]) => ` data-err-${k.toLowerCase()}="${esc(v)}"`).join('');
  const field = (key, type, attrs) => `<div class="field"><label for="cf-${key}">${esc(f[key])}</label><input id="cf-${key}" name="${key}" type="${type}" ${attrs} aria-describedby="cf-${key}-err"><p class="field__err" id="cf-${key}-err" hidden></p></div>`;
  const items = t.pricing.groups.flatMap((g) => g.items);
  const pkgOptions = [`<option value="">${esc(f.paketOpen)}</option>`, ...items.map((it) => `<option value="${it.id}"${it.id === paket ? ' selected' : ''}>${esc(it.name)}</option>`)].join('');
  const preview = compact ? '' : `<div class="brief__preview">
<p class="brief__preview-title">${esc(c.preview)}</p>
<p class="brief__body">${esc(mail.body).replace(/\n/g, '<br>')}</p>
</div>`;
  // The service pages stay without mascots (Stage 5): the compact form's panels have none.
  const thanks = `<div class="thanks">${compact ? '' : mascotScene('contact', [[2, 'wave']])}<div class="thanks__text"><p>${esc(c.thanks)}</p></div></div>`;
  return `<form class="contact__form${compact ? ' contact__form--compact' : ''}" id="contact-form" action="${esc(config.contact_hook)}" method="post" onsubmit="return window.__cfReady===true" data-endpoint="${esc(config.contact_hook)}" data-lang="${t.lang}" data-sending="${esc(f.sending)}" data-summary-one="${esc(f.summaryOne)}" data-summary-many="${esc(f.summaryMany)}" data-paket-label="${esc(f.paket)}" data-termin-label="${esc(f.terminLine)}" data-gefunden-label="${esc(f.gefundenLine)}"${errs}>
<input type="hidden" name="nojs" value="1">
<input type="hidden" name="lang" value="${t.lang}">
<input type="hidden" name="page" value="${esc(absUrl(config, page))}">
<input type="hidden" name="quelle" value="">
<div class="contact__errsum" role="alert" tabindex="-1" hidden><p class="contact__errsum-title"></p><ul role="list"></ul></div>
<div class="contact__fields">
${field('name', 'text', 'autocomplete="name" maxlength="120" required')}
${field('email', 'email', 'autocomplete="email" maxlength="160" spellcheck="false" required')}
<div class="field field--wide"><label for="cf-text">${esc(f.text)}</label><textarea id="cf-text" name="text" rows="2" maxlength="3000" required aria-describedby="cf-text-err"></textarea><p class="field__err" id="cf-text-err" hidden></p></div>
</div>
<details class="cf-more faq__item">
<summary class="cf-more__sum">${esc(f.more)}</summary>
<div class="brief" role="group" aria-labelledby="brief-label" data-sentence="${esc(c.sentence)}" data-sentence-open="${esc(c.sentenceOpen)}" data-via-open="${esc(c.viaOpen)}"${c.lower ? ' data-lower' : ''} data-greeting="${esc(c.greeting)}" data-closing="${esc(c.closing)}" data-special="${esc(JSON.stringify(c.special || []))}">
<p class="brief__label" id="brief-label">${esc(c.builderLabel)}</p>
<p class="brief__sentence">${sentence}</p>
</div>
<div class="contact__fields contact__fields--more">
<div class="field field--wide"><label for="cf-paket">${esc(f.paket)}</label><select class="field__select" id="cf-paket" name="paket">${pkgOptions}</select></div>
<div class="field field--wide"><label for="cf-termin">${esc(f.termin)}</label><input id="cf-termin" name="termin" type="text" maxlength="160" autocomplete="off" placeholder="${esc(f.terminPlaceholder)}"></div>
<div class="field field--wide"><label for="cf-gefunden">${esc(f.gefunden)}</label><select class="field__select" id="cf-gefunden" name="gefunden"><option value="">${esc(f.gefundenPick)}</option>${f.gefundenOptions.map((o) => `<option${/^(Brief per Post|Letter by post)$/.test(o) ? ' data-letter' : ''}>${esc(o)}</option>`).join('')}</select></div>
</div>
</details>
${preview}
<p class="contact__info small">${fill(esc(f.info), { link: `<a class="contact__privacy" href="${t.paths.privacy}#form">${esc(f.consentLink)}</a>` })}</p>
<input type="hidden" name="consent" value="true">
<div class="contact__fields contact__fields--hp">
<div class="hp" aria-hidden="true"><label for="cf-website">${esc(f.honeypot)}</label><input id="cf-website" name="website" type="text" tabindex="-1" autocomplete="off" aria-hidden="true"></div>
</div>
<div class="contact__submit">
<button class="btn btn--primary contact__send" type="submit">${esc(f.submit)}</button>
<p class="contact__next">${esc(f.next)}</p>
<p class="contact__showcase small">${esc(f.showcase)}</p>
<p class="brief__note small">${esc(c.note)}</p>
</div>
<div class="contact__alt">
<p class="contact__failed" role="alert" tabindex="-1" hidden>${fill(esc(f.failed), { email: `<a href="${esc(subjectOnly)}">${esc(email)}</a>` })}</p>
<div class="contact__actions">
<a class="btn btn--primary brief__open" href="${esc(subjectOnly)}" data-mail="${esc(email)}" data-subject="${esc(c.subject)}">${esc(c.open)}</a>
<button class="btn btn--secondary contact__copy" type="button" hidden data-done="${esc(t.s6.contact.copied)}">${esc(t.s6.contact.copy)}</button>
${booking}
</div>
<div class="contact__fallback">
<p class="small">${fill(esc(t.s6.contact.fallback), { email: `<a href="${esc(subjectOnly)}">${esc(email)}</a>` })}</p>
<button class="btn btn--secondary btn--sm contact__copymail" type="button" hidden data-mail="${esc(email)}" data-done="${esc(t.s6.contact.copied)}">${esc(t.s6.b.copyMail)}</button>
<label class="contact__manual" hidden><span class="small">${esc(t.s6.contact.manual)}</span><textarea readonly rows="6"></textarea></label>
</div>
</div>
${QUELLE}
</form>
<div class="contact__done" role="status" tabindex="-1" hidden data-text="${esc(f.done)}">${compact ? '' : mascotScene('contact-done', [[2, 'joy']])}<p class="contact__done-text"></p></div>
<div class="contact__thanks" role="status"></div>
<template id="contact-thanks">${thanks}</template>`;
}

export function contact(t, config) {
  const c = t.s4.contact;
  const email = config.contact_email;
  const subjectOnly = `mailto:${email}?subject=${t.contact.subject}`;
  return `<section class="section contact bg-pink edge" id="contact" aria-labelledby="contact-title">
<div class="cable" data-enter aria-hidden="true"></div>
<div class="wrap contact__grid">
<div class="contact__main">
<h2 class="contact__title" id="contact-title" data-enter="lines">${accent(t.contact.h2)}</h2>
<p class="lead">${esc(t.contact.text)}</p>
<p class="contact__free">${esc(t.contact.free)}</p>${note(config, 'availability', t.lang) ? `
<p class="contact__when">${esc(note(config, 'availability', t.lang))}</p>` : ''}
${contactForm(t, config, { page: t.paths.home })}
</div>
<div class="contact__side">
<div class="contact__card">
<div class="contact__who"><picture><source type="image/avif" srcset="/assets/img/avatar-88.avif 1x, /assets/img/avatar-128.avif 2x"><source type="image/webp" srcset="/assets/img/avatar-88.webp 1x, /assets/img/avatar-128.webp 2x"><img src="/assets/img/avatar-88.jpg" srcset="/assets/img/avatar-128.jpg 2x" width="64" height="64" loading="lazy" decoding="async" alt="${esc(c.photoAlt)}"></picture>
<p class="contact__bubble" data-text="${esc(c.bubble)}">${esc(c.bubble)}</p></div>
<p class="contact__time-row"><time class="contact__time" hidden data-label="${esc(c.time)}" data-locale="${t.locale}"></time></p>
<ul class="contact__links" role="list">
<li><a href="${esc(subjectOnly)}">${esc(email)}</a></li>
<li>${extLink(config.linkedin, esc(t.contact.linkedin), t, { me: true })}</li>
<li>${extLink(config.malt, esc(t.contact.malt), t, { me: true })}</li>
</ul>
</div>
<div class="contact__after card">
<picture class="contact__iva"><source type="image/avif" srcset="/assets/img/contact-iva-340.avif 340w, /assets/img/contact-iva-573.avif 573w" sizes="5.5rem"><source type="image/webp" srcset="/assets/img/contact-iva-340.webp 340w, /assets/img/contact-iva-573.webp 573w" sizes="5.5rem"><img src="/assets/img/contact-iva-340.jpg" srcset="/assets/img/contact-iva-340.jpg 340w, /assets/img/contact-iva-573.jpg 573w" sizes="5.5rem" width="340" height="456" loading="lazy" decoding="async" alt="${esc(c.photoAlt)}"></picture>
<h3 class="contact__after-title">${esc(c.after.title)}</h3>
<ol class="contact__steps" role="list">${c.after.steps.map((s, i) => `<li><span class="contact__step-n" aria-hidden="true">${i + 1}</span><span>${esc(s)}</span></li>`).join('')}</ol>
</div>
</div>
</div>
</section>`;
}

