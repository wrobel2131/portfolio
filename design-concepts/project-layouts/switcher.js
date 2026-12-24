(() => {
  const section = document.querySelector('.home-projects');
  const links = section.querySelector('.project-links');
  const marks = [...links.querySelectorAll('.hotspot-art')];
  section.prepend(document.querySelector('#scenery').content.cloneNode(true));
  const dog = section.querySelector('.trail img');
  const path = section.querySelector('.trail path');
  const bar = document.querySelector('.comparison');
  const group = bar.querySelector('.layout-options');
  const choices = [...group.querySelectorAll('button')];
  const info = bar.querySelector('.comparison-info');
  const note = bar.querySelector('.comparison-note');
  const toggle = bar.querySelector('.comparison-toggle');
  const original = choices.map(button => button.textContent.trim());
  const notes = {
    en: [
      'The dash points into empty space, and the logos start well below it. The heading feels detached from the projects.',
      'The shelf groups the projects without a heading. Its warm wood echoes the envelope. Try lifting an icon off the shelf.',
      'One baseline makes the three names easy to scan. Visitors have to infer that these are projects.',
      'The tab ties the title to all three projects. The frame makes them easy to spot but adds visual weight.',
      'The dotted path to Riri connects the staggered icons. Drag a project to see the path follow it.',
      'The title lines up with the greeting. It sits beside the projects on desktop and above them on a phone.',
    ],
    pl: [
      'Kreska kończy się w pustym miejscu, a logotypy zaczynają się dużo niżej. Nagłówek wydaje się oderwany od projektów.',
      'Półka łączy projekty bez nagłówka. Ciepły kolor drewna pasuje do koperty. Spróbuj zdjąć ikonę z półki.',
      'W jednym rzędzie łatwo odczytać wszystkie nazwy. Trzeba się jednak domyślić, że to projekty.',
      'Zakładka łączy tytuł z projektami. Dzięki ramce łatwo je zauważyć, choć dół strony mocniej przyciąga wzrok.',
      'Ścieżka do Riri łączy rozstawione ikony. Przeciągnij jedną z nich i zobacz, jak zmienia się trasa.',
      'Tytuł zaczyna się na równi z powitaniem. Na komputerze stoi obok projektów, a na telefonie tuż nad nimi.',
    ],
  };

  function updateCopy() {
    const pl = document.documentElement.lang === 'pl';
    const names = pl ? ['Teraz', 'Półka', 'Rząd', 'Folder', 'Szlak', 'Podział'] : original;
    const label = (element, value) => {
      element.setAttribute('aria-label', value);
      element.title = value;
    };
    bar.setAttribute('aria-label', pl ? 'Układy projektów' : 'Project layouts');
    group.setAttribute('aria-label', pl ? 'Wybierz układ' : 'Choose a layout');
    label(info, pl ? 'O tym układzie' : 'About this layout');
    label(toggle, bar.classList.contains('collapsed')
      ? (pl ? 'Pokaż układy' : 'Show layouts') : (pl ? 'Ukryj pasek' : 'Hide controls'));
    choices.forEach((button, i) => {
      button.querySelector('span').textContent = names[i];
      button.title = names[i] + ' (' + i + ')';
    });
    const index = choices.findIndex(button => button.getAttribute('aria-pressed') === 'true');
    note.querySelector('strong').textContent = names[index];
    note.querySelector('p').textContent = notes[pl ? 'pl' : 'en'][index];
  }

  // Draw only the gaps between marks, never through an icon or caption.
  function drawTrail() {
    if (section.dataset.view !== 'trail') return;
    const field = links.getBoundingClientRect();
    const points = [...marks, dog].map(item => {
      const rect = item.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2 - field.left,
        y: rect.top + rect.height / 2 - field.top,
        r: (item === dog ? rect.width : rect.height) / 2 + (field.width < 600 ? 8 : 20),
        caption: item.nextElementSibling?.offsetHeight ?? 0,
      };
    });
    const segments = [];
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i];
      const dx = b.x - a.x, dy = b.y - a.y;
      const length = Math.hypot(dx, dy);
      const vertical = Math.abs(dy) > Math.abs(dx);
      const from = a.r + (vertical && dy > 0 ? a.caption + 10 : 0);
      const to = b.r + (vertical && dy < 0 ? b.caption + 10 : 0);
      if (length <= from + to) continue;
      const x = a.x + dx * from / length, y = a.y + dy * from / length;
      const endX = b.x - dx * to / length, endY = b.y - dy * to / length;
      const mid = (x + endX) / 2;
      segments.push('M' + x + ' ' + y + ' C' + mid + ' ' + y + ' ' + mid + ' ' + endY + ' ' + endX + ' ' + endY);
    }
    path.setAttribute('d', segments.join(' '));
  }

  function select(button) {
    if (home.querySelector('.dragging')) return;
    homeWidgets.hidePreview();
    for (const widget of home.querySelectorAll('.hotspot')) {
      widget.style.removeProperty('left');
      widget.style.removeProperty('top');
      widget.classList.remove('last-moved');
    }
    const view = button.dataset.layout;
    if (view === 'current') delete section.dataset.view;
    else section.dataset.view = view;
    for (const choice of choices) choice.setAttribute('aria-pressed', String(choice === button));
    updateCopy();
    drawTrail();
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.set('layout', view);
      history.replaceState(null, '', url);
    }
  }

  function showInfo(open) {
    note.hidden = !open;
    info.setAttribute('aria-expanded', String(open));
  }
  function collapse() {
    showInfo(false);
    const hidden = bar.classList.toggle('collapsed');
    toggle.setAttribute('aria-expanded', String(!hidden));
    if (hidden && bar.contains(document.activeElement)) toggle.focus();
    updateCopy();
  }
  choices.forEach(button => button.addEventListener('click', () => select(button)));
  info.addEventListener('click', () => showInfo(note.hidden));
  toggle.addEventListener('click', collapse);
  document.addEventListener('pointerdown', event => {
    if (!bar.contains(event.target)) showInfo(false);
  });
  document.addEventListener('keydown', event => {
    if (home.inert || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key === 'Escape') showInfo(false);
    if (event.key === 'h') collapse();
    if (/^[0-5]$/.test(event.key)) select(choices[Number(event.key)]);
    if (!choices.includes(event.target) || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const step = event.key === 'ArrowLeft' ? -1 : 1;
    const next = choices[(choices.indexOf(event.target) + choices.length + step) % choices.length];
    next.focus();
    select(next);
  });
  document.addEventListener('portfolio-language', updateCopy);
  new ResizeObserver(drawTrail).observe(links);
  new MutationObserver(drawTrail).observe(links, { subtree: true, attributes: true, attributeFilter: ['style'] });
  dog.addEventListener('load', drawTrail);

  const initial = new URLSearchParams(location.search).get('layout') || 'shelf';
  select(choices.find(button => button.dataset.layout === initial) || choices[1]);
})();
