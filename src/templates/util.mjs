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

// v8.2: the holiday line (it follows every «innerhalb von zwei Werktagen»). .hol hides itself once the holidays
// are over (html.no-hol, set in the head), also on a page that was built before.
export const holiday = (config, lang, now) => { const h = note(config, 'holiday', lang, now); return h ? ` <span class="hol">${esc(h.replace(/(\d\.?) (?=[A-Z])/g, '$1\u00a0'))}</span>` : ''; };
export const holidayScript = (config, now) => note(config, 'holiday', 'de', now)
  ? `<script>if(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Vienna'}).format()>'${config.notes.holiday.until}')document.documentElement.classList.add('no-hol')</script>` : '';
// When a package can start, next to its price (Quick-Fix).
export const when = (config, it, lang, now) => `${note(config, 'holiday', lang, now) ? `<span class="hol">${esc(config.notes.holiday.start[lang])}, </span>` : ''}${esc(it.when)}`;

// v8.2: the dates above a form, one line per package. ids: the packages of the page; more: packages a link on the
// page can preselect (?paket=), hidden until then (assets/js/contact.js).
export function dates(config, t, ids, more = [], now) {
  const items = Object.fromEntries(t.pricing.groups.flatMap((g) => g.items).map((it) => [it.id, it]));
  const fixed = note(config, 'availability', t.lang, now) || {};
  const line = (id) => (items[id].when ? `${esc(items[id].name)}: ${when(config, items[id], t.lang, now)}.` : fixed[id] ? esc(fixed[id]) : '');
  const lines = [...ids.map((id) => [id, '']), ...more.map((id) => [id, ' hidden'])].filter(([id]) => line(id));
  return lines.length ? `<p class="contact__when"${lines.every(([, h]) => h) ? ' hidden' : ''}>${lines.map(([id, h]) => `<span data-when="${id}"${h}>${line(id)}</span>`).join(' ')}</p>` : '';
}
