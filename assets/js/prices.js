// Design v7 Stage 2 + Stage P: WF-16 sentence builder highlights the matching tariff card
// and updates the contact link (?paket=). The three main tariff scenes live in lazy scenes.js.
export function init() {
  initWf16();
}

// WF-16: sentence builder with native <select> highlights the matching tariff card and updates its contact link.
function initWf16() {
  const box = document.querySelector('[data-wf16]');
  const sel = box?.querySelector('#wf16-goal');
  if (!sel) return;
  const outName = box.querySelector('.wf16__name');
  const go = box.querySelector('.wf16__go');
  const home = box.dataset.home || '/';
  const pkgs = ['quick', 'check', 'launch'].map((id) => [id, document.getElementById(`pkg-${id}`)]);
  const sync = () => {
    const id = sel.value;
    const opt = sel.selectedOptions[0];
    if (outName && opt) outName.textContent = opt.dataset.name || opt.textContent;
    if (go) go.href = `${home}?paket=${id}#contact`;
    for (const [k, el] of pkgs) el?.classList.toggle('is-picked', k === id);
  };
  sel.addEventListener('change', sync);
  sync();
}
