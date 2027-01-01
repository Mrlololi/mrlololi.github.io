// All German copy. Source: CONTENT.md (verbatim). To change a price or a sentence,
// edit it here AND in en.mjs, then run `npm run build`.
// EMAIL, UID and URLs come from src/config.json.

export default {
  lang: 'de',
  locale: 'de-AT',
  ogLocale: 'de_AT',
  paths: { home: '/', legal: '/impressum/', privacy: '/datenschutz/' },

  // Stage 7b-S (13.11.2026): one identity, word for word (Iva). Footer line and Person.description.
  identity: 'Iva Tsatskrialashvili (er/ihm), online als mrlololi, ist selbstständiger Techniker für Marketing-Automation in Graz. Er richtet für alle, die Kurse geben, Anmeldung, Zahlung und E-Mails ein und testet alles, bevor die Kundschaft kommt.',

  meta: {
    // Stage 7b-S (13.11.2026): the full name in title and description (Entwurf).
    title: 'Technik für Kurs-Launches und Kursbuchung | Iva Tsatskrialashvili',
    description: 'Sie geben Kurse, online oder vor Ort. Ich richte Anmeldung, Zahlung und Bestätigung ein und teste alles, bevor es losgeht. Iva Tsatskrialashvili, Graz.',
  },
  legalMeta: {
    title: 'Impressum | mrlololi',
    description: 'Impressum und Offenlegung gemäß § 25 Mediengesetz von Iva Tsatskrialashvili, Techniker für Marketing-Automation in Graz.',
  },
  privacyMeta: {
    title: 'Datenschutzerklärung | mrlololi',
    description: 'Datenschutzerklärung der Website von Iva Tsatskrialashvili: keine Cookies, eigene Besuchszählung, Hosting bei GitHub Pages.',
  },
  notFoundMeta: {
    title: 'Seite nicht gefunden | mrlololi',
    description: 'Diese Seite gibt es nicht.',
  },

  // Small interface strings that CONTENT.md does not cover (accessibility, structure).
  ui: {
    skip: 'Zum Inhalt springen',
    motionPause: 'Bewegung pausieren',
    motionPlay: 'Bewegung abspielen',
    newTab: '(öffnet in neuem Tab)',
    menu: 'Menü',
    navLabel: 'Hauptnavigation',
    footerNavLabel: 'Rechtliches und Sprache',
    wordmarkName: 'Iva Tsatskrialashvili, Startseite',
    langShort: 'EN',
    langName: 'English',
    langCode: 'en',
    details: 'Details',
    problem: 'Problem',
    fix: 'Lösung',
    lastUpdated: 'Stand',
    caseImageAlt: 'Startseite von alexandrafry.ch',
    translation: 'Übersetzung:',
    priceListLabel: 'Preisliste',
    matching: "Passendes Paket:",
    pause: 'Animation anhalten',
    play: 'Animation fortsetzen',
    example: 'Beispiel',
  },

  // v10.1 (Iva 23.12.2026): «Ablauf» instead of «Ausprobieren», the section «Zum Ausprobieren» is gone.
  nav: [
    { label: 'Leistungen', href: '#services' },
    { label: 'Ablauf', href: '#process' },
    { label: 'Über mich', href: '#about' },
    { label: 'Kontakt', href: '#contact' },
  ],

  hero: {
    eyebrow: 'Für alle, die Online-Kurse anbieten, im DACH-Raum',
    h1: 'Die Technik hinter Ihrem *Kurs-Launch.*',
    // Stage 6h / Stage P (02.12.2026): the one positioning line first.
    lead: 'Ich teste Ihren Launch, bevor es Ihre Kundschaft tut. Ich verbinde Formular, E-Mail-Tool, Zahlung und Kursplattform und teste den ganzen Weg, bevor der Verkauf startet.',
    primary: 'Kostenloses Erstgespräch anfragen',
    floatCta: 'Kostenloses Erstgespräch',
    secondary: 'Preise ansehen',
    micro: '30 Minuten · Antwort meist innerhalb von 48 Stunden (Mo-Fr)',
    trust: 'Aus Graz, remote im DACH-Raum · Online-Marketing seit 2023 · Gewerbe in Österreich',
    // R2 / v8 Phase 3: next to «Preise ansehen» under the primary CTA.
    report: 'Beispiel-Protokoll öffnen',
    ribbon: 'Anmeldung eingegangen · E-Mail bestätigt · Tag gesetzt · Zahlung erhalten · Zugang frei · Willkommens-Mail angekommen ·',
    flow: {"label":"Ablauf: Formular, ActiveCampaign, Zahlung, Kurs offen","nodes":["Formular","ActiveCampaign","Zahlung","Kurs offen"],"lines":["Die Anmeldung kommt herein und wird geprüft.","Kontakt und Tag werden gesetzt, die Willkommens-Mail wird verschickt.","Zahlung oder Rate wird erkannt, die Rechnung geht raus.","Der Zugang wird freigeschaltet, ohne Handarbeit."],"chip":"Hallo, ich bin Iva"},
  },

  tools: {
    label: 'Ich arbeite mit',
    items: ["ActiveCampaign","Zapier","Make","Leadpages","Stripe","Quaderno","WordPress","Wix","Google Apps Script"],
  },

  story: {
    "label": "Ablauf in drei Schritten",
    "steps": [
      "Eine Anmeldung kommt herein",
      "Die Automation läuft",
      "Der Kurszugang ist da"
    ],
    "form": {
      "title": "Anmeldung zum Herbst-Kurs",
      "fields": [
        [
          "Name",
          "Anna K."
        ],
        [
          "E-Mail",
          "anna@example.com"
        ]
      ],
      "note": "Nur eine Vorschau: Es wird nichts gesendet oder gespeichert.",
      "error": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
      "button": "Jetzt anmelden"
    },
    "runLabel": "Beispiel-Durchlauf",
    "welcome": {
      "subject": "Willkommen im Kurs, {first}!",
      "text": "Ihr Zugang ist bereit. Viel Freude beim Lernen.",
      "access": "Kurszugang: freigeschaltet"
    },
    "toasts": [
      "Neue Anmeldung: {name}",
      "Zahlung erhalten: 297 €",
      "Kurszugang freigeschaltet",
      "Willkommens-Mail zugestellt"
    ]
  },

  run: {
    h2: "Was passiert, wenn sich jemand *anmeldet*",
    title: "Ablauf: Neue Kursanmeldung",
    steps: [
      { text: "Anmeldung über das Formular", seconds: 0.2 },
      { text: "E-Mail-Adresse bestätigt", seconds: 0.6 },
      { text: "Kontakt in ActiveCampaign angelegt", seconds: 0.9 },
      { text: "Zahlung erhalten, Rechnung erstellt", seconds: 1.4 },
      { text: "Kurszugang freigeschaltet", seconds: 1.9 },
      { text: "Willkommens-Mail angekommen", seconds: 2.3 },
    ],
    summary: "6 Schritte, 0 Fehler (vereinfachtes Beispiel)",
    replay: "Nochmal abspielen",
  },

  problems: {
    h2: "Wo es bei Launches *hakt*",
    intro: "Typische Stellen, an denen Launches haken.",
    slider: {
      label: 'Vorher / Nachher ziehen',
      before: 'Chaos',
      after: 'Geordnet',
      valuetext: 'Vorher {v} %',
      alt: 'Vorher: Formular, ActiveCampaign, Zapier, Stripe und Kurs kreuz und quer verbunden, drei Verbindungen gerissen. Nachher: dieselben Werkzeuge in einem klaren Ablauf.',
      nodes: ['Formular', 'ActiveCampaign', 'Zapier', 'Stripe', 'Kurs'],
    },
    items: [
      // R3 (Iva 25.11.2026): the headline in the buyer's words, the former headline as the subline.
      { title: "Angemeldet, aber nie in der Liste angekommen.", problem: "Anmeldungen verschwinden zwischen Formular und CRM.", fix: "Ich baue Abläufe, die jede Anmeldung prüfen und bei Fehlern automatisch neu senden, auch wenn viele gleichzeitig kommen.", pkg: "launch" },
      { title: "Die Bestätigungsmail liegt im Spam.", problem: "Launch-Mails landen im Spam.", fix: "SPF, DKIM und DMARC richtig einrichten und die Zustellung testen.", pkg: "quick" },
      { title: "Rate nicht bezahlt, Kurs trotzdem offen.", problem: "Die Ratenzahlung ist fehlgeschlagen, der Zugang bleibt trotzdem offen.", fix: "Automatische Erinnerungen, Sperre und Freischaltung, abgestimmt mit Quaderno, Stripe und Ihrem Mitgliederbereich.", pkg: "launch" },
    ],
  },

  pricing: {
    h2: 'Leistungen und *Preise*',
    // v10.1 (Iva 23.12.2026): every price says «ab»; Quick-Fix is help while a launch is running and has no price on the
    // page; what is not urgent is the «Kleine Reparatur». formName: how the package is called in the form.
    groups: [
      {
        title: 'Ihr Online-Launch',
        items: [
          {
            id: 'launch',
            name: 'Launch-Setup',
            price: 'ab 2.000 €',
            priceSub: 'Für einen Kurs mit einem Preis. Raten und Webinar kommen dazu.',
            summary: 'Vor dem Verkaufsstart ist die Technik eingerichtet und einmal komplett durchgetestet: Anmeldung, E-Mails, Zahlung, Rechnung und Kurszugang.',
          },
          {
            id: 'check',
            name: 'Launch-Generalprobe',
            price: 'ab 490 €',
            priceSub: 'Für einen Kurs und einen Weg von der Anmeldung bis in den Kurs.',
            summary: 'Ich kaufe Ihren Kurs zur Probe, bevor es Ihre Kundschaft tut: Anmeldung, E-Mails, Zahlung, Rechnung und Kurszugang.',
          },
          {
            id: 'quick',
            name: 'Quick-Fix',
            formName: 'Quick-Fix: Launch-Tag reservieren',
            price: 'Den Preis nenne ich Ihnen, bevor ich anfange.',
            priceShort: 'Preis auf Anfrage',
            summary: 'Hilfe, während Ihr Launch läuft: Zuerst suche ich einen Weg, damit Anmeldungen und Käufe weiterlaufen. Dann behebe ich die Ursache.',
          },
          {
            id: 'klein',
            name: 'Kleine Reparatur',
            formName: 'Kleine Reparatur, eilt nicht',
            price: 'Den Preis nenne ich Ihnen, bevor ich anfange.',
            priceShort: 'Preis auf Anfrage',
            summary: 'Ein klar umrissener Fehler in Ihren E-Mail-Einstellungen: behoben, getestet und aufgeschrieben.',
          },
        ],
      },
      {
        title: 'Ihre Kurse vor Ort',
        items: [
          {
            id: 'kurse',
            name: 'Kursanmeldung online',
            price: 'ab 990 €',
            priceSub: 'Für bis zu fünf Kurse.',
            summary: 'Ihre Kundschaft wählt den Termin, zahlt und bekommt sofort eine Bestätigung. Sie sehen, wer kommt.',
          },
          {
            id: 'website',
            name: 'Kleine Website mit Buchung',
            price: 'ab 990 €',
            priceSub: 'Für eine Seite mit bis zu fünf Abschnitten.',
            summary: 'Eine Seite mit Ihrem Angebot, Ihren Bildern, Ihren Preisen und einem Buchungsknopf. Am Handy gut lesbar und auf Ihrer eigenen Domain.',
          },
        ],
      },
      {
        title: 'Außerdem',
        items: [
          {
            id: 'ki',
            name: 'KI im Kundenservice',
            price: 'Preis nach kurzem Gespräch',
            summary: 'Wissensbasis aus Ihren FAQ und Kursregeln, Ablauf in Make oder Zapier, Antwortentwürfe mit Thema und Dringlichkeit in GrooveHQ, Gmail oder Help Scout, Test mit 50 anonymisierten Beispiel-E-Mails und Übergabe.',
            calc: true,
          },
          {
            id: 'support',
            name: 'Begleitung nach dem Projekt',
            price: 'Auf Anfrage',
            summary: 'Begleitung nach dem Projekt auf Anfrage: Pflege Ihrer Automationen, kleine Anpassungen und Fehlerbehebung.',
          },
        ],
      },
    ],
    cta: "Anfragen",
    ask: "Unverbindlich anfragen",
    subjectPrefix: "Anfrage: ",
    hourly: "Begleitung nach dem Projekt auf Anfrage.",
    // Iva 16.12.2026: tax and B2B in one line; the reverse charge only on the service pages and in the Impressum.
    smallPrint: 'Den genauen Preis bekommen Sie schriftlich, bevor ich anfange. Keine Umsatzsteuer, weil ich Kleinunternehmer bin (§ 6 Abs. 1 Z 27 UStG). Für Unternehmen und Selbstständige.',
    smallShort: 'Keine Umsatzsteuer (Kleinunternehmer).',
    reverse: 'Sitzt Ihr Unternehmen in einem anderen EU-Land, führen Sie die Umsatzsteuer dort selbst ab (Reverse Charge).',
  },

  ki: {
    "h3": "Von der verärgerten Kundenmail zum fertigen *Entwurf*",
    "from": "Anna K.",
    "mail": "hallo ich hab den kurs gekauft aber kein login bekommen??? und die rechnung fehlt auch. echt ärgerlich, brauche das bis morgen!!",
    "marks": [
      "kein login bekommen",
      "die rechnung fehlt",
      "echt ärgerlich",
      "bis morgen"
    ],
    "chips": [
      "Thema: Login",
      "Rechnung fehlt",
      "Stimmung: verärgert",
      "dringend"
    ],
    "pill": "Entwurf wird erstellt…",
    "toneLabel": "Tonfall",
    "tones": [
      [
        "Sie",
        "Liebe Anna, danke für Ihre Nachricht und entschuldigen Sie den Ärger. Ihren Zugang schicke ich Ihnen gleich neu, die Rechnung lege ich bei. Bei Fragen bin ich gern da."
      ],
      [
        "du",
        "Liebe Anna, danke für deine Nachricht und sorry für den Ärger. Deinen Zugang schicke ich dir gleich neu, die Rechnung lege ich bei. Melde dich gern bei Fragen."
      ],
      [
        "locker",
        "Hi Anna! Sorry für das Chaos. Den Zugang schicke ich dir gleich neu, die Rechnung lege ich bei. Schreib einfach, wenn noch was fehlt."
      ]
    ],
    "buttons": [
      "Freigeben",
      "Bearbeiten"
    ],
    "note": "Versendet wird erst nach Freigabe durch Ihr Team.",
    "approved": "Freigegeben",
    "sent": "Antwort an Anna gesendet (Beispiel)",
    "done": "Fertig",
    "editLabel": "Antwort bearbeiten",
    "replay": "Nochmal",
    "caption": "Die Entwürfe klingen nach Ihnen.",
    "speed": {
      "label": "Beispielwerte",
      "slow": "Von Hand: ca. 6 Minuten pro Antwort",
      "fast": "Mit Entwurf: ca. 1 Minute zum Prüfen"
    }
  },

  calc: {
    h3: 'Wie viel Zeit kostet Sie Ihr Postfach?',
    inputs: [
      { id: 'emails', label: 'E-Mails pro Woche', value: 120, min: 0, max: 5000, step: 1 },
      { id: 'minutes', label: 'Minuten pro Antwort', value: 6, min: 0, max: 120, step: 1 },
      // Stage 6h: the inputs are the visitor's assumptions.
      { id: 'share', label: 'Anteil Standardfragen in % (Ihre Annahme)', value: 60, min: 0, max: 100, step: 1 },
      { id: 'rate', label: 'Stundensatz Ihres Teams in € (Ihre Annahme)', value: 25, min: 0, max: 300, step: 1 },
    ],
    sentence: 'Standardantworten kosten Ihr Team rund {h} Stunden im Monat. Mit Antwortentwürfen sparen Sie etwa {saved_h} Stunden, das sind rund {saved_eur} € pro Monat.',
    note: 'Schätzung. Annahme, anpassbar: Mit einem geprüften Entwurf brauchen Sie pro Standardantwort 30 % der bisherigen Zeit.',
  },

  finder: {
    "h2": "Welches Paket *passt?*",
    "questions": [
      [
        "Worum geht es?",
        [
          [
            "broken",
            "Etwas funktioniert nicht"
          ],
          [
            "launch",
            "Ich plane einen Launch"
          ],
          [
            "website",
            "Ich brauche eine Website"
          ],
          [
            "inbox",
            "Mein Postfach ist zu voll"
          ]
        ]
      ],
      [
        "Wissen Sie, wo das Problem liegt?",
        [
          [
            "yes",
            "Ja, ziemlich genau"
          ],
          [
            "no",
            "Nein, nicht wirklich"
          ]
        ]
      ],
      [
        "Wann?",
        [
          [
            "soon",
            "In den nächsten 2 Wochen"
          ],
          [
            "later",
            "Später"
          ]
        ]
      ]
    ],
    "result": "Passt am besten: {pkg}",
    "link": "Zum Paket",
    "restart": "Neu starten",
    "closing": {
      "soon": "Schreiben Sie mir gleich.",
      "later": "Gern auch für einen späteren Termin."
    },
    "static": [
      [
        "Etwas funktioniert nicht und Sie wissen, wo",
        "quick"
      ],
      [
        "Sie wissen nicht, wo das Problem liegt",
        "check"
      ],
      [
        "Sie planen einen Launch",
        "launch"
      ],
      [
        "Sie brauchen eine Website",
        "website"
      ],
      [
        "Ihr Postfach ist zu voll",
        "ki"
      ]
    ]
  },

  // 23.12.2026: the course booking demo on /kursanmeldung/ (src/templates/kursdemo.mjs, assets/js/kursdemo.js). Everything is made up.
  kursDemo: {
    tag: 'Erfundenes Beispiel',
    label: 'Beispiel: So läuft eine Kursbuchung',
    modes: ['Per E-Mail', 'Online gebucht'],
    mails: ['Noch keine E-Mail', '1 E-Mail', '2 E-Mails', '3 E-Mails in 5 Tagen'],
    phone: 'Beim Buchen am Handy',
    desk: 'Bei Ihnen',
    course: 'Töpferkurs für den Einstieg',
    price: '89 €',
    note: 'Nur ein Beispiel. Es wird nichts gesendet, gezahlt oder gespeichert.',
    pick: 'Wann möchten Sie kommen?',
    dates: [['Sa, 13. März', '10 bis 13 Uhr', 2, 'Fr, 12. März'], ['So, 21. März', '14 bis 17 Uhr', 5, 'Sa, 20. März'], ['Fr, 9. April', '18 bis 21 Uhr', 0, '']],
    left: ['ausgebucht', 'noch 1 Platz', 'noch {n} Plätze'],
    nameQ: 'Wie heißen Sie?',
    nameLabel: 'Vorname',
    nameDefault: 'Anna',
    next: 'Weiter',
    back: 'Zurück',
    sum: 'Ihre Buchung',
    pay: 'Zahlungspflichtig buchen',
    doneT: 'Ihr Platz ist gebucht, {name}.',
    doneP: 'Die Bestätigung ist in Ihrem Postfach. Am Abend vor dem Kurs erinnern wir Sie.',
    again: 'Nochmal buchen',
    listT: 'Wer kommt am {date}?',
    count: '{a} von {b} Plätzen',
    guests: ['Miriam', 'Jakob', 'Selma', 'Theo', 'Ida', 'Luis', 'Nora'],
    paid: 'bezahlt',
    see: 'Was Sie davon sehen',
    log: ['{name} hat gebucht und {price} bezahlt.', 'Die Bestätigung ist verschickt.', 'Die Erinnerung geht am {before} um 18 Uhr raus.'],
    logEmpty: 'Buchen Sie am Handy einen Platz, dann erscheint er hier.',
    effort: ['Ihre Arbeit damit', '0 E-Mails', 'Die Liste ist immer aktuell.'],
    chat: [
      ['k', 'Mo, 21:40', 'Hallo, ist am 13. März noch ein Platz frei?'],
      ['s', 'Di, 19:15', 'Ja, zwei Plätze sind noch frei. Soll ich Sie eintragen?'],
      ['k', 'Di, 22:05', 'Ja, bitte! Wie kann ich zahlen?'],
      ['s', 'Mi, 18:30', 'Bitte 89 € auf mein Konto, dann ist der Platz fix.'],
      ['k', 'Fr, 09:10', 'Überwiesen! Ist alles angekommen?'],
      ['s', 'Sa, 10:20', 'Ja, danke. Bis zum 13. März!'],
    ],
    chatNext: 'Nächste Nachricht',
    chatEnd: 'Und jetzt online',
    todo: ['Nachsehen, ob noch Platz ist', 'Antworten', 'Kontodaten schicken', 'Konto prüfen', 'In die Liste eintragen', 'Bestätigen'],
    effortOld: ['Ihre Arbeit damit', '3 E-Mails in 5 Tagen', 'Für einen einzigen Platz.'],
  },

  // v9 «Einfach» (Iva 16.12.2026): the texts of the simple home page that are new or shorter than before.
  v9: {
    hero: {
      h1: 'Sie geben Kurse. | Ich mache die *Technik.*',
      lead: 'Für alle, die Kurse anbieten, online oder vor Ort: Ich richte Anmeldung, Zahlung und Bestätigung ein und teste alles, bevor es losgeht.',
      primary: 'Kostenloses Erstgespräch, 30 Minuten',
      photoAlt: 'Iva Tsatskrialashvili in Hallstatt, im Hintergrund die Kirche am See',
    },
    // v10.3 (Iva 25.12.2026): three services in the order of a launch, in two groups, each with a small moving picture and four
    // points. 900 to 1,050 words on the whole page. The long lists stand on /launch-technik/ (v10.services).
    entries: {
      h2: 'Wobei brauchen Sie *Hilfe?*',
      groups: { before: 'Ihr Launch steht bevor', during: 'Ihr Launch läuft' },
      launch: {
        time: '4 bis 6 Wochen vorher',
        line: 'Ich baue die Technik auf',
        does: ['Anmeldeseite, Formular und Danke-Seite', 'E-Mails von der Bestätigung bis zur letzten Erinnerung', 'Zahlung, Rechnung und Kurszugang', 'Testkauf von der Anmeldung bis in den Kurs'],
        button: 'Launch-Setup anfragen',
        more: 'Alles zum Launch-Setup',
        film: 'Beispiel: Formular, ActiveCampaign, Zahlung und Kurs offen werden nacheinander aufgebaut und verbunden',
      },
      check: {
        time: '2 bis 3 Wochen vorher',
        line: 'Ich teste, was schon steht',
        does: ['Anmelden am Handy und am Computer', 'Nachsehen, wo jede E-Mail landet', 'Kaufen im Testmodus, auch mit abgelehnter Karte', 'Protokoll mit allem, was noch zu tun ist'],
        button: 'Generalprobe anfragen',
        more: 'Beispiel-Protokoll öffnen',
        film: 'Beispiel: Ein Test läuft durch Formular, ActiveCampaign, Zahlung und Kurs offen, jeder Teil bekommt seinen Haken',
      },
      quick: {
        time: 'Während des Launches',
        line: 'Ich helfe, wenn etwas hakt',
        price: 'Preis vorab', // Quick-Fix never shows an amount
        does: ['Eingrenzen, was nicht geht und seit wann', 'Zwischenlösung, damit es weitergeht', 'Ursache beheben und testen', 'Alle finden, die keine E-Mail oder keinen Zugang bekommen haben'],
        button: 'Quick-Fix anfragen',
        more: 'Anrufen:',
        film: 'Beispiel: Zwischen Formular und CRM fehlt ein Stück der Verbindung. Danach ist sie geschlossen, und alle 47 Anmeldungen kommen an',
      },
      local: { time: 'Sie geben Kurse vor Ort?', h3: 'Kursanmeldung online', line: 'Ihre Kundschaft wählt den Platz, bucht und zahlt selbst', button: 'Beispiel-Buchung ansehen', more: 'Kleine Website mit Buchung' },
      fine: 'Keine Umsatzsteuer (Kleinunternehmer). Für Unternehmen und Selbstständige.',
    },
    talk: 'Kostenloses Erstgespräch',
    proof: { h2: 'Stimmen zur *Zusammenarbeit*', more: 'Zum Projekt' },
    about: {
      h2: 'Kurz über *mich*',
      photoAlt: 'Iva Tsatskrialashvili sitzt auf einem Geländer in Hallstatt',
      text: 'Ich bin Iva Tsatskrialashvili (er/ihm) und lebe in Graz. Ich habe Informationstechnologie studiert und studiere jetzt berufsbegleitend Marketing & Sales. Seit 2023 arbeite ich für Unternehmen in Deutschland, der Schweiz und Österreich, zuerst für Onlineshops, 2026 auch für die Online-Kursanbieterin Claudia Witticke. Mein Gewerbe ist in Österreich angemeldet: ordentliche Rechnungen, ein fester Ansprechpartner.',
      facts: [['seit 2023', 'im Online-Marketing'], ['4', 'Sprachen'], ['Gewerbe', 'in Österreich']],
      workLabel: 'So arbeite ich',
      work: ['Den genauen Preis bekommen Sie schriftlich, bevor ich anfange.', 'Ich probiere alles mit Testadressen aus, bevor echte Anmeldungen kommen.', 'Zum Schluss bekommen Sie eine schriftliche Anleitung.'],
      ki: { h3: 'Und *KI?*', text: 'Ich arbeite viel mit KI und kenne mich gut damit aus. Ergebnisse prüfe ich selbst, und was an Ihre Kundschaft geht, gibt ein Mensch frei.', link: 'KI-Antwortentwürfe ansehen' },
      place: 'Graz · Österreich',
    },
    process: {
      h2: 'So läuft es *ab*',
      steps: [
        ['Kostenloses Erstgespräch, 30 Minuten.', 'Sie erzählen, was hakt. Ich sage ehrlich, ob ich helfen kann.'],
        ['Angebot mit genauem Preis.', 'Sie bekommen es schriftlich, bevor die Arbeit beginnt.'],
        ['Umsetzung und Test.', 'Ich arbeite in Ihren Konten, teste alles und übergebe Ihnen eine schriftliche Anleitung.'],
      ],
    },
    // The form of the home page: one question with a hint in one line. The service pages keep their own questions (formText,
    // formHints). The heading, the free call and the line under the button are those of v10.1 (t.contact, s4.contact.form).
    contact: {
      ask: 'Worum geht es?',
      hint: 'Was verkaufen Sie, wann ist der Launch oder Kurs, welche Programme verwenden Sie?',
      after: ['Antwort innerhalb von 48 Stunden (Montag bis Freitag), mit zwei, drei Terminvorschlägen.', 'Gespräch, 30 Minuten, kostenlos: Zoom, Telefon oder in Graz.', 'Angebot mit Preis und Ablaufplan. Erst dann entscheiden Sie.'],
      quick: 'Quick-Fix', // the package in the form: here it is the repair, not the reserved launch day
    },
    // The answers of v10.1, at most two sentences each; the third word is the icon.
    faq: [
      ['Mein Launch läuft schon, und etwas geht nicht. Was jetzt?', 'Rufen Sie an, statt das Formular zu schicken: {phone}, {hours}. Wenn ich frei bin, helfe ich am selben Tag.', 'phone'],
      ['Wann soll ich mich vor dem Launch melden?', 'Für ein Launch-Setup vier bis sechs Wochen vorher, für eine Generalprobe zwei bis drei. Ist es knapper, fragen Sie trotzdem.', 'calendar'],
      ['Was heißt „ab“? Was zahle ich am Ende?', 'Der Preis hängt davon ab, wie viele Seiten, Preise und Programme dazugehören. Im Angebot steht ein genauer Betrag, und der gilt.', 'price-offer'],
      ['Ich arbeite mit anderen Programmen. Geht das auch?', 'Viele lassen sich anbinden, zum Beispiel Digistore24, CopeCart, ablefy, Kajabi oder Memberspot. Ich sehe mir Ihr Programm zuerst an und sage Ihnen ehrlich, ob ich helfen kann.', 'blocks'],
      ['Sie arbeiten mit KI. Was ist mit den Daten meiner Kundschaft?', 'Was davon in ein KI-Programm darf, legen wir vor dem Start schriftlich fest. Zum Testen nehme ich erfundene Namen und Testadressen.', 'sliders'],
      ['Sie arbeiten allein. Was ist, wenn Sie ausfallen?', 'Alles liegt in Ihren eigenen Konten und ist schriftlich festgehalten. So kann auch jemand anderer weitermachen.', 'person'],
      ['Was brauchen Sie von mir?', 'Texte, Preise und Termine, dazu einen eigenen Zugang zu Ihren Programmen. Ihre Passwörter brauche ich nicht.', 'key'],
    ],
  },

  // v10.1 (Iva 23.12.2026, after the talk with Claudia): the services on top and in detail, in the order of a launch.
  // «full» holds what stands only on /launch-technik/. Texts: v101/uslugi.md.
  v10: {
    services: {
      does: 'Das mache ich',
      gets: 'Sie bekommen',
      facts: 'Für wen, womit, danach', // the folded facts on phones (/launch-technik/)
      launch: {
        time: '4 bis 6 Wochen vorher',
        sub: 'Ich baue die Technik auf',
        result: 'Vor dem Verkaufsstart ist die Technik eingerichtet und einmal komplett durchgetestet.',
        does: ['Anmeldeseite, Formular und Danke-Seite', 'E-Mails von der Bestätigung bis zur letzten Erinnerung', 'Falls geplant: Webinar oder Challenge mit Links und Erinnerungen', 'Zahlung und Rechnung', 'Kurszugang, der nach dem Kauf von selbst kommt', 'Testkauf, von der Anmeldung bis in den Kurs'],
        gets: 'Einen fertigen Ablauf in Ihren eigenen Konten und eine schriftliche Anleitung.',
        button: 'Launch-Setup anfragen',
        more: 'Alles zum Launch-Setup',
        small: 'Weniger als vier Wochen? Fragen Sie trotzdem: Ich sage Ihnen gleich, ob es zu schaffen ist oder ob eine Generalprobe besser passt.',
        tools: [['Seiten', 'Leadpages, WordPress, Wix'], ['E-Mails', 'ActiveCampaign'], ['Abläufe', 'Zapier, Make'], ['Zahlung', 'Stripe, Quaderno'], ['Kurs', 'GoHighLevel, Zoom']],
        full: [
          ['Für wen', 'Für alle, die einen Launch mit festem Datum planen und die Technik nicht selbst zusammenbauen wollen.'],
          ['Womit', 'Leadpages, WordPress oder Wix · ActiveCampaign · Zapier, Make und Google Apps Script · Stripe und Quaderno · GoHighLevel · Zoom'],
          ['Preis', 'Ab 2.000 € für einen Kurs mit einer Anmeldeseite und einem Preis. Raten, mehrere Preise, ein Webinar oder der Umzug von einem anderen Programm kommen dazu.'],
          ['Danach', 'Sie wollen am Verkaufsstart nicht allein sein? Dann reservieren Sie mich für ein Zeitfenster.'],
        ],
      },
      check: {
        time: '2 bis 3 Wochen vorher',
        sub: 'Ich teste, was schon steht',
        result: 'Ich kaufe Ihren Kurs zur Probe, bevor es Ihre Kundschaft tut.',
        does: ['Anmelden mit drei Testadressen, am Handy und am Computer', 'Nachsehen, wo jede E-Mail landet und wohin jeder Link führt', 'Kaufen im Testmodus, auch mit Umlaut im Namen und mit abgelehnter Karte', 'Rechnung und Kurszugang prüfen', 'Ein bis zwei kleine Fehler gleich beheben'],
        gets: 'Ein Protokoll: was vor dem Launch zu tun ist, mit Aufwand und Preis. Dazu 45 Minuten Gespräch.',
        example: ['Beispiel-Protokoll öffnen', 'Eine erfundene Online-Schule, 12 Befunde'],
        exampleAlt: 'Zeichnung: Protokoll mit drei Befunden, Priorität hoch, mittel und niedrig, gekennzeichnet als fiktives Beispiel',
        exampleDraw: { tag: 'Fiktives Beispiel', risk: ['hoch', 'mittel', 'niedrig'], found: ['Bestätigung im Spam', 'Danke-Seite fehlt', 'Antwortvorlage fehlt'] },
        button: 'Generalprobe anfragen',
        more: 'Mehr zur Generalprobe',
        small: 'Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.',
        full: [
          ['Für wen', 'Für alle, deren Technik schon steht und die es vor dem Verkaufsstart genau wissen wollen.'],
          ['Womit', 'Testadressen bei Gmail, GMX und Outlook, der Testmodus Ihrer Zahlung oder ein Gutschein für den Testkauf, Ihre Abläufe in ActiveCampaign, Zapier oder Make.'],
          ['Preis', 'Ab 490 € für einen Kurs und einen Weg von der Anmeldung bis in den Kurs. Bei mehreren Kursen oder Preisen nenne ich Ihnen den Betrag vorher.'],
          ['Danach', 'Sie beheben die Punkte selbst nach der Liste, oder ich übernehme sie und teste danach noch einmal.'],
        ],
      },
      quick: {
        time: 'Während des Launches',
        sub: 'Ich helfe, wenn etwas hakt',
        result: 'Zuerst suche ich einen Weg, damit Anmeldungen und Käufe weiterlaufen. Dann behebe ich die Ursache.',
        does: ['Eingrenzen: was geht nicht, seit wann, wen betrifft es', 'Zwischenlösung, damit es weitergeht', 'Ursache beheben und testen', 'Nachholen: alle finden, die keine E-Mail oder keinen Zugang bekommen haben', 'Kurze Notiz, was war und was ich geändert habe'],
        ways: [
          ['Launch-Tag reserviert', 'Im vereinbarten Zeitfenster bin ich online und schaue sofort nach. Bitte zwei Wochen vorher reservieren.'],
          ['Nicht reserviert', 'Rufen Sie an, {hours}. Wenn ich frei bin, helfe ich am selben Tag. Wenn nicht, sage ich es Ihnen gleich.'],
        ],
        button: 'Launch-Tag reservieren',
        call: 'Anrufen:',
        small: 'Eine Kleinigkeit ohne Eile? Die mache ich auch. Preis und Termin nenne ich Ihnen vorher.',
        smallLink: 'Kleine Reparatur anfragen',
        full: [
          ['Für wen', 'Für alle, deren Verkauf, Webinar oder Challenge gerade läuft oder in den nächsten Tagen beginnt.'],
          ['Womit', 'Dort, wo Ihr Ablauf steht: ActiveCampaign, Zapier, Make, Leadpages, Stripe, Quaderno, GoHighLevel, Zoom.'],
          ['Danach', 'Nach dem Launch sehen wir uns die Ursache in Ruhe an, damit sie beim nächsten Mal nicht wiederkommt.'],
        ],
      },
    },
    // The launch as a line of days: what can go wrong at each stop, what is checked before, and with which tools.
    line: {
      h2: 'Wo ein Launch *hängen bleiben kann*',
      line: 'Sechs Stellen: was schiefgehen kann, was ich prüfe und womit ich arbeite.',
      risk: 'Was passieren kann',
      test: 'Was ich vorher prüfe',
      tools: 'Womit',
      stops: [
        { icon: 'form', day: 'Wochen vorher', name: 'Anmeldung', risk: 'Die Anmeldung kommt nicht in der Liste an.', test: 'Testanmeldung am Handy und am Computer', tools: 'Leadpages, WordPress, Wix, ActiveCampaign' },
        { icon: 'mail', day: 'Gleich danach', name: 'Bestätigung', risk: 'Die E-Mail landet im Spam.', test: 'Drei Postfächer: Gmail, GMX, Outlook', tools: 'ActiveCampaign, Domain-Einträge (SPF, DKIM, DMARC)' },
        { icon: 'calendar', day: 'Tage vorher', name: 'Webinar oder Challenge', risk: 'Die Erinnerung kommt zu spät oder führt zum falschen Link.', test: 'Jede Erinnerung, jede Uhrzeit, jeder Link', tools: 'Zoom, ActiveCampaign' },
        { icon: 'card', day: 'Tag 1', name: 'Verkaufsstart', risk: 'Viele kaufen gleichzeitig, und ein Ablauf bleibt hängen.', test: 'Mehrere Testkäufe, auch mit abgelehnter Karte', tools: 'Stripe, Zapier, Make' },
        { icon: 'unlock', day: 'Gleich nach dem Kauf', name: 'Rechnung und Kurszugang', risk: 'Bezahlt, aber kein Zugang.', test: 'Rechnung da, Zugang offen, auch mit Umlaut im Namen', tools: 'Quaderno, GoHighLevel, Google Apps Script' },
        { icon: 'receipt', day: 'Letzter Tag und danach', name: 'Verkaufsende und Raten', risk: 'Der Kaufknopf bleibt offen, oder eine Rate platzt unbemerkt.', test: 'Kaufknopf zu, Erinnerung bei geplatzter Rate', tools: 'Stripe, ActiveCampaign' },
      ],
    },
    local: {
      ticket: { label: 'Beispiel: Töpferkurs, Samstag, 13. März, 10 Uhr, noch 2 Plätze', day: '13', month: 'März', course: 'Töpferkurs', when: 'Samstag, 10 Uhr', left: 'noch 2 Plätze', caption: 'Beispiel: So sieht Ihre Kundschaft den Kurs' },
    },
    day: {
      h2: 'Den Launch-Tag *reservieren*',
      line: 'Schnelle Hilfe klappt nur, wenn der Zugang schon da ist. Deshalb bereiten wir den Tag vorher vor.',
      steps: [
        ['Datum schicken', 'Am besten zwei Wochen vorher. Ich begleite höchstens einen Launch pro Woche.'],
        ['Zugänge anlegen', 'Sie geben mir einen eigenen Zugang, und wir gehen den Ablauf einmal gemeinsam durch.'],
        ['Zeitfenster festlegen', 'Zum Beispiel zwei Stunden ab Verkaufsstart und die letzten zwei Stunden vor Verkaufsende.'],
        ['Launch-Tag', 'Im Zeitfenster bin ich online und am Telefon und schaue sofort nach, wenn etwas hakt.'],
        ['Danach', 'Sie bekommen eine kurze Notiz, was war und was ich geändert habe.'],
      ],
      extra: ['Dabei:', 'eine Notfallkarte mit fertigen Antworten auf Fragen wie „Wo ist mein Zugang?“.'],
      know: 'Gut zu wissen',
      facts: [
        'Zeitfenster gibt es Montag bis Donnerstag, auch am Abend. Freitag bis Sonntag nach Absprache.',
        'Den Preis für das Zeitfenster kennen Sie vorher.',
        'Wie lange eine Reparatur dauert, kann ich nicht versprechen. Nach der ersten Prüfung erfahren Sie, woran es liegt und was bis dahin hilft.',
        'Fällt ein Programm selbst aus, zum Beispiel Zoom oder Stripe, kann ich es nicht reparieren. Dann suche ich mit Ihnen einen Ersatzweg.',
        'Außerhalb des Zeitfensters antworte ich in der Regel am nächsten Werktag.',
      ],
      button: 'Launch-Tag reservieren',
    },
  },

  refs: {
    study: {"title":"Fallbeispiel: Online-Kursanbieterin","before":"Vorher","after":"Nachher"},
    h2: 'Arbeit und *Referenzen*',
    case1: {
      domain: 'alexandrafry.ch',
      logoAlt: 'Logo Capture The Audience by Alexandra Fry',
      // Iva 18.11.2026: the title without the domain; the site link stands on its own line under it.
      title: 'Website für eine Executive-Coachin in Bern',
      text: 'One-Pager mit Leadpages für eine Executive-Coachin in Bern: Startbereich mit Video (von 15 auf 3 MB verkleinert), Kundenstimmen-Slider mit Fotos, interaktive Szenen wie Wendekarten und eine Mikrofon-Szene, Terminbuchung über Calendly, Cookie-Hinweis, SEO-Grundeinstellungen, Rechtsseiten mit AGB, Domain und Übergabe-Gespräch.',
      // Iva 16.12.2026: one result line under the name, like Claudia's; `also` holds the other facts of the text above.
      result: 'One-Pager mit Leadpages: Video von 15 auf 3 MB verkleinert, Terminbuchung über Calendly, SEO-Grundeinstellungen, Rechtsseiten und Übergabe-Gespräch.',
      project: 'Website mit Leadpages',
      also: 'Außerdem: Kundenstimmen-Slider mit Fotos, interaktive Szenen wie Wendekarten und eine Mikrofon-Szene, Cookie-Hinweis, AGB und Domain.',
      tools: ['Leadpages', 'Calendly', 'Animationen', 'Domain & DNS', 'SEO', 'Cookie-Hinweis', 'Recht'],
      honest: 'Abgeschlossenes Projekt.',
      quote: {
        lang: 'de',
        text: 'Sollte ich wieder Unterstützung in Zusammenhang mit einer Website benötigen, werde ich auf jeden Fall wieder mit Iva Tsatskrialashvili arbeiten.',
        source: 'Alexandra Fry, Geschäftsführerin FRY-CPC GmbH, Bern',
      },
      heroQuote: {
        lang: 'de',
        text: 'Sehr gerne bestätige ich, dass Iva Tsatskrialashvili diese Aufgabe hervorragend erfüllt und die Erwartungen übertroffen hat.',
        source: 'Alexandra Fry, Geschäftsführerin FRY-CPC GmbH, Bern',
      },
    },
    case2: {
      // Referenz Claudia Witticke (her selection 25.11.2026, Iva after the call: «разрешила»). Word for word; what she
      // did not select does not appear. The neutral wording of 19.11 stays in git history (branch zitat-claudia superseded).
      domain: 'claudiawitticke.com',
      tag: 'Online-Nähkurse',
      logoAlt: 'Logo Claudia Witticke',
      title: 'Launch-Technik für die Online-Nähkurse von Claudia Witticke',
      text: 'ActiveCampaign- und Zapier-Abläufe für Anmeldung, Launch, Onboarding und Zahlungserinnerungen, Landingpages in Leadpages, Zahlungen mit Stripe, Rechnungen mit Quaderno, Kurszugänge in GoHighLevel, Live-Termine mit Zoom, Kundenservice in GrooveHQ.',
      tools: ['ActiveCampaign', 'Zapier', 'Leadpages', 'Stripe', 'Quaderno', 'Zoom', 'GrooveHQ'],
      shotAlt: 'Startseite von claudiawitticke.com, erster Bildschirm',
      honest: 'Zusammenarbeit 2026.',
      photoAlt: 'Claudia Witticke',
      quote: { lang: 'de', text: 'Er hat verstanden, wie mein Business funktioniert, wen wir ansprechen und worauf es in unserer Kommunikation ankommt. […] Iva hat unsere Landing Pages überarbeitet und optimiert. Die Conversion Rate ist dadurch um 70 bis 80 Prozent gestiegen.', source: 'Claudia Witticke, Online-Nähkurse, claudiawitticke.com' },
      // Iva 17.12.2026: the home card, the last two sentences of `quote`; the 70 to 80 % stay inside her words.
      homeQuote: { lang: 'de', text: 'Iva hat unsere Landing Pages überarbeitet und optimiert. Die Conversion Rate ist dadurch um 70 bis 80 Prozent gestiegen.', source: 'Claudia Witticke, Online-Nähkurse' },
      project: 'Launch-Technik für Online-Nähkurse',
      heroQuote: { lang: 'de', text: 'Iva ist ein angenehmer und lösungsorientierter Partner. Wer technisches Know-how mit Mitdenken verbinden möchte, ist bei ihm gut aufgehoben.', source: 'Claudia Witticke, Online-Nähkurse' },
      acQuote: { lang: 'de', text: 'Außerdem hat er Automatisierungen gebaut, die uns im Alltag Arbeit abnehmen und Personalaufwand sparen.', source: 'Claudia Witticke, Online-Nähkurse, claudiawitticke.com' },
      changesTitle: 'Was sich verändert hat',
      changes: [
        'Neue Website: vom alten Baukasten auf eigenen Code umgezogen. 112 Seiten gebaut, 58 Kassen auf die neue Domain umgestellt.',
        '62 Seiten geprüft, 84 Maßnahmen, rund 45 davon sofort umgesetzt. Danach zeigt jede Seite am Handy gleich im ersten Bildschirm einen Kaufbutton.',
        'Bilder von 135 MB auf 3 MB verkleinert, die Seiten laden schneller.',
        'Läuft jetzt automatisch: Kurszugang nach der Zahlung, Gutscheincodes, Lieferadressen, Buchbestellungen, Aktionen nach Zeitplan.',
        'Fehler gefunden, bevor die Kundschaft sie bemerkt hat: im Anmeldeformular zum Live-Kurs und in der Gutschein-Automation.',
        'Ein interaktiver Adventskalender mit 24 Türchen, Videos und Gutscheincode.',
      ],
      longQuote: { lang: 'de', text: 'Nach einer kurzen Einarbeitungszeit hat sich Iva schnell und gründlich in mein Unternehmen eingedacht. Er hat verstanden, wie mein Business funktioniert, wen wir ansprechen und worauf es in unserer Kommunikation ankommt. Aufgaben erledigt er so, wie wir sie besprochen haben, und er hält Termine ein. […] Iva hat unsere Landing Pages überarbeitet und optimiert. […] Außerdem hat er Automatisierungen gebaut, die uns im Alltag Arbeit abnehmen und Personalaufwand sparen.', source: 'Claudia Witticke, Online-Nähkurse, claudiawitticke.com' },
      shots: [['claudia-overlock', 'Kursseite „Overlock rockt!“ auf claudiawitticke.com, erster Bildschirm'], ['claudia-advent', 'Anmeldeseite zum Adventskalender auf claudiawitticke.com, erster Bildschirm']],
    },
    case3: {
      title: 'E-Commerce für zwei deutsche Onlineshops, zweieinhalb Jahre',
      text: 'Relaunch zweier Onlineshops, Produktdaten und SEO-Inhalte in CMS- und PIM-Systemen, Markt- und Wettbewerbsanalysen und Auswertungen der Shop-Statistiken.',
      quote: {
        lang: 'de',
        text: '[…] halten wir Iva Tsatskrialashvili als Dienstleister für Projekte im Bereich Online Marketing und E-Commerce für sehr qualifiziert und möchten ihn ohne jegliche Vorbehalte an potenzielle Auftraggeber weiterempfehlen.',
        source: 'Ditoma GmbH, Ludwigsburg',
      },
    },
    quote4: {
      lang: 'en',
      text: 'He was also highly adaptable, quickly learning new tools and processes specific to each project.',
      translation: 'Er war außerdem sehr anpassungsfähig und hat sich schnell in die Tools und Abläufe des jeweiligen Projekts eingearbeitet.',
      source: 'Tamar Tsvimitidze, Operations Manager, CMX Solutions (Kundensupport-Dienstleister)',
    },
  },

  about: {
    h2: 'Über *mich*',
    photoAlt: 'Iva Tsatskrialashvili',
    // Stage 6: two short paragraphs (shortened from the three before, nothing new).
    paragraphs: [
      'Ich bin Iva Tsatskrialashvili (er/ihm) und lebe in Graz. Ich habe Informationstechnologie studiert und studiere jetzt berufsbegleitend Marketing & Sales an der FH CAMPUS 02. So verstehe ich beides: den Funnel und die API dahinter.',
      'Seit 2023 arbeite ich für Unternehmen in Deutschland, der Schweiz und Österreich, zuerst für Onlineshops, 2026 auch für die Online-Kursanbieterin Claudia Witticke. Mein Gewerbe ist in Österreich angemeldet: ordentliche Rechnungen, ein fester Ansprechpartner.',
    ],
    tools: 'ActiveCampaign, Zapier, Make, Google Apps Script, Leadpages, WordPress, Wix, Shopware, Stripe, Quaderno, GrooveHQ, Canva, HTML, CSS, JavaScript, Python, SQL',
    path: ['Tbilisi', 'DACH-Vertrieb ab 2020', 'Erasmus+ in 11 Ländern', 'Graz seit 2025'],
    pathLabel: 'Mein Weg',
    projects: 'Eigene Projekte: KI im Kundenservice, Language Starter und GeoAPP',
  },

  notdo: {"label":"Was ich nicht mache:","text":"Werbetexte schreiben, Werbeanzeigen schalten oder Ihren Kundensupport übernehmen. Dafür empfehle ich Ihnen gern jemanden."},

  faq: {
    h2: 'Häufige *Fragen*', // the seven questions of the home page: v10.faq
  },

  contact: {
    h2: 'Erzählen Sie mir, was *ansteht.*',
    text: 'Ich antworte in der Regel innerhalb von 48 Stunden (Montag bis Freitag).',
    free: 'Das Erstgespräch dauert 30 Minuten und ist kostenlos.',
    mail: 'E-Mail schreiben',
    subject: 'Anfrage%20%C3%BCber%20mrlololi.com',
    booking: 'Termin buchen',
    // 23.12.2026 (Iva): the hours are config.phone_hours in words (tests/v10.test.mjs compares them).
    phone: { label: 'Telefon', hours: 'Montag bis Donnerstag, 14 bis 18 Uhr' },
    linkedin: 'LinkedIn',
    malt: 'Malt-Profil',
  },

  // Stage 4 (21.10.2026): copy for the new demos and interfaces (CONTENT.md, section «Stage 4»).
  s4: {
    fixDemo: {
      show: 'Lösung ansehen',
      again: 'Nochmal ansehen',
      signup: { from: 'Formular', to: 'CRM', retry: 'Prüfen + Wiederholen', count: '{n}/47 angekommen', alt: 'Animation: Anmeldungen fliegen vom Formular ins CRM, zwei gehen verloren. Mit „Prüfen + Wiederholen“ kommen alle 47 an. Vereinfachtes Beispiel.' },
      spam: { spam: 'Spam', inbox: 'Posteingang', badges: ['SPF', 'DKIM', 'DMARC'], alt: 'Animation: Eine Launch-Mail landet im Spam. SPF, DKIM und DMARC sind die Grundvoraussetzung, damit Postfächer Ihre Mails annehmen. Danach teste ich die Zustellung.' },
      rate: { failed: 'Kartenzahlung fehlgeschlagen', open: 'Kurs offen', steps: ['Erinnerung 1', 'Erinnerung 2', 'Zugang pausiert', 'Zahlung da', 'Zugang wieder offen'], alt: 'Animation: Eine Rate schlägt fehl, der Kurs bleibt offen. Danach: Erinnerung 1, Erinnerung 2, Zugang pausiert, Zahlung da, Zugang wieder offen.' },
    },
    story: {
      screen: 'Beispiel-Bildschirm: Anmeldung, Automation, Postfach und Kursbereich',
      panes: ['Formular', 'Automation', 'Postfach', 'Kursbereich'],
      nodes: [['Trigger', 'Formular'], ['Tag', 'Herbst-Kurs'], ['Mail', 'Bestätigung'], ['Warten', 'bis bestätigt'], ['Zahlung', 'Stripe'], ['Rechnung', 'Quaderno'], ['Zugang', 'Mitgliederbereich']],
      tool: 'E-Mail-Tool',
      mails: [['Bitte bestätigen', 'Ein Klick, dann sind Sie dabei.'], ['Willkommen, {first}!', 'Ihr Zugang ist bereit.']],
      phone: 'Posteingang',
      course: 'Herbst-Kurs',
      locked: 'Gesperrt',
      unlocked: 'Freigeschaltet',
      module: 'Modul 1: Willkommen',
      progress: '0 % erledigt',
      log: 'Protokoll',
    },
    ki: {
      steps: [['Lesen', 'Die Mail wird gelesen.'], ['Erkennen', 'Anliegen, Lücken, Stimmung und Frist werden markiert.'], ['Entwerfen', 'Ein Entwurf entsteht, Ihr Team gibt ihn frei.']],
      legend: { anliegen: 'Anliegen', fehlt: 'Fehlt', stimmung: 'Stimmung', dringlichkeit: 'Dringlichkeit' },
      legendLabel: 'Legende der Markierungen',
      why: 'Warum markiert?',
      draftDoes: 'Was der Entwurf daraus macht',
      close: 'Schließen',
      tag: 'KI-Entwurf',
      system: 'Was das System tun würde',
      inbox: 'Posteingang (20 Beispiele)',
      counter: '{n} / {total}',
      next: 'Nächstes Beispiel →',
      random: 'Zufall',
      more: 'Weitere 19 Beispiele',
      mood: 'Stimmung',
      subject: 'Betreff',
      unread: 'ungelesen',
    },
    finder: {
      title: 'Paket-Assistent',
      demo: 'Demo, vorprogrammiert',
      note: 'Keine echte KI, es wird nichts gesendet.',
      hello: 'Hallo! Drei kurze Fragen, dann zeige ich Ihnen das passende Paket.',
      progress: 'Frage {n} von 3',
      typing: 'tippt…',
      ask: 'Anfragen',
      lines: {
        quick: 'Ein klar umrissener Fehler in Ihrem Kurs- oder E-Mail-Setup.',
        check: 'Ich spiele den ganzen Kauf durch, bevor Ihr Launch live geht.',
        launch: 'Vor dem Verkaufsstart ist alles eingerichtet und getestet.',
        website: 'Ein One-Pager, fertig veröffentlicht.',
        ki: 'Antwortentwürfe, die Ihr Team nur noch prüft.',
      },
    },
    support: {
      label: 'Beispielrechnung',
      meter: 'Stunden im Monat',
      switch: 'im Monat',
      options: [5, 10, 20],
      total: '{h} h = {eur} €',
    },
    process: {
      icons: ['Kalender', 'Angebot', 'Bausteine', 'Schlüssel'],
    },
    about: {
      line: 'Logik, Lösung, Live: so arbeite ich.',
      plates: ['Graz · Österreich', 'DE & EN'],
      stories: [
        'Schule mit Deutsch-Schwerpunkt, danach IT-Studium in Tbilisi.',
        'Vertrieb für den DACH-Raum, später stellvertretende Teamleitung; danach Kundensupport auf Deutsch bei CMX Solutions.',
        'Trainings und Jugendbegegnungen: Teams, Workshops, Organisation.',
        'Studium Marketing & Sales an der FH CAMPUS 02, eigenes Gewerbe.',
      ],
      toolsLabel: 'Werkzeuge',
    },
    faq: {
      intro: 'Kurze Antworten vor der Zusammenarbeit.',
      byline: 'Antworten von Iva',
      also: 'Auch gefragt:',
      missing: 'Frage nicht dabei? → Schreiben Sie mir',
      ask: ['Frage nicht dabei?', 'Schreiben Sie mir.'],
      askLine: 'Schreiben Sie mir, ich antworte in der Regel innerhalb von 48 Stunden (Montag bis Freitag).',
      related: [[3, 7], [2, 6], [6, 1], [8, 11], [3, 9], [7, 0], [10, 2], [2, 0], [3, 11], [4, 5], [6, 4], [8, 0]],
      // Design v7 Stage 4 (CHOICE 9 A + C): 12 questions in three themes, all collapsed to one line each.
      cats: { label: 'Fragen nach Thema', all: 'Alle', groups: [['Zugang und Sicherheit', [4, 9, 10, 6]], ['Ablauf und Preis', [1, 2, 5, 7, 12]], ['Technik', [0, 3, 8, 11]]] },
    },
    contact: {
      builderLabel: 'Kurzes Briefing',
      sentence: 'Ich verkaufe {what} über {via}. Es hakt bei {issue}. Start: {start}.',
      // Stage 6b: «noch offen» as platform gets its own sentence; after «Hallo Iva,» the mail goes on in lower case.
      sentenceOpen: 'Ich verkaufe {what}. Die Plattform ist noch offen. Es hakt bei {issue}. Start: {start}.',
      viaOpen: 'noch offen',
      // v8.2: nothing is preselected; only what was chosen is sent and stands in the preview.
      pick: 'bitte wählen',
      viaOnly: 'Plattform: {via}.',
      lower: true,
      fields: {
        what: ['Was', ['einen Online-Kurs', 'ein Coaching-Programm', 'eine Mitgliedschaft', 'einen Workshop', 'Kurse vor Ort', 'Termine vor Ort', 'digitale Produkte', 'Ich frage für ein Kundenprojekt an (Agentur, OBM)']],
        via: ['Über', ['Leadpages', 'WordPress', 'Wix', 'Digistore24', 'CopeCart', 'ablefy', 'Kajabi', 'Memberspot', 'Skool', 'eine eigene Website', 'ein anderes Tool', 'noch offen']],
        issue: ['Es hakt bei', ['Zahlungen', 'Anmeldungen', 'E-Mails im Spam', 'Automationen', 'Ratenzahlungen', 'der Website', 'dem Kurszugang nach dem Kauf', 'weiß ich noch nicht']],
        start: ['Start', ['läuft gerade', 'in den nächsten 2 Wochen', 'in 3 bis 6 Wochen', 'später', 'noch offen']],
      },
      // R4 (December release): the new options, each with its own sentence ([option, part of the sentence, its own wording]).
      special: [
        ['dem Kurszugang nach dem Kauf', 'Es hakt bei {issue}.', 'Es hakt beim Kurszugang nach dem Kauf.'],
        ['weiß ich noch nicht', 'Es hakt bei {issue}.', 'Wo es hakt, weiß ich noch nicht.'],
        ['Ich frage für ein Kundenprojekt an (Agentur, OBM)', 'Ich verkaufe {what} über {via}.', 'Ich frage für ein Kundenprojekt an (Agentur, OBM). Verkauft wird über {via}.'],
        ['Ich frage für ein Kundenprojekt an (Agentur, OBM)', 'Ich verkaufe {what}. Die Plattform ist noch offen.', 'Ich frage für ein Kundenprojekt an (Agentur, OBM). Die Plattform ist noch offen.'],
      ],
      preview: 'So kommt Ihre Anfrage bei mir an',
      to: 'An',
      subjectLabel: 'Betreff',
      subject: 'Anfrage über mrlololi.com',
      greeting: 'Hallo Iva,',
      closing: 'Viele Grüße',
      open: 'E-Mail öffnen',
      // Kontaktformular 30.10.2026: the request goes to a Make scenario (EU); the mail program is the fallback.
      note: 'Ihre Angaben gehen nur an mich, über eine Automation in der EU. Keine Cookies.',
      form: {
        name: 'Ihr Name',
        email: 'Ihre E-Mail-Adresse',
        // R4 (December release): the one required sentence; the rest folds into «Mehr Details (freiwillig)».
        // v10.1 (Iva 23.12.2026): three hints instead of «Ein Satz reicht», so the first answer can already help.
        text: 'Worum geht es?',
        hintLead: 'Damit Ihnen meine Antwort gleich weiterhilft:',
        hints: ['Was verkaufen Sie, und wann ist der Launch oder Kurs?', 'Welche Programme verwenden Sie?', 'Was soll fertig werden, oder was funktioniert nicht?'],
        placeholder: 'z. B. Online-Kurs, Webinar am 18. März, danach fünf Tage Verkauf. Leadpages, ActiveCampaign, Stripe. Den Kurszugang schicken wir noch von Hand.',
        // shown above the button when the start is «läuft gerade» (the first option)
        running: 'Ihr Launch läuft? Bitte rufen Sie zusätzlich an: {hours}.',
        more: 'Mehr Details (freiwillig)',
        // R4 / v8 Phase 3+4: single honest line under submit matching Datenschutz (Make, Gmail; Iva 14.12: without «EU-Region»).
        info: 'Sie bekommen per E-Mail zwei, drei Vorschläge für ein Gespräch: über Zoom, am Telefon oder in Graz persönlich. Ihre Anfrage kommt über Make und Gmail per E-Mail bei mir an, ohne Cookies. Mehr in der {link}.',
        consentLink: 'Datenschutzerklärung',
        // 24.12.2026: without JavaScript the form is hidden and this line stands in its place.
        nojs: 'Das Formular braucht JavaScript. Schreiben Sie mir an {email} oder rufen Sie an: {phone}.',
        honeypot: 'Bitte leer lassen',
        submit: 'Anfrage senden',
        sending: 'Wird gesendet…',
        showcase: 'Diese Anfrage läuft über eine Automation, wie ich sie für Sie baue.',
        // Stage 6f (4.11.2026): package choice, preferred time, next step, error summary.
        paket: 'Mir geht es um',
        forPaket: 'Ihre Anfrage:',
        paketOpen: 'Weiß ich noch nicht',
        termin: 'Wann passt es Ihnen am besten? (optional)',
        terminPlaceholder: 'z. B. vormittags, Di oder Do',
        terminLine: 'Wann es passt',
        // Stage 6h: where people come from (no cookies; ?quelle= from a link, e.g. a letter's QR code).
        gefunden: 'Wie sind Sie auf mich aufmerksam geworden? (optional)',
        gefundenPick: 'Bitte wählen',
        // Stage 7b-S: new order, AI assistants, Malt and Google Maps added (free text in the Make payload).
        gefundenOptions: ['Google-Suche', 'KI-Assistent (ChatGPT, Perplexity, Gemini)', 'LinkedIn', 'Malt', 'Empfehlung', 'Instagram', 'Brief per Post', 'Google Maps', 'Sonstiges'],
        gefundenLine: 'Aufmerksam geworden über',
        next: 'In meiner Antwort bekommen Sie zwei, drei Vorschläge für ein Gespräch, über Zoom, am Telefon oder in Graz persönlich.',
        // v10.5 (Iva 25.12.2026): one short sentence above the button; «prüfen» when a marked field is not empty but wrong.
        missingOne: 'Bitte füllen Sie noch das markierte Feld aus.',
        missingMany: 'Bitte füllen Sie noch die {n} markierten Felder aus.',
        missingCheck: 'Bitte prüfen Sie noch das markierte Feld.',
        missingCheckMany: 'Bitte prüfen Sie noch die {n} markierten Felder.',
        errors: {
          name: 'Bitte geben Sie Ihren Namen ein.',
          email: 'Bitte geben Sie Ihre E-Mail-Adresse ein.',
          emailBad: 'Bitte prüfen Sie die E-Mail-Adresse, zum Beispiel name@beispiel.at.',
          text: 'Bitte schreiben Sie hier kurz, worum es geht.',
        },
        done: 'Danke, {name}! Sie bekommen gleich eine Bestätigung per E-Mail. Meine Antwort kommt in der Regel innerhalb von 48 Stunden (Montag bis Freitag), mit zwei, drei Terminen für ein Gespräch. Danach schicke ich Ihnen ein Angebot mit Preis und Ablaufplan.',
        failed: 'Das hat leider nicht geklappt. Schreiben Sie mir direkt an {email}',
      },
      bubble: 'Worum geht es bei Ihnen?',
      reply: 'Antwort meist innerhalb von 48 Stunden (Mo-Fr)',
      time: 'Ortszeit Graz: {time}',
      thanks: 'Danke! Sobald Ihre Mail da ist, antworte ich in der Regel innerhalb von 48 Stunden (Montag bis Freitag).',
      fallback: 'Öffnet sich nichts? Schreiben Sie an {email}',
      copy: 'Kopieren',
      copied: 'Kopiert',
      photoAlt: 'Iva Tsatskrialashvili',
      // Stage 6f / Design v7 Stage 4 (UX-07): the right column under the card.
      after: { title: 'So geht es weiter' }, // the steps: v9.contact.after
    },
    projects: {
      hub: { centre: 'Ihr Launch', parts: ['Checkout', 'E-Mail-Tool', 'Kursplattform', 'Zahlungsanbieter'] },
      site: { url: 'ihre-website.at', blocks: ['Header', 'Hero', 'Termin', 'Impressum'] },
      chat: { q: 'Hallo, wo finde ich meinen Login?', a: 'Liebe Mia, Ihren Zugang schicke ich Ihnen gleich neu. Bitte schauen Sie auch im Spam nach.', tag: 'KI-Entwurf' },
    },
    refs: { quotes: 'Kundenstimmen' },
    starter: {
      quick: { title: 'Checkout', broken: 'Link defekt', fixed: 'Alles läuft', pay: 'Bezahlen' },
      check: ['ActiveCampaign', 'Zapier/Make', 'Zahlung', 'Landingpages', 'Double-Opt-In'],
      recommended: 'Vor dem nächsten Launch',
      // Stage 6h / Stage P: the Launch-Generalprobe card's own button and its small line.
      checkAsk: 'Launch-Generalprobe anfragen',
      // R1 / Stage P: the referral line merged into the crediting bullet (РЕШЕНИЕ 02.12.2026).
      checkCredit: 'Den Betrag der Generalprobe rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.',
      creditShort: 'Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.',
      checkReport: 'Beispiel-Protokoll öffnen',
    },
  },

  // Stage 6 (29.10.2026, «Klarer und kürzer»): one message per block. Copy for the new home blocks,
  // the video, the KI demo on its service page and the 404. Shortened from the texts above, nothing new.
  s6: {
    replay: 'Nochmal ansehen',
    // Stage 6e (29.10.2026): what comes back.
    e: {
      open: 'Ablauf selbst ausprobieren',
      close: 'Schließen',
      again: 'Nochmal von vorn',
      slow: 'Zeitlupe. In Wirklichkeit dauert das nach der Zahlung nur Sekunden.',
      short: ['Anmeldung', 'Automation', 'Drin'],
    },
    // Stage 6f (4.11.2026): the run-log as the second tab of the video frame. One purchase, six steps,
    // forward only; the name comes from the visitor (prefilled «Anna»), nothing is sent.
    r: {
      tabsLabel: 'Ansicht',
      tabs: ['Video', 'Schritt für Schritt'],
      describe: 'Ablauf selbst ausprobieren',
      title: 'Ein Kauf, Schritt für Schritt',
      nameLabel: 'Vorname',
      name: 'Anna',
      start: 'Anmelden',
      note: 'Nur eine Demo, es wird nichts gesendet.',
      steps: [
        ['Bestellformular', '{name} bestellt den Herbst-Kurs.'],
        ['Zahlung (Stripe)', 'Die Zahlung geht ein.'],
        ['Rechnung (Quaderno)', 'Die Rechnung wird erstellt und verschickt.'],
        ['Markierung', 'Tag „Herbst-Kurs gekauft“ wird gesetzt.'],
        ['Zugang: Mitgliederbereich', 'Der Kurs wird freigeschaltet.'],
        ['Willkommens-Mail', '„Willkommen, {name}!“ kommt an.'],
      ],
      logTitle: 'Protokoll',
      log: ['Bestellung eingegangen', 'Zahlung erhalten (Stripe)', 'Rechnung erstellt (Quaderno)', 'Tag „Herbst-Kurs gekauft“ gesetzt', 'Zugang im Mitgliederbereich frei', 'Willkommens-Mail angekommen'],
      stepOf: 'Schritt {n} von {total}',
      back: 'Zurück',
      next: 'Weiter',
      again: 'Nochmal abspielen',
      // Werkzeug «Ein Kauf»: one text link under the run-log section (Entwurf).
      toolLink: 'Was passiert, wenn ein Schritt fehlt? Selbst ausprobieren',
      kaufLink: 'Einen Kauf Schritt für Schritt ansehen',
      // R3 / v8 Phase 3: unified sample report link label.
      reportLink: 'Beispiel-Protokoll öffnen',
    },
    // Stage 6c (29.10.2026): every looping demo has one pause button; its name says which demo.
    c: {
      pause: 'Pause',
      play: 'Abspielen',
      step: 'Nächster Schritt',
      names: { more: 'Bilder bei „Weitere Leistungen“', runlog: 'Ablauf-Demo', about: 'Leiste in „Über mich“', hero: 'Ablauf oben', problems: 'Beispiele zu den Problemen', card: 'Beispiel', prices: 'Bilder der Pakete', process: 'Ablauf der Zusammenarbeit', tools: 'Werkzeug-Leiste', ki: 'KI-Beispiel', notFound: 'Bild der Leitung' },
      faqTyping: 'Logik schreibt',
    },
    // Stage 6b (29.10.2026): corrections after the review.
    b: {
      before: { signup: '45/47', spam: 'Spam', rate: 'Rate 2 fehlgeschlagen' },
      cta: 'Erstgespräch anfragen',
      // Stage 6h: under pictures whose counters look like a measurement.
      simplified: 'Vereinfachtes Beispiel',
      ctaLine: 'Fragen zu Ihrem Ablauf?',
      chapterLabel: 'Video ab {time} abspielen: {name}',
      // One sentence per scene: what the picture shows (the video has no sound, WCAG 1.2.1).
      scenes: [
        'Bild: Ein Anmeldeformular für den Herbst-Kurs, Anna trägt Name und E-Mail ein und klickt auf „Jetzt anmelden“.',
        'Bild: Viele Punkte fliegen vom Formular zu ActiveCampaign, an einer Sperre bleiben einige hängen, Logik schaut besorgt.',
        'Bild: Die Punkte stellen sich in eine Warteschlange, der Zähler steigt bis „300 von 300“, Lösung hält den Schraubenschlüssel.',
        'Bild: SPF, DKIM und DMARC bekommen nacheinander einen Haken, die Mail wandert vom Spam in den Posteingang.',
        'Bild: „Rate 2 fehlgeschlagen“, dann Erinnerung, Sperre und Freischaltung, das Schloss am Kurs geht wieder auf.',
        'Bild: Die Tür zum Kurs leuchtet, „Kurs offen“, daneben ein Handy, Live freut sich.',
        'Bild: Das Logo mrlololi mit „Logik, Lösung, Live.“ und den drei Figuren.',
      ],
      notDo: 'Was ich nicht mache: Werbetexte, Werbeanzeigen und laufenden Kundensupport. Dafür empfehle ich Ihnen gern jemanden.',
      ask: 'Anfragen',
      example: 'Beispiel ansehen',
      refs: {
        tools: ['ActiveCampaign', 'Zapier', 'Leadpages', 'Quaderno', 'Zoom'],
        video: 'Ablauf im Video ansehen',
        honest: 'Zusammenarbeit 2026.',
      },
      projects: { also: 'Außerdem:', and: 'und' },
      copyMail: 'Adresse kopieren',
      repaired: 'Repariert. Hier geht es weiter:',
    },
    fixDemo: { paid: 'Rate 2 bezahlt', inboxOk: 'angekommen' },
    wires: {
      before: 'Vorher: lose Verbindungen, Fehler fallen erst im Launch auf.',
      after: 'Nachher: eine klare Leitung vom Formular bis in den Kurs.',
      btnTidy: 'Aufräumen',
      btnBefore: 'Vorher zeigen',
      nodes: ['Formular', 'ActiveCampaign', 'Kurs'],
    },
    video: {
      h2: 'Der Weg einer *Anmeldung*',
      text: 'Was zwischen Anmeldung und Kurszugang passiert, in 50 Sekunden und ohne Ton.',
      play: '50 Sekunden ansehen',
      label: 'Video: Der Weg einer Anmeldung, 50 Sekunden, ohne Ton, Text im Bild',
      chaptersLabel: 'Kapitel des Videos',
      chaptersTitle: 'Kapitel',
      chapters: [['Anmeldung', 0.1], ['Warteschlange', 4.1], ['Mail kommt an', 18.1], ['Rate', 26.1], ['Zugang', 34.1]],
      transcript: 'Text des Videos',
      // The seven lines of a.srt (video-konveyer), without timecodes.
      lines: [
        'Eine Anmeldung. Was jetzt passiert, entscheidet über Ihren Launch.',
        'Beim Launch melden sich viele gleichzeitig an. Ein Teil geht verloren.',
        'Warteschlange mit Wiederholung: 300 von 300.',
        'SPF, DKIM, DMARC: die Mail kommt an.',
        'Rate fehlgeschlagen? Erinnerung, Sperre, Freischaltung. Automatisch.',
        'Anna ist drin. Ohne Handarbeit.',
        'Gebaut, getestet, betreut. mrlololi.com',
      ],
      name: 'Der Weg einer Anmeldung',
      description: 'Was zwischen Anmeldung und Kurszugang passiert: Warteschlange mit Wiederholung, SPF, DKIM und DMARC, Erinnerung bei fehlgeschlagener Rate und Zugang ohne Handarbeit. 50 Sekunden, ohne Ton.',
    },
    pricing: {
      // R1.4: under the price section.
      b2b: 'Meine Leistungen richten sich an Unternehmen und Selbstständige.',
      chooser: 'Welches Paket passt?',
      wf16: {
        prefix: 'Ich brauche Hilfe für',
        label: 'Wobei brauchen Sie Hilfe?',
        match: 'Passendes Paket:',
        go: 'Anfragen',
        options: [
          ['check', 'meinen nächsten Launch'],
          ['quick', 'eine kaputte Verbindung'],
          ['launch', 'einen kompletten Neuaufbau'],
        ],
      },
      moreHint: 'Website, KI, Betreuung',
      // v10.1: the short lines of the package cards on the service pages (home and /launch-technik/: v10.services)
      cards: {
        klein: { line: 'Ein klar umrissener Fehler in Ihren E-Mail-Einstellungen: behoben, getestet und aufgeschrieben.', bullets: [] },
        check: { line: 'Ich spiele den ganzen Kauf durch, bevor Sie live gehen.', bullets: ['Kompletter Testkauf im Testmodus, bis in den Kurs hinein.', 'Ein bis zwei kleine Punkte behebe ich direkt. Sonst ändere ich nichts ohne Ihre Zustimmung.', 'Liste mit Prioritäten, Aufwand und Preisen, 45-Minuten-Auswertungsgespräch.'] },
      },
      ongoing: 'Begleitung nach dem Projekt auf Anfrage.',
      // Stage 6f: the Launch-Setup picture, four steps that light one after another.
      flow: ['Formular', 'Zahlung', 'Zugang', 'E-Mails'],
      scanner: { label: 'Beispiel', nodes: ['Formular', 'SPF & Mail', 'Kurszugang'], bad: 'Prüfen', ok: 'geprüft' },
      thread: { trigger: 'Zahlung: 3 Raten gewählt', action: 'Erinnerungs-Ablauf aktiv', sent: 'Gesendet' },
      rows: {
        website: 'Ein One-Pager, fertig veröffentlicht.',
        ki: 'Antwortentwürfe, die Ihr Team nur noch prüft.',
        support: 'Begleitung nach dem Projekt auf Anfrage.',
      },
    },
    cta: { text: 'Nicht sicher, was passt? Lassen Sie uns kurz sprechen.', button: 'Kostenloses Erstgespräch anfragen' },
    refs: {
      labels: { course: 'Online-Kurse', site: 'Website', shop: 'E-Commerce', earlier: 'Frühere Tätigkeit' },
      earlier: 'Kundensupport auf Deutsch bei CMX Solutions',
      note: 'Zitate aus schriftlichen Referenzen, Original auf Anfrage.',
      moreProjects: 'Weitere Projekte',
      ditomaLogoAlt: 'Logo Ditoma GmbH',
    },
    projects: {
      shows: 'Was es zeigt:',
      play: 'Spielwiese und Lernprojekte',
      all: 'Weitere Projekte', // R3: Language Starter and GeoAPP are reached from there
      // Shortened from the «Was es zeigt» lines on mrlololi.com/Webprojekte/.
      items: [
        { key: 'ki', name: 'KI im Kundenservice', path: 'ki-kundenservice/', shows: 'KI-Entwürfe für Kundenmails. Ein Mensch gibt frei, nichts geht automatisch raus.' },
        { key: 'langstarter', name: 'Language Starter', path: 'language-starter/?ui=de', shows: '66 erste Sätze in 42 Sprachen, mit Gruppenmodus, Plakat und Beamer.', home: false },
        // Stage 6f: GeoAPP as a card too (line from its page).
        { key: 'geoapp', name: 'GeoAPP', path: 'geoapp/?lang=de', shows: 'Eine kleine Lern-App für georgische Zahlen, mit Antwort zur Auswahl oder zum Eintippen.', home: false },
      ],
    },
    contact: { fallback: 'Öffnet sich nichts? Schreiben Sie an {email}', copy: 'Text kopieren', copied: 'Text kopiert', manual: 'Ihr Text zum Kopieren' },
    ki: {
      top: 'Zuerst die Kundenmail, dann der Entwurf. Ihr Team prüft und gibt frei.',
      steps: ['Lesen', 'Erkennen', 'Entwerfen'],
      stepsLabel: 'Schritte der Demo',
      mail: 'Kundenmail',
      draft: 'Entwurf',
      other: 'Anderes Beispiel',
      tone: 'Tonfall',
      approve: 'Freigeben',
      approved: 'Freigegeben',
      background: 'Was im Hintergrund passiert',
      all: 'Alle 20 Beispiele',
      calc: { hand: 'Von Hand', draft: 'Mit Entwurf', unit: 'h pro Monat', saving: 'Ersparnis: {h} h / {eur} € pro Monat' },
    },
    notFound: {
      h1: 'Hier ist die Leitung unterbrochen.',
      lead: 'Diese Seite gibt es nicht (mehr). Kein Problem, hier geht es weiter:',
      home: 'Startseite',
      process: 'Ablauf',
      contact: 'Kontakt',
      label: 'Weiter zu',
      nodes: ['Ihre Seite', 'Ziel'],
    },
  },

  // Identity 21.10.2026: mrlololi = Lo-Lo-Li. The first two letters of each word take the colour of its ball.
  brand: {
    tagline: 'Logik, Lösung, Live.',
    // Accessible name of a mascot button in the hero ({name}: Logik, Lösung, Live).
    mascotJump: '{name} springt',
    // Stage 6g: a click on a mascot group (its accessible name), then one of these short lines.
    pokeOne: '{name} winkt',
    pokeMany: '{names} winken',
    and: 'und',
    // R7 (25.11.2026): mascots stay silent; speech lines kept archived under _altLines (nothing deleted).
    _altLines: {
      logik: ['Erst denken, dann bauen.', 'Ich prüfe das kurz.', 'Jede Anmeldung zählt.', 'Klingt logisch, oder?'],
      loesung: ['Das kriegen wir hin.', 'Schraube fest, läuft.', 'Einmal testen, bitte.', 'Gelöst!'],
      live: ['Hallo!', 'Kurs offen!', 'Alles läuft.', 'Schön, dass Sie da sind.'],
      // Stage 7a: lines of a group (data-say), at most five words, nothing promised.
      footer: ['Danke fürs Vorbeischauen!', 'Bis bald!', 'Fragen? Einfach schreiben.'],
      legal: ['Wer hier arbeitet.', 'Alles Wichtige auf einen Blick.'],
      privacy: ['Keine Cookies.', 'In Ruhe nachlesen.'],
    },
  },

  // Stage 5 (28.10.2026): one page per service. The copy is reworded from the home page and
  // CONTENT.md, nothing new is promised; prices are read from pricing.groups by package id.
  services: {
    ui: {
      home: 'Startseite',
      services: 'Leistungen',
      crumbs: 'Sie sind hier',
      summaryTitle: 'Auf einen Blick',
      problem: 'Das Problem',
      does: 'Was ich mache',
      steps: 'So läuft es ab',
      // R2 / Stage P / v8 Phase 2: the door to the Launch-Generalprobe before «So läuft es ab», by page (s.door).
      door: {
        small: ['Ein klares Problem? Den Preis erfahren Sie vorher.', 'Kleine Reparatur anfragen'],
        several: 'Hakt es an mehreren Stellen? Launch-Generalprobe, ab 490 €.',
        hurry: ['Ihr Launch läuft gerade?', 'Zum Quick-Fix'],
        report: 'Beispiel-Protokoll öffnen',
        example: 'Beispiel ansehen',
      },
      example: 'Beispiel',
      faq: 'Häufige Fragen',
      related: 'Passt auch',
      more: 'Mehr zu',
      kiDemo: 'Zur KI-Demo auf der Startseite',
      kiDemoText: 'Auf der Startseite zeigt eine Demo, wie aus einer verärgerten Kundenmail ein fertiger Entwurf wird.',
      kiPortfolio: 'Ganze Demo im Portfolio',
      spamAlt: 'Eine Launch-Mail landet im Spam. SPF, DKIM und DMARC sind die Grundvoraussetzung, damit Postfächer Ihre Mails annehmen. Danach teste ich die Zustellung.',
      notFound: 'Leistungen',
    },
    // Home page package card -> service page (the «Mehr zu …» link).
    byPackage: { quick: 'launch', klein: 'spam', check: 'launch', launch: 'launch', website: 'website', kurse: 'kurse', ki: 'ki', support: 'activecampaign' },
    pages: [
      {
        key: 'launch',
        path: '/launch-technik/',
        short: 'Launch-Technik',
        moreLabel: 'Mehr zur Launch-Technik',
        h1: 'Launch-Technik für Online-Kurse',
        h1Accent: 'Launch-Technik für *Online-Kurse*',
        description: 'Technik für Ihren Kurs-Launch: einrichten, zur Probe kaufen und am Launch-Tag erreichbar sein. ActiveCampaign, Zapier, Stripe, Zoom. Ab 490 €.',
        promise: 'Ich verbinde Formulare, ActiveCampaign, Zapier, Checkout und Mitgliederbereich und teste den ganzen Weg, bevor der Verkauf startet.',
        packages: ['launch', 'check', 'quick'],
        summaryNote: 'Welcher Weg passt, hängt davon ab, wie viel Zeit noch ist.',
        problem: ['Eine Anmeldung kommt nie in Ihrer Liste an.', 'Jemand zahlt und bekommt keinen Zugang.', 'Eine Rate platzt, und der Kurs bleibt trotzdem offen.', 'Und Sie erfahren es erst, wenn der Launch vorbei ist.'],
        // Stage 6h / Stage P / v8 Phase 2: concise facts without duplicating the bullets above or availability.
        explain: {
          title: 'Gut zu wissen zum Launch-Setup',
          place: 'does',
          parts: [
            ['Enthalten', 'Tests mit Testadressen bis in den Kurs, schriftliche Anleitung und Übergabe.'],
            ['Nicht enthalten', 'Texte für E-Mails und Verkaufsseiten, Werbeanzeigen, Inhalte und Videos des Kurses, Rechtstexte, die Kosten Ihrer Programme.'],
            ['Zeitplan', 'Am besten 4 bis 6 Wochen vor dem Launch melden, mindestens 3 Wochen.'],
            ['Zahlung', '50 % bei Auftrag, 50 % nach der Übergabe. Rechnung per E-Mail, zahlbar innerhalb von 14 Tagen.'],
          ],
        },
        steps: [
          ['Kostenloses Erstgespräch, 30 Minuten.', 'Sie erzählen, was für Ihren Launch geplant ist. Ich sage ehrlich, ob ich helfen kann.'],
          ['Angebot mit Ablaufplan.', 'Was ich mache, was es kostet und was ich bis wann von Ihnen brauche. Erst dann entscheiden Sie.'],
          ['Umsetzung und Test.', 'Ich arbeite in Ihren Konten und teste mit Testadressen, bevor echte Anmeldungen durchlaufen.'],
          ['Übergabe.', 'Eine schriftliche Anleitung, auf Wunsch ein kurzes Video, damit Ihr Team alles selbst pflegen kann.'],
        ],
        example: 'case2',
        faqGroups: [[1, [0, 2, 4]], [0, [5, 3]], [2, [1]]],
        faq: [
          ['Was kostet ein Launch-Setup?', 'Ab 2.000 € für einen Kurs mit einer Anmeldeseite und einem Preis. Raten, mehrere Preise oder ein Webinar kommen dazu. Den genauen Preis bekommen Sie nach dem kostenlosen Erstgespräch schriftlich.'],
          ['Brauche ich bestimmte Tools?', 'Nein. Ich arbeite mit dem, was Sie schon haben, und schlage einen Wechsel nur vor, wenn er sich rechnet.'],
          ['Wie schnell können Sie starten?', 'Nennen Sie mir Ihren Starttermin. Ich sage Ihnen ehrlich, ob das zu schaffen ist.'],
          ['Gibt es einen Auftragsverarbeitungsvertrag?', 'Ja. Vor Projektstart schließen wir einen AVV nach Art. 28 DSGVO (Muster der WKO), inklusive der Unterauftragsverarbeiter.'],
          ['Und wenn Sie ausfallen?', 'Alles, was ich einrichte, ist ab dem ersten Tag in Ihrem Konto dokumentiert. Damit kann auch jemand anderer weiterarbeiten.'],
          ['Brauchen Sie meine Passwörter?', 'Nein. Ich bekomme einen eigenen Zugang, wo ein Tool das kennt. Sonst arbeiten wir gemeinsam per Bildschirmfreigabe. Nach Projektende entfernen Sie meinen Zugang, und ich lösche die Kopien Ihrer Daten, die bei mir liegen.'],
        ],
        related: ['activecampaign', 'spam'],
      },
      {
        key: 'spam',
        door: 'checkonly',
        path: '/e-mails-landen-im-spam/',
        short: 'E-Mails im Spam',
        h1: 'E-Mails landen im Spam? SPF, DKIM und DMARC einrichten',
        title: 'E-Mails landen im Spam? SPF, DKIM, DMARC | mrlololi', // Iva 25.12.2026
        h1Accent: 'E-Mails landen im *Spam?* SPF, DKIM und DMARC einrichten',
        description: 'Launch-Mails landen im Spam? Ich richte SPF, DKIM und DMARC richtig ein und teste die Zustellung. Den Preis kennen Sie, bevor ich anfange.',
        promise: 'Ich richte SPF, DKIM und DMARC richtig ein und teste die Zustellung.',
        packages: ['klein'],
        problem: ['Launch-Mails landen im Spam.', 'Dieser Fehler kostet bei einem Launch Anmeldungen, Umsatz oder Nerven.'],
        // Iva 29.10.2026, wörtlich.
        explain: { title: 'Kurz erklärt', text: 'SPF legt fest, welche Server im Namen Ihrer Domain senden dürfen. DKIM signiert jede Mail, damit der Empfänger sieht, dass sie unterwegs nicht verändert wurde. DMARC sagt dem Empfänger, was mit Mails passieren soll, die die Prüfung nicht bestehen, und schickt Ihnen Berichte. Seit 2024 verlangen Gmail und Yahoo von Absendern mit vielen Mails alle drei Einträge, seit 2025 auch Microsoft für Outlook und Hotmail.' },
        does: ['SPF, DKIM und DMARC richtig einrichten', 'Die Zustellung mit mehreren Testadressen testen'],
        steps: [
          ['Kostenloses Erstgespräch, 30 Minuten.', 'Sie erzählen, welche Mails im Spam landen. Ich sage ehrlich, ob ich helfen kann.'],
          ['Angebot.', 'Sie erfahren Preis und Termin, bevor ich anfange.'],
          ['Umsetzung.', 'Ich setze die Einträge in Ihren Konten, dokumentiere jeden Schritt und teste die Zustellung.'],
          ['Übergabe.', 'Eine schriftliche Anleitung, damit Ihr Team weiß, was eingerichtet ist.'],
        ],
        example: 'spam',
        // R3 (December release).
        exampleText: 'Erfundenes Beispiel aus dem Musterbericht: Die Bestätigungsmail landete bei GMX im Spam, bei Gmail im Posteingang. Ursache: zwei SPF-Einträge und kein DMARC.',
        need: ['Was ich von Ihnen brauche:', 'Zugang zu Ihrem Domain-Anbieter und die Absenderadresse.'],
        faq: [
          ['Wie schnell können Sie starten?', 'Schreiben Sie mir, bis wann es fertig sein soll. Den Termin nenne ich Ihnen, bevor Sie zusagen.'],
          ['Was, wenn es mehr als ein Fehler ist?', 'Dann sprechen wir kurz darüber, und Sie erfahren den Preis, bevor ich weitermache.'],
          ['Brauchen Sie meine Passwörter?', 'Nein. Ich bekomme einen eigenen Zugang, wo ein Tool das kennt. Sonst arbeiten wir gemeinsam per Bildschirmfreigabe. Nach Projektende entfernen Sie meinen Zugang, und ich lösche die Kopien Ihrer Daten, die bei mir liegen.'],
          ['Muss ich mich mit Technik auskennen?', 'Nein. Sie sagen mir, was passieren soll, ich kümmere mich um den Rest und erkläre alles in einfachen Worten.'],
        ],
        formText: 'Welche E-Mails landen im Spam?',
        formHints: ['Bei wem landen sie im Spam, zum Beispiel bei GMX oder Gmail?', 'Womit verschicken Sie, zum Beispiel mit ActiveCampaign?', 'Bei welchem Anbieter liegt Ihre Domain?'],
        formExample: 'z. B. Die Bestätigung nach der Kursanmeldung landet bei GMX im Spam. Wir verschicken mit ActiveCampaign, die Domain liegt bei World4You.',
        related: ['activecampaign', 'launch'],
      },
      {
        key: 'activecampaign',
        door: 'quickcheck',
        path: '/activecampaign-einrichten/',
        short: 'ActiveCampaign einrichten',
        h1: 'ActiveCampaign einrichten und betreuen',
        h1Accent: 'ActiveCampaign *einrichten* und betreuen',
        description: 'ActiveCampaign einrichten und betreuen: Launch-Generalprobe ab 490 €, danach Begleitung auf Anfrage. Aus Graz, remote.',
        promise: 'Ich prüfe Ihr ActiveCampaign-Konto, richte Abläufe ein und begleite Sie auf Wunsch danach, remote für Unternehmen in Österreich, Deutschland und der Schweiz.',
        // Iva 14.12: back to the text of main (no «stabile Automationen»).
        summaryNote: 'Ich spiele den ganzen Kauf durch, bevor Ihr Launch live geht: ActiveCampaign, Zapier oder Make, Zahlung, Landingpages, Double-Opt-In und Einwilligungen.',
        packages: ['check', 'support'],
        problem: ['Anmeldungen verschwinden zwischen Formular und ActiveCampaign, und niemand weiß genau, wo.', 'Sie merken es erst, wenn sich jemand bei Ihnen meldet.'],
        does: ['Ich spiele den ganzen Kauf durch, bevor Ihr Launch live geht: ActiveCampaign, Zapier oder Make, Zahlung, Landingpages, Double-Opt-In und Einwilligungen', 'Abläufe, die jede Anmeldung prüfen und bei Fehlern automatisch neu senden, auch wenn viele gleichzeitig kommen', 'Pflege Ihrer Automationen, kleine Anpassungen und Fehlerbehebung nach dem Projekt auf Anfrage'],
        steps: [
          ['Kostenloses Erstgespräch, 30 Minuten.', 'Sie erzählen, was in ActiveCampaign hakt. Ich sage ehrlich, ob ich helfen kann.'],
          ['Launch-Generalprobe oder Angebot.', 'Sie bekommen eine klare Auswertung mit den wichtigsten nächsten Schritten.'],
          ['Umsetzung.', 'Ich arbeite in Ihren Konten, dokumentiere jeden Schritt und teste mit Testkontakten.'],
          ['Betreuung.', 'Nach dem Projekt begleite ich Sie auf Anfrage bei Pflege und Anpassungen.'],
        ],
        example: 'case2',
        faqGroups: [[1, [0, 1, 3]], [2, [2, 4]], [0, [5]]],
        faq: [
          ['Was bekomme ich bei der Launch-Generalprobe?', 'Sie bekommen eine Liste mit Prioritäten, Aufwand und Preisen und ein 45-Minuten-Auswertungsgespräch. Ein bis zwei kleine Punkte behebe ich direkt. Sonst ändere ich nichts ohne Ihre Zustimmung. Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.'],
          ['Wie funktioniert die Begleitung nach dem Projekt?', 'Nach dem Projekt biete ich laufende Pflege und Anpassungen auf Anfrage an. Sie erfahren den Preis immer vorab.'],
          ['Mein Setup ist schon da, aber unübersichtlich. Räumen Sie auch auf?', 'Ja. Ich prüfe Tags, Automationen und Zaps, räume auf und dokumentiere, was wo passiert. Am besten starten wir mit der Launch-Generalprobe.'],
          ['Arbeiten Sie auch remote?', 'Ja. Ich arbeite remote im DACH-Raum. In Graz komme ich gern persönlich vorbei.'],
          ['Brauche ich bestimmte Tools?', 'Nein. Ich arbeite mit dem, was Sie schon haben, und schlage einen Wechsel nur vor, wenn er sich rechnet.'],
          ['Brauchen Sie meine Passwörter?', 'Nein. Ich bekomme einen eigenen Zugang, wo ein Tool das kennt. Sonst arbeiten wir gemeinsam per Bildschirmfreigabe. Nach Projektende entfernen Sie meinen Zugang, und ich lösche die Kopien Ihrer Daten, die bei mir liegen.'],
        ],
        related: ['launch', 'spam'],
      },
      {
        key: 'ki',
        door: 'example',
        path: '/ki-antwortentwuerfe/',
        short: 'KI-Antwortentwürfe',
        moreLabel: 'Mehr zu KI-Antwortentwürfen',
        h1: 'KI-Antwortentwürfe für Ihren Kundenservice',
        h1Accent: 'KI-Antwortentwürfe für Ihren *Kundenservice*',
        description: 'KI-Antwortentwürfe für Ihren Kundenservice: Wissensbasis aus Ihren FAQ, Entwürfe in GrooveHQ, Gmail oder Help Scout. Preis nach kurzem Gespräch.',
        promise: 'Antwortentwürfe für wiederkehrende Fragen, die Ihr Team nur noch prüft und selbst versendet.',
        // Iva 23.12.2026: he works with KI and knows it well; said with what follows from it.
        promise2: 'Ich arbeite viel mit KI und kenne mich gut damit aus. Deshalb weiß ich auch, wo sie danebenliegt: Beschwerden, Rückzahlungen und alles, was nicht in Ihren Unterlagen steht, lasse ich markieren, damit ein Mensch antwortet.',
        packages: ['ki'],
        problem: ['Ihr Postfach ist zu voll.', 'Viele Anfragen sind Standardfragen, und jede Antwort von Hand kostet Ihr Team Zeit.'],
        does: ['Wissensbasis aus Ihren FAQ und Kursregeln', 'Ablauf in Make oder Zapier', 'Antwortentwürfe mit Thema und Dringlichkeit in GrooveHQ, Gmail oder Help Scout', 'Test mit 50 Beispiel-E-Mails aus Ihrem Postfach, anonymisiert', 'Übergabe'],
        doesText: ['Es entstehen nur Entwürfe: Ihr Team prüft und versendet jede Antwort selbst.'],
        steps: [
          ['Kostenloses Erstgespräch, 30 Minuten.', 'Sie erzählen, welche Fragen oft kommen. Ich sage ehrlich, ob ich helfen kann.'],
          ['Angebot.', 'Den genauen Preis kennen Sie, bevor die Arbeit beginnt.'],
          ['Umsetzung.', 'Ich baue Wissensbasis und Ablauf und teste mit 50 anonymisierten Beispiel-E-Mails.'],
          ['Übergabe.', 'Eine schriftliche Anleitung, auf Wunsch ein kurzes Video, damit Ihr Team alles selbst pflegen kann.'],
        ],
        example: 'ki',
        faq: [
          ['Versendet die KI Antworten selbst?', 'Nein. Das System legt ausschließlich Entwürfe an, Ihr Team prüft und sendet jede Mail selbst.'],
          ['Wie steht es um den Datenschutz?', 'Den Datenschutz klären wir vor dem Start, möglichst mit einem KI-Anbieter, der Daten in der EU verarbeitet.'],
          ['Was kostet die laufende Pflege?', 'Laufende Pflege und Anpassungen biete ich nach dem Projekt auf Anfrage an. API-Kosten zahlen Sie direkt.'],
          ['Übernehmen Sie auch den Kundensupport?', 'Nein. Ich baue die Technik, die Ihren Support entlastet, zum Beispiel Antwortentwürfe für wiederkehrende Fragen.'],
        ],
        formText: 'Für welche Fragen hätten Sie gern Entwürfe?',
        formHints: ['Wie viele E-Mails sind es ungefähr pro Woche?', 'Womit beantworten Sie sie heute, zum Beispiel mit Gmail oder GrooveHQ?', 'Gibt es schon FAQ oder Kursregeln?'],
        formExample: 'z. B. Etwa 80 E-Mails pro Woche, meistens zu Zugang, Rechnung und Terminen. Wir antworten in Gmail, die Kursregeln stehen auf der Website.',
        related: ['activecampaign', 'launch'],
      },
      {
        // 23.12.2026: courses on site (workshops, yoga, dog school, cooking). The letters lead here.
        key: 'kurse',
        door: 'example',
        path: '/kursanmeldung/',
        short: 'Kursanmeldung online',
        title: 'Kursanmeldung online: Platz wählen, zahlen | mrlololi',
        h1: 'Kursanmeldung online: Platz wählen, zahlen, fertig',
        h1Accent: 'Kursanmeldung online: Platz wählen, zahlen,\u00a0\u2009*fertig*',
        description: 'Ihre Kundschaft bucht den Kurs selbst, zahlt und bekommt sofort eine Bestätigung. Ich baue das in Ihre jetzige Website ein. Ab 990 €. Aus Graz.',
        promise: 'Wer bei Ihnen einen Kurs machen will, bucht ihn selbst, auch um elf am Abend. Sie öffnen in der Früh die Liste und sehen, wer kommt.',
        packages: ['kurse'],
        exampleTitle: 'Buchen Sie einmal *selbst*',
        exampleText: 'Zuerst buchen Sie am Handy wie Ihre Kundschaft, dann sehen Sie, was bei Ihnen ankommt.',
        contactH2: 'Erzählen Sie mir von Ihren *Kursen.*',
        problem: ['Heute schreibt jemand eine E-Mail und fragt, ob noch ein Platz frei ist.', 'Sie antworten am Abend, schicken die Kontodaten, warten auf das Geld und haken die Zahlung von Hand ab. Und das bei jedem Platz.'],
        does: ['Bis zu fünf verschiedene Kurse, mit Terminen und freien Plätzen', 'Bezahlung oder Anzahlung auf Ihr eigenes Konto', 'Sofort eine Bestätigung, vor dem Kurs eine Erinnerung', 'Eingebaut in Ihre jetzige Website. Geht das technisch nicht, führt ein Knopf zur Buchungsseite', 'Testbuchungen am Handy und am Computer, bevor es losgeht', 'Eine schriftliche Anleitung, damit Sie neue Termine selbst eintragen'],
        need: ['Was ich von Ihnen brauche:', 'Ihre Kurse mit Preisen und Terminen, Ihre Stornoregeln und einen Zugang zur Website.'],
        steps: [
          ['Kostenloses Erstgespräch, 30 Minuten.', 'Sie zeigen mir, wie Anmeldungen heute laufen. In Graz komme ich gern vorbei.'],
          ['Angebot.', 'Ab 990 € für das, was in der Liste steht. Den genauen Preis kennen Sie, bevor ich anfange.'],
          ['Einrichtung und Test.', 'Ich buche selbst zur Probe, zahle, storniere und prüfe jede Mail.'],
          ['Übergabe.', 'Wir gehen alles einmal gemeinsam durch, die Anleitung bekommen Sie schriftlich.'],
        ],
        example: 'kurse',
        faq: [
          ['Brauche ich dafür eine neue Website?', 'Nein. Die Anmeldung kommt in Ihre jetzige Seite. Haben Sie noch keine, passt die kleine Website mit Buchung.'],
          ['Was kostet das laufend?', 'Manche Buchungstools verlangen eine Monatsgebühr, der Zahlungsanbieter eine Gebühr pro Zahlung. Beides zahlen Sie direkt dort. Ich nenne Ihnen die Beträge, bevor Sie zusagen.'],
          ['Ich habe schon ein Buchungstool.', 'Dann sehe ich es mir im Erstgespräch an und sage Ihnen ehrlich, ob Sie dabei bleiben sollten.'],
          ['Wohin geht das Geld?', 'Auf Ihr Konto. Die Zahlung läuft über Ihren eigenen Vertrag, zum Beispiel mit Stripe. Ich habe mit dem Geld nichts zu tun.'],
          ['Kann man bei mir weiter anrufen?', 'Natürlich. Wer anruft, den tragen Sie selbst in die Liste ein. Dann stimmt auch die Zahl der freien Plätze.'],
          ['Was ist mit Gutscheinen und 10er-Blöcken?', 'Die kommen extra dazu. Sagen Sie mir im Erstgespräch, was Sie brauchen, dann steht der Preis im Angebot.'],
          ['Und die Rechtstexte?', 'AGB, Stornoregeln und Datenschutztext kommen von Ihnen, ich binde sie ein. Auf dem Bestellknopf steht „Zahlungspflichtig buchen“. Ob Sie auch den Knopf „Vertrag widerrufen“ brauchen, klären Sie bitte mit der WKO oder Ihrer Kanzlei.'],
          ['Und wenn später etwas nicht geht?', 'Schreiben Sie mir. Einen Fehler in dem, was ich eingerichtet habe, behebe ich ohne Aufpreis. Wie lange das gilt, steht in Ihrem Angebot. Haben Sie selbst etwas geändert oder der Anbieter sein Programm, nenne ich Ihnen vorher den Preis. Bei neuen Wünschen auch.'],
        ],
        formText: 'Welche Kurse geben Sie?',
        formHints: ['Wie viele Kurse und Termine?', 'Wie melden sich die Leute heute an?', 'Womit ist Ihre Website gebaut?'],
        formExample: 'z. B. Töpferkurse, vier Termine im Monat mit je acht Plätzen. Anmeldung per E-Mail, Website mit Wix.',
        related: ['website', 'launch'],
      },
      {
        key: 'website',
        door: 'example',
        path: '/website-one-pager/',
        short: 'Kleine Website mit Buchung',
        moreLabel: 'Mehr zur kleinen Website',
        testLink: 'So prüfe ich diese Website',
        title: 'Kleine Website mit Buchung für Betriebe in Graz | mrlololi',
        h1: 'Ihre kleine Website mit Buchungsknopf',
        h1Accent: 'Ihre kleine Website mit *Buchungsknopf*',
        description: 'Eine Seite mit Ihrem Angebot, Ihren Bildern, Ihren Preisen und einem Buchungsknopf, gut lesbar am Handy und auf Ihrer Domain. Ab 990 €. Aus Graz.',
        promise: 'Eine Seite mit Ihrem Angebot, Ihren Bildern, Ihren Preisen und einem Buchungsknopf. Am Handy gut lesbar und auf Ihrer eigenen Domain.',
        packages: ['website'],
        problem: ['Wer Sie im Internet sucht, findet nichts. Oder die Seite ist am Handy kaum zu lesen.', 'Und wer buchen will, muss anrufen oder eine E-Mail schreiben.'],
        does: ['Eine Seite mit bis zu fünf Abschnitten, für Handy und Computer', 'Ein Buchungsknopf, der zu Ihrem Kalender führt', 'Ihre Texte und Bilder, von mir gekürzt und geordnet', 'Impressum, Datenschutz und Cookie-Hinweis eingebunden', 'Ihre eigene Domain, mit Titel und Beschreibung für Google', 'Eine Korrekturrunde und ein Übergabe-Gespräch'],
        need: ['Was ich von Ihnen brauche:', 'fünf bis zehn gute Fotos, Ihre Preise und eine halbe Stunde für Fragen.'],
        steps: [
          ['Kostenloses Erstgespräch, 30 Minuten.', 'Sie erzählen, was Ihre Seite können soll. Ich sage ehrlich, ob ich helfen kann.'],
          ['Angebot.', 'Ab 990 € für das, was in der Liste steht. Den genauen Preis kennen Sie, bevor ich anfange.'],
          ['Entwurf und Korrektur.', 'Sie sehen die Seite, bevor sie online geht, und sagen mir, was anders sein soll.'],
          ['Übergabe.', 'Die Seite geht auf Ihrer Domain online, und ich zeige Ihnen, wie Sie Preise und Texte selbst ändern.'],
        ],
        example: 'case1',
        faq: [
          ['Womit bauen Sie die Seite?', 'Mit Leadpages, Wix, WordPress oder eigenem HTML. Ich nehme, was Sie schon haben oder später selbst bedienen können.'],
          ['Was kostet die Seite im Monat?', 'Domain und Baukasten zahlen Sie direkt beim Anbieter. Ich nenne Ihnen den Betrag, bevor Sie zusagen.'],
          ['Sind Impressum und Datenschutz dabei?', 'Ich lege beide Seiten an und binde sie ein, die Texte kommen von Ihnen. Haben Sie noch keine, zeige ich Ihnen, wo Sie sie bekommen, zum Beispiel bei der WKO (Österreich) oder bei der IT-Recht Kanzlei (Deutschland).'],
          ['Kann man dort auch gleich zahlen?', 'Der Buchungsknopf ist dabei. Zahlung, freie Plätze und Erinnerung gehören zur Kursanmeldung online. Brauchen Sie beides, nenne ich Ihnen den Preis im Erstgespräch.'],
          ['Wie viele Korrekturen sind enthalten?', 'Eine Korrekturrunde: Sie sammeln alles, was anders sein soll, und ich setze es in einem Zug um.'],
          ['Und wenn später etwas nicht geht?', 'Schreiben Sie mir. Einen Fehler in dem, was ich eingerichtet habe, behebe ich ohne Aufpreis. Wie lange das gilt, steht in Ihrem Angebot. Haben Sie selbst etwas geändert oder der Anbieter sein Programm, nenne ich Ihnen vorher den Preis. Bei neuen Wünschen auch.'],
        ],
        contactH2: 'Erzählen Sie mir von Ihrem *Betrieb.*',
        formText: 'Was machen Sie, und was soll die Seite können?',
        formHints: ['Gibt es schon eine Seite oder eine Domain?', 'Was soll man buchen können?', 'Haben Sie Fotos?'],
        formExample: 'z. B. Yogastudio, noch keine Website, Domain vorhanden. Probestunden sollen online buchbar sein. Fotos gibt es.',
        related: ['kurse', 'launch'],
      },
    ],
  },

  // Stage 5: Ratgeber template (DE only). Published only with config.ratgeber_live: true.
  ratgeber: {
    path: '/ratgeber/',
    title: 'Ratgeber | mrlololi',
    h1: 'Ratgeber',
    description: 'Artikel zu Launch-Technik, E-Mail-Zustellung und Automation für alle, die Online-Kurse anbieten, von Iva Tsatskrialashvili aus Graz.',
    intro: 'Artikel zu Launch-Technik, E-Mail-Zustellung und Automation für alle, die Online-Kurse anbieten.',
    by: 'von',
    published: 'Veröffentlicht am',
    modified: 'Aktualisiert am',
    readingTime: '{n} Min. Lesezeit',
    toc: 'Inhalt',
    cta: 'Passendes Paket',
    more: 'Weiterlesen',
    all: 'Alle Artikel',
    // Legal 29.10.2026: front matter «tax: true» and «affiliate: true».
    taxNote: 'Dieser Beitrag dient der allgemeinen Information und ersetzt keine Steuer- oder Rechtsberatung. Stand: {date}.',
    affiliate: 'Enthält Werbung / Affiliate-Links',
  },

  footer: {
    copyright: '© Iva Tsatskrialashvili · Graz, Österreich',
    legal: 'Impressum',
    privacy: 'Datenschutz',
    // Qualität 17.11.2026: the link to /qualitaet/ next to the legal links (German pages only). Entwurf.
    protokoll: 'Prüfprotokoll',
  },

  notFound: {
    h1: 'Diese Seite gibt es nicht.',
    text: 'Vielleicht hilft die Startseite weiter.',
    link: 'Zur Startseite',
  },

  // Impressum (CONTENT.md section 3). Full address incl. flat number, confirmed by Iva (15.10.2026).
  // Legal 29.10.2026: UID, phone (second contact, § 5 ECG, only here) and the § 25 MedienG lines.
  legalPage: {
    h1: 'Impressum',
    address: ['Iva Tsatskrialashvili', 'Herbersteinstraße 4/4181', '8020 Graz, Österreich'],
    // Stage 7b-S: right under the address block.
    owner: 'Inhaber: Iva Tsatskrialashvili (er/ihm)',
    emailLabel: 'E-Mail',
    phoneLabel: 'Telefon',
    facts: [
      ['Unternehmensgegenstand', 'Werbeagentur (freies Gewerbe)'],
      ['GISA-Zahl', '40197975'],
      ['Gewerbebehörde', 'Magistrat der Stadt Graz'],
      ['Kammerzugehörigkeit', 'Wirtschaftskammer Steiermark'],
      ['Anwendbare Rechtsvorschriften', 'Gewerbeordnung, abrufbar unter www.ris.bka.gv.at'],
      ['UID-Nummer', '{uid}'],
      ['Umsatzsteuer', 'Kleinunternehmer gemäß § 6 Abs. 1 Z 27 UStG. Bei Unternehmen mit gültiger UID in einem anderen EU-Mitgliedstaat geht die Steuerschuld auf den Leistungsempfänger über (Reverse Charge).'],
    ],
    disclosureTitle: 'Offenlegung gemäß § 25 Mediengesetz',
    disclosure: [
      ['Medieninhaber', 'Iva Tsatskrialashvili, Herbersteinstraße 4/4181, 8020 Graz, Österreich'],
      ['Unternehmensgegenstand', 'Werbeagentur (E-Mail-Marketing, Online-Kurs-Technik, Marketing-Automatisierung)'],
      ['Grundlegende Richtung', 'Information über die Dienstleistungen von mrlololi sowie fachliche Beiträge zu E-Mail-Marketing, Online-Kurs-Technik und Marketing-Automatisierung.'],
    ],
    linksTitle: 'Haftung für Links',
    links: 'Für Inhalte verlinkter externer Seiten sind ausschließlich deren Betreiber verantwortlich.',
  },

  // Qualität 17.11.2026 (docs/PROMPT_Qualitaet_und_Wortfilter_2026-11-17.md, part B): /qualitaet/, DE only.
  // Every number comes from src/content/qualitaet.json (written by src/qa/protokoll.mjs); {name} marks it.
  // All texts are Entwurf (Iva approves them with his «да»).
  qualitaet: {
    path: '/qualitaet/',
    title: 'Prüfprotokoll dieser Website | mrlololi',
    description: 'So teste ich mrlololi.com vor jeder Veröffentlichung: Ladezeit, Tastatur, Barrieren, Cookies und automatische Prüfungen, vom Prüfprogramm gemessen.',
    h1: 'Prüfprotokoll dieser Website',
    // R2 (December release): one line under the H1.
    claim: 'So arbeite ich auch in Ihren Konten: erst prüfen, dann veröffentlichen.',
    lead: 'So teste ich mrlololi.com vor jeder Veröffentlichung. Die Zahlen schreibt das Prüfprogramm, nicht ich.',
    label: 'Gemessen am {measured} mit {tools}. Stand: Commit {commit}.',
    labelDirty: 'Gemessen am {measured} mit {tools}. Stand: Commit {commit} mit lokalen Änderungen (noch nicht veröffentlicht).',
    tableTitle: 'Was das Prüfprogramm misst',
    cols: ['Was ich prüfe', 'Ergebnis', 'Womit'],
    met: 'erfüllt',
    notMet: 'nicht erfüllt',
    rows: {
      speed: ['Lädt schnell auf dem Handy', 'Leistung {min} bis {max} von 100 auf {pages} Seiten', 'Lighthouse, Handy-Profil, Median aus {runs} Läufen'],
      cls: ['Kaum Verschiebung beim Laden und Scrollen (CLS unter 0,01)', 'Verschiebung (CLS) {cls} auf allen Seiten', 'Lighthouse und eigener Test'],
      keyboard: ['Mit der Tastatur bedienbar', '{passed} von {total} Tastatur-Prüfungen ohne Befund', 'eigene Tests'],
      axe: ['Keine schweren Barrieren gefunden', '{axe} schwere oder kritische Befunde', 'axe-core'],
      privacy: ['Keine Cookies, keine Anfragen an fremde Server beim Laden. Besuche zählt mein eigener Zähler.', '{cookies} Cookies, {external} fremde Anfragen', 'Playwright'],
      form: ['Kontaktformular echt getestet', 'zuletzt am {date}', 'Testanfrage bis ins Postfach'],
      formNone: 'noch nicht gemessen',
      checks: ['Automatische Prüfungen vor jeder Veröffentlichung', '{tests} Tests und {gates} Prüfschritte, alle ohne Befund', 'node:test, Playwright'],
      checksFailed: '{tests} Tests und {gates} Prüfschritte, davon {failed} mit Befund',
    },
    gapsTitle: 'Bekannte Lücken',
    // Entwurf: Iva confirms that each line is true. The last one goes after stage 7e.
    gaps: [
      'Automatisch geprüft wird nur in Chromium (Chrome, Edge). Safari und Firefox prüfe ich nicht automatisch.',
      'Die Werte gelten für den Tag der Messung und für diese Website, nicht automatisch für Websites, die ich im Auftrag baue.',
      'Einen Test mit Menschen, die einen Screenreader im Alltag nutzen, gab es noch nicht.',
      'Das dunkle Farbschema ist noch nicht fertig.',
    ],
    // R2 (December release): the exit is the Technik-Check (name and price from pricing, never typed here).
    exitLead: 'Ihren Launch vor dem Start prüfen lassen:',
    exitPackage: 'check',
    exitHref: '/?paket=check&quelle=qualitaet#contact',
  },

  // Werkzeug «Ein Kauf» (docs/PROMPT_Werkzeug_Ein_Kauf_2026-11-13.md): the page texts; the six steps live in
  // src/content/kerne/launch.de.mjs. Path: config.werkzeug_ein_kauf_path. All texts are Entwurf.
  einKauf: {
    // Phase 8: shortened title (<= 60 chars) and meta description (<= 155 chars); the H1 stays.
    title: 'Testkauf vor dem Launch: Wenn ein Teil fehlt | mrlololi',
    description: 'Sechs Schritte eines Online-Kurs-Kaufs: Bestellung bis Willkommens-Mail. Schalten Sie einen aus und sehen Sie, was Ihre Kundschaft erlebt.',
    crumbs: ['Start', 'Werkzeuge', 'Ein Kauf'],
    h1: 'Ein Kauf: Was, wenn ein Teil fehlt?',
    h1Accent: 'Ein Kauf: Was, wenn ein *Teil fehlt?*',
    summaryTitle: 'Auf einen Blick',
    summaryLink: 'Direkt zum Ablauf',
    lead: 'Schalten Sie einen Schritt aus und sehen Sie, was Ihre Kundschaft dann erlebt.',
    label: 'Vereinfachtes Beispiel mit Beispieldaten. Keine Aussage über einen bestimmten Anbieter.',
    // R3: once on top and once at the end; each panel only the short tag.
    tag: 'Beispiel',
    switchOn: 'aus',
    toolTitle: 'Die sechs Schritte eines Kaufs',
    switchOff: 'Schritt ausschalten',
    fehlt: 'fehlt',
    kommtNicht: 'kommt nicht an',
    summaryOff: 'Ein Schritt fehlt (vereinfachtes Beispiel)',
    intactTitle: 'Alle sechs Schritte laufen durch.',
    intactText: 'Schalten Sie oben einen Schritt aus, dann sehen Sie hier, was Ihre Kundschaft erlebt.',
    rows: { sieht: 'Was Ihre Kundschaft sieht', sie: 'Was Sie sehen', wer: 'Wer merkt es zuerst?', test: 'So fängt es ein Testkauf ab', notfall: 'Was Sie in dem Moment tun' },
    mailLabel: 'erfundene Nachricht',
    mailLink: 'So sortiert eine KI solche Mails vor',
    mailHref: '/Webprojekte/ki-kundenservice/',
    reset: 'Zurücksetzen',
    exitLead: 'So fange ich das ab:',
    // R2: the quiet text link under the priced exit.
    talk: 'Lieber erst reden? 30 Minuten, kostenlos',
    talkHref: '/?quelle=ein-kauf#contact',
    exitPackage: 'check',
    exitHref: '/?paket=check&quelle=ein-kauf#contact',
    // Static explanation (about 250 words): [heading, paragraphs].
    text: [
      ['Warum ein Testkauf vor dem Launch?', [
        'Der Kauf eines Online-Kurses läuft durch sechs Stationen: Bestellformular, Zahlung, Rechnung, Markierung in Ihrem E-Mail-Programm, Zugang zum Kurs und Willkommens-Mail. Jede Station hängt an der vorherigen. Fällt eine aus, sieht Ihre Kundschaft etwas anderes als Sie: Sie sehen eine eingegangene Zahlung, sie sieht einen Kurs, der nicht aufgeht.',
        'Einige dieser Brüche fallen erst auf, wenn sich jemand bei Ihnen meldet. Manche gar nicht, weil jemand still aufgibt. Ein Testkauf vor dem Start geht alle sechs Stationen einmal so durch, wie es Ihre Kundschaft tun wird: mit einer echten Adresse, im Testmodus der Zahlung und bis in den Kurs hinein. Erst wenn der Testkontakt im Kurs ist und die Willkommens-Mail im Posteingang liegt, ist der Ablauf durch.',
      ]],
      ['So nutzen Sie diese Seite', [
        'Schalten Sie oben einen Schritt aus. Daneben oder darunter sehen Sie, was Ihre Kundschaft in diesem Fall erlebt, was Sie davon mitbekommen und wie ein Testkauf den Fehler vorher findet.',
      ]],
      ['Wenn Sie das nicht selbst prüfen möchten', [
        'In der Launch-Generalprobe spiele ich den ganzen Kauf einen Tag lang durch und gebe Ihnen eine Liste mit Prioritäten, Aufwand und Preisen.',
      ], 'report'],
    ],
  },

  // Musterbericht Technik-Check (docs/PROMPT_Musterbericht_Technik-Check_2026-11-24.md). The texts are the
  // sample report Iva approved on 22.11.2026 (docs/musterbericht-quelle/), word for word. Changed only, as the brief
  // and Iva (24.11.2026) say: «Werbeagentur» in the header line and in the signature line becomes «Techniker für
  // Marketing-Automation» (identity rule of 7b-S). Meta, link texts and the exit line are Entwurf.
  // beispiel: the Wortfilter checks that the element data-entry="musterbericht" says «fiktives Beispiel».
  musterbericht: {
    id: 'musterbericht',
    beispiel: true,
    path: '/musterbericht/technik-check/',
    pdf: '/musterbericht/technik-check.pdf',
    title: 'Beispiel-Protokoll: Launch-Generalprobe | mrlololi',
    description: 'Beispiel-Protokoll einer Launch-Generalprobe für eine erfundene Online-Kurs-Schule: Befunde nach Risiko, Aufwand und die drei Punkte vor dem Launch.',
    pdfLink: 'Als PDF ansehen',
    linkText: 'Beispiel-Protokoll öffnen',
    head: {
      title: 'Beispiel für die Launch-Generalprobe',
      lines: ['für: Lichtwerk Fotoakademie (erfunden)', 'geprüft: an 1 Tag, eigener Zugang', 'Iva Tsatskrialashvili · Techniker für Marketing-Automation · Graz'],
    },
    crumbs: ['Start', 'Musterbericht', 'Launch-Generalprobe'],
    h1: 'Beispiel-Protokoll: Launch-Generalprobe',
    h1Accent: 'Beispiel-Protokoll: *Launch-Generalprobe*',
    moreBtn: 'Alle 12 Prüfpunkte',
    moreRegion: '9 weitere Befunde',
    fake: ['Fiktives Beispiel.', 'Die Schule, alle Daten und Befunde sind erfunden. Solche Stolpersteine findet eine Launch-Generalprobe. Ein echter Bericht ist genauso aufgebaut und kann auch nur zwei Befunde haben.'],
    cards: [
      ['Der Launch', 'Online-Kurs „Licht verstehen“, Webinar am Dienstag, danach 5 Tage Verkaufsphase. Einmalzahlung oder 3 Raten.'],
      ['Die Technik', 'Landingpage (Leadpages), E-Mails (ActiveCampaign), Verbindungen (Zapier), Zahlung (Stripe), Rechnungen (Quaderno), Mitgliederbereich.'],
      ['So habe ich geprüft', 'Den ganzen Kauf durchgespielt: 3 Testadressen, Testkäufe im Stripe-Testmodus, Handy und Rechner, alle Links in 6 Launch-Mails. Ein bis zwei kleine Punkte behebe ich direkt. Sonst ändere ich nichts ohne Ihre Zustimmung.'],
    ],
    glanceTitle: 'Ergebnis auf einen Blick',
    // [area, risk, line]; aligned with the findings table scale («hoch» / «mittel» / «niedrig»).
    glance: [
      ['Anmeldung & Double-Opt-In', 'mittel', 'Formular funktioniert, aber nach dem Absenden fehlt eine Danke-Seite.'],
      ['E-Mail-Zustellung', 'hoch', 'Bestätigungsmail landet bei GMX im Spam, SPF ist doppelt eingetragen.'],
      ['Webinar & Erinnerungen', 'mittel', 'Die Erinnerung „1 Stunde vorher“ kommt erst zum Start (Zeitzone).'],
      ['Checkout & Zahlung', 'hoch', 'Fehlgeschlagene 2. Rate löst keine Erinnerung aus.'],
      ['Kurszugang & Onboarding', 'hoch', 'Bei Umlauten im Namen wird kein Kurszugang angelegt.'],
    ],
    top3Title: 'Diese 3 Punkte vor dem Launch beheben',
    top3: [
      ['Zustellung:', 'doppelten SPF-Eintrag zusammenführen und DMARC anlegen, damit die Bestätigungsmail nicht im Spam landet (Befund 1 und 2).'],
      ['Kurszugang:', 'Umlaute im Zapier-Schritt abfangen, sonst fehlt nach manchen Käufen der Zugang (Befund 3).'],
      ['Ratenzahlung:', 'Erinnerung und Hinweis bei fehlgeschlagener Rate einrichten (Befund 4).'],
    ],
    findingsTitle: 'Alle Befunde',
    findingsNote: 'Sortiert nach Risiko für den Launch. Aufwand ist meine Schätzung für die Behebung, nicht für die Suche.',
    cols: ['Nr.', 'Bereich', 'Befund', 'Risiko', 'Aufwand', 'Wer behebt'],
    // [nr, area, finding, how it was checked, risk, effort, who]; risk «hoch», «mittel» or «niedrig».
    findings: [
      [1, 'Zustellung', 'Die Bestätigungsmail (Double-Opt-In) landet bei GMX im Spam-Ordner, bei Gmail im Posteingang.', 'Geprüft: Anmeldung mit 3 Testadressen (Gmail, GMX, Outlook)', 'hoch', '1 h', 'ich'],
      [2, 'Zustellung', 'Für die Domain gibt es zwei SPF-Einträge (alter Hoster und ActiveCampaign). Dadurch gilt SPF als ungültig. Ein DMARC-Eintrag fehlt.', 'Geprüft: DNS-Abfrage (TXT, _dmarc)', 'hoch', '30 min', 'ich, mit Ihrem Domain-Zugang'],
      [3, 'Kurszugang', 'Steht im Namen ein Umlaut („Jürgen“), bricht der Zapier-Schritt „Mitglied anlegen“ ab. Trotz Zahlung wird kein Zugang angelegt.', 'Geprüft: Testkauf im Stripe-Testmodus mit 2 Namen', 'hoch', '1 h', 'ich'],
      [4, 'Zahlung', 'Bei Ratenzahlung (3 Raten) löst eine fehlgeschlagene 2. Rate keine Erinnerung und keinen Hinweis an Sie aus.', 'Geprüft: Testkarte „Zahlung abgelehnt“ im Stripe-Testmodus', 'hoch', '1,5 h', 'ich'],
      [5, 'Anmeldung', 'Nach dem Absenden des Formulars erscheint nur „Erfolg“ im Formular. Keine Danke-Seite, kein Hinweis „Bitte Postfach prüfen“.', 'Geprüft: Anmeldung am Handy und am Rechner', 'mittel', '30 min', 'ich'],
      [6, 'Webinar', 'Die Erinnerung „1 Stunde vorher“ ist auf UTC statt Wiener Zeit eingestellt und kommt erst zum Webinarbeginn.', 'Geprüft: Testkontakt durch die Automation geschickt', 'mittel', '15 min', 'ich'],
      [7, 'Onboarding', 'Die Willkommensmail verlinkt noch auf den Test-Kursbereich. Die Seite lädt nicht.', 'Geprüft: Alle Links in 6 Launch-Mails geklickt', 'mittel', '15 min', 'ich'],
      [8, 'Zustellung', 'Der Abmeldelink in den Launch-Mails führt auf eine Fehlerseite.', 'Geprüft: Link in 3 Mails geklickt', 'mittel', '15 min', 'ich'],
      [9, 'Checkout', 'Auf kleinen iPhones verdeckt der Cookie-Banner den Button „Jetzt kaufen“, bis man ihn schließt.', 'Geprüft: Bestellseite auf iPhone SE und Android', 'mittel', '30 min', 'Ihr Webdesign oder ich'],
      [10, 'Zahlung', 'Die Rechnungsmail kommt von der Standardadresse des Rechnungstools, nicht von der Schule. Das wirkt fremd.', 'Geprüft: Testkauf, Rechnungsmail geprüft', 'niedrig', '15 min', 'ich'],
      [11, 'Kurszugang', 'Testkäufe und echte Käufe landen in derselben Liste. Testkontakte verfälschen die Zahlen im Launch.', 'Geprüft: Kontaktliste angesehen', 'niedrig', '15 min', 'ich'],
      [12, 'Support', 'Für „Mein Zugang ist nicht angekommen“ gibt es keine fertige Antwort. Am Launch-Tag kostet das Zeit.', 'Geprüft: Postfach-Vorlagen angesehen', 'niedrig', '30 min', 'ich, Text mit Ihnen'],
    ],
    planTitle: 'Was ich empfehle',
    plan: [
      ['Bis 14 Tage vor dem Launch', 'Befunde 1 bis 4 beheben: Zustellung, Kurszugang, Ratenzahlung. Danach erneuter Testkauf mit allen 3 Testadressen.'],
      ['Bis 7 Tage vorher', 'Befunde 5 bis 9: Danke-Seite, Zeitzone, Links, Abmeldelink, Cookie-Hinweis am Handy. Danach Änderungsstopp: keine Änderungen mehr an Formularen und Automationen.'],
      ['Wenn Zeit bleibt', 'Befunde 10 bis 12: Absender der Rechnungsmail, Testkontakte trennen, Antwortvorlage „Zugang fehlt“ (Teil der Notfallkarte).'],
      ['Am Launch-Tag', 'Notfallkarte mit fertigen Antworten für die erwartbaren Fragen. Auf Wunsch bin ich am Launch-Tag in einem vereinbarten Zeitfenster erreichbar, den Preis kennen Sie vorher.'],
    ],
    priceTitle: 'Was das kosten würde',
    price: [
      'Ein bis zwei kleine Punkte aus der Liste behebe ich bereits im Rahmen der Launch-Generalprobe direkt. Sonst ändere ich nichts ohne Ihre Zustimmung.',
      'Für jeden weiteren Punkt, den ich beheben soll, nenne ich Ihnen den Preis, bevor ich anfange. Für größere Umbauten oder den kompletten Aufbau Ihrer Launch-Technik bekommen Sie ein eigenes Angebot.',
      'Die Launch-Generalprobe gibt es ab 490 €. Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.',
    ],
    notTitle: 'Was diese Generalprobe nicht ist',
    not: 'Keine Rechts- oder Steuerberatung (zum Beispiel Impressum, Datenschutzerklärung, Umsatzsteuer). Keine Bewertung von Inhalten, Preisen oder Werbeanzeigen. Ich prüfe, ob die Technik beim Kauf so funktioniert, wie sie soll.',
    sigLead: 'Fragen zum Bericht?',
    sigLine: 'Iva Tsatskrialashvili · Techniker für Marketing-Automation · Herbersteinstraße 4/4181 · 8020 Graz',
    // The PDF: page header and footer (as in the approved PDF).
    pdfHeader: 'Fiktives Beispiel',
    pdfFooter: 'Launch-Generalprobe · Beispiel-Protokoll · mrlololi.com',
    pdfPage: 'Seite {page} von {pages}',
    exitLead: 'Ihren Launch so prüfen lassen:',
    // R2 / Stage P: the booking block on top and the quiet text link under the priced exit.
    book: ['Launch-Generalprobe, ab 490 €. Eigener Zugang, Protokoll und 45 Minuten Gespräch. Den Betrag rechne ich an, wenn Sie vor dem Launch die Korrekturen oder ein Launch-Setup bei mir buchen, höchstens bis zum Preis des neuen Auftrags.', 'Launch-Generalprobe anfragen'],
    bookHref: '/?paket=check&quelle=musterbericht#contact',
    talk: 'Lieber erst reden? 30 Minuten, kostenlos',
    talkHref: '/?quelle=musterbericht#contact',
    exitPackage: 'check',
    exitHref: '/?paket=check&quelle=musterbericht#contact',
  },

  // Datenschutzerklärung (CONTENT.md section 4).
  // Stage 6f (4.11.2026): where the form lands without JavaScript (Make answers 302 for nojs=1).
  thanksPage: {
    path: '/danke/',
    title: 'Danke für Ihre Anfrage | mrlololi',
    description: 'Ihre Anfrage ist angekommen.',
    h1: 'Danke für Ihre Anfrage!',
    text: 'Sie bekommen gleich eine Bestätigung per E-Mail. Meine Antwort kommt in der Regel innerhalb von 48 Stunden (Montag bis Freitag), mit zwei, drei Terminen für ein Gespräch. Danach schicke ich Ihnen ein Angebot mit Preis und Ablaufplan.',
    back: 'Zur Startseite',
  },

  privacyPage: {
    h1: 'Datenschutzerklärung',
    sections: [
      { key: 'controller', title: 'Verantwortlicher', text: 'Iva Tsatskrialashvili, Herbersteinstraße 4/4181, 8020 Graz, Österreich, {email}' },
      {
        key: 'hosting',
        title: 'Hosting',
        text: 'Diese Website wird bei GitHub Pages gehostet (GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite und Browserinformationen, um die Seite auszuliefern und die Sicherheit zu gewährleisten. Rechtsgrundlage ist mein berechtigtes Interesse an einem sicheren und zuverlässigen Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die USA übermittelt werden.',
        dpf: 'GitHub ist unter dem EU-US Data Privacy Framework zertifiziert; die Übermittlung in die USA stützt sich darauf (Art. 45 DSGVO).',
      },
      { key: 'cookies', title: 'Keine Cookies', text: 'Diese Website setzt keine Cookies. Schriften, Skripte und Videos kommen vom eigenen Server. Nur wenn Sie auf „Bewegung pausieren“ klicken, merkt sich Ihr Browser diese Einstellung, damit sie auf der nächsten Seite noch gilt (localStorage). Pausieren Sie ein einzelnes Beispiel, gilt das, bis Sie den Tab schließen (sessionStorage). Diese Angaben bleiben auf Ihrem Gerät. Sie können sie jederzeit in Ihrem Browser löschen.' },
      // v10.4 (Iva 25.12.2026): the visit counter (assets/js/gaeste.js, zaehler.mrlololi.com/s).
      {
        key: 'besuche',
        title: 'Besuchszählung',
        parts: [
          ['', 'Damit ich weiß, welche Seiten gelesen werden, zähle ich Besuche mit einem eigenen Zähler. Er hält fest: welche Seiten geöffnet werden, wann, wie lange und wie weit gelesen wird, von welcher Website Sie kommen, ob Handy oder Computer, die Sprache des Browsers, das Land und in Österreich das Bundesland (in Graz die Stadt), auf welche Knöpfe geklickt wird und welche Felder im Kontaktformular ausgefüllt sind. Was Sie dort schreiben, sieht der Zähler nicht.'],
          ['', 'Damit mehrere Seiten als ein Besuch gelten, bildet der Zähler aus IP-Adresse, Browserkennung und einem täglich neuen Zufallswert einen Prüfwert (Hash). IP-Adresse und Browserkennung speichere ich nicht. Prüfwert und Zufallswert werden in der folgenden Nacht gelöscht. Auf Ihrem Gerät wird nichts gespeichert.'],
          ['', 'Der Zähler läuft bei Cloudflare (Cloudflare, Inc., USA), das als Auftragsverarbeiter für mich tätig ist (EU-US Data Privacy Framework, Art. 45 DSGVO). Rechtsgrundlage ist mein berechtigtes Interesse, die Website zu verbessern (Art. 6 Abs. 1 lit. f DSGVO). Einzelne Einträge lösche ich nach 120 Tagen, danach bleiben nur Summen pro Tag. Wer im Browser „Global Privacy Control“ oder „Do Not Track“ eingeschaltet hat, wird nicht gezählt. So können Sie der Zählung auch widersprechen, oder Sie schreiben mir.'],
        ],
      },
      { key: 'email', title: 'Kontakt per E-Mail', text: 'Wenn Sie mir schreiben, verarbeite ich Ihre Angaben, um Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO, bei allgemeinen Anfragen lit. f). E-Mails an hello@mrlololi.com werden über Cloudflare Email Routing (Cloudflare, Inc., USA) an mein Postfach bei Google (Gmail) weitergeleitet. Die Übermittlung in die USA stützt sich auf das EU-US Data Privacy Framework (Art. 45 DSGVO). Anfragen ohne Auftrag lösche ich nach spätestens 12 Monaten. Entsteht ein Auftrag, bewahre ich geschäftsrelevante Korrespondenz bis zum Ende der gesetzlichen Aufbewahrungsfrist auf (in der Regel 7 Jahre, § 132 BAO). E-Mails von hello@mrlololi.com verschicke ich über SMTP2GO (Sand Dune Mail Ltd, 96-106 Manchester Street, Christchurch 8011, Neuseeland), einen Dienst, der als Auftragsverarbeiter für mich tätig ist. Mein Konto läuft im Rechenzentrum in der EU (Amsterdam). Für Neuseeland gilt ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO). SMTP2GO löscht die E-Mail-Daten nach 35 Tagen.' },
      // Kontaktformular 30.10.2026 (docs/PROMPT_Kontaktformular_2026-10-30.md).
      { key: 'form', title: 'Kontaktformular', text: 'Wenn Sie das Kontaktformular absenden, verarbeite ich Ihren Namen, Ihre E-Mail-Adresse, Ihre Beschreibung, worum es geht, die optional ausgewählten Satzteile, Ihren optionalen Terminwunsch, Ihre optionale Angabe, wie Sie auf mich aufmerksam geworden sind, gegebenenfalls die Kennung aus einem Link (zum Beispiel dem QR-Code in einem Brief), das gewählte Paket, die Seite, von der Sie schreiben, ihre Sprache, den Zeitpunkt des Absendens und zum Schutz vor Spam, wie lange das Ausfüllen gedauert hat. Name, E-Mail-Adresse und Beschreibung brauche ich, um Ihnen zu antworten. Alles andere ist freiwillig. Zweck ist die Beantwortung Ihrer Anfrage und gegebenenfalls vorvertragliche Schritte (Art. 6 Abs. 1 lit. b DSGVO). Die Anfrage wird über Make verarbeitet, einen Dienst von Celonis (Celonis Inc., New York, USA, und ihre Tochtergesellschaften), der als Auftragsverarbeiter für mich tätig ist. Das Szenario läuft in der EU-Region von Make. Soweit Daten in die USA übermittelt werden, stützt sich das auf das EU-US Data Privacy Framework (Art. 45 DSGVO); Celonis Inc. ist danach zertifiziert. Von Make aus wird die Anfrage per E-Mail über Google Gmail an mich geschickt, und Sie erhalten eine automatische Bestätigung (siehe {emailSection}). Make bewahrt Ausführungsprotokolle nur für begrenzte Zeit auf. Für die Aufbewahrung gilt dasselbe wie unter {emailSection}: Anfragen ohne Auftrag lösche ich nach spätestens 12 Monaten. Sie müssen das Formular nicht nutzen: Sie können mir jederzeit direkt an {email} schreiben.' },
      // v10.1 (23.12.2026): the phone stands beside every form, Zoom is offered for the first call.
      { key: 'talk', title: 'Telefon und Videogespräch', text: 'Wenn Sie mich anrufen, sehe ich Ihre Nummer und notiere mir, worum es geht (Art. 6 Abs. 1 lit. b DSGVO, bei allgemeinen Anfragen lit. f). Es gelten dieselben Fristen wie bei E-Mails. Auf Wunsch sprechen wir über Zoom (Zoom Communications, Inc., USA). Dabei verarbeitet Zoom Ihren Namen, Ihre IP-Adresse sowie Bild und Ton während des Gesprächs. Die Übermittlung in die USA stützt sich auf das EU-US Data Privacy Framework (Art. 45 DSGVO). Ohne Zoom geht es auch: am Telefon oder in Graz.' },
      // Stage 6h (5.11.2026): letters to businesses (wording by Iva, word for word).
      {
        key: 'post',
        title: 'Kontaktaufnahme mit Unternehmen per Post (Direktwerbung)',
        parts: [
          ['', 'Ich schreibe einzelnen Unternehmen, für die meine Leistungen passen könnten, einen Brief. Dafür verarbeite ich: Name, Firmenname, Geschäftsanschrift und gegebenenfalls Funktion der Ansprechperson, öffentlich sichtbare Angaben auf der Website des Unternehmens, meine Beobachtung dazu (mit Datum und Screenshot) sowie den Kontaktverlauf (Datum des Briefs, Antwort, Widerspruch).'],
          ['Quelle', 'die Website und das Impressum des Unternehmens sowie öffentliche Verzeichnisse und Berichte: WKO Firmen A-Z, das Unternehmensprofil bei Google und Zeitungsartikel.'],
          ['Entwurf zum Brief', 'In manchen Briefen steht ein Link zu einem Entwurf, den ich für dieses Unternehmen gestaltet habe. Er enthält nur öffentlich sichtbare Angaben, ist für Suchmaschinen gesperrt und wird nach 60 Tagen gelöscht, auf Wunsch sofort.'],
          // 25.12.2026 (Iva): the counter of the draft pages (zaehler.mrlololi.com).
          ['Zähler', 'Damit ich weiß, ob mein Brief angekommen ist, zähle ich, wann ein Entwurf geöffnet wird und ob am Handy oder am Computer. Der Zähler läuft bei Cloudflare (Cloudflare, Inc., USA; EU-US Data Privacy Framework, Art. 45 DSGVO). Er setzt keine Cookies und speichert keine IP-Adresse. Rechtsgrundlage ist mein berechtigtes Interesse daran, zu sehen, ob meine Post ankommt (Art. 6 Abs. 1 lit. f DSGVO). Die Einträge lösche ich nach 120 Tagen. Sie können jederzeit widersprechen, dann nehme ich den Entwurf vom Netz.'],
          ['Rechtsgrundlage', 'mein berechtigtes Interesse, Unternehmen meine Leistungen vorzustellen (Art. 6 Abs. 1 lit. f DSGVO, Erwägungsgrund 47). Ich schreibe jedes Unternehmen höchstens einmal in 12 Monaten an und nicht, wenn auf der Website der Werbung widersprochen wird.'],
          ['Empfänger', 'Google für mein Postfach und meine Dateiablage (Gmail, Google Drive; Google Ireland Ltd.), GitHub für einen Entwurf (siehe „Hosting“), Cloudflare für den Zähler und die Post für die Zustellung. Sonst gebe ich nichts weiter. Soweit Daten in die USA übermittelt werden, stützt sich das auf das EU-US Data Privacy Framework (Art. 45 DSGVO). Die Briefe drucke ich selbst.'],
          ['Speicherdauer', 'Ohne Rückmeldung lösche ich die Daten 12 Monate nach dem Brief. Wenn Sie widersprechen, speichere ich nur einen Sperrvermerk (Firma, Domain, Datum), damit ich Sie nicht erneut anschreibe. Entsteht ein Auftrag, gelten die Fristen unter „{emailSection}“.'],
          ['Widerspruch', 'Sie können der Verwendung Ihrer Daten für Direktwerbung jederzeit ohne Begründung widersprechen (Art. 21 Abs. 2 DSGVO), per E-Mail an {email} oder per Post.'],
          ['', 'Für Unternehmen, die ich bis 4. November 2026 per E-Mail kontaktiert habe, gilt dasselbe.'],
        ],
      },
      { key: 'booking', title: 'Terminbuchung', text: 'Der Button „Termin buchen“ führt zu einem externen Anbieter. Dort gelten dessen Datenschutzbestimmungen. Daten werden erst übertragen, wenn Sie den Link anklicken.' },
      { key: 'links', title: 'Externe Links', text: 'Links zu LinkedIn, Malt oder Referenz-Websites führen zu fremden Seiten. Erst beim Anklicken werden Daten an diese Anbieter übertragen.' },
      // Datenschutz-Ergänzung 28.10.2026 (Iva, wörtlich; Ich-Form wie der Rest der Seite).
      { key: 'langstarter', title: 'Language Starter (Webprojekte)', text: 'Die Funktion „Anhören“ in Language Starter (mrlololi.com/Webprojekte/language-starter) nutzt die Sprachausgabe Ihres Browsers bzw. Geräts. Bei manchen Stimmen, zum Beispiel den „Google“-Stimmen in Google Chrome, wird der vorzulesende Satz zur Umwandlung in Sprache an den Sprachdienst des Browserherstellers übertragen. Ich selbst übermittle dabei keine Daten. Die App setzt keine Cookies, verwendet kein Tracking und speichert den Lernfortschritt nur lokal in Ihrem Browser (localStorage).' },
      { key: 'rights', title: 'Ihre Rechte', text: 'Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Schreiben Sie an {email}.' },
      { key: 'complaint', title: 'Beschwerde', text: 'Sie können sich bei der Österreichischen Datenschutzbehörde beschweren: Barichgasse 40-42, 1030 Wien, www.dsb.gv.at.' },
    ],
  },
};
