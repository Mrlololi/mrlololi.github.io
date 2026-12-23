// Stage 4, Kontakt: the brief builder fills a live e-mail preview and the «E-Mail öffnen» link
// (mailto with subject and body). After a click on any mailto in the contact block a thank-you note
// with Live waving appears under it (role="status") and stays.
// Stage 6: «Text kopieren» copies the brief (when the clipboard is not available, the text appears in
// a read-only field). The Graz time ticks each minute.
// Kontaktformular 30.10.2026: «Anfrage senden» posts the brief, name, e-mail, optional text and
// consent as JSON to the Make scenario (address in data-z, see target), with keepalive and a 10 s timeout. On
// success the form gives way to a panel with Live; on failure the form stays filled and the mailto
// actions appear. No cookies, no other request.
// Stage 6f (4.11.2026): the same form closes the service pages. window.__cfReady tells the inline
// onsubmit guard that JS handles the form (before that a click does nothing; without JS the page shows
// e-mail and phone instead). ?paket=<id> preselects «Mir geht es um» and brings
// the form into view with the focus on the name. «Wann passt es Ihnen?» goes as termin; the package
// goes as the first line of text. On an invalid submit an error summary links to the fields.
// Stage 6h: «Wie sind Sie auf mich aufmerksam geworden?» goes as gefunden, the ?quelle= code (set by
// the form's inline script) as quelle.
import { briefMail, mailtoHref } from './pure.js';

const TIMEOUT = 10000;

export function init() {
  const f = document.querySelector('.contact__form');
  const section = f?.closest('section');
  if (!section) return;
  f.noValidate = true;
  builder(section);
  running(section);
  form(section);
  forPackage(section);
  preselect(section);
  thanks(section);
  bubble(section);
  clock(section);
  window.__cfReady = true;
}

// /?paket=check#contact: the package is chosen, the form comes into view, the focus on the name.
function preselect(section) {
  const id = new URLSearchParams(location.search).get('paket');
  const sel = section.querySelector('#cf-paket');
  if (!id || !sel || ![...sel.options].some((o) => o.value === id)) return;
  sel.value = id;
  // R4: the package sits in «Mehr Details»: open it so the choice can be seen.
  const more = section.querySelector('.cf-more');
  if (more) more.open = true;
  asked = true;
  sel.dispatchEvent(new Event('change'));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // v8.1: to the heading, just below the header (the form starts right under it).
  (section.querySelector('#svc-form') || section).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  section.querySelector('#cf-name').focus({ preventScroll: true });
}

// v10.1: «Start: läuft gerade» shows the note to call as well (the form is answered within 48 hours, too slow for that).
function running(section) {
  const note = section.querySelector('.contact__running');
  const start = section.querySelector('#brief-start');
  if (!note || !start) return;
  start.addEventListener('change', () => { note.hidden = start.value !== note.dataset.running; });
}

// v8.2: after «Anfragen» on a package the form says what is asked («Ihre Anfrage: …»); it
// follows the choice in «Mir geht es um».
let asked = false;
function forPackage(section) {
  const sel = section.querySelector('#cf-paket');
  const line = section.querySelector('.contact__for');
  if (!sel || !line) return;
  sel.addEventListener('change', () => {
    if (!asked) return;
    line.querySelector('strong').textContent = sel.value ? sel.options[sel.selectedIndex].text : '';
    line.hidden = !sel.value;
  });
}

// The package line that opens the text (empty when «Weiß ich noch nicht»).
function paketLine(f) {
  const sel = f.querySelector('#cf-paket');
  return sel && sel.value ? `${f.dataset.paketLabel}: ${sel.options[sel.selectedIndex].text}` : '';
}

// «Erzählen Sie mir, was hakt.» types itself each time the card comes into view (Stage 6d: back).
function bubble(section) {
  const p = section.querySelector('.contact__bubble');
  if (!p || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const full = p.dataset.text;
  let timer = 0;
  let inView = false;
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting === inView) return;
    inView = e.isIntersecting;
    clearInterval(timer);
    if (!inView) { p.textContent = full; return; }
    // Stage 6i: the whole sentence stays in the layout (the rest transparent), so the bubble never
    // changes its height while it types; screen readers always get the full sentence.
    const ghost = document.createElement('span');
    ghost.className = 'contact__ghost';
    const show = (n) => { ghost.textContent = full.slice(n); p.replaceChildren(document.createTextNode(full.slice(0, n)), ghost); };
    let n = 0;
    show(0);
    timer = setInterval(() => { n += 1; show(n); if (n >= full.length) { clearInterval(timer); p.textContent = full; } }, 45);
  }, { threshold: 0.8 }).observe(p);
}

