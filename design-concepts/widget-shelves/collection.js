function createProjectShelf() {
  const section = home.querySelector('.home-projects');
  const links = section.querySelector('.project-links');
  const items = [...links.querySelectorAll('button')];
  const mail = home.querySelector('.mail');
  const contactSlot = document.createElement('div');
  contactSlot.className = 'hotspots contact-slot';
  contactSlot.append(mail);
  section.append(contactSlot);
  const library = document.querySelector('.library');
  const rows = library.querySelector('.library-rows');
  const wide = matchMedia('(min-width: 900px)');
  const names = items.map(item => item.querySelector('strong'));
  const samples = items.filter(item => item.matches('.shelf-example'));
  section.dataset.view = 'shelf';
  section.prepend(document.getElementById('bookends').content.cloneNode(true));
  section.append(document.getElementById('shelf-controls').content.cloneNode(true));
  const pager = section.querySelector('.pager');
  const dots = pager.querySelector('.pages');
  let pages = [];
  let current = 0;
  let count;
  let pl;
  const query = new URLSearchParams(location.search);
  let mode = query.get('mode') === 'paged' ? 'paged' : 'featured';
  let picks = (query.get('picks') || '1,2,3').split(',').map(n => Number(n) - 1);
  let draftMode;
  let draft;
  const apply = library.querySelector('.apply');
  const message = library.querySelector('.sample-note');
  const edit = document.querySelector('.edit-shelf');
  const seeAll = pager.querySelector('.open-library');

  function syncURL() {
    const url = new URL(location.href);
    url.searchParams.set('mode', mode);
    url.searchParams.set('picks', picks.map(n => n + 1).join(','));
    url.searchParams.set('count', count);
    url.searchParams.set('scene', document.documentElement.dataset.scene || 'studio');
    if (location.protocol !== 'file:') history.replaceState(history.state, '', url);
  }

  for (const sample of samples) {
    const preview = document.createElement('section');
    preview.className = 'hover-preview contact-preview';
    preview.dataset.preview = sample.dataset.widget;
    preview.append(document.createElement('strong'), document.createElement('span'));
    previews.append(preview);
  }

  const directory = createDirectory(items, seeAll);
  // Drag suppression happens at the button. Only actual clicks reach the panel.
  for (const group of [links, document.querySelector('.case-items')]) {
    group.addEventListener('click', event => {
      const sample = event.target.closest('.shelf-example');
      if (sample) showExample(sample.querySelector('strong').textContent, sample.querySelector('img').src);
    });
  }

  // Distribute the remainder across the first shelves. 7 becomes 4+3 or 3+2+2.
  function groupItems() {
    const total = Math.ceil(count / (wide.matches ? 4 : 3));
    const size = Math.floor(count / total);
    let start = 0;
    pages = Array.from({length: total}, (_, index) => {
      const end = start + size + Number(index < count % total);
      const group = items.slice(start, end);
      start = end;
      return group;
    });
    if (mode === 'featured') pages = [picks.map(i => items[i])];
    pager.classList.toggle('single', pages.length === 1);
    dots.replaceChildren();
    pages.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', (pl ? 'Półka ' : 'Shelf ') + (i + 1));
      dot.addEventListener('click', () => show(i));
      dots.append(dot);
    });
  }

  function show(index) {
    if (links.querySelector('.dragging')) return;
    homeWidgets.hidePreview();
    current = (index + pages.length) % pages.length;
    const visible = pages[current];
    section.dataset.size = visible.length;
    const focused = links.contains(document.activeElement);
    // Put the custom order in the tab sequence as well as on the shelf.
    links.prepend(...visible);
    const positions = { 2: [30, 60], 3: [22, 44.5, 67], 4: [17.5, 35.5, 53.5, 71.5] };
    for (const item of items) {
      const slot = visible.indexOf(item);
      item.hidden = slot === -1;
      item.style.removeProperty('left');
      item.style.removeProperty('top');
      item.classList.remove('last-moved');
      if (item.hidden) continue;
      item.style.setProperty('--slot', positions[visible.length][slot] + '%');
      if (!reducedMotion.matches) {
        item.animate([{opacity: 0, translate: '0 -6px'}, {opacity: 1, translate: '0 0'}],
          {duration: 165, easing: 'ease-out'});
      }
    }
    [...dots.children].forEach((dot, i) => dot.setAttribute('aria-pressed', String(current === i)));
    pager.querySelector('.page-status').textContent = (pl ? 'Półka ' : 'Shelf ') +
      (current + 1) + ' / ' + pages.length + '. ' + visible.map(item => item.innerText).join(', ');
    if (focused) visible[0].focus({preventScroll:true});
  }

  function paintEditor() {
    const featured = draftMode === 'featured';
    for (const button of library.querySelectorAll('[data-mode]')) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === draftMode));
    }
    rows.hidden = !featured;
    apply.disabled = featured && draft.length !== 3;
    message.textContent = featured
      ? (pl ? 'Wybierz trzy projekty w kolejności, w jakiej mają stać na półce. Kliknij ponownie, by usunąć wybór.' :
        'Choose three projects in shelf order. Click a numbered project to remove it before adding another.')
      : (pl ? 'Przeglądaj wszystkie projekty na stronie głównej. Na półce zmieszczą się maksymalnie cztery projekty na komputerze i trzy na telefonie.' :
        'Browse all projects on the homepage. Each shelf holds up to four projects on a wide screen and three on a phone.');
    for (const button of rows.querySelectorAll('button')) {
      const position = draft.indexOf(Number(button.dataset.item));
      button.setAttribute('aria-pressed', String(position >= 0));
      button.dataset.position = position >= 0 ? position + 1 : '';
      button.disabled = draft.length === 3 && position === -1;
    }
  }

  function editShelf() {
    draftMode = mode;
    draft = picks.slice();
    rows.replaceChildren();
    for (let i = 0; i < count; i++) {
      if (i % 3 === 0) {
        const row = document.createElement('div');
        row.className = 'library-row';
        rows.append(row);
      }
      const button = document.createElement('button');
      button.dataset.item = i;
      button.append(items[i].querySelector('img').cloneNode(), names[i].cloneNode(true));
      button.addEventListener('click', () => {
        if (draft.includes(i)) draft.splice(draft.indexOf(i), 1);
        else if (draft.length < 3) draft.push(i);
        paintEditor();
      });
      rows.lastChild.append(button);
    }
    paintEditor();
    library.showModal();
  }

  edit.addEventListener('click', editShelf);
  for (const button of library.querySelectorAll('[data-mode]')) {
    button.addEventListener('click', () => { draftMode = button.dataset.mode; paintEditor(); });
  }
  library.querySelector('.restore').addEventListener('click', () => {
    draft = [0, 1, 2];
    draftMode = 'featured';
    paintEditor();
  });
  apply.addEventListener('click', () => {
    mode = draftMode;
    if (draft.length === 3) picks = draft;
    library.close();
    update(count);
  });

  function update(total, keepPage = false) {
    pl = document.documentElement.lang === 'pl';
    const first = keepPage ? pages[current]?.[0] : items[0];
    count = total;
    for (const sample of samples) {
      const i = items.indexOf(sample);
      names[i].textContent = (pl ? 'Przykład ' : 'Sample ') + String(i + 1).padStart(2, '0');
      const preview = previews.querySelector('[data-preview="' + sample.dataset.widget + '"]');
      preview.firstChild.textContent = names[i].textContent;
      preview.lastChild.textContent = pl ? 'Miejsce na kolejny projekt' : 'Space for a future project';
    }
    picks = [...new Set([...picks, 0, 1, 2].filter(n => Number.isInteger(n) && n >= 0 && n < count))].slice(0, 3);
    const label = pl ? 'Edytuj półkę' : 'Edit shelf';
    library.querySelector('h2').textContent = label;
    edit.querySelector('span').textContent = label;
    edit.title = label;
    library.querySelector('.shelf-mode').setAttribute('aria-label', pl ? 'Typ półki' : 'Shelf type');
    library.querySelector('[data-mode=featured]').textContent = pl ? 'Wybrana trójka' : 'Featured three';
    library.querySelector('[data-mode=paged]').textContent = pl ? 'Wiele półek' : 'Paged shelf';
    library.querySelector('.restore').textContent = pl ? 'Przywróć' : 'Reset';
    apply.textContent = pl ? 'Zastosuj' : 'Apply';
    library.querySelector('.dismiss').setAttribute('aria-label', pl ? 'Zamknij' : 'Close');
    pager.setAttribute('aria-label', pl ? 'Półki z projektami' : 'Project shelves');
    pager.querySelector('.prev').setAttribute('aria-label', pl ? 'Poprzednia półka' : 'Previous shelf');
    pager.querySelector('.next').setAttribute('aria-label', pl ? 'Następna półka' : 'Next shelf');
    const recent = pl ? 'Ostatnie projekty' : 'Recent projects';
    section.querySelector('.recent-note').textContent = recent;
    const heading = section.querySelector('h2');
    heading.removeAttribute('data-copy');
    heading.textContent = recent;
    seeAll.textContent = pl ? 'Zobacz wszystkie projekty' : 'See all projects';
    directory.update(total, mode === 'featured' ? picks : []);
    syncURL();
    groupItems();
    show(Math.max(0, pages.findIndex(group => group.includes(first))));
  }

  library.querySelector('.dismiss').addEventListener('click', () => library.close());
  library.addEventListener('click', e => { if (e.target === library) library.close(); });
  pager.querySelector('.prev').addEventListener('click', () => show(current - 1));
  pager.querySelector('.next').addEventListener('click', () => show(current + 1));
  wide.addEventListener('change', () => update(count, true));
  home.addEventListener('keydown', e => {
    if (pages.length === 1 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      show(current + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });

  // Short horizontal swipes page the shelf. Holding an icon still starts a drag.
  let start;
  let swipeEnded = false;
  section.addEventListener('pointerdown', e => {
    swipeEnded = false;
    if (e.isPrimary && e.pointerType === 'touch' && pages.length > 1 && !pager.contains(e.target)) {
      start = {id:e.pointerId, x:e.clientX, y:e.clientY, time:e.timeStamp};
    }
  });
  section.addEventListener('click', e => {
    if (swipeEnded && e.detail) e.stopPropagation();
  }, true);
  section.addEventListener('pointerup', e => {
    if (start?.id !== e.pointerId) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (e.timeStamp - start.time < 340 && Math.abs(dx) > Math.max(34, 1.5 * Math.abs(dy))) {
      show(current + (dx < 0 ? 1 : -1));
      swipeEnded = true;
    }
    start = null;
  });
  return {update, syncURL};
}
