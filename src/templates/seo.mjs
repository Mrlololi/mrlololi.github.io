import { absUrl, telHref } from './util.mjs';
import de from '../content/de.mjs';
import en from '../content/en.mjs';
import { loadProtokoll } from './qualitaet.mjs';

// The page pairs; DE is x-default. The key names the pair's date in config.page_dates.
// Stage 5: the five service pages follow the three original pairs.
const PAIRS = [
  ['/', '/en/', 'home'],
  ['/impressum/', '/en/legal-notice/', 'legal'],
  ['/datenschutz/', '/en/privacy/', 'privacy'],
  ...de.services.pages.map((p) => [p.path, en.services.pages.find((e) => e.key === p.key).path, p.key]),
];

export function alternatesFor(path) {
  const pair = PAIRS.find((p) => p.slice(0, 2).includes(path));
  return pair ? { de: pair[0], en: pair[1] } : null;
}

// Stage 5: Iva as a Person. The same node on every page (and with the same @id in the Webprojekte repo),
// so search engines stop guessing who runs the business. Stage 7b-S: language-aware (gender, pronouns,
// job title and the identity sentence in the page language).
export function person(config, lang = 'de') {
  const en_ = lang === 'en';
  return {
    '@type': 'Person',
    '@id': absUrl(config, '/#iva'),
    name: 'Iva Tsatskrialashvili',
    alternateName: 'mrlololi',
    gender: 'Male',
    pronouns: en_ ? 'he/him' : 'er/ihm',
    jobTitle: en_ ? 'Marketing Automation Technician' : 'Techniker für Marketing-Automation',
    description: (en_ ? en : de).identity,
    knowsAbout: ['ActiveCampaign', 'Zapier', 'Make', 'Leadpages', 'Stripe', 'E-Mail-Zustellbarkeit', 'Marketing-Automation'],
    address: { '@type': 'PostalAddress', addressLocality: 'Graz', addressCountry: 'AT' },
    image: absUrl(config, '/assets/img/about-680.jpg'),
    url: absUrl(config, '/'),
    sameAs: [config.linkedin, config.malt, config.github, config.instagram],
  };
}

// One business; city + country only in JSON-LD (SAB-friendly; full street stays on /impressum/).
// 23.12.2026 (Iva): the phone and its hours, the same as in the contact blocks (config.phone, config.phone_hours). Identical on every page (German, the x-default); only the picture is in the language of the page (Iva 25.12.2026).
export function business(config, lang = 'de') {
  return {
    '@type': 'ProfessionalService',
    '@id': absUrl(config, '/#business'),
    name: 'mrlololi',
    alternateName: 'Iva Tsatskrialashvili',
    description: de.meta.description,
    url: absUrl(config, '/'),
    email: config.contact_email,
    telephone: telHref(config).slice(4),
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: config.phone_hours.days, opens: config.phone_hours.opens, closes: config.phone_hours.closes }],
    image: absUrl(config, `/og-image-${lang === 'en' ? 'en' : 'de'}.png`),
    logo: absUrl(config, '/assets/brand/apple-touch-icon.png'),
    sameAs: [config.linkedin, config.malt],
    areaServed: ['AT', 'DE', 'CH'], // Iva 14.12.2026: DACH only
    address: { '@type': 'PostalAddress', addressLocality: 'Graz', addressCountry: 'AT' },
    founder: { '@id': absUrl(config, '/#iva') },
    priceRange: '€€',
  };
}

