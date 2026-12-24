(() => {
  const contactLayouts = [
    ['clips', 'Clips', 'Klipy'],
    ['desk', 'Desk', 'Biurko'],
    ['route', 'Route', 'Trasa'],
    ['studio', 'Studio', 'Studio'],
    ['islands', 'Islands', 'Wyspy'],
    ['windows', 'Windows', 'Okna'],
  ];
  const projectLayouts = [
    ['map', 'Trail', 'Szlak'],
    ['orbit', 'Orbit', 'Orbita'],
    ['exhibit', 'Exhibit', 'Wystawa'],
    ['bookcase', 'Bookcase', 'Regał'],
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
  const scene = document.querySelector('.bookcase-panel .book-scene');
  const compare = url.searchParams.get('compare') === '1';

  installPicker(5, 'scene', 'contact-picker', contactLayouts, 'route', ['Contact layout', 'Układ kontaktu'],
    id => root.dataset.scene = id, () => {
      contactWidgets.hidePreview();
      for (const link of links) {
        link.style.removeProperty('left');
        link.style.removeProperty('top');
        link.classList.remove('last-moved');
      }
    });
  installPicker(6, 'projects', 'projects-picker', projectLayouts, compare ? 'map' : 'bookcase',
    ['Project layout', 'Układ projektów'], id => scene.dataset.layout = id, directoryWidgets.restore);

  function installPicker(section, key, className, layouts, fallback, labels, apply, restore) {
    const requested = url.searchParams.get(key);
    let current = layouts.find(([id]) => id === requested)?.[0] ?? fallback;
    apply(current);
    if (!compare) return;

    const picker = document.createElement('aside');
    picker.className = 'layout-picker ' + className;
    const options = layouts.map(([id]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.setting = id;
      button.addEventListener('click', () => {
        if (panels[section].querySelector('.dragging')) return;
        restore();
        current = id;
        apply(id);
        const next = new URL(location.href);
        next.searchParams.set(key, id);
        if (location.protocol !== 'file:') history.replaceState(history.state, '', next);
        localize();
      });
      picker.append(button);
      return button;
    });
    function localize() {
      const pl = root.lang === 'pl';
      picker.setAttribute('aria-label', labels[pl ? 1 : 0]);
      options.forEach((button, i) => {
        button.textContent = layouts[i][pl ? 2 : 1];
        button.setAttribute('aria-pressed', String(button.dataset.setting === current));
        button.title = button.textContent + ' (' + (i + 1) + ')';
      });
    }
    document.addEventListener('portfolio-language', localize);
    document.addEventListener('keydown', e => {
      if (active !== section || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      options[Number(e.key) - 1]?.click();
    });
    localize();
    document.body.append(picker);
  }
})();