function builder(section) {
  const brief = section.querySelector('.brief');
  const open = section.querySelector('.brief__open');
  if (!brief || !open) return;
  const selects = [...brief.querySelectorAll('.brief__select')];
  // v8.2: nothing is preselected, so the preview and the request hold only what the visitor chose.
  const body = section.querySelector('.brief__body');
  const name = section.querySelector('#cf-name');
  const text = section.querySelector('#cf-text');
  const termin = section.querySelector('#cf-termin');
  const f = section.querySelector('.contact__form');
  // The sentence and the e-mail frame in the page's language (data attributes from the build).
  const c = {
    sentence: brief.dataset.sentence,
    subject: open.dataset.subject,
    greeting: brief.dataset.greeting,
    closing: brief.dataset.closing,
    sentenceOpen: brief.dataset.sentenceOpen,
    viaOpen: brief.dataset.viaOpen,
    viaOnly: brief.dataset.viaOnly,
    lower: 'lower' in brief.dataset,
    special: JSON.parse(brief.dataset.special || '[]'),
  };
  const update = () => {
    // The selects carry the payload names (was, plattform, problem, start); data-key is the sentence slot.
    const choices = Object.fromEntries(selects.map((s) => [s.dataset.key, s.value]));
    const m = briefMail(c, choices);
    // Package, preferred time and the optional text go before the closing, the name under it
    // (preview and mailto alike).
    let mailBody = m.body;
    const when = termin?.value.trim();
    const found = f.elements.gefunden?.value;
    const extra = [paketLine(f), when ? `${f.dataset.terminLabel}: ${when}` : '', found ? `${f.dataset.gefundenLabel}: ${found}` : '', text?.value.trim()].filter(Boolean).join('\n\n');
    if (extra) mailBody = mailBody.replace(`\n\n${c.closing}`, `\n\n${extra}\n\n${c.closing}`);
    const who = name?.value.trim();
    if (who) mailBody += `\n${who}`;
    if (body) {
      body.textContent = '';
      mailBody.split('\n').forEach((line, i) => { if (i) body.append(document.createElement('br')); body.append(line); });
    }
    open.href = mailtoHref(open.dataset.mail, m.subject, mailBody);
    brief.dataset.copy = `${m.subject}\n\n${mailBody}`;
  };
  selects.forEach((s) => s.addEventListener('change', update));
  for (const el of [name, text, termin]) el?.addEventListener('input', update);
  section.querySelector('#cf-paket')?.addEventListener('change', update);
  section.querySelector('#cf-gefunden')?.addEventListener('change', update);
  update();
  copier(section, brief);
}

function form(section) {
  const f = section.querySelector('.contact__form');
  const done = section.querySelector('.contact__done');
  if (!f || !done || !f.dataset.z) return;
  const send = f.querySelector('.contact__send');
  const alt = f.querySelector('.contact__alt');
  const failed = f.querySelector('.contact__failed');
  const label = send.textContent;
  // R4: required are name, e-mail and the one sentence «Was hakt?»; consent is an information line now.
  const fields = { name: f.elements.name, email: f.elements.email, text: f.elements.text };
  const summary = f.querySelector('.contact__errsum');

  // elapsed_ms counts from the moment the form first came into view.
  let seen = 0;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { seen = performance.now(); io.disconnect(); }
    });
    io.observe(f);
  } else seen = performance.now();

  const message = (key) => {
    const el = fields[key];
    const v = el.value.trim();
    if (key === 'name') return v ? '' : f.dataset.errName;
    if (key === 'text') return v ? '' : f.dataset.errText;
    if (!v) return f.dataset.errEmail;
    return el.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? f.dataset.errEmailbad : '';
  };
  const show = (key) => {
    const el = fields[key];
    const err = f.querySelector(`#cf-${key}-err`);
    const msg = message(key);
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    err.textContent = msg;
    err.hidden = !msg;
    return !msg;
  };
  // The error summary at the top: one link per field, the focus on the summary.
  const showSummary = (bad) => {
    if (!summary) { fields[bad[0]].focus(); return; }
    const n = bad.length;
    summary.querySelector('.contact__errsum-title').textContent = n === 1 ? f.dataset.summaryOne : f.dataset.summaryMany.replace('{n}', n);
    const list = summary.querySelector('ul');
    list.textContent = '';
    for (const key of bad) {
      const a = document.createElement('a');
      a.href = `#cf-${key}`;
      a.textContent = f.querySelector(`#cf-${key}-err`).textContent;
      a.addEventListener('click', (e) => { e.preventDefault(); fields[key].focus(); });
      const li = document.createElement('li');
      li.append(a);
      list.append(li);
    }
    summary.hidden = false;
    summary.focus();
  };
  // Messages appear after the first attempt (or when leaving a field) and clear as soon as it is right.
  let tried = false;
  for (const [key, el] of Object.entries(fields)) {
    el.addEventListener('input', () => {
      if (tried || el.hasAttribute('aria-invalid')) show(key);
      if (summary && !summary.hidden && Object.keys(fields).every((k) => !message(k))) summary.hidden = true;
    });
    el.addEventListener('blur', () => { if (el.value.trim()) show(key); });
  }

  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (send.disabled) return;
    tried = true;
    const bad = Object.keys(fields).filter((key) => !show(key));
    if (bad.length) { showSummary(bad); return; }
    if (summary) summary.hidden = true;
    const payload = {
      name: fields.name.value.trim(),
      email: fields.email.value.trim(),
      // The sentence values only when chosen, else empty (the keys always go, the Make scenario is unchanged).
      ...Object.fromEntries([...f.querySelectorAll('.brief__select')].map((s) => [s.name, s.value])),
      text: [paketLine(f), f.elements.text.value.trim()].filter(Boolean).join('\n\n'),
      termin: f.elements.termin.value.trim(),
      gefunden: f.elements.gefunden?.value || '',
      quelle: /^[a-z0-9-]{1,40}$/.test(f.elements.quelle?.value || '') ? f.elements.quelle.value : '',
      // The key stays for the Make scenario; the form shows the information line instead of a box.
      consent: true,
      website: f.elements.website.value,
      elapsed_ms: Math.round(performance.now() - (seen || performance.now())),
      lang: f.dataset.lang,
      page: location.href,
    };
    send.disabled = true;
    send.textContent = f.dataset.sending;
    f.setAttribute('aria-busy', 'true');
    const ok = await post(target(f), payload);
    f.removeAttribute('aria-busy');
    send.disabled = false;
    send.textContent = label;
    if (ok) {
      done.querySelector('.contact__done-text').textContent = done.dataset.text.replace('{name}', payload.name) + (done.dataset.holiday && !document.documentElement.classList.contains('no-hol') ? ` ${done.dataset.holiday}` : '');
      f.hidden = true;
      done.hidden = false;
      done.focus();
      section.dispatchEvent(new CustomEvent('contact:sent'));
    } else {
      alt.classList.add('is-open');
      failed.hidden = false;
      failed.focus();
    }
  });
}

