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
    ['exhibit', 'Exhibit', 'Wystawa'],
    ['museum', 'Museum', 'Muzeum'],
    ['orbit', 'Orbit', 'Orbita'],
    ['bookcase', 'Bookcase', 'Regał'],
  ];
  const url = new URL(location.href);
  // Drop options from older mockup links without changing the current section.
  const compare = url.searchParams.get('compare') === '1';
  if (!compare) url.searchParams.delete('count');
  for (const key of ['mode', 'picks', 'view']) url.searchParams.delete(key);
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
  const requestedCount = Number(url.searchParams.get('count'));
  let count = Number.isInteger(requestedCount) && requestedCount >= 3 && requestedCount <= 9 ? requestedCount : 3;
  let layout;
  function showProjects(id) {
    layout = id;
    directoryWidgets.layout(id, count);
  }

  installPicker(5, 'scene', 'contact-picker', contactLayouts, 'route', ['Contact layout', 'Układ kontaktu'],
    id => root.dataset.scene = id, () => {
      contactWidgets.hidePreview();
      for (const link of links) {
        link.style.removeProperty('left');
        link.style.removeProperty('top');
        link.classList.remove('last-moved');
      }
    });
  const projectPicker = installPicker(6, 'projects', 'projects-picker', projectLayouts, 'museum',
    ['Project layout', 'Układ projektów'], showProjects, directoryWidgets.restore);

  if (compare) {
    const label = document.createElement('label');
    label.className = 'project-total';
    const caption = document.createElement('span');
    const select = document.createElement('select');
    for (let i = 3; i <= 9; i++) select.add(new Option(i, i));
    select.value = String(count);
    select.addEventListener('change', () => {
      count = Number(select.value);
      directoryWidgets.restore();
      showProjects(layout);
      save('count', count);
    });
    function localize() {
      caption.textContent = root.lang === 'pl' ? 'Projekty' : 'Projects';
      select.setAttribute('aria-label', root.lang === 'pl' ? 'Liczba projektów' : 'Project count');
    }
    label.append(caption, select);
    projectPicker.append(label);
    localize();
    document.addEventListener('portfolio-language', localize);
  }

  function save(key, value) {
    const next = new URL(location.href);
    next.searchParams.set(key, value);
    if (location.protocol !== 'file:') history.replaceState(history.state, '', next);
  }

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
        save(key, id);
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
      if (active !== section || e.target.closest('select, dialog') || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      options[Number(e.key) - 1]?.click();
    });
    localize();
    // Let the project selector travel with its panel on the canvas.
    const host = section === 6 ? panels[section] : document.body;
    host.append(picker);
    return picker;
  }
})();
