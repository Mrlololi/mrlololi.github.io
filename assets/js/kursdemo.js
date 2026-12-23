// The course booking demo on /kursanmeldung/ (src/templates/kursdemo.mjs). Two modes: «neu» is a booking in three taps
// (choose, name, pay), «alt» the same place by email, message after message; the right side always shows what the
// studio sees. Texts come from the JSON in the block. Nothing leaves the page and nothing is stored.
export function init() {
  const root = document.querySelector('[data-kd]');
  const T = JSON.parse(root.querySelector('.kd__data').textContent);
  const screen = root.querySelector('.kd__screen');
  const desk = root.querySelector('.kd__desk');
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
  const places = (n) => (n < 2 ? T.left[n] : fill(T.left[2], { n }));

  let mode = 'neu';
  let step = 0; // 0 choose, 1 name, 2 pay, 3 done
  let pick = 0;
  let name = T.nameDefault;
  let said = 1; // messages shown in «alt»

  // el('p', 'cls', 'text' | node | [..]): everything a person types stays text, never markup.
  function el(tag, cls, kids = [], attrs = {}) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    n.append(...[kids].flat());
    return n;
  }
  const button = (cls, text, on) => { const b = el('button', cls, text, { type: 'button' }); b.addEventListener('click', on); return b; };
  const go = (n) => { step = n; draw(true); };

  function phoneNew() {
    const [date, time] = T.dates[pick];
    const head = el('p', 'kd__course', [T.course, el('span', 'kd__price', T.price)]);
    if (step === 0) return [head, el('p', 'kd__soft', T.pick), el('div', 'kd__opts kd__in', T.dates.map(([d, h, n], i) => {
      const b = button('kd__opt', [d, el('small', '', h), el('span', '', places(n))], () => { pick = i; go(1); });
      b.disabled = n === 0;
      return b;
    }))];
    if (step === 1) {
      const input = el('input', '', [], { type: 'text', maxlength: '24', autocomplete: 'off' });
      input.value = name;
      const next = () => { name = input.value.trim() || T.nameDefault; go(2); };
      // preventDefault: the same Enter would press the button that gets the focus, and book at once.
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); next(); } });
      return [head, el('p', 'kd__soft', `${date}, ${time}`), el('label', 'kd__field kd__in', [T.nameQ, input]),
        el('div', 'kd__go', [button('kd__btn', T.next, next), button('kd__link', T.back, () => go(0))])];
    }
    if (step === 2) return [head, el('div', 'kd__sum kd__in', [el('span', 'kd__soft', T.sum), el('span', '', name), el('span', '', `${date}, ${time}`), el('b', '', T.price)]),
      el('div', 'kd__go', [button('kd__btn', T.pay, () => go(3)), button('kd__link', T.back, () => go(1))])];
    const ok = el('span', 'kd__ok', [], { 'aria-hidden': 'true' });
    ok.innerHTML = '<svg viewBox="0 0 24 24" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    return [head, el('div', 'kd__done', [ok, el('p', 'kd__big', fill(T.doneT, { name })), el('p', '', `${date}, ${time}`), el('p', '', T.doneP)]),
      el('div', 'kd__go', [button('kd__btn kd__see', T.see, () => root.querySelector('#kd-desk').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })), button('kd__link', T.again, () => go(0))])];
  }

  function phoneOld() {
    const end = said >= T.chat.length;
    return [el('div', 'kd__chat', T.chat.slice(0, said).map(([who, at, text]) => el('p', `kd__msg kd__msg--${who}`, [el('small', '', at), text]))),
      el('div', 'kd__go', end ? button('kd__btn', T.chatEnd, () => { mode = 'neu'; step = 0; draw(true); }) : button('kd__btn', `${T.chatNext} (${said + 1}/${T.chat.length})`, () => { said += 1; draw(true); }))];
  }

  function list(date, free, fresh, who = name) {
    const taken = T.total - free;
    const all = [...T.guests.slice(0, taken).map((g) => [g, false]), ...(fresh ? [[who, true]] : [])];
    const bar = el('i');
    bar.style.width = `${(all.length / T.total) * 100}%`;
    return el('div', 'kd__list', [
      el('p', 'kd__list-t', [el('strong', '', fill(T.listT, { date })), ' ', el('span', 'kd__count', fill(T.count, { a: all.length, b: T.total }))]),
      el('span', 'kd__bar', bar, { 'aria-hidden': 'true' }),
      el('ul', '', all.map(([g, n]) => el('li', n ? 'is-new' : '', [g, el('span', 'sr-only', `, ${T.paid}`)])), { role: 'list' }),
      el('p', 'kd__legend', T.paid),
    ]);
  }
  const effort = ([a, b, c]) => el('p', 'kd__effort', [el('span', '', a), el('strong', '', b), el('span', '', c)]);

  function deskNew() {
    const [date, , free, before] = T.dates[pick];
    const done = step === 3;
    const log = done ? T.log.map((x) => el('li', '', fill(x, { name, price: T.price, before }))) : [el('li', 'is-wait', T.logEmpty)];
    log.forEach((li, i) => li.style.setProperty('--i', i));
    return [list(date, free, done), el('ol', 'kd__log', log, { role: 'list' }), effort(T.effort)];
  }
  function deskOld() {
    const [date, , free] = T.dates[0];
    // One message from the customer makes one or more jobs; a job is done once the answer is written.
    const doneJobs = [0, 2, 2, 3, 3, 6][said - 1];
    const jobs = T.todo.map((x, i) => el('li', i < doneJobs ? '' : 'is-open', x));
    return [list(date, free, said === T.chat.length, T.nameDefault), el('ol', 'kd__log', jobs, { role: 'list' }), effort([T.effortOld[0], T.mails[Math.floor(said / 2)], T.effortOld[2]])];
  }

  function draw(focus) {
    root.dataset.mode = mode;
    root.classList.add('is-live');
    for (const b of root.querySelectorAll('.kd__mode')) b.setAttribute('aria-pressed', String(b.dataset.to === mode));
    screen.replaceChildren(...(mode === 'neu' ? phoneNew() : phoneOld()));
    desk.replaceChildren(...(mode === 'neu' ? deskNew() : deskOld()));
    // The first control one can see (from 900 px on «Was Sie davon sehen» is hidden: the list stands beside the phone).
    if (focus) [...screen.querySelectorAll('input, button:not(:disabled)')].find((x) => x.offsetParent)?.focus({ preventScroll: true });
    screen.scrollTop = mode === 'alt' ? screen.scrollHeight : 0;
  }
  for (const b of root.querySelectorAll('.kd__mode')) b.addEventListener('click', () => { mode = b.dataset.to; step = 0; said = 1; draw(false); });
  draw(false);
}
