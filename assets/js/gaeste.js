// Zählt Besuche auf mrlololi.com: ohne Cookies, nichts wird im Browser gespeichert.
// Wer «Do Not Track» oder «Global Privacy Control» eingeschaltet hat, wird nicht gezählt.
const Z = 'https://zaehler.mrlololi.com/s';
const an = location.hostname === 'mrlololi.com' && !navigator.webdriver && !navigator.globalPrivacyControl && navigator.doNotTrack !== '1';
if (an) {
  const i = [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const schon = new Set();
  let da = false, sicht = 0, seit = 0, tiefe = 0;
  const sende = (o) => navigator.sendBeacon(Z, JSON.stringify({ i, ...o }));
  const tat = (n) => { if (!da || schon.has(n)) return; schon.add(n); sende({ a: 'tat', n }); };
  const lies = () => { const h = document.documentElement; tiefe = Math.max(tiefe, Math.min(100, Math.round((scrollY + innerHeight) / h.scrollHeight * 100))); };
  const jetzt = () => Math.round((sicht + (seit ? performance.now() - seit : 0)) / 1000);
  const stand = () => { if (da) sende({ a: 'zu', s: jetzt(), t: tiefe }); };
  const woher = () => {
    if (!document.referrer) return '';
    const u = new URL(document.referrer);
    if (u.hostname !== location.hostname) return u.hostname.toLowerCase();
    return u.pathname.startsWith('/entwurf/') ? 'entwurf' : '';
  };
  const los = () => {
    da = true; lies();
    const u = new URLSearchParams(location.search);
    sende({ a: 'auf', p: document.querySelector('.nf__scene') ? '/404' : location.pathname.toLowerCase(), r: woher(), q: (u.get('quelle') || u.get('utm_source') || '').toLowerCase(), d: matchMedia('(pointer:coarse)').matches ? 'h' : 'c', l: navigator.language.slice(0, 2).toLowerCase() });
    // Preise und Kontakt gelten als gesehen, wenn sie eine Sekunde im Bild sind
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      clearTimeout(e.target._z);
      if (e.isIntersecting) e.target._z = setTimeout(() => { tat(e.target.matches('.svc-prices, #services') ? 'preise' : 'kontakt'); io.unobserve(e.target); }, 1000);
    }), { rootMargin: '-25% 0px' });
    document.querySelectorAll('.svc-prices, #services, .contact__form').forEach((x) => io.observe(x));
  };
  let start;
  const wechsel = () => {
    if (document.visibilityState === 'visible') { seit = performance.now(); if (!da) start = setTimeout(los, 1500); }
    else { clearTimeout(start); if (seit) sicht += performance.now() - seit; seit = 0; stand(); }
  };
  document.addEventListener('visibilitychange', wechsel); wechsel();
  addEventListener('scroll', lies, { passive: true });
  setInterval(() => { if (seit && sicht < 9e5) stand(); }, 60000);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('a, button'); if (!b) return;
    const h = b.getAttribute('href') || '';
    if (h.startsWith('tel:')) tat('telefon');
    else if (h.startsWith('mailto:') || b.matches('.contact__copymail, .contact__copy')) tat('mail');
    else if (/linkedin\.com/.test(h)) tat('linkedin');
    else if (/malt\./.test(h)) tat('malt');
    else if (/claudiawitticke\.com/.test(h)) tat('claudia');
    else if (/alexandrafry\.ch/.test(h)) tat('alexandra');
    else if (/#(contact|svc-form)$/.test(h)) tat('anfragen');
    else if (b.closest('[data-kd], .kidemo, [data-video]') || /technik-check|svc-example/.test(h)) tat('beispiel');
  }, true);
  // Nur, dass ein Feld ausgefüllt ist, nie was darin steht
  const FELD = { 'cf-name': 'feld-name', 'cf-email': 'feld-email', 'cf-text': 'feld-text' };
  document.addEventListener('input', (e) => { if (e.target.closest('.contact__form')) tat('form'); }, true);
  document.addEventListener('change', (e) => { const n = FELD[e.target.id]; if (n && e.target.value.trim()) tat(n); }, true);
  document.addEventListener('contact:sent', () => tat('gesendet'), true);
}