// Phase 8: FAQPage JSON-LD strictly from the visible FAQ questions & answers on the page.
export function faqLd(pairs, lang = 'de') {
  return {
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: pairs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

// Every page: the business, Iva and the website, plus the page's own nodes (Service, BreadcrumbList, BlogPosting).
export function jsonLd(t, config, extra = []) {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      business(config, t.lang),
      person(config, t.lang),
      {
        '@type': 'WebSite',
        '@id': absUrl(config, '/#website'),
        url: absUrl(config, '/'),
        name: 'mrlololi',
        inLanguage: t.lang,
        publisher: { '@id': absUrl(config, '/#business') },
      },
      ...extra,
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

// GitHub Pages reads the custom domain from a CNAME file at the publishing root.
// The build writes it from site_url every time, so a rebuild can never drop it.
export function cname(config) {
  const host = new URL(config.site_url).hostname;
  return host.endsWith('.github.io') ? null : `${host}\n`;
}

// The repo root is the published folder, so the source files and internal QA sheet (/_icons/) are kept out of search.
// Stage 5: the Webprojekte sitemap is named only once it answered 200 at build time.
// Phase 8: explicit Allow rules for AI search crawlers.
const PRIVATE = ['/_icons/', '/src/', '/tests/', '/README.md', '/package.json', '/package-lock.json'];
const AI_BOTS = ['OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Google-Extended'];
export const robots = (config, { webprojekteSitemap = false } = {}) =>
  `User-agent: *\nAllow: /\n${PRIVATE.map((p) => `Disallow: ${p}\n`).join('')}\n${AI_BOTS.map((b) => `User-agent: ${b}\nAllow: /\n${PRIVATE.map((p) => `Disallow: ${p}\n`).join('')}`).join('\n')}\nSitemap: ${absUrl(config, '/sitemap.xml')}\n${webprojekteSitemap ? `Sitemap: ${config.webprojekte_sitemap}\n` : ''}`;

// Phase 8: llms.txt at site root with verified 2027 facts and prices (only tools Iva uses, no phone).
export function llmsTxt(config) {
  const u = (p) => absUrl(config, p);
  return `# mrlololi

> ${de.identity}

## Kurzprofil
- Inhaber: Iva Tsatskrialashvili (er/ihm), Graz, Österreich
- Arbeitsweise: remote im DACH-Raum (Österreich, Deutschland, Schweiz); in Graz auch persönlich
- KI: arbeitet viel mit KI, beim Programmieren, bei der Fehlersuche und für Antwortentwürfe im Kundenservice; Ergebnisse prüft er selbst
- Antwort: in der Regel innerhalb von 48 Stunden (Montag bis Freitag)
- E-Mail: ${config.contact_email}
- Website (Deutsch): ${u('/')}
- Website (Englisch): ${u('/en/')}

## Leistungen und Preise
- [Launch-Setup (ab 2.000 €)](${u('/launch-technik/')}): Die Technik für einen Kurs-Launch, eingerichtet und einmal komplett durchgetestet: Anmeldeseite, Formular, E-Mails, Zahlung, Rechnung und Kurszugang. Ab 2.000 € für einen Kurs mit einem Preis; Raten und Webinar kommen dazu.
- [Launch-Generalprobe (ab 490 €)](${u('/launch-technik/')}): Kompletter Testkauf vor dem Kurs-Launch mit schriftlichem Protokoll nach Priorität und 45 Minuten Gespräch. ${de.s4.starter.checkCredit} Beispiel: [Beispiel-Protokoll öffnen](${u('/musterbericht/technik-check/')}).
- [Quick-Fix (Preis auf Anfrage)](${u('/launch-technik/#launch-tag')}): Hilfe, während der Launch läuft. Launch-Tag nach Reservierung, sonst am selben Tag, wenn frei.
- [Kleine Reparatur: E-Mails landen im Spam? SPF, DKIM und DMARC einrichten (Preis auf Anfrage)](${u('/e-mails-landen-im-spam/')}): Ein klar umrissener Fehler in den E-Mail-Einstellungen, behoben und getestet.
- [ActiveCampaign einrichten und betreuen](${u('/activecampaign-einrichten/')}): Automationen, Listen, Tags und Übergaben für Online-Kurse.
- [KI-Antwortentwürfe für den Kundenservice (Preis nach kurzem Gespräch)](${u('/ki-antwortentwuerfe/')}): Antwortentwürfe für wiederkehrende Fragen, das Team prüft und sendet jede Mail selbst.
- [Kursanmeldung online (ab 990 €)](${u('/kursanmeldung/')}): Für Kurse vor Ort (Werkstatt, Yoga, Hundeschule, Kochkurs): Termin und Platz wählen, zahlen, Bestätigung bekommen, eingerichtet in der bestehenden Website. Bis zu fünf Kurse.
- [Kleine Website mit Buchung (ab 990 €)](${u('/website-one-pager/')}): Eine Seite mit Angebot, Bildern, Preisen und Buchungsknopf auf der eigenen Domain, gebaut mit Leadpages, Wix, WordPress oder eigenem HTML, eine Korrekturrunde.

## Tools
- Aktiv im Einsatz: ActiveCampaign, Zapier, Make, Leadpages, Stripe, Quaderno, WordPress, Wix, Google Apps Script, Zoom, GrooveHQ, GoHighLevel, Calendly.
- Lassen sich anbinden: Kajabi, Memberspot, Digistore24, CopeCart, ablefy.

## Referenzen
- Claudia Witticke (Online-Nähkurse, ${config.case2_url}): Launch-Technik (Zusammenarbeit 2026) mit ActiveCampaign, Zapier, Leadpages, Stripe, Quaderno, GoHighLevel, Zoom und GrooveHQ.
- Executive-Coachin in Bern (${config.case1_url}): One-Pager mit Leadpages, Video im Startbereich, Kundenstimmen-Slider, Terminbuchung über Calendly, Cookie-Hinweis, SEO-Grundeinstellungen, Rechtsseiten, Domain und Übergabe-Gespräch.

## Beispiele und Werkzeuge
- [Beispiel-Protokoll einer Launch-Generalprobe (fiktives Beispiel)](${u('/musterbericht/technik-check/')}) - auch als [PDF](${u('/musterbericht/technik-check.pdf')})
- [Ein Kauf: Was, wenn ein Teil fehlt? (interaktives Beispiel)](${u('/werkzeuge/ein-kauf/')})
- [Prüfprotokoll dieser Website](${u('/qualitaet/')})

## Rechtliches und Profile
- [Impressum](${u('/impressum/')})
- [Datenschutz](${u('/datenschutz/')})
- [LinkedIn](${config.linkedin})
- [Malt](${config.malt})
- [GitHub](${config.github})
`;
}

// Minimal web app manifest (name, icons, theme colour).
export const manifest = () => `${JSON.stringify({
  name: 'mrlololi',
  short_name: 'mrlololi',
  start_url: '/',
  display: 'browser',
  background_color: '#F4C9D3',
  theme_color: '#F4C9D3',
  icons: [
    { src: '/assets/brand/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
    { src: '/assets/brand/apple-touch-icon.png', type: 'image/png', sizes: '180x180' },
  ],
}, null, 2)}\n`;

// lastmod is the date of each page's last real content change (config.page_dates), not the build day.
// Ratgeber pages (DE only, no alternates) appear only with config.ratgeber_live.
// Qualität 17.11.2026: /qualitaet/ (DE only, no alternates) once src/content/qualitaet.json exists.
export function sitemap(config, articles = [], { qualitaet = Boolean(loadProtokoll()) } = {}) {
  const urls = PAIRS.flatMap(([de, en, key]) =>
    [de, en].map(
      (loc) => `  <url>
    <loc>${absUrl(config, loc)}</loc>
    <lastmod>${config.page_dates[key]}</lastmod>
    <xhtml:link rel="alternate" hreflang="de" href="${absUrl(config, de)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${absUrl(config, en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(config, de)}"/>
  </url>`
    )
  );
  if (config.ratgeber_live && articles.length) {
    const one = (loc, lastmod) => `  <url>
    <loc>${absUrl(config, loc)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
    const newest = articles.map((a) => a.dateModified).sort().at(-1);
    if (newest) urls.push(one(de.ratgeber.path, newest));
    for (const a of articles) urls.push(one(`${de.ratgeber.path}${a.slug}/`, a.dateModified));
  }
  // Werkzeug «Ein Kauf» (DE only, no alternates).
  if (config.werkzeug_ein_kauf_path) {
    urls.push(`  <url>
    <loc>${absUrl(config, config.werkzeug_ein_kauf_path)}</loc>
    <lastmod>${config.page_dates.ein_kauf}</lastmod>
  </url>`);
  }
  // Musterbericht Technik-Check (DE only, no alternates).
  urls.push(`  <url>
    <loc>${absUrl(config, de.musterbericht.path)}</loc>
    <lastmod>${config.page_dates.musterbericht}</lastmod>
  </url>`);
  if (qualitaet) {
    urls.push(`  <url>
    <loc>${absUrl(config, de.qualitaet.path)}</loc>
    <lastmod>${config.page_dates.qualitaet}</lastmod>
  </url>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}