// The address is not in the HTML as such, so bots that only read pages find nothing to post to.
const target = (f) => [...atob(f.dataset.z)].reverse().join('');

// One POST with keepalive; a browser that refuses keepalive for this request gets it once without.
async function post(url, payload) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT);
  const opts = { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), credentials: 'omit', keepalive: true, signal: ctl.signal };
  try {
    let res;
    try {
      res = await fetch(url, opts);
    } catch (err) {
      if (ctl.signal.aborted || err?.name !== 'TypeError') throw err;
      res = await fetch(url, { ...opts, keepalive: false });
    }
    return res.status === 200;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

// «Text kopieren»: the subject and the brief to the clipboard; fallback a read-only textarea.
function copier(section, brief) {
  const button = section.querySelector('.contact__copy');
  const manual = section.querySelector('.contact__manual');
  if (!button || !manual) return;
  const label = button.textContent;
  button.hidden = false;
  // The address has its own small copy button.
  const mailButton = section.querySelector('.contact__copymail');
  if (mailButton) {
    const mailLabel = mailButton.textContent;
    mailButton.hidden = false;
    mailButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(mailButton.dataset.mail);
        mailButton.textContent = mailButton.dataset.done;
        setTimeout(() => { mailButton.textContent = mailLabel; }, 2500);
      } catch {
        const r = document.createRange();
        r.selectNodeContents(mailButton.previousElementSibling.querySelector('a'));
        getSelection().removeAllRanges();
        getSelection().addRange(r);
      }
    });
  }
  let back = 0;
  button.addEventListener('click', async () => {
    const text = brief.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      clearTimeout(back);
      button.textContent = button.dataset.done;
      back = setTimeout(() => { button.textContent = label; }, 2500);
    } catch {
      const area = manual.querySelector('textarea');
      area.value = text;
      manual.hidden = false;
      area.focus();
      area.select();
    }
  });
}

function thanks(section) {
  const box = section.querySelector('.contact__thanks');
  const tpl = document.getElementById('contact-thanks');
  if (!box || !tpl) return;
  section.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="mailto:"]');
    if (!a || box.firstElementChild) return;
    box.append(tpl.content.cloneNode(true));
  });
}

function clock(section) {
  const time = section.querySelector('.contact__time');
  if (!time) return;
  const fmt = new Intl.DateTimeFormat(time.dataset.locale, { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Vienna' });
  const tick = () => {
    const now = new Date();
    time.dateTime = now.toISOString();
    time.textContent = time.dataset.label.replace('{time}', fmt.format(now));
  };
  tick();
  time.hidden = false;
  setInterval(tick, 30000);
}
