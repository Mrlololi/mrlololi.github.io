// All English copy. Source: CONTENT.md (verbatim). To change a price or a sentence,
// edit it here AND in de.mjs, then run `npm run build`.

export default {
  lang: 'en',
  locale: 'en-GB',
  ogLocale: 'en_GB',
  paths: { home: '/en/', legal: '/en/legal-notice/', privacy: '/en/privacy/' },

  // Stage 7b-S: the identity sentence (EN: Entwurf, the faithful translation).
  identity: 'Iva Tsatskrialashvili (he/him), known online as mrlololi, is a freelance marketing automation technician in Graz, Austria. For everyone who runs courses, he sets up registration, payment and emails and tests everything before the customers come.',

  meta: {
    // Stage 7b-S: the full name in title and description (Entwurf).
    title: 'Tech for course launches and booking | Iva Tsatskrialashvili',
    description: 'You run courses, online or in person. I set up registration, payment and confirmation and test everything before you start. Iva Tsatskrialashvili, Graz.',
  },
  legalMeta: {
    title: 'Legal notice | mrlololi',
    description: 'Legal notice (Impressum) and disclosure under the Austrian Media Act for Iva Tsatskrialashvili, marketing automation technician in Graz.',
  },
  privacyMeta: {
    title: 'Privacy policy | mrlololi',
    description: 'Privacy policy of the website of Iva Tsatskrialashvili: no cookies, own visit counter, hosted on GitHub Pages.',
  },
  notFoundMeta: {
    title: 'Page not found | mrlololi',
    description: "This page doesn't exist.",
  },

  ui: {
    skip: 'Skip to content',
    motionPause: 'Pause motion',
    motionPlay: 'Play motion',
    newTab: '(opens in a new tab)',
    menu: 'Menu',
    navLabel: 'Main navigation',
    footerNavLabel: 'Legal and language',
    wordmarkName: 'Iva Tsatskrialashvili, home',
    langShort: 'DE',
    langName: 'Deutsch',
    langCode: 'de',
    details: 'Details',
    problem: 'Problem',
    fix: 'Fix',
    lastUpdated: 'Last updated',
    caseImageAlt: 'Home page of alexandrafry.ch',
    translation: 'Translation:',
    priceListLabel: 'Price list',
    matching: "Matching package:",
    pause: 'Pause animation',
    play: 'Play animation',
    example: 'Example',
  },

  // v10.1 (Iva 23.12.2026): «How it works» instead of «Try it».
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'How it works', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'For online course creators selling in Austria, Germany and Switzerland',
    h1: 'The tech behind your *course launch.*',
    lead: 'I test your launch before your customers do. I connect your form, email tool, payments and course platform and test the whole path before sales open.',
    primary: 'Request a free call',
    floatCta: 'Request a free call',
    secondary: 'See pricing',
    micro: '30 minutes · reply within 48 hours as a rule (Mon-Fri)',
    trust: 'From Graz, working remotely · Online marketing since 2023 · Registered business in Austria',
    report: 'See a sample report (in German)',
    ribbon: 'Sign-up received · Email confirmed · Tag added · Payment received · Access granted · Welcome email arrived ·',
    flow: {"label":"Flow: form, ActiveCampaign, payment, course open","nodes":["Form","ActiveCampaign","Payment","Course open"],"lines":["The sign-up comes in and is checked.","Contact and tag are set, the welcome email is sent.","Payment or instalment is recognised, the invoice goes out.","Access is granted, with no manual work."],"chip":"Hi, I'm Iva"},
  },

  tools: {
    label: 'I work with',
    items: ["ActiveCampaign","Zapier","Make","Leadpages","Stripe","Quaderno","WordPress","Wix","Google Apps Script"],
  },

  story: {
    "label": "The flow in three steps",
    "steps": [
      "A sign-up comes in",
      "The automation runs",
      "Your student is in"
    ],
    "form": {
      "title": "Sign up for the autumn course",
      "fields": [
        [
          "Name",
          "Anna K."
        ],
        [
          "Email",
          "anna@example.com"
        ]
      ],
      "note": "Preview only: nothing is sent or stored.",
      "error": "Please enter a valid email address.",
      "button": "Sign up now"
    },
    "runLabel": "Example run",
    "welcome": {
      "subject": "Welcome to the course, {first}!",
      "text": "Your access is ready. Enjoy learning.",
      "access": "Course access: granted"
    },
    "toasts": [
      "New sign-up: {name}",
      "Payment received: €297",
      "Course access granted",
      "Welcome email delivered"
    ]
  },

  run: {
    h2: "What happens when someone *signs up*",
    title: "Run: new course sign-up",
    steps: [
      { text: "Sign-up via the form", seconds: 0.2 },
      { text: "Email address confirmed", seconds: 0.6 },
      { text: "Contact created in ActiveCampaign", seconds: 0.9 },
      { text: "Payment received, invoice created", seconds: 1.4 },
      { text: "Course access granted", seconds: 1.9 },
      { text: "Welcome email arrived", seconds: 2.3 },
    ],
    summary: "6 steps, 0 errors (simplified example)",
    replay: "Play again",
  },

  problems: {
    h2: "Where launches *break*",
    intro: "Typical places where launches break.",
    slider: {
      label: 'Drag before / after',
      before: 'Chaos',
      after: 'Sorted',
      valuetext: 'Before {v} %',
      alt: 'Before: form, ActiveCampaign, Zapier, Stripe and course wired every which way, three links broken. After: the same tools in one clear flow.',
      nodes: ['Form', 'ActiveCampaign', 'Zapier', 'Stripe', 'Course'],
    },
    items: [
      // R3: EN twins of the buyer-words headlines (Iva 25.11.2026: by meaning).
      { title: "Signed up, but never made it onto the list.", problem: "Sign-ups get lost between the form and the CRM.", fix: "I build flows that check every sign-up and resend it automatically on errors, even when many come in at once.", pkg: "launch" },
      { title: "The confirmation email is in spam.", problem: "Launch emails land in spam.", fix: "Set up SPF, DKIM and DMARC correctly and test delivery.", pkg: "quick" },
      { title: "Instalment not paid, course still open.", problem: "The instalment payment failed, but access is still open.", fix: "Automatic reminders, suspension and reactivation, in sync with Quaderno, Stripe and your members area.", pkg: "launch" },
    ],
  },

  pricing: {
    h2: 'Services and *pricing*',
    intro: 'Clear scope, and you know the exact price before I start. I work on a few projects at a time.',
    // v10.1 (Iva 23.12.2026): see de.mjs.
    groups: [
      {
        title: 'Your online launch',
        items: [
          {
            id: 'launch',
            name: 'Launch setup',
            price: 'from €2,000',
            priceSub: 'For one course with one price. Instalments and a webinar are extra.',
            summary: 'Before sales open, the tech is set up and has been tested once from start to finish: sign-up, emails, payment, invoice and course access.',
          },
          {
            id: 'check',
            name: 'Launch rehearsal',
            price: 'from €490',
            priceSub: 'For one course and one path from sign-up into the course.',
            summary: 'I buy your course as a test before your customers do: sign-up, emails, payment, invoice and course access.',
          },
          {
            id: 'quick',
            name: 'Quick fix',
            formName: 'Quick fix: reserve my launch day',
            price: 'I tell you the price before I start.',
            priceShort: 'price on request',
            summary: 'Help while your launch is running: first I look for a way to keep sign-ups and purchases going. Then I fix the cause.',
          },
          {
            id: 'klein',
            name: 'Small repair',
            formName: 'Small repair, not urgent',
            price: 'I tell you the price before I start.',
            priceShort: 'price on request',
            summary: 'One clearly defined fault in your email settings: fixed, tested and written down.',
          },
        ],
      },
      {
        title: 'Your classes on site',
        items: [
          {
            id: 'kurse',
            name: 'Online booking for your classes',
            price: 'from €990',
            priceSub: 'For up to five courses.',
            summary: 'Your customers choose the date, pay and get a confirmation right away. You see who is coming.',
          },
          {
            id: 'website',
            name: 'Small website with booking',
            price: 'from €990',
            priceSub: 'For one page with up to five sections.',
            summary: 'One page with your offer, your pictures, your prices and a booking button. Ready for phones and on your domain.',
          },
        ],
      },
      {
        title: 'Also',
        items: [
          {
            id: 'ki',
            name: 'AI in customer service',
            price: 'Price after a short call',
            summary: 'A knowledge base from your FAQ and course rules, a flow in Make or Zapier, draft replies with topic and urgency in GrooveHQ, Gmail or Help Scout, a test with 50 anonymised sample emails and handover.',
            calc: true,
          },
          {
            id: 'support',
            name: 'Ongoing support for existing clients',
            price: 'On request',
            summary: 'Ongoing support for existing clients on request: maintenance of your automations, small adjustments and troubleshooting.',
          },
        ],
      },
    ],
    cta: "Enquire",
    ask: "Ask without obligation",
    subjectPrefix: "Enquiry: ",
    hourly: "Ongoing support for existing clients on request.",
    smallPrint: 'You get the exact price in writing before I start. No VAT, because I am a small business under § 6 (1) Z 27 UStG (Austrian VAT law). For businesses and the self-employed.',
    smallShort: 'No VAT (Austrian small business).',
    reverse: 'If your business is based in another EU country, you account for the VAT there yourself (reverse charge).',
  },

  ki: {
    "h3": "From an upset customer email to a ready *draft*",
    "from": "Anna K.",
    "mail": "hi i bought the course but never got a login??? and the invoice is missing too. really annoying, need this by tomorrow!!",
    "marks": [
      "never got a login",
      "the invoice is missing",
      "really annoying",
      "by tomorrow"
    ],
    "chips": [
      "Topic: login",
      "Invoice missing",
      "Mood: upset",
      "urgent"
    ],
    "pill": "Drafting reply…",
    "toneLabel": "Tone",
    "tones": [
      [
        "Formal",
        "Dear Anna, thank you for your message and sorry for the trouble. I'll resend your access right away and send the invoice along. I am happy to help with any questions."
      ],
      [
        "Friendly",
        "Hi Anna, thanks for your message and sorry for the hassle. I'll resend your access right away, invoice to follow. Just get in touch if you have questions."
      ],
      [
        "Casual",
        "Hey Anna! Sorry about the mix-up. I'll resend your access right away, invoice to follow. Just shout if anything's missing."
      ]
    ],
    "buttons": [
      "Approve",
      "Edit"
    ],
    "note": "Nothing is sent until your team approves it.",
    "approved": "Approved",
    "sent": "Reply to Anna sent (example)",
    "done": "Done",
    "editLabel": "Edit reply",
    "replay": "Play again",
    "caption": "The drafts sound like you.",
    "speed": {
      "label": "Example values",
      "slow": "By hand: about 6 minutes per reply",
      "fast": "With a draft: about 1 minute to review"
    }
  },

  calc: {
    h3: 'How much time does your inbox cost you?',
    inputs: [
      { id: 'emails', label: 'Emails per week', value: 120, min: 0, max: 5000, step: 1 },
      { id: 'minutes', label: 'Minutes per reply', value: 6, min: 0, max: 120, step: 1 },
      { id: 'share', label: 'Share of standard questions in %', value: 60, min: 0, max: 100, step: 1 },
      { id: 'rate', label: "Your team's hourly rate in €", value: 25, min: 0, max: 300, step: 1 },
    ],
    sentence: 'Standard replies cost your team about {h} hours a month. With draft replies you save about {saved_h} hours, roughly €{saved_eur} a month.',
    note: 'Estimate. Assumption: with a reviewed draft you need 30% of the previous time per standard reply.',
  },

  finder: {
    "h2": "Which package *fits?*",
    "questions": [
      [
        "What is it about?",
        [
          [
            "broken",
            "Something isn't working"
          ],
          [
            "launch",
            "I'm planning a launch"
          ],
          [
            "website",
            "I need a website"
          ],
          [
            "inbox",
            "My inbox is too full"
          ]
        ]
      ],
      [
        "Do you know where the problem is?",
        [
          [
            "yes",
            "Yes, pretty much"
          ],
          [
            "no",
            "No, not really"
          ]
        ]
      ],
      [
        "When?",
        [
          [
            "soon",
            "In the next 2 weeks"
          ],
          [
            "later",
            "Later"
          ]
        ]
      ]
    ],
    "result": "Best fit: {pkg}",
    "link": "See the package",
    "restart": "Start again",
    "closing": {
      "soon": "Write to me right away.",
      "later": "Happy to plan a later date too."
    },
    "static": [
      [
        "Something isn't working and you know where",
        "quick"
      ],
      [
        "You don't know where the problem is",
        "check"
      ],
      [
        "You're planning a launch",
        "launch"
      ],
      [
        "You need a website",
        "website"
      ],
      [
        "Your inbox is too full",
        "ki"
      ]
    ]
  },
  kursDemo: {
    tag: 'Made-up example',
    label: 'Example: how a course booking works',
    modes: ['By email', 'Booked online'],
    mails: ['No email yet', '1 email', '2 emails', '3 emails in 5 days'],
    phone: 'On your customer\'s phone',
    desk: 'On your side',
    course: 'Pottery for beginners',
    price: '€89',
    note: 'Only an example. Nothing is sent, paid or stored.',
    pick: 'When would you like to come?',
    dates: [['Sat 13 March', '10 am to 1 pm', 2, 'Fri 12 March'], ['Sun 21 March', '2 to 5 pm', 5, 'Sat 20 March'], ['Fri 9 April', '6 to 9 pm', 0, '']],
    left: ['fully booked', '1 place left', '{n} places left'],
    nameQ: 'What is your name?',
    nameLabel: 'First name',
    nameDefault: 'Anna',
    next: 'Next',
    back: 'Back',
    sum: 'Your booking',
    pay: 'Book and pay',
    doneT: 'Your place is booked, {name}.',
    doneP: 'The confirmation is in your inbox. We remind you the evening before the course.',
    again: 'Book again',
    listT: 'Who is coming on {date}?',
    count: '{a} of {b} places',
    guests: ['Miriam', 'Jakob', 'Selma', 'Theo', 'Ida', 'Luis', 'Nora'],
    paid: 'paid',
    see: 'What you see',
    log: ['{name} booked and paid {price}.', 'The confirmation is on its way.', 'The reminder goes out on {before} at 6 pm.'],
    logEmpty: 'Book a place on the phone, and it appears here.',
    effort: ['Your work', '0 emails', 'Your list is always up to date.'],
    chat: [
      ['k', 'Mon, 9:40 pm', 'Hello, is there still a place on 13 March?'],
      ['s', 'Tue, 7:15 pm', 'Yes, two places are free. Shall I put you on the list?'],
      ['k', 'Tue, 10:05 pm', 'Yes please! How can I pay?'],
      ['s', 'Wed, 6:30 pm', 'Please send €89 to my account, then the place is yours.'],
      ['k', 'Fri, 9:10 am', 'Done! Did it arrive?'],
      ['s', 'Sat, 10:20 am', 'Yes, thank you. See you on 13 March!'],
    ],
    chatNext: 'Next message',
    chatEnd: 'And now online',
    todo: ['Check whether there is a place', 'Answer', 'Send bank details', 'Check the account', 'Add to the list', 'Confirm'],
    effortOld: ['Your work', '3 emails in 5 days', 'For one single place.'],
  },

  // v9 «Einfach» (Iva 16.12.2026): see de.mjs.
  v9: {
    hero: {
      h1: 'You run courses. | I take care of the *tech.*',
      lead: 'For everyone who runs courses, online or in person: I set up registration, payment and confirmation and test everything before you start.',
      primary: 'Free intro call, 30 minutes',
      photoAlt: 'Iva Tsatskrialashvili in Hallstatt, the church by the lake in the background',
    },
    // v10.3 (Iva 25.12.2026): three services in the order of a launch, in two groups, each with a small moving picture and four
    // points. 900 to 1,050 words on the whole page. The long lists stand on /en/course-launch-tech/ (v10.services).
    entries: {
      h2: 'What do you need *help* with?',
      groups: { before: 'Your launch is coming up', during: 'Your launch is running' },
      launch: {
        time: '4 to 6 weeks before',
        line: 'I build the tech',
        does: ['Sign-up page, form and thank-you page', 'Emails from the confirmation to the last reminder', 'Payment, invoice and course access', 'A test purchase, from sign-up into the course'],
        button: 'Ask about Launch setup',
        more: 'All about Launch setup',
        film: 'Example: form, ActiveCampaign, payment and course open are built one after the other and connected',
      },
      check: {
        time: '2 to 3 weeks before',
        line: 'I test what is already there',
        does: ['Sign up on a phone and a computer', 'Check where every email lands', 'Buy in test mode, also with a declined card', 'A report on everything that is left to do'],
        button: 'Ask about the rehearsal',
        more: 'Open a sample report (in German)',
        film: 'Example: a test runs through form, ActiveCampaign, payment and course open, each part gets its tick',
      },
      quick: {
        time: 'During the launch',
        line: 'I help when something breaks',
        price: 'Price upfront', // Quick fix never shows an amount
        does: ['Narrow down what has stopped and since when', 'A temporary solution so things keep moving', 'Fix the cause and test it', 'Find everyone who got no email or no access'],
        button: 'Ask about Quick fix',
        more: 'Call me:',
        film: 'Example: a piece of the connection between form and CRM is missing. Then it is closed, and all 47 sign-ups arrive',
      },
      local: { time: 'Do you run classes on site?', h3: 'Online booking for your classes', line: 'Your customers choose a place, book and pay by themselves', button: 'See a sample booking', more: 'Small website with booking' },
      fine: 'No VAT (small business). For businesses and the self-employed.',
    },
    talk: 'Free intro call',
    proof: { h2: 'What *clients* say', more: 'See the project', translated: 'translated' },
    about: {
      h2: 'Briefly about *me*',
      photoAlt: 'Iva Tsatskrialashvili sitting on a railing in Hallstatt',
      text: "I'm Iva Tsatskrialashvili (he/him), based in Graz, Austria. I studied IT and now study marketing and sales part-time. Since 2023 I have worked for clients in Germany, Switzerland and Austria, first for online shops, in 2026 also for the online course creator Claudia Witticke. My business is registered in Austria: proper invoices, one person responsible.",
      facts: [['since 2023', 'in online marketing'], ['4', 'languages'], ['Registered', 'business in Austria']],
      workLabel: 'How I work',
      work: ['You get the exact price in writing before I start.', 'I try everything with test addresses before real sign-ups arrive.', 'At the end you get written instructions.'],
      ki: { h3: 'And *AI?*', text: 'I work with AI a lot and know it well. I check the results myself, and a person approves whatever goes to your customers.', link: 'See AI reply drafts' },
      place: 'Graz · Austria',
    },
    process: {
      h2: 'How it *works*',
      steps: [
        ['Free intro call, 30 minutes.', "You tell me what's not working. I say honestly whether I can help."],
        ['Quote with an exact price.', 'In writing, before work begins.'],
        ['Build and test.', 'I work in your accounts, test everything and hand over written instructions.'],
      ],
    },
    // The form of the home page: one question with a hint in one line. The service pages keep their own questions (formText,
    // formHints). The heading, the free call and the line under the button are those of v10.1 (t.contact, s4.contact.form).
    contact: {
      ask: 'What is it about?',
      hint: 'What do you sell, when is the launch or class, which tools do you use?',
      after: ['Reply within 48 hours (Monday to Friday) with two or three suggested times.', 'A call, 30 minutes, free: Zoom, phone or in Graz.', 'A quote with price and schedule. Only then do you decide.'],
      quick: 'Quick fix', // the package in the form: here it is the repair, not the reserved launch day
    },
    // The answers of v10.1, at most two sentences each; the third word is the icon.
    faq: [
      ['My launch is running and something is broken. What now?', "Call me instead of sending the form: {phone}, {hours}. If I'm free, I help the same day.", 'phone'],
      ['When should I contact you before the launch?', "For a launch setup four to six weeks ahead, for a rehearsal two to three. If it's tighter, ask anyway.", 'calendar'],
      ['What does “from” mean? What do I pay?', 'The price depends on how many pages, prices and tools are involved. The quote states an exact amount, and it stands.', 'price-offer'],
      ['I use other tools. Does that work?', 'Many can be connected, for example Digistore24, CopeCart, ablefy, Kajabi or Memberspot. I look at your tool first and say honestly whether I can help.', 'blocks'],
      ["You work with AI. What about my customers' data?", 'We agree in writing first what may go into an AI tool. For tests I use invented names and addresses.', 'sliders'],
      ["You work alone. What if you're unavailable?", 'Everything is in your own accounts and written down, so someone else can continue.', 'person'],
      ['What do you need from me?', "Texts, prices and dates, plus my own access to your tools. I don't need your passwords.", 'key'],
    ],
  },

  // v10.1 (Iva 23.12.2026, after the talk with Claudia): the services on top and in detail, in the order of a launch.
  // «full» holds what stands only on /en/course-launch-tech/.
  v10: {
    services: {
      does: 'What I do',
      gets: 'You get',
      facts: 'For whom, tools, next',
      launch: {
        time: '4 to 6 weeks before',
        sub: 'I build the tech',
        result: 'Before sales open, the tech is set up and has been tested once from start to finish.',
        does: ['Sign-up page, form and thank-you page', 'Emails from the confirmation to the last reminder', 'If planned: webinar or challenge with links and reminders', 'Payment and invoice', 'Course access that arrives by itself after the purchase', 'A test purchase, from sign-up into the course'],
        gets: 'A finished setup in your own accounts and written instructions.',
        button: 'Ask about Launch setup',
        more: 'All about Launch setup',
        small: 'Less than four weeks left? Ask anyway: I tell you straight away whether it can work or whether a rehearsal fits better.',
        tools: [['Pages', 'Leadpages, WordPress, Wix'], ['Emails', 'ActiveCampaign'], ['Workflows', 'Zapier, Make'], ['Payment', 'Stripe, Quaderno'], ['Course', 'GoHighLevel, Zoom']],
        full: [
          ['Who it is for', "For anyone planning a launch with a fixed date who doesn't want to put the tech together alone."],
          ['Tools', 'Leadpages, WordPress or Wix · ActiveCampaign · Zapier, Make and Google Apps Script · Stripe and Quaderno · GoHighLevel · Zoom'],
          ['Price', 'From €2,000 for one course with one sign-up page and one price. Instalments, several prices, a webinar or a move from another tool are extra.'],
          ['Next', "Don't want to be alone when sales open? Reserve me for a time slot."],
        ],
      },
      check: {
        time: '2 to 3 weeks before',
        sub: 'I test what is already there',
        result: 'I buy your course as a test before your customers do.',
        does: ['Sign up with three test addresses, on a phone and a computer', 'Check where every email lands and where every link leads', 'Buy in test mode, also with an umlaut in the name and with a declined card', 'Check the invoice and the course access', 'Fix one or two small faults right away'],
        gets: 'A report on what to do before the launch, with effort and price, plus a 45-minute call.',
        example: ['Open a sample report', 'In German: a fictional online school, 12 findings'],
        exampleAlt: 'Drawing: a report with three findings, priority high, medium and low, marked as a fictional example',
        exampleDraw: { tag: 'Fictional example', risk: ['high', 'medium', 'low'], found: ['Confirmation in spam', 'No thank-you page', 'No reply template'] },
        button: 'Ask about the rehearsal',
        more: 'About the rehearsal',
        small: 'I credit the amount if you book the fixes or a Launch setup with me before the launch, up to the price of the new order.',
        full: [
          ['Who it is for', 'For anyone whose tech is already in place and who wants to be sure before sales open.'],
          ['Tools', "Test addresses at Gmail, GMX and Outlook, your payment tool's test mode or a voucher for the test purchase, your automations in ActiveCampaign, Zapier or Make."],
          ['Price', 'From €490 for one course and one path from sign-up into the course. With several courses or prices, I tell you the amount first.'],
          ['Next', 'You fix the points yourself from the list, or I do it and test once more.'],
        ],
      },
      quick: {
        time: 'During the launch',
        sub: 'I help when something breaks',
        result: 'First I look for a way to keep sign-ups and purchases going. Then I fix the cause.',
        does: ['Narrow it down: what has stopped, since when, who is affected', 'A temporary solution so things keep moving', 'Fix the cause and test it', 'Catch up: find everyone who got no email or no access', 'A short note on what happened and what I changed'],
        ways: [
          ['Launch day reserved', "During the agreed time slot I'm online and look into it right away. Please reserve two weeks ahead."],
          ['Not reserved', "Call me, {hours}. If I'm free, I help the same day. If not, I tell you straight away."],
        ],
        button: 'Reserve my launch day',
        call: 'Call me:',
        small: 'Something small and not urgent? I do that too. You know the price and the date first.',
        smallLink: 'Ask about a small repair',
        full: [
          ['Who it is for', 'For anyone whose sale, webinar or challenge is running now or starts in the next few days.'],
          ['Tools', 'Wherever your setup lives: ActiveCampaign, Zapier, Make, Leadpages, Stripe, Quaderno, GoHighLevel, Zoom.'],
          ['Next', "After the launch we look at the cause calmly, so it doesn't come back next time."],
        ],
      },
    },
    line: {
      h2: 'Where a launch *can get stuck*',
      line: 'Six places: what can go wrong, what I check and which tools I use.',
      risk: 'What can happen',
      test: 'What I check before',
      tools: 'Tools',
      stops: [
        { icon: 'form', day: 'Weeks before', name: 'Sign-up', risk: 'The sign-up never reaches your list.', test: 'A test sign-up on a phone and a computer', tools: 'Leadpages, WordPress, Wix, ActiveCampaign' },
        { icon: 'mail', day: 'Right after', name: 'Confirmation', risk: 'The email lands in spam.', test: 'Three mailboxes: Gmail, GMX, Outlook', tools: 'ActiveCampaign, domain records (SPF, DKIM, DMARC)' },
        { icon: 'calendar', day: 'Days before', name: 'Webinar or challenge', risk: 'The reminder arrives too late or has the wrong link.', test: 'Every reminder, every time, every link', tools: 'Zoom, ActiveCampaign' },
        { icon: 'card', day: 'Day 1', name: 'Sales open', risk: 'Many people buy at once and a workflow gets stuck.', test: 'Several test purchases, also with a declined card', tools: 'Stripe, Zapier, Make' },
        { icon: 'unlock', day: 'Right after the purchase', name: 'Invoice and course access', risk: 'Paid, but no access.', test: 'Invoice there, access open, also with an umlaut in the name', tools: 'Quaderno, GoHighLevel, Google Apps Script' },
        { icon: 'receipt', day: 'Last day and after', name: 'Sales close and instalments', risk: 'The buy button stays open, or an instalment fails unnoticed.', test: 'Buy button closed, a reminder when an instalment fails', tools: 'Stripe, ActiveCampaign' },
      ],
    },
    local: {
      ticket: { label: 'Example: Pottery class, Saturday 13 March, 10 am, 2 places left', day: '13', month: 'March', course: 'Pottery class', when: 'Saturday, 10 am', left: '2 places left', caption: 'Example: this is how your customers see the class' },
    },
    day: {
      h2: '*Reserve* your launch day',
      line: 'Fast help only works if access is already in place. That is why we prepare the day in advance.',
      steps: [
        ['Send the date', 'Ideally two weeks ahead. I support no more than one launch per week.'],
        ['Set up access', 'You give me my own login and we go through the flow together once.'],
        ['Agree on the time slot', 'For example two hours from the start of sales and the last two hours before sales close.'],
        ['Launch day', "During the slot I'm online and on the phone and look into it right away if something gets stuck."],
        ['Afterwards', 'You get a short note on what happened and what I changed.'],
      ],
      extra: ['Included:', 'an emergency card with ready-made answers to questions like “Where is my access?”.'],
      know: 'Good to know',
      facts: [
        'Time slots are available Monday to Thursday, also in the evening. Friday to Sunday by arrangement.',
        'You know the price of the slot in advance.',
        "I can't promise how long a repair takes. After the first check you know what the cause is and what helps until then.",
        "If a tool itself is down, for example Zoom or Stripe, I can't repair it. Then I look for a workaround with you.",
        'Outside the slot I usually reply on the next working day.',
      ],
      button: 'Reserve my launch day',
    },
  },

  refs: {
    study: {"title":"Case study: online course creator","before":"Before","after":"After"},
    h2: 'Work and *references*',
    case1: {
      domain: 'alexandrafry.ch',
      logoAlt: 'Logo Capture The Audience by Alexandra Fry',
      title: 'Website for an executive coach in Bern',
      text: 'One-pager with Leadpages for an executive coach in Bern: hero section with video (reduced from 15 to 3 MB), client testimonial slider with photos, interactive scenes such as flip cards and a microphone scene, booking via Calendly, cookie notice, SEO basics, legal pages with terms and conditions, domain and handover call.',
      // Iva 16.12.2026: one result line under the name, like Claudia's; `also` holds the other facts of the text above.
      result: 'One-page site in Leadpages: video reduced from 15 to 3 MB, booking via Calendly, basic SEO, legal pages and a handover call.',
      project: 'one-page website with Leadpages',
      also: 'Also: client testimonial slider with photos, interactive scenes such as flip cards and a microphone scene, cookie notice, terms and conditions and domain.',
      tools: ['Leadpages', 'Calendly', 'Animations', 'Domain & DNS', 'SEO', 'Cookie notice', 'Legal pages'],
      honest: 'Completed project.',
      quote: {
        lang: 'de',
        text: 'Sollte ich wieder Unterstützung in Zusammenhang mit einer Website benötigen, werde ich auf jeden Fall wieder mit Iva Tsatskrialashvili arbeiten.',
        translation: 'Should I need support with a website again, I will definitely work with Iva Tsatskrialashvili again.',
        source: 'Alexandra Fry, Managing Director, FRY-CPC GmbH, Bern',
      },
      heroQuote: {
        lang: 'de',
        text: 'Sehr gerne bestätige ich, dass Iva Tsatskrialashvili diese Aufgabe hervorragend erfüllt und die Erwartungen übertroffen hat.',
        translation: 'I am happy to confirm that Iva Tsatskrialashvili completed this task excellently and exceeded expectations.',
        source: 'Alexandra Fry, Managing Director, FRY-CPC GmbH, Bern',
      },
    },
    case2: {
      // Referenz Claudia Witticke (25.11.2026, see de.mjs). Her quotes stay German with a faithful translation.
      domain: 'claudiawitticke.com',
      tag: 'Online sewing courses',
      logoAlt: 'Logo Claudia Witticke',
      title: 'Launch tech for Claudia Witticke\'s online sewing courses',
      text: 'ActiveCampaign and Zapier flows for sign-up, launch, onboarding and payment reminders, landing pages in Leadpages, payments with Stripe, invoices with Quaderno, course access in GoHighLevel, live sessions with Zoom, customer service in GrooveHQ.',
      tools: ['ActiveCampaign', 'Zapier', 'Leadpages', 'Stripe', 'Quaderno', 'Zoom', 'GrooveHQ'],
      shotAlt: 'Home page of claudiawitticke.com, first screen',
      honest: 'Collaboration in 2026.',
      photoAlt: 'Claudia Witticke',
      quote: { lang: 'de', text: 'Er hat verstanden, wie mein Business funktioniert, wen wir ansprechen und worauf es in unserer Kommunikation ankommt. […] Iva hat unsere Landing Pages überarbeitet und optimiert. Die Conversion Rate ist dadurch um 70 bis 80 Prozent gestiegen.', translation: 'He understood how my business works, who we address and what matters in our communication. […] Iva revised and optimised our landing pages. As a result, the conversion rate rose by 70 to 80 per cent.', source: 'Claudia Witticke, online sewing courses, claudiawitticke.com' },
      // Iva 17.12.2026: the home card, the last two sentences of `quote` (see de.mjs).
      homeQuote: { lang: 'de', text: 'Iva hat unsere Landing Pages überarbeitet und optimiert. Die Conversion Rate ist dadurch um 70 bis 80 Prozent gestiegen.', translation: 'Iva revised and optimised our landing pages. As a result, the conversion rate rose by 70 to 80 per cent.', source: 'Claudia Witticke, online sewing courses' },
      project: 'launch tech for online sewing courses',
      heroQuote: { lang: 'de', text: 'Iva ist ein angenehmer und lösungsorientierter Partner. Wer technisches Know-how mit Mitdenken verbinden möchte, ist bei ihm gut aufgehoben.', translation: 'Iva is a pleasant and solution-oriented partner. Anyone who wants technical know-how combined with thinking along is in good hands with him.', source: 'Claudia Witticke, online sewing courses' },
      acQuote: { lang: 'de', text: 'Außerdem hat er Automatisierungen gebaut, die uns im Alltag Arbeit abnehmen und Personalaufwand sparen.', translation: 'He also built automations that take work off our hands day to day and save staff time.', source: 'Claudia Witticke, online sewing courses, claudiawitticke.com' },
      changesTitle: 'What changed',
      changes: [
        'New website: moved from the old site builder to custom code. 112 pages built, 58 checkouts switched to the new domain.',
        '62 pages checked, 84 action items, about 45 of them carried out right away. Since then every page shows a buy button in the first screen on a phone.',
        'Images reduced from 135 MB to 3 MB, the pages load faster.',
        'Now running automatically: course access after payment, voucher codes, delivery addresses, book orders, campaigns on a schedule.',
        'Errors found before customers noticed them: in the sign-up form for the live course and in the voucher automation.',
        'An interactive advent calendar with 24 doors, videos and a voucher code.',
      ],
      longQuote: { lang: 'de', text: 'Nach einer kurzen Einarbeitungszeit hat sich Iva schnell und gründlich in mein Unternehmen eingedacht. Er hat verstanden, wie mein Business funktioniert, wen wir ansprechen und worauf es in unserer Kommunikation ankommt. Aufgaben erledigt er so, wie wir sie besprochen haben, und er hält Termine ein. […] Iva hat unsere Landing Pages überarbeitet und optimiert. […] Außerdem hat er Automatisierungen gebaut, die uns im Alltag Arbeit abnehmen und Personalaufwand sparen.', translation: 'After a short familiarisation period, Iva got into my business quickly and thoroughly. He understood how my business works, who we address and what matters in our communication. He completes tasks the way we discussed them, and he meets deadlines. […] Iva revised and optimised our landing pages. […] He also built automations that take work off our hands day to day and save staff time.', source: 'Claudia Witticke, online sewing courses, claudiawitticke.com' },
      shots: [['claudia-overlock', 'Course page “Overlock rockt!” on claudiawitticke.com, first screen'], ['claudia-advent', 'Advent calendar sign-up page on claudiawitticke.com, first screen']],
    },
    case3: {
      title: 'E-commerce for two German online shops, two and a half years',
      text: 'Relaunch of two online shops, product data and SEO content in CMS and PIM systems, market and competitor analysis, and shop statistics.',
      quote: {
        lang: 'de',
        text: '[…] halten wir Iva Tsatskrialashvili als Dienstleister für Projekte im Bereich Online Marketing und E-Commerce für sehr qualifiziert und möchten ihn ohne jegliche Vorbehalte an potenzielle Auftraggeber weiterempfehlen.',
        translation: '[…] we consider Iva Tsatskrialashvili highly qualified as a service provider for online marketing and e-commerce projects and recommend him to potential clients without any reservations.',
        source: 'Ditoma GmbH, Ludwigsburg',
      },
    },
    quote4: {
      lang: 'en',
      text: 'He was also highly adaptable, quickly learning new tools and processes specific to each project.',
      source: 'Tamar Tsvimitidze, Operations Manager, CMX Solutions (customer support provider)',
    },
  },

  about: {
    h2: 'About *me*',
    photoAlt: 'Iva Tsatskrialashvili',
    // Stage 6: two short paragraphs (shortened from the three before, nothing new).
    paragraphs: [
      "I'm Iva Tsatskrialashvili (he/him) and I live in Graz, Austria. I studied information technology and now study marketing and sales part-time at FH CAMPUS 02. So I understand both: the funnel and the API behind it.",
      'Since 2023 I have worked for clients in Germany, Switzerland and Austria, first for online shops, in 2026 also for the online course creator Claudia Witticke. My business is registered in Austria: proper invoices and one person who is responsible.',
    ],
    tools: 'ActiveCampaign, Zapier, Make, Google Apps Script, Leadpages, WordPress, Wix, Shopware, Stripe, Quaderno, GrooveHQ, Canva, HTML, CSS, JavaScript, Python, SQL',
    path: ['Tbilisi', 'Sales for German-speaking markets since 2020', 'Erasmus+ in 11 countries', 'Graz since 2025'],
    pathLabel: 'My path',
    projects: 'Side projects: AI in customer service, Language Starter and GeoAPP',
  },

  notdo: {"label":"What I don't do:","text":"write ad copy, run ads or take over your customer support. I'm happy to recommend colleagues for that."},

  faq: {
    h2: 'Frequently asked *questions*', // the seven questions of the home page: v10.faq
  },

  contact: {
    h2: "Tell me what's *coming up.*",
    text: 'As a rule I reply within 48 hours (Monday to Friday).',
    free: 'The intro call takes 30 minutes and is free.',
    mail: 'Write an email',
    subject: 'Enquiry%20via%20mrlololi.com',
    booking: 'Book a call',
    phone: { label: 'Phone', hours: 'Monday to Thursday, 2 to 6 pm (Graz time)' },
    linkedin: 'LinkedIn',
    malt: 'Malt profile',
  },

  // Stage 4 (21.10.2026): copy for the new demos and interfaces (CONTENT.md, section «Stage 4»).
  s4: {
    fixDemo: {
      show: 'Show the fix',
      again: 'Watch again',
      signup: { from: 'Form', to: 'CRM', retry: 'Check + retry', count: '{n}/47 arrived', alt: 'Animation: sign-ups fly from the form to the CRM, two get lost. With “Check + retry” all 47 arrive. Simplified example.' },
      spam: { spam: 'Spam', inbox: 'Inbox', badges: ['SPF', 'DKIM', 'DMARC'], alt: 'Animation: a launch email lands in spam. SPF, DKIM and DMARC are the basic requirement for mailboxes to accept your emails. After that I test delivery.' },
      rate: { failed: 'Card payment failed', open: 'Course open', steps: ['Reminder 1', 'Reminder 2', 'Access paused', 'Payment in', 'Access open again'], alt: 'Animation: an instalment fails, the course stays open. Then: reminder 1, reminder 2, access paused, payment in, access open again.' },
    },
    story: {
      screen: 'Example screen: sign-up, automation, inbox and course area',
      panes: ['Form', 'Automation', 'Inbox', 'Course area'],
      nodes: [['Trigger', 'Form'], ['Tag', 'Autumn course'], ['Mail', 'Confirmation'], ['Wait', 'until confirmed'], ['Payment', 'Stripe'], ['Invoice', 'Quaderno'], ['Access', 'Members area']],
      tool: 'Email tool',
      mails: [['Please confirm', 'One click and you are in.'], ['Welcome, {first}!', 'Your access is ready.']],
      phone: 'Inbox',
      course: 'Autumn course',
      locked: 'Locked',
      unlocked: 'Unlocked',
      module: 'Module 1: Welcome',
      progress: '0% done',
      log: 'Log',
    },
    ki: {
      steps: [['Read', 'The email is read.'], ['Spot', 'Request, gaps, mood and deadline get marked.'], ['Draft', 'A draft is written, your team approves it.']],
      legend: { anliegen: 'Request', fehlt: 'Missing', stimmung: 'Mood', dringlichkeit: 'Urgency' },
      legendLabel: 'Highlight legend',
      why: 'Why marked?',
      draftDoes: 'What the draft does with it',
      close: 'Close',
      tag: 'AI draft',
      system: 'What the system would do',
      inbox: 'Inbox (20 examples)',
      counter: '{n} / {total}',
      next: 'Next example →',
      random: 'Random',
      more: '19 more examples',
      mood: 'Mood',
      subject: 'Subject',
      unread: 'unread',
    },
    finder: {
      title: 'Package assistant',
      demo: 'demo, pre-programmed',
      note: 'No real AI, nothing is sent.',
      hello: 'Hi! Three quick questions, then I will show you the package that fits.',
      progress: 'Question {n} of 3',
      typing: 'typing…',
      ask: 'Enquire',
      lines: {
        quick: 'One clearly defined fault in your course or email setup.',
        check: 'I run through the whole purchase before your launch goes live.',
        launch: 'Everything is ready when sales open.',
        website: 'A one-pager, published and handed over.',
        ki: 'Draft replies your team only has to check.',
      },
    },
    support: {
      label: 'Example calculation',
      meter: 'Hours per month',
      switch: 'per month',
      options: [5, 10, 20],
      total: '{h} h = {eur} €',
    },
    process: {
      icons: ['Calendar', 'Quote', 'Building blocks', 'Key'],
    },
    about: {
      line: "Logic, Loop, Live: that's how I work.",
      plates: ['Graz · Austria', 'DE & EN'],
      stories: [
        'School with a focus on German, then an IT degree in Tbilisi.',
        'Sales for German-speaking markets, later deputy team lead; then customer support in German at CMX Solutions.',
        'Training courses and youth exchanges: teams, workshops, organisation.',
        'Marketing & Sales degree at FH CAMPUS 02, my own business.',
      ],
      toolsLabel: 'Tools',
    },
    faq: {
      intro: 'Short answers before we work together.',
      byline: 'Answers from Iva',
      also: 'Also asked:',
      missing: 'Question not here? → Write to me',
      ask: ['Question not here?', 'Write to me.'],
      askLine: 'Write to me, as a rule I reply within 48 hours (Monday to Friday).',
      related: [[3, 7], [2, 6], [6, 1], [8, 11], [3, 9], [7, 0], [10, 2], [2, 0], [3, 11], [4, 5], [6, 4], [8, 0]],
      cats: { label: 'Questions by topic', all: 'All', groups: [['Access and security', [4, 9, 10, 6]], ['Process and pricing', [1, 2, 5, 7, 12]], ['Tech', [0, 3, 8, 11]]] },
    },
    contact: {
      builderLabel: 'Short brief',
      sentence: 'I sell {what} via {via}. The problem is {issue}. Start: {start}.',
      // Stage 6b: «not decided yet» as platform gets its own sentence.
      sentenceOpen: 'I sell {what}. The platform is not decided yet. The problem is {issue}. Start: {start}.',
      viaOpen: 'not decided yet',
      pick: 'please choose',
      viaOnly: 'Platform: {via}.',
      fields: {
        what: ['What', ['an online course', 'a coaching programme', 'a membership', 'a workshop', 'classes on site', 'appointments on site', 'digital products', 'I am asking for a client (agency, OBM)']],
        via: ['Via', ['Leadpages', 'WordPress', 'Wix', 'Digistore24', 'CopeCart', 'ablefy', 'Kajabi', 'Memberspot', 'Skool', 'my own website', 'another tool', 'not decided yet']],
        issue: ['The problem is', ['payments', 'sign-ups', 'emails in spam', 'automations', 'instalments', 'the website', 'the course access after purchase', 'not sure yet']],
        start: ['Start', ['running now', 'in the next 2 weeks', 'in 3 to 6 weeks', 'later', 'not decided yet']],
      },
      // R4 (December release): the new options with their own sentences (EN twins, Entwurf).
      special: [
        ['the course access after purchase', 'The problem is {issue}.', 'The course access after purchase is not working.'],
        ['not sure yet', 'The problem is {issue}.', 'I am not sure yet where the problem is.'],
        ['I am asking for a client (agency, OBM)', 'I sell {what} via {via}.', 'I am asking for a client (agency, OBM). The client sells via {via}.'],
        ['I am asking for a client (agency, OBM)', 'I sell {what}. The platform is not decided yet.', 'I am asking for a client (agency, OBM). The platform is not decided yet.'],
      ],
      preview: 'How your request reaches me',
      to: 'To',
      subjectLabel: 'Subject',
      subject: 'Enquiry via mrlololi.com',
      greeting: 'Hello Iva,',
      closing: 'Best regards',
      open: 'Open email',
      note: 'Your details go only to me, through an automation in the EU. No cookies.',
      form: {
        name: 'Your name',
        email: 'Your email address',
        text: 'What is it about?',
        hintLead: 'So my reply helps right away:',
        hints: ['What do you sell, and when is the launch or class?', 'Which tools do you use?', "What should be ready, or what isn't working?"],
        placeholder: 'e.g. online course, webinar on 18 March, then five days of sales. Leadpages, ActiveCampaign, Stripe. We still send course access by hand.',
        running: 'Your launch is running? Please call as well: {hours}.',
        more: 'More details (optional)',
        info: 'You get two or three suggestions for a call by email: Zoom, phone or in person in Graz. Your enquiry reaches me by email via Make and Gmail, without cookies. More in the {link}.',
        consentLink: 'privacy policy',
        // 24.12.2026: without JavaScript the form is hidden and this line stands in its place.
        nojs: 'The form needs JavaScript. Write to me at {email} or call {phone}.',
        honeypot: 'Please leave empty',
        submit: 'Send request',
        sending: 'Sending…',
        showcase: 'This request runs through an automation like the ones I build for you.',
        paket: 'I am interested in',
        forPaket: 'Your enquiry:',
        paketOpen: 'Not sure yet',
        termin: 'What time suits you best? (optional)',
        terminPlaceholder: 'e.g. mornings, Tue or Thu',
        terminLine: 'Best time',
        gefunden: 'How did you hear about me? (optional)',
        gefundenPick: 'Please choose',
        gefundenOptions: ['Google search', 'AI assistant (ChatGPT, Perplexity, Gemini)', 'LinkedIn', 'Malt', 'Referral', 'Instagram', 'Letter by post', 'Google Maps', 'Other'],
        gefundenLine: 'Heard about me via',
        next: 'In my reply you get two or three suggestions for a call: Zoom, phone or in person in Graz.',
        missingOne: 'Please fill in the marked field.',
        missingMany: 'Please fill in the {n} marked fields.',
        missingCheck: 'Please check the marked field.',
        missingCheckMany: 'Please check the {n} marked fields.',
        errors: {
          name: 'Please enter your name.',
          email: 'Please enter your email address.',
          emailBad: 'Please check the email address, for example name@example.com.',
          text: 'Please write briefly what it is about.',
        },
        done: "Thank you, {name}! You'll get a confirmation by email shortly. As a rule my reply follows within 48 hours (Monday to Friday), with two or three times for a call. After that I send you a quote with price and schedule.",
        failed: "Sorry, that didn't work. Write to me directly at {email}",
      },
      bubble: 'What is it about for you?',
      reply: 'Reply within 48 hours as a rule (Mon-Fri)',
      time: 'Local time in Graz: {time}',
      thanks: "Thank you! Once your email arrives, I reply within 48 hours as a rule (Monday to Friday).",
      fallback: 'Nothing opened? Write to {email}',
      copy: 'Copy',
      copied: 'Copied',
      photoAlt: 'Iva Tsatskrialashvili',
      after: { title: 'What happens next' }, // the steps: v9.contact.after
    },
    projects: {
      hub: { centre: 'Your launch', parts: ['Checkout', 'Email tool', 'Course platform', 'Payment provider'] },
      site: { url: 'your-website.com', blocks: ['Header', 'Hero', 'Booking', 'Legal notice'] },
      chat: { q: 'Hi, where do I find my login?', a: 'Dear Mia, I will resend your access right away. Please also check your spam folder.', tag: 'AI draft' },
    },
    refs: { quotes: 'Testimonials' },
    starter: {
      quick: { title: 'Checkout', broken: 'Broken link', fixed: 'All working', pay: 'Pay' },
      check: ['ActiveCampaign', 'Zapier/Make', 'Payment', 'Landing pages', 'Double opt-in'],
      recommended: 'Before your next launch',
      checkAsk: 'Request a launch rehearsal',
      // Stage P (02.12.2026).
      checkCredit: 'I credit the amount of the rehearsal if you book the fixes or a launch setup with me before the launch, up to the price of the new order.',
      creditShort: 'I credit the amount if you book the fixes or a launch setup with me before the launch, up to the price of the new order.',
      checkReport: 'Open a sample report (in German)',
    },
  },

  // Identity 21.10.2026: mrlololi = Lo-Lo-Li. The first two letters of each word take the colour of its ball.
  // Stage 6 (29.10.2026, «Klarer und kürzer»): one message per block. Copy for the new home blocks,
  // the KI demo on its service page and the 404. Shortened from the texts above, nothing new.
  s6: {
    replay: 'Watch again',
    // Stage 6e (29.10.2026): what comes back.
    e: {
      open: 'Try the flow yourself',
      close: 'Close',
      again: 'Start over',
      slow: 'Slow motion. In reality this takes only seconds after the payment.',
      short: ['Sign-up', 'Automation', 'In'],
    },
    // Stage 6c (29.10.2026): every looping demo has one pause button; its name says which demo.
    c: {
      pause: 'Pause',
      play: 'Play',
      step: 'Next step',
      names: { more: 'Pictures in “More services”', runlog: 'Flow demo', about: 'Row in “About”', hero: 'Flow at the top', problems: 'Examples for the problems', card: 'Example', prices: 'Package pictures', process: 'How we work', tools: 'Tool row', ki: 'AI example', notFound: 'Picture of the line' },
      faqTyping: 'Logik is typing',
    },
    r: {
      tabsLabel: 'View',
      tabs: ['Overview', 'Step by step'],
      describe: 'Try the flow yourself',
      // R3 / v8 Phase 3: unified sample report link label.
      toolLink: 'What happens when a step is missing? Try it yourself (in German)',
      kaufLink: 'See one purchase step by step (in German)',
      reportLink: 'See a sample report (in German)',
      title: 'One purchase, step by step',
      nameLabel: 'First name',
      name: 'Anna',
      start: 'Sign up',
      note: 'Just a demo, nothing is sent.',
      steps: [
        ['Order form', '{name} orders the autumn course.'],
        ['Payment (Stripe)', 'The payment comes in.'],
        ['Invoice (Quaderno)', 'The invoice is created and sent.'],
        ['Tag', 'Tag “Customer autumn course” is added.'],
        ['Access: members area', 'The course is unlocked.'],
        ['Welcome email', '“Welcome, {name}!” arrives.'],
      ],
      logTitle: 'Log',
      log: ['Order received', 'Payment received (Stripe)', 'Invoice created (Quaderno)', 'Tag “Customer autumn course” added', 'Access in the members area granted', 'Welcome email arrived'],
      stepOf: 'Step {n} of {total}',
      back: 'Back',
      next: 'Next',
      again: 'Play again',
    },
    // Stage 6b (29.10.2026): corrections after the review.
    b: {
      before: { signup: '45/47', spam: 'Spam', rate: 'Instalment 2 failed' },
      cta: 'Request a free call',
      simplified: 'Simplified example',
      ctaLine: 'Questions about your flow?',
      chapterLabel: 'Play video from {time}: {name}',
      scenes: [
        'Picture: a sign-up form for the autumn course, Anna enters her name and email and clicks “Sign up now”.',
        'Picture: many dots fly from the form to ActiveCampaign, a few get stuck at a block, Logic looks worried.',
        'Picture: the dots line up in a queue, the counter rises to “300 of 300”, Loop holds the wrench.',
        'Picture: SPF, DKIM and DMARC get ticked one by one, the email moves from spam to the inbox.',
        'Picture: “Instalment 2 failed”, then reminder, pause and unlock, the padlock on the course opens again.',
        'Picture: the door to the course lights up, “Course open”, a phone beside it, Live smiles.',
        'Picture: the mrlololi logo with “Logik, Lösung, Live.” and the three mascots.',
      ],
      notDo: "What I don't do: ad copy, ads and ongoing customer support. I'm happy to recommend colleagues for that.",
      ask: 'Enquire',
      example: 'See the example',
      refs: {
        tools: ['ActiveCampaign', 'Zapier', 'Leadpages', 'Quaderno', 'Zoom'],
        video: 'See the flow in four steps',
        honest: 'Collaboration in 2026.',
      },
      projects: { also: 'Also:', and: 'and' },
      copyMail: 'Copy address',
      repaired: 'Repaired. This way:',
    },
    fixDemo: { paid: 'Instalment 2 paid', inboxOk: 'arrived' },
    wires: {
      before: 'Before: tangled connections, faults only show up during launch.',
      after: 'After: one clean line from the form to the course.',
      btnTidy: 'Tidy up',
      btnBefore: 'Show before',
      nodes: ['Form', 'ActiveCampaign', 'Course'],
    },
    // v8 Phase 2/3 EN parity: same silent 50 s video (German captions in the picture, full English transcript below).
    video: {
      h2: 'The path of a *sign-up*',
      text: 'What happens between sign-up and course access, in 50 seconds without sound (German text in the video, English transcript below).',
      play: 'Watch 50 seconds',
      label: 'Video: The path of a sign-up, 50 seconds, no sound, German text in the picture, English transcript below',
      chaptersLabel: 'Video chapters',
      chaptersTitle: 'Chapters',
      chapters: [['Sign-up', 0.1], ['Queue', 4.1], ['Email arrives', 18.1], ['Instalment', 26.1], ['Access', 34.1]],
      transcript: 'Video transcript (English)',
      lines: [
        'One sign-up. What happens next decides your launch.',
        'During a launch many people sign up at once. Some get lost.',
        'Queue with automatic retries: 300 of 300.',
        'SPF, DKIM, DMARC: the email arrives.',
        'Instalment failed? Reminder, pause, unlock. Automatically.',
        'Anna is in. Without manual work.',
        'Built, tested, maintained. mrlololi.com',
      ],
      name: 'The path of a sign-up',
      description: 'What happens between sign-up and course access: queue with retries, SPF, DKIM and DMARC, failed-instalment reminders and automatic access. 50 seconds, no sound.',
    },
    strip: {
      h2: 'The path of a *sign-up*',
      text: 'What happens between sign-up and course access, in four steps.',
    },
    pricing: {
      // Stage 6f: English only.
      audience: 'Selling to German-speaking customers? I set up double opt-in, German-language emails and your legal pages (with your texts).',
      b2b: 'My services are for businesses and the self-employed.',
      chooser: 'Which package fits?',
      wf16: {
        prefix: 'I need help with',
        label: 'What do you need help with?',
        match: 'Matching package:',
        go: 'Enquire',
        options: [
          ['check', 'my next launch'],
          ['quick', 'a broken connection'],
          ['launch', 'a complete new setup'],
        ],
      },
      moreHint: 'One-pager, AI, Support',
      cards: {
        klein: { line: 'One clearly defined fault in your email settings: fixed, tested and written down.', bullets: [] },
        check: { line: 'I run through the whole purchase before you go live.', bullets: ['Complete test purchase in test mode, all the way into the course.', 'I fix one or two small items right away. Otherwise I change nothing without your approval.', 'List with priorities, effort and prices, 45-minute review call.'] },
      },
      ongoing: 'Ongoing support for existing clients on request.',
      flow: ['Form', 'Payment', 'Access', 'Emails'],
      scanner: { label: 'Example', nodes: ['Form', 'SPF & email', 'Course access'], bad: 'Check', ok: 'checked' },
      thread: { trigger: 'Payment: 3 instalments chosen', action: 'Reminder flow active', sent: 'Sent' },
      rows: {
        website: 'A one-pager, published and handed over.',
        ki: 'Draft replies your team only has to check.',
        support: 'Ongoing support for existing clients on request.',
      },
    },
    cta: { text: "Not sure what fits? Let's talk briefly.", button: 'Request a free call' },
    refs: {
      labels: { course: 'Online courses', site: 'Website', shop: 'E-commerce', earlier: 'Earlier work' },
      earlier: 'Customer support in German at CMX Solutions',
      note: 'Quotes from written references, originals on request.',
      moreProjects: 'More projects',
      ditomaLogoAlt: 'Ditoma GmbH logo',
    },
    projects: {
      shows: 'What it shows:',
      play: 'Playground and learning projects',
      all: 'More projects', // R3
      // Shortened from the «What it shows» lines on mrlololi.com/Webprojekte/.
      items: [
        { key: 'ki', name: 'AI in customer service (in German)', path: 'ki-kundenservice/', shows: 'AI drafts for customer emails. A person approves, nothing is sent automatically.' },
        { key: 'langstarter', name: 'Language Starter', path: 'language-starter/', shows: '66 first phrases in 42 languages, with group mode, poster and projector.', home: false },
        { key: 'geoapp', name: 'GeoAPP', path: 'geoapp/?lang=en', shows: 'A small app for learning Georgian numbers, answering by choice or by typing.', home: false },
      ],
    },
    contact: { fallback: 'Nothing opens? Write to {email}', copy: 'Copy text', copied: 'Text copied', manual: 'Your text to copy' },
    ki: {
      top: 'First the customer email, then the draft. Your team checks and approves.',
      steps: ['Read', 'Spot', 'Draft'],
      stepsLabel: 'Steps of the demo',
      mail: 'Customer email',
      draft: 'Draft',
      other: 'Another example',
      tone: 'Tone',
      approve: 'Approve',
      approved: 'Approved',
      background: 'What happens in the background',
      all: 'All 20 examples (in German)',
      calc: { hand: 'By hand', draft: 'With drafts', unit: 'h per month', saving: 'Saving: {h} h / €{eur} per month' },
    },
    notFound: {
      h1: 'The line is broken here.',
      lead: 'This page does not exist (anymore). No problem, this way:',
      home: 'Home',
      process: 'How it works',
      contact: 'Contact',
      label: 'Go to',
      nodes: ['Your page', 'Goal'],
    },
  },

  brand: {
    tagline: 'Logic, Loop, Live.',
    mascotNames: ['Logic', 'Loop', 'Live'],
    // Accessible name of a mascot button in the hero ({name}: Logic, Loop, Live).
    mascotJump: '{name} jumps',
    pokeOne: '{name} waves',
    pokeMany: '{names} wave',
    and: 'and',
    // R7 (25.11.2026): mascots stay silent; speech lines kept archived under _altLines (nothing deleted).
    _altLines: {
      logik: ['Think first, then build.', 'Let me check that.', 'Every sign-up counts.', 'Sounds logical, right?'],
      loesung: ['We can fix that.', 'Bolt tight, it runs.', 'One more test, please.', 'Sorted!'],
      live: ['Hello!', 'Course open!', 'All running.', 'Nice to see you.'],
      // Stage 7a: lines of a group (data-say), at most five words, nothing promised.
      footer: ['Thanks for stopping by!', 'See you soon!', 'Questions? Just write.'],
      legal: ['Who works here.', 'The key facts at once.'],
      privacy: ['No cookies.', 'Read it at your pace.'],
    },
  },

  // Stage 5 (28.10.2026): one page per service, the English twins of the German pages (de.mjs).
  services: {
    ui: {
      home: 'Home',
      services: 'Services',
      crumbs: 'You are here',
      summaryTitle: 'At a glance',
      problem: 'The problem',
      does: 'What I do',
      steps: 'How it works',
      // R2 / Stage P / v8 Phase 2: the door to the launch rehearsal.
      door: {
        small: ['One clear problem? You know the price first.', 'Ask about a small repair'],
        several: 'Stuck in several places? Launch rehearsal, from €490.',
        hurry: ['Your launch is running?', 'Go to Quick fix'],
        report: 'Open a sample report (in German)',
        example: 'See the example',
      },
      example: 'Example',
      faq: 'Frequently asked questions',
      related: 'Also a good fit',
      more: 'More about',
      kiDemo: 'See the AI demo on the home page',
      kiDemoText: 'On the home page a demo shows how an angry customer email becomes a finished draft.',
      kiPortfolio: 'Full demo in the portfolio',
      spamAlt: 'A launch email lands in spam. SPF, DKIM and DMARC are the basic requirement for mailboxes to accept your emails. After that I test delivery.',
      notFound: 'Services',
    },
    byPackage: { quick: 'launch', klein: 'spam', check: 'launch', launch: 'launch', website: 'website', kurse: 'kurse', ki: 'ki', support: 'activecampaign' },
    pages: [
      {
        key: 'launch',
        path: '/en/course-launch-tech/',
        short: 'Launch tech',
        h1: 'Launch tech for online courses',
        h1Accent: 'Launch tech for *online courses*',
        description: 'Tech for your course launch: set up, test-bought and on hand on launch day. ActiveCampaign, Zapier, Stripe, Zoom. From €490.',
        promise: 'I connect forms, ActiveCampaign, Zapier, checkout and your members area and test the whole path before sales open.',
        packages: ['launch', 'check', 'quick'],
        summaryNote: 'Which way fits depends on how much time is left.',
        problem: ['A sign-up never reaches your list.', 'Someone pays and gets no access.', 'An instalment fails and the course stays open anyway.', 'And you only find out when the launch is over.'],
        explain: {
          title: 'Good to know about Launch setup',
          place: 'does',
          parts: [
            ['Included', 'Tests with test addresses all the way into the course, written instructions and handover.'],
            ['Not included', 'Copy for emails and sales pages, ads, course content and videos, legal texts, the costs of your tools.'],
            ['Timing', 'Ideally get in touch 4 to 6 weeks before the launch, at least 3 weeks.'],
            ['Payment', '50% when you place the order, 50% after handover. Invoice by email, payable within 14 days.'],
          ],
        },
        steps: [
          ['Free intro call, 30 minutes.', 'You tell me what you are planning for your launch. I tell you honestly whether I can help.'],
          ['Quote with a schedule.', 'What I do, what it costs and what I need from you by when. Only then do you decide.'],
          ['Build and test.', 'I work in your accounts and test with test addresses before real sign-ups go through.'],
          ['Handover.', 'Written instructions, and a short video on request, so your team can maintain everything.'],
        ],
        example: 'case2',
        faqGroups: [[1, [0, 2, 4]], [0, [5, 3]], [2, [1]]],
        faq: [
          ['What does a launch setup cost?', 'From €2,000 for one course with one sign-up page and one price. Instalments, several prices or a webinar are extra. You get the exact price in writing after the free intro call.'],
          ['Do I need specific tools?', 'No. I work with what you already have and only suggest a switch when it pays off.'],
          ['How soon can you start?', 'Tell me your launch date. I will tell you honestly whether it can be done.'],
          ['Is there a data processing agreement?', 'Yes. Before the project starts we sign a data processing agreement under Art. 28 GDPR (the WKO template), including the sub-processors.'],
          ['And if you are unavailable?', 'Everything I set up is documented in your account from the first day. Someone else can carry on with it too.'],
          ['Do you need my passwords?', 'No. I get my own access where a tool offers that. Otherwise we work together via screen sharing. When the project ends, you remove my access and I delete the copies of your data that I hold.'],
        ],
        related: ['activecampaign', 'spam'],
      },
      {
        key: 'spam',
        door: 'checkonly',
        path: '/en/emails-going-to-spam/',
        short: 'Emails in spam',
        h1: 'Emails going to spam? Set up SPF, DKIM and DMARC',
        h1Accent: 'Emails going to *spam?* Set up SPF, DKIM and DMARC',
        description: 'Launch emails landing in spam? I set up SPF, DKIM and DMARC correctly and test delivery. You know the price before I start.',
        promise: 'I set up SPF, DKIM and DMARC correctly and test delivery.',
        packages: ['klein'],
        problem: ['Launch emails land in spam.', 'At a launch, this failure costs sign-ups, revenue and a lot of stress.'],
        // Iva 29.10.2026 (German original in de.mjs).
        explain: { title: 'In short', text: 'SPF sets which servers may send email on behalf of your domain. DKIM signs every email, so the recipient can see it was not changed on the way. DMARC tells the recipient what to do with emails that fail the check, and sends you reports. Since 2024 Gmail and Yahoo require all three records from senders of large volumes of email, and since 2025 Microsoft does too for Outlook and Hotmail.' },
        does: ['Set up SPF, DKIM and DMARC correctly', 'Test delivery with several test addresses'],
        steps: [
          ['Free intro call, 30 minutes.', 'You tell me which emails land in spam. I tell you honestly whether I can help.'],
          ['Quote.', 'You learn the price and the date before I start.'],
          ['Build.', 'I set the records in your accounts, document every step and test delivery.'],
          ['Handover.', 'Written instructions, so your team knows what is set up.'],
        ],
        example: 'spam',
        exampleText: 'Invented example from the sample report: the confirmation email landed in spam at GMX and in the inbox at Gmail. Cause: two SPF records and no DMARC.',
        need: ['What I need from you:', 'access to your domain provider and the sender address.'],
        faq: [
          ['How soon can you start?', 'Tell me when it needs to be ready. You get the date before you agree.'],
          ['What if it is more than one fault?', 'Then we talk briefly, and you learn the price before I continue.'],
          ['Do you need my passwords?', 'No. I get my own access where a tool offers that. Otherwise we work together via screen sharing. When the project ends, you remove my access and I delete the copies of your data that I hold.'],
          ['Do I need to know about tech?', 'No. You tell me what should happen, I take care of the rest and explain everything in plain words.'],
        ],
        formText: 'Which emails land in spam?',
        formHints: ['Whose spam folder, for example GMX or Gmail?', 'What do you send with, for example ActiveCampaign?', 'Where is your domain registered?'],
        formExample: 'e.g. the confirmation after a course sign-up lands in spam at GMX. We send with ActiveCampaign, the domain is with World4You.',
        related: ['activecampaign', 'launch'],
      },
      {
        key: 'activecampaign',
        door: 'quickcheck',
        path: '/en/activecampaign-setup/',
        short: 'ActiveCampaign setup',
        h1: 'ActiveCampaign setup and support',
        h1Accent: 'ActiveCampaign *setup* and support',
        description: 'ActiveCampaign setup and support: launch rehearsal from €490, then ongoing support for existing clients on request. From Graz, remotely.',
        promise: 'I check your ActiveCampaign account, set up flows and support you afterwards on request, remotely for clients in Austria, Germany and Switzerland.',
        // Iva 14.12: back to the text of main (no «reliable automations»).
        summaryNote: 'I run through the whole purchase before your launch goes live: ActiveCampaign, Zapier or Make, payments, landing pages, double opt-in and consent.',
        packages: ['check', 'support'],
        problem: ['Sign-ups get lost between the form and ActiveCampaign, and nobody knows exactly where.', 'You only notice when a customer writes to you.'],
        does: ['I run through the whole purchase before your launch goes live: ActiveCampaign, Zapier or Make, payments, landing pages, double opt-in and consent', 'Flows that check every sign-up and resend it automatically on errors, even when many come in at once', 'Care for your automations, small adjustments and troubleshooting after the project on request'],
        steps: [
          ['Free intro call, 30 minutes.', 'You tell me what is not working in ActiveCampaign. I tell you honestly whether I can help.'],
          ['Launch rehearsal or quote.', 'You get a clear review with the most important next steps.'],
          ['Build.', 'I work in your accounts, document every step and test with test contacts.'],
          ['Support.', 'After the project I support you on request with maintenance and adjustments.'],
        ],
        example: 'case2',
        faqGroups: [[1, [0, 1, 3]], [2, [2, 4]], [0, [5]]],
        faq: [
          ['What do I get from the launch rehearsal?', 'You get a list with priorities, effort and prices and a 45-minute review call. I fix one or two small items right away. Otherwise I change nothing without your approval. I credit the amount if you book the fixes or a launch setup with me before the launch, up to the price of the new order.'],
          ['How does ongoing support work?', 'For existing clients I offer ongoing maintenance and adjustments on request. You always know the price beforehand.'],
          ["My setup already exists, but it's messy. Do you clean up too?", 'Yes. I check tags, automations and Zaps, clean them up and document what happens where. The best start is the launch rehearsal.'],
          ['Do you work remotely?', 'Yes. I work remotely for clients in Austria, Germany and Switzerland. In Graz I am happy to meet in person.'],
          ['Do I need specific tools?', 'No. I work with what you already have and only suggest a switch when it pays off.'],
          ['Do you need my passwords?', 'No. I get my own access where a tool offers that. Otherwise we work together via screen sharing. When the project ends, you remove my access and I delete the copies of your data that I hold.'],
        ],
        related: ['launch', 'spam'],
      },
      {
        key: 'ki',
        door: 'example',
        path: '/en/ai-reply-drafts/',
        short: 'AI reply drafts',
        h1: 'AI reply drafts for your customer service',
        h1Accent: 'AI reply drafts for your *customer service*',
        description: 'AI reply drafts for customer service: knowledge base from your FAQ, drafts in GrooveHQ, Gmail or Help Scout. Price after a short call.',
        promise: 'Draft replies for recurring questions that your team only reviews and sends itself.',
        promise2: "I work with AI a lot and know it well. So I also know where it goes wrong: complaints, refunds and anything that isn't in your documents are flagged so that a person replies.",
        packages: ['ki'],
        problem: ['Your inbox is overflowing.', 'Many requests are standard questions, and every reply written by hand costs your team time.'],
        does: ['A knowledge base from your FAQ and course rules', 'A flow in Make or Zapier', 'Draft replies with topic and urgency in GrooveHQ, Gmail or Help Scout', 'A test with 50 sample emails from your inbox, anonymised', 'Handover'],
        doesText: ['Only drafts are created: your team reviews and sends every reply itself.'],
        steps: [
          ['Free intro call, 30 minutes.', 'You tell me which questions keep coming up. I tell you honestly whether I can help.'],
          ['Quote.', 'You know the exact price before work begins.'],
          ['Build.', 'I build the knowledge base and the flow and test with 50 anonymised sample emails.'],
          ['Handover.', 'Written instructions, and a short video on request, so your team can maintain everything.'],
        ],
        example: 'ki',
        faq: [
          ['Does the AI send replies on its own?', 'No. The system creates drafts only; your team reviews and sends every email itself.'],
          ['What about data protection?', 'We settle data protection before the start, with an AI provider that processes data in the EU where possible.'],
          ['What does ongoing maintenance cost?', 'I offer ongoing maintenance and adjustments for existing clients on request. You pay API costs directly.'],
          ['Do you also do customer support?', 'No. I build the tech that takes load off your support, for example draft replies for recurring questions.'],
        ],
        formText: 'Which questions would you like drafts for?',
        formHints: ['Roughly how many emails a week?', 'What do you answer them with today, for example Gmail or GrooveHQ?', 'Do you already have an FAQ or course rules?'],
        formExample: 'e.g. about 80 emails a week, mostly about access, invoices and dates. We reply in Gmail, the course rules are on the website.',
        related: ['activecampaign', 'launch'],
      },
      {
        key: 'kurse',
        door: 'example',
        path: '/en/course-booking/',
        short: 'Online booking for classes',
        title: 'Online booking for your classes | mrlololi',
        h1: 'Online booking for your classes: choose a place, pay, done',
        h1Accent: 'Online booking for your classes: choose a place, pay, *done*',
        description: 'People book their own place in your class, pay and get a confirmation right away. I add it to your current website. From €990. Based in Graz, Austria.',
        promise: 'People book their own place, even at eleven at night. In the morning you open the list and see who is coming.',
        packages: ['kurse'],
        exampleTitle: 'Book once *yourself*',
        exampleText: 'First on your customer\'s phone, then you see what arrives on your side.',
        contactH2: 'Tell me about your *courses.*',
        problem: ['Today someone writes an email and asks whether a place is free.', 'You answer in the evening, send your bank details, wait for the money and tick off the payment by hand. For every single place.'],
        does: ['Up to five different classes, with dates and free places', 'Payment or deposit to your own account', 'Confirmation right away and a reminder before the course', 'Built into your current website. If that is not possible, a button leads to the booking page', 'Test bookings on phone and computer before you start', 'Written instructions, so you add new dates yourself'],
        need: ['What I need from you:', 'your courses with prices and dates, your cancellation rules and access to the website.'],
        steps: [
          ['Free intro call, 30 minutes.', 'You show me how registrations work today. In Graz I am happy to come by.'],
          ['Quote.', 'From €990 for what is on the list. You know the exact price before I start.'],
          ['Setup and test.', 'I book as a customer myself, pay, cancel and check every email.'],
          ['Handover.', 'We go through everything together once, and you get the instructions in writing.'],
        ],
        example: 'kurse',
        faq: [
          ['Do I need a new website for this?', 'No. The booking goes into your current site. If you do not have one yet, the small website with booking fits.'],
          ['What are the running costs?', 'Some booking tools charge a monthly fee, the payment provider a fee per payment. You pay both directly there. You get the amounts before you agree.'],
          ['I already have a booking tool.', 'Then I look at it in the intro call and tell you honestly whether you should keep it.'],
          ['Where does the money go?', 'To your account. The payment runs through your own contract, for example with Stripe. I never touch the money.'],
          ['Can people still call me?', 'Of course. You add callers to the list yourself. Then the number of free places stays right.'],
          ['What about vouchers and ten-class cards?', 'They are extra. Tell me in the intro call what you need, and the price will be in the quote.'],
          ['And the legal texts?', 'Terms, cancellation rules and the privacy text come from you, I put them in place. The order button says “Zahlungspflichtig buchen” (book with obligation to pay). Whether you also need the button “Vertrag widerrufen” (withdraw from the contract) is a question for the WKO or your lawyer.'],
          ['What if something breaks later?', 'Write to me. A fault in what I set up is fixed at no extra cost. How long that applies is in your quote. If you changed something yourself or the provider changed its tool, I tell you the price first. The same goes for new wishes.'],
        ],
        formText: 'Which classes do you run?',
        formHints: ['How many classes and dates?', 'How do people sign up today?', 'What is your website built with?'],
        formExample: 'e.g. pottery classes, four dates a month with eight places each. Sign-up by email, website with Wix.',
        related: ['website', 'launch'],
      },
      {
        key: 'website',
        door: 'example',
        path: '/en/one-page-website/',
        short: 'Small website with booking',
        moreLabel: 'More about the small website',
        testLink: 'How I test this website (in German)',
        title: 'Small website with booking for local businesses | mrlololi',
        h1: 'Your small website with a booking button',
        h1Accent: 'Your small website with a *booking button*',
        description: 'One page with your offer, your pictures, your prices and a booking button, ready for phones and on your domain. From €990. Based in Graz, Austria.',
        promise: 'One page with your offer, your pictures, your prices and a booking button. Ready for phones and on your domain.',
        packages: ['website'],
        problem: ['People who look for you online do not find you, or the page does not fit on a phone.', 'And whoever wants to book has to call or write an email.'],
        does: ['One page with up to five sections, for phone and computer', 'One booking button that leads to your calendar', 'Your texts and pictures, shortened and arranged by me', 'Legal notice, privacy page and cookie notice in place', 'Your own domain, with a title and description for Google', 'One round of changes and a handover call'],
        need: ['What I need from you:', 'five to ten good photos, your prices and half an hour for questions.'],
        steps: [
          ['Free intro call, 30 minutes.', 'You tell me what your page should do. I tell you honestly whether I can help.'],
          ['Quote.', 'From €990 for what is on the list. You know the exact price before I start.'],
          ['Draft and changes.', 'You see the page before it goes online and tell me what should be different.'],
          ['Handover.', 'The page goes online on your domain, and I show you how to change prices and texts yourself.'],
        ],
        example: 'case1',
        faq: [
          ['What do you build the page with?', 'Leadpages, Wix, WordPress or custom HTML. I take what you already have or can handle yourself later.'],
          ['What does the page cost per month?', 'You pay the domain and the website builder directly. I tell you the amount before you agree.'],
          ['Are the legal notice and privacy policy included?', 'I set up both pages and link them, the texts come from you. If you do not have them yet, I show you where to get them, for example from the WKO (Austria) or IT-Recht Kanzlei (Germany).'],
          ['Can people pay there as well?', 'The booking button is included. Payment, free places and reminders belong to online booking for classes. If you need both, you get the price in the intro call.'],
          ['How many changes are included?', 'One round: you collect everything that should be different, and I do it in one go.'],
          ['What if something breaks later?', 'Write to me. A fault in what I set up is fixed at no extra cost. How long that applies is in your quote. If you changed something yourself or the provider changed its tool, I tell you the price first. The same goes for new wishes.'],
        ],
        contactH2: 'Tell me about your *business.*',
        formText: 'What do you do, and what should the page do?',
        formHints: ['Do you already have a page or a domain?', 'What should people be able to book?', 'Do you have photos?'],
        formExample: 'e.g. yoga studio, no website yet, domain exists. Trial classes should be bookable online. Photos exist.',
        related: ['kurse', 'launch'],
      },
    ],
  },

  footer: {
    copyright: '© Iva Tsatskrialashvili · Graz, Austria',
    legal: 'Legal notice',
    privacy: 'Privacy',
  },

  notFound: {
    h1: "This page doesn't exist.",
    text: 'The home page might help.',
    link: 'Go to the home page',
  },

  legalPage: {
    h1: 'Legal notice (Impressum)',
    address: ['Iva Tsatskrialashvili', 'Herbersteinstraße 4/4181', '8020 Graz, Austria'],
    owner: 'Owner: Iva Tsatskrialashvili (he/him)', // Iva 25.12.2026, as on the German page
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    facts: [
      ['Business', 'advertising agency (non-regulated trade, freies Gewerbe)'],
      ['GISA number (Austrian trade register)', '40197975'],
      ['Trade authority', 'Magistrat der Stadt Graz'],
      ['Member of', 'Styrian Economic Chamber (Wirtschaftskammer Steiermark)'],
      ['Applicable law', 'Austrian Trade Act (Gewerbeordnung), www.ris.bka.gv.at'],
      ['VAT ID', '{uid}'],
      ['VAT', 'small business exemption, § 6 (1) Z 27 UStG. For businesses with a valid VAT ID in another EU member state, the reverse charge applies.'],
    ],
    disclosureTitle: 'Disclosure under § 25 Austrian Media Act',
    disclosure: [
      ['Media owner', 'Iva Tsatskrialashvili, Herbersteinstraße 4/4181, 8020 Graz, Austria'],
      ['Business', 'advertising agency (email marketing, online course tech, marketing automation)'],
      ['Basic editorial line', 'Information about the services of mrlololi and articles on email marketing, online course tech and marketing automation.'],
    ],
    linksTitle: 'Liability for links',
    links: 'The operators of linked external websites are solely responsible for their content.',
  },

  thanksPage: {
    path: '/en/thanks/',
    title: 'Thank you for your request | mrlololi',
    description: 'Your request has arrived.',
    h1: 'Thank you for your request!',
    text: "You'll get a confirmation by email shortly. As a rule my reply follows within 48 hours (Monday to Friday), with two or three times for a call. After that I send you a quote with price and schedule.",
    back: 'Back to the home page',
  },

  privacyPage: {
    h1: 'Privacy policy',
    sections: [
      { key: 'controller', title: 'Controller', text: 'Iva Tsatskrialashvili, Herbersteinstraße 4/4181, 8020 Graz, Austria, {email}' },
      {
        key: 'hosting',
        title: 'Hosting',
        text: 'This website is hosted on GitHub Pages (GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). When you visit it, GitHub processes technically necessary data such as your IP address, date and time, the page requested and browser information in order to deliver the page and keep it secure. The legal basis is my legitimate interest in secure and reliable operation (Art. 6(1)(f) GDPR). Data may be transferred to the USA in the process.',
        dpf: 'GitHub is certified under the EU-US Data Privacy Framework; the transfer to the USA relies on it (Art. 45 GDPR).',
      },
      { key: 'cookies', title: 'No cookies', text: "This website sets no cookies. Fonts, scripts and videos come from the website's own server. Only if you click “Pause motion” does your browser remember this setting, so that it still applies on the next page (localStorage). If you pause a single example, that applies until you close the tab (sessionStorage). This information stays on your device. You can delete it in your browser at any time." },
      // v10.4 (Iva 25.12.2026): the visit counter, translation of the German text.
      {
        key: 'besuche',
        title: 'Counting visits',
        parts: [
          ['', 'To know which pages are read, I count visits with my own counter. It records which pages are opened, when, for how long and how far they are read, which website you come from, phone or computer, the browser language, the country and, within Austria, the federal state (in Graz the city), which buttons are clicked and which fields of the contact form are filled in. The counter does not see what you write there.'],
          ['', 'To treat several pages as one visit, the counter turns the IP address, the browser identifier and a random value that changes every day into a check value (hash). I do not store the IP address or the browser identifier. The check value and the random value are deleted the following night. Nothing is stored on your device.'],
          ['', 'The counter runs at Cloudflare (Cloudflare, Inc., USA), which acts as my processor (EU-US Data Privacy Framework, Art. 45 GDPR). The legal basis is my legitimate interest in improving the website (Art. 6(1)(f) GDPR). I delete the individual entries after 120 days; after that only totals per day remain. If “Global Privacy Control” or “Do Not Track” is switched on in your browser, you are not counted. This is also a way to object, or you can write to me.'],
        ],
      },
      { key: 'email', title: 'Contact by email', text: 'If you write to me, I process your details in order to answer your enquiry (Art. 6(1)(b) GDPR, for general enquiries Art. 6(1)(f) GDPR). Emails to hello@mrlololi.com are forwarded via Cloudflare Email Routing (Cloudflare, Inc., USA) to my mailbox at Google (Gmail). The transfer to the USA relies on the EU-US Data Privacy Framework (Art. 45 GDPR). I delete enquiries that do not lead to an assignment after 12 months at the latest. If an assignment follows, I keep business-relevant correspondence until the statutory retention period ends (usually 7 years, § 132 BAO). I send emails from hello@mrlololi.com through SMTP2GO (Sand Dune Mail Ltd, 96-106 Manchester Street, Christchurch 8011, New Zealand), which acts as my processor. My account runs in the EU data centre (Amsterdam). New Zealand is covered by an adequacy decision of the European Commission (Art. 45 GDPR). SMTP2GO deletes the email data after 35 days.' },
      // Contact form 30.10.2026 (translation of the German text).
      { key: 'form', title: 'Contact form', text: 'When you send the contact form, I process your name, your email address, your description of what it is about, the phrases you optionally selected, your optional preferred time, your optional answer on how you heard about me, where applicable the code from a link (for example the QR code in a letter), the chosen package, the page you write from, its language, the time of sending and, as protection against spam, how long it took to fill in the form. I need your name, email address and description to reply to you. Everything else is optional. The purpose is to answer your request and, where applicable, to take pre-contractual steps (Art. 6(1)(b) GDPR). The request is processed via Make, a service of Celonis (Celonis Inc., New York, USA, and its subsidiaries), which acts as my processor. The scenario runs in Make\'s EU region. Where data is transferred to the USA, this relies on the EU-US Data Privacy Framework (Art. 45 GDPR); Celonis Inc. is certified under it. From Make, the request is sent to me by email via Google Gmail, and you receive an automatic confirmation (see {emailSection}). Make keeps execution logs only for a limited time. Storage is the same as under {emailSection}: I delete enquiries that do not lead to an assignment after 12 months at the latest. You do not have to use the form: you can always write to me directly at {email}.' },
      // v10.1 (23.12.2026): translation of the German text.
      { key: 'talk', title: 'Phone and video calls', text: 'If you call me, I see your number and note what it is about (Art. 6(1)(b) GDPR, for general enquiries Art. 6(1)(f) GDPR). The same periods apply as for emails. If you wish, we talk via Zoom (Zoom Communications, Inc., USA). Zoom then processes your name, your IP address and picture and sound during the call. The transfer to the USA relies on the EU-US Data Privacy Framework (Art. 45 GDPR). It also works without Zoom: by phone or in Graz.' },
      // Stage 6h (5.11.2026): translation of the German text.
      {
        key: 'post',
        title: 'Contacting businesses by post (direct marketing)',
        parts: [
          ['', 'I write a letter to individual businesses that my services might suit. For this I process: name, company name, business address and, where applicable, the contact person\'s role, information publicly visible on the company\'s website, my observation about it (with date and screenshot) and the contact history (date of the letter, reply, objection).'],
          ['Source', 'the company\'s website and legal notice (Impressum) as well as public directories and reports: WKO Firmen A-Z, the business profile on Google and newspaper articles.'],
          ['Draft with the letter', 'Some letters contain a link to a draft I designed for that company. It contains only publicly visible details, is closed to search engines and is deleted after 60 days, or right away on request.'],
          // 25.12.2026: translation of the German text.
          ['Counter', 'To know whether my letter has arrived, I count when a draft page is opened and whether on a phone or a computer. The counter runs at Cloudflare (Cloudflare, Inc., USA; EU-US Data Privacy Framework, Art. 45 GDPR). It sets no cookies and stores no IP address. The legal basis is my legitimate interest in seeing whether my post arrives (Art. 6(1)(f) GDPR). I delete the entries after 120 days. You can object at any time, and I will take the draft offline.'],
          ['Legal basis', 'my legitimate interest in presenting my services to businesses (Art. 6(1)(f) GDPR, Recital 47). I write to each business at most once in 12 months, and not if the website objects to advertising.'],
          ['Recipients', 'Google for my mailbox and file storage (Gmail, Google Drive; Google Ireland Ltd.), GitHub for a draft (see “Hosting”), Cloudflare for the counter and the postal service for delivery. I pass on nothing else. Where data is transferred to the USA, this relies on the EU-US Data Privacy Framework (Art. 45 GDPR). I print the letters myself.'],
          ['Storage', 'Without a reply, I delete the data 12 months after the letter. If you object, I keep only a blocking note (company, domain, date) so that I do not write to you again. If an assignment follows, the periods under “{emailSection}” apply.'],
          ['Objection', 'You can object to the use of your data for direct marketing at any time without giving reasons (Art. 21(2) GDPR), by email to {email} or by post.'],
          ['', 'The same applies to businesses I contacted by email until 4 November 2026.'],
        ],
      },
      { key: 'booking', title: 'Booking a call', text: 'The “Book a call” button leads to an external provider. Its privacy policy applies there. Data is only transferred when you click the link.' },
      { key: 'links', title: 'External links', text: 'Links to LinkedIn, Malt or reference websites lead to third-party sites. Data is only transferred to these providers when you click them.' },
      // Privacy addition 28.10.2026 (translation of the German text).
      { key: 'langstarter', title: 'Language Starter (Webprojekte)', text: 'The “Anhören” (listen) feature in Language Starter (mrlololi.com/Webprojekte/language-starter) uses the speech output of your browser or device. With some voices, for example the “Google” voices in Google Chrome, the sentence to be read aloud is sent to the browser maker\'s speech service to be turned into speech. I do not transmit any data myself. The app sets no cookies, uses no tracking and stores your learning progress only locally in your browser (localStorage).' },
      { key: 'rights', title: 'Your rights', text: 'Access, rectification, erasure, restriction of processing, data portability and objection (Art. 15 to 21 GDPR). Write to {email}.' },
      { key: 'complaint', title: 'Complaints', text: 'You can lodge a complaint with the Austrian Data Protection Authority: Barichgasse 40-42, 1030 Vienna, www.dsb.gv.at.' },
    ],
  },
};
