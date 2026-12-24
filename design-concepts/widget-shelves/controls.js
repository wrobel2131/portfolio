(() => {
  const layouts = [
    ['clips', 'Clips', 'Klipy'],
    ['desk', 'Desk', 'Biurko'],
    ['route', 'Route', 'Trasa'],
    ['studio', 'Studio', 'Studio'],
    ['islands', 'Islands', 'Wyspy'],
    ['windows', 'Windows', 'Okna'],
  ];
  const url = new URL(location.href);
  // Drop options from older mockup links without changing the current section.
  for (const key of ['count', 'mode', 'picks', 'view']) url.searchParams.delete(key);
  if (location.protocol !== 'file:' && url.href !== location.href) history.replaceState(history.state, '', url);

  const root = document.documentElement;
  const links = document.querySelectorAll('.contact-link');
  for (const link of links) {
    link.dataset.place = link.dataset.widget;
    const support = document.createElement('div');
    support.className = 'perch';
    support.setAttribute('aria-hidden', 'true');
    support.dataset.place = link.dataset.place;
    support.append(document.createElement('i'));
    link.before(support);
  }
  const requested = url.searchParams.get('scene');
  root.dataset.scene = layouts.find(([id]) => id === requested)?.[0] || 'route';

  // Only explicitly requested comparison links show the layout picker.
  if (url.searchParams.get('compare') !== '1') return;
  const picker = document.createElement('aside');
  picker.className = 'contact-picker';
  function select(id) {
    if (document.querySelector('.contact-link.dragging')) return;
    contactWidgets.hidePreview();
    for (const link of links) {
      link.style.removeProperty('left');
      link.style.removeProperty('top');
      link.classList.remove('last-moved');
    }
    root.dataset.scene = id;
    const next = new URL(location.href);
    next.searchParams.set('scene', id);
    if (location.protocol !== 'file:') history.replaceState(history.state, '', next);
    localize();
  }
  const options = layouts.map(([id]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.setting = id;
    button.addEventListener('click', () => select(id));
    picker.append(button);
    return button;
  });
  function localize() {
    const pl = root.lang === 'pl';
    picker.setAttribute('aria-label', pl ? 'Układ kontaktu' : 'Contact layout');
    options.forEach((button, i) => {
      button.textContent = layouts[i][pl ? 2 : 1];
      button.setAttribute('aria-pressed', String(button.dataset.setting === root.dataset.scene));
      button.title = button.textContent + ' (' + (i + 1) + ')';
    });
  }
  document.addEventListener('portfolio-language', localize);
  document.addEventListener('keydown', e => {
    if (active !== 5 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    if (/^[1-6]$/.test(e.key)) options[Number(e.key) - 1].click();
  });
  localize();
  document.body.append(picker);
})();
