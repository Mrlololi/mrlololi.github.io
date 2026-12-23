// Small helpers shared by all templates.

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Replaces {name} placeholders; values are inserted as given (escape before if needed).
export const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

export const absUrl = (config, path) => config.site_url.replace(/\/$/, '') + path;

// "0,2 s" in German, "0.2 s" in English.
export const seconds = (value, locale) =>
  `${new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value)} s`;

// Typographic quotes by the quote's own language.
export const quoted = (text, lang) => (lang === 'de' ? `„${text}“` : `“${text}”`);

export const formatDate = (date, locale) =>
  locale.startsWith('de')
    ? new Intl.DateTimeFormat('de-AT', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'Europe/Vienna' }).format(date)
    : new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Vienna' }).format(date);

// Escaped text where hyphenated words never break at their hyphen (for big headlines).
export const keepHyphenated = (s) => esc(s).replace(/(\S+-\S+)/g, '<span class="nowrap">$1</span>');

// Escaped text with one *accent* turned into the italic serif <em> (Stage 2 headings).
export const accent = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em class="accent">$1</em>');

// Running text where short hyphenated words («E-Mail», «Danke-Seite») never break at their hyphen (v10.1).
export const prose = (s) => esc(s).replace(/(?<![\p{L}-])\p{L}{1,9}-\p{L}{1,9}(?![\p{L}-])/gu, '<span class="nowrap">$&</span>');

// Big headlines: accent plus hyphenated words that never break at their hyphen.
export const headline = (s) => accent(s).replace(/(^|\s)([^\s<>*]+-[^\s<>*]+)/g, '$1<span class="nowrap">$2</span>');

// Links to other sites open in a new tab and say so to screen readers (label is escaped HTML).
// Stage 7b-S: me = true for Iva's own profiles (rel="me"); cls: one more class on the link.
export const extLink = (href, label, t, { me = false, cls = '' } = {}) =>
  `<a class="ext${cls ? ` ${cls}` : ''}" href="${esc(href)}" target="_blank" rel="${me ? 'me noopener' : 'noopener'}">${label}<span class="sr-only"> ${esc(t.ui.newTab)}</span></a>`;

// Joins template parts, dropping false/null/undefined.
export const join = (parts) => parts.filter((p) => p !== false && p != null && p !== '').join('\n');

// Stage 6h: a dated note from config.notes in the page's language, or '' after its «until» day (and, R1, before
// its «from» day).
export function note(config, key, lang, now = new Date()) {
  const n = config.notes?.[key];
  const day = now.toISOString().slice(0, 10);
  return n && (!n.from || n.from <= day) && day <= n.until ? n[lang] || '' : '';
}

// v8.2: the holiday line (it follows every «innerhalb von 48 Stunden»). .hol hides itself once the holidays
// are over (html.no-hol, set in the head), also on a page that was built before.
export const holiday = (config, lang, now) => { const h = note(config, 'holiday', lang, now); return h ? ` <span class="hol">${esc(h.replace(/(\d\.?) (?=[A-Z])/g, '$1\u00a0'))}</span>` : ''; };
export const holidayScript = (config, now) => note(config, 'holiday', 'de', now)
  ? `<script>if(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Vienna'}).format()>'${config.notes.holiday.until}')document.documentElement.classList.add('no-hol')</script>` : '';
// 23.12.2026 (Iva): the phone with its hours beside the e-mail in every contact block. Number and hours come from the
// config (the structured data take them from there too), the words from t.contact.phone.
export const telHref = (config) => `tel:${config.phone.replace(/[^+\d]/g, '')}`;
export const phoneLine = (t, config) => {
  const late = note(config, 'holiday', t.lang) && config.notes.holiday.phone[t.lang];
  return `<li class="tel">${esc(t.contact.phone.label)}: <a href="${telHref(config)}">${esc(config.phone)}</a><span class="sr-only">,</span> <span class="tel__h">${esc(t.contact.phone.hours)}${late ? `<span class="hol">, <span class="nowrap">${esc(late)}</span></span>` : ''}</span></li>`;
};
// v10.1: the hours inside a sentence («Rufen Sie an, …»), with the same holiday note as the phone line.
export const hoursText = (t, config) => {
  const late = note(config, 'holiday', t.lang) && config.notes.holiday.phone[t.lang];
  return `${esc(t.contact.phone.hours)}${late ? `<span class="hol">, <span class="nowrap">${esc(late)}</span></span>` : ''}`;
};
