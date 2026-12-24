(() => {
  const shelf = createProjectShelf();
  const bar = document.querySelector('.stage-controls');
  const choices = [...bar.querySelectorAll('[data-setting]')];
  const sizing = bar.querySelector('#count');
  const toggle = bar.querySelector('.hide-stage');
  const switchPage = bar.querySelector('.change-page');
  const params = new URLSearchParams(location.search);
  const contact = document.querySelector('.contact-panel');
  const requested = params.get('count');
  if ([...sizing.options].some(option => option.value === requested)) sizing.value = requested;

  for (const item of document.querySelectorAll('.contact-link')) {
    item.dataset.place = item.dataset.go || item.dataset.widget;
    const base = document.createElement('div');
    base.className = 'perch';
    base.setAttribute('aria-hidden', 'true');
    base.dataset.place = item.dataset.place;
    base.append(document.createElement('i'));
    item.before(base);
  }

  function scene(button) {
    if (document.querySelector('.hotspot.dragging')) return;
    homeWidgets.hidePreview();
    contactWidgets.hidePreview();
    for (const item of document.querySelectorAll('.hotspot[data-place]')) {
      item.style.removeProperty('left');
      item.style.removeProperty('top');
      item.classList.remove('last-moved');
    }
    document.documentElement.dataset.scene = button.dataset.setting;
    choices.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    shelf.syncURL();
  }

  function localize() {
    const pl = document.documentElement.lang === 'pl';
    const onContact = !contact.inert;
    const labels = pl ? ['Studio','Wyspy','Okna'] : ['Studio','Islands','Windows'];
    bar.setAttribute('aria-label', pl ? 'Podgląd układu' : 'Layout preview');
    bar.querySelector('.scenes').setAttribute('aria-label', pl ? 'Sceneria' : 'Scene');
    choices.forEach((button, i) => {
      button.querySelector('span').textContent = labels[i];
      button.title = labels[i] + ' (' + (i + 1) + ')';
    });
    switchPage.querySelector('span').textContent = onContact
      ? (pl ? 'Start' : 'Home') : (pl ? 'Kontakt' : 'Contact');
    switchPage.title = switchPage.querySelector('span').textContent;
    bar.querySelector('.sizing span').textContent = pl ? 'Projekty' : 'Projects';
    sizing.setAttribute('aria-label', pl ? 'Liczba projektów' : 'Number of projects');
    sizing.title = pl ? 'Przetestuj więcej projektów' : 'Try a larger project collection';
    const hidden = bar.classList.contains('compact');
    toggle.title = (hidden ? (pl ? 'Pokaż pasek' : 'Show controls') : (pl ? 'Ukryj pasek' : 'Hide controls')) + ' (H)';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-expanded', String(!hidden));
  }
  function collapse() {
    bar.classList.toggle('compact');
    if (bar.contains(document.activeElement)) toggle.focus();
    localize();
  }

  choices.forEach(button => button.addEventListener('click', () => scene(button)));
  switchPage.addEventListener('click', () => navigateTo(contact.inert ? 5 : 0));
  sizing.addEventListener('change', () => { shelf.update(Number(sizing.value)); });
  toggle.addEventListener('click', collapse);
  new MutationObserver(localize).observe(contact, {attributes:true, attributeFilter:['inert']});
  document.addEventListener('portfolio-language', () => {
    localize();
    shelf.update(Number(sizing.value), true);
  });
  document.addEventListener('keydown', e => {
    if ((home.inert && contact.inert && active !== 6) || document.querySelector('dialog[open]') ||
        e.target === sizing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'h') collapse();
    if (/^[123]$/.test(e.key)) {
      if (active === 6) bar.querySelectorAll('[data-layout]')[Number(e.key) - 1].click();
      else if (!contact.inert) scene(choices[Number(e.key) - 1]);
    }
  });
  localize();
  shelf.update(Number(sizing.value));
  scene(choices.find(button => button.dataset.setting === params.get('scene')) || choices[0]);
})();
