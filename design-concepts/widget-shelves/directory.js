// The bookcase occupies the open space directly below Home on the site's canvas.
let directoryWidgets;
let directoryTrigger;

function caseReturnIndex(index) {
  return index > 0 && index <= projects.length && history.state?.fromProjects ? 6 : 0;
}

function prepareDirectoryMove(index) {
  directoryWidgets?.hidePreview();
  if (index < 1 || index > projects.length) return;
  const back = panels[index].querySelector('.project-bar button');
  back.dataset.go = caseReturnIndex(index);
  if (back.dataset.go === '6') {
    back.removeAttribute('data-copy');
    back.textContent = document.documentElement.lang === 'pl' ? '← Projekty' : '← Projects';
    const alternate = panels[6].querySelector('.index-content:not([hidden])');
    directoryTrigger = alternate
      ? alternate.querySelector('[data-index="' + (index - 1) + '"]')
      : panels[6].querySelector('.case-items [data-go="' + index + '"]');
  } else {
    portfolioPreferences.copy(back, '← Home');
    directoryTrigger = null;
  }
}

function directoryFocus(index) {
  if (index !== 6) return;
  const target = directoryTrigger;
  directoryTrigger = null;
  if (target?.getClientRects().length) return target;
  return panels[6].querySelector('.index-content:not([hidden]) h2, .book-scene:not([hidden]) h2');
}

function createDirectory(items, seeAll) {
  const panel = panels[6];
  const field = panel.querySelector('.directory');
  const scene = field.querySelector('.book-scene');
  const cabinet = scene.querySelector('.cabinet');
  const boards = scene.querySelector('.boards');
  const nav = scene.querySelector('.case-items');
  const cards = field.querySelector('.previews');
  const reset = panel.querySelector('.reset-case');
  const alternate = field.querySelector('.index-content');
  const tools = document.querySelector('.directory-tools');
  const options = [...tools.querySelectorAll('button')];
  const requested = new URLSearchParams(location.search).get('view');
  let view = options.find(b => b.dataset.layout === requested)?.dataset.layout || 'bookcase';
  let count, picks;

  // Bind once, like Home. The same buttons stay mounted as the count changes.
  const buttons = items.map(item => item.cloneNode(true));
  nav.append(...buttons);
  directoryWidgets = installWidgetField(field, cards, reducedMotion, scene.querySelector('h2'));
  const miniature = document.createElement('section');
  miniature.className = 'hover-preview project-preview index-preview';
  miniature.dataset.preview = seeAll.dataset.go;
  miniature.inert = true;
  previews.append(miniature);

  function previewDirectory(event) {
    if (event.pointerType === 'touch' || home.inert) return;
    if (!miniature.classList.contains('visible')) {
      const current = scene.hidden ? alternate : scene;
      const copy = current.cloneNode(true);
      for (const element of copy.querySelectorAll('[id], [data-go], [data-widget]')) {
        element.removeAttribute('id');
        element.removeAttribute('data-go');
        element.removeAttribute('data-widget');
      }
      copy.querySelector('nav')?.removeAttribute('aria-labelledby');
      miniature.replaceChildren(copy);
      const width = current.offsetWidth;
      const height = Math.min(current.offsetHeight, field.offsetHeight);
      const scale = Math.min(miniature.clientWidth / width, home.clientHeight * .38 / height);
      miniature.style.height = (height * scale + miniature.offsetHeight - miniature.clientHeight) + 'px';
      Object.assign(copy.style, {
        width: width + 'px', height: height + 'px',
        left: (miniature.clientWidth - width * scale) / 2 + 'px',
        transform: 'scale(' + scale + ')',
      });
    }
    const rect = seeAll.getBoundingClientRect();
    const point = event.type === 'focus'
      ? { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
      : { x: event.clientX, y: event.clientY };
    homeWidgets.movePreview(seeAll, rect, point);
  }
  seeAll.addEventListener('pointerenter', previewDirectory);
  seeAll.addEventListener('pointermove', previewDirectory);
  seeAll.addEventListener('focus', e => { if (seeAll.matches(':focus-visible')) previewDirectory(e); });
  for (const type of ['pointerleave', 'blur']) {
    seeAll.addEventListener(type, () => {
      if (miniature.classList.contains('visible')) homeWidgets.hidePreview();
    });
  }

  function restore() {
    directoryWidgets.hidePreview();
    for (const button of buttons) {
      button.style.removeProperty('left');
      button.style.removeProperty('top');
      button.classList.remove('last-moved');
    }
    reset.hidden = true;
  }
  reset.addEventListener('click', restore);
  new MutationObserver(() => {
    reset.hidden = scene.hidden || !buttons.some(button => button.style.left);
  }).observe(nav, { subtree: true, attributes: true, attributeFilter: ['style'] });

  // Read each row left to right. A dot is a group of books, an x is a widget.
  const layouts = {
    wide: {
      3: ['x.x.', '.x..'],
      4: ['x.x.', '.x.x'],
      5: ['x.xx', '.xx.'],
      6: ['x.x.', '.x.x', 'x.x.'],
      7: ['xx.x', '.xx.', 'x..x'],
      8: ['x.x.', '.x.x', 'xx..', '..xx'],
      9: ['xx.x', '.xx.', 'x..x', '.xx.'],
    },
    narrow: {
      3: ['x.x', '.x.'],
      4: ['xx.', '.xx'],
      5: ['x.x', '.x.', 'x.x'],
      6: ['xx.', 'x.x', '.xx'],
      7: ['x.x', 'xxx', '.xx'],
      8: ['x.x', '.xx', 'xx.', 'x.x'],
      9: ['xx.', 'x.x', '.xx', 'xxx'],
    },
  };
  const narrow = matchMedia('(max-width: 580px) and (orientation: portrait)');
  narrow.addEventListener('change', arrange);

  function arrange() {
    const rows = layouts[narrow.matches ? 'narrow' : 'wide'][count];
    const collections = [
      ['spines', 'novels'], ['novels', 'stack'], ['novels', 'volumes'],
      ['stack', 'volumes'], ['volumes', 'spines'], ['spines', 'stack'],
      ['volumes', 'novels'],
    ];
    cabinet.style.setProperty('--rows', rows.length);
    cabinet.style.setProperty('--columns', rows[0].length);
    boards.replaceChildren();
    let next = 0, group = 0;
    rows.forEach((row, y) => {
      const tier = document.createElement('div');
      tier.className = 'tier';
      boards.append(tier);
      [...row].forEach((slot, x) => {
        const cubby = document.createElement('div');
        cubby.className = 'cubby';
        tier.append(cubby);
        if (slot === 'x') {
          const button = buttons[next++];
          button.style.setProperty('--column', (x + .5) * 100 / row.length + '%');
          button.style.setProperty('--level', (y + 1) * 100 / rows.length + '%');
        } else {
          const books = document.createElement('div');
          books.className = 'books';
          for (const type of collections[group++ % collections.length]) {
            const bundle = document.createElement('i');
            bundle.className = type;
            books.append(bundle);
          }
          cubby.append(books);
        }
      });
    });
    restore();
  }

  function render() {
    const pl = document.documentElement.lang === 'pl';
    const labels = pl ? ['Regał', 'Galeria', 'Lista'] : ['Bookcase', 'Gallery', 'List'];
    tools.setAttribute('aria-label', pl ? 'Układ projektów' : 'Project layout');
    reset.textContent = pl ? 'Ustaw od nowa' : 'Reset positions';
    options.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(button.dataset.layout === view));
      button.querySelector('span').textContent = labels[i];
      button.title = labels[i] + ' (' + (i + 1) + ')';
    });
    scene.hidden = view !== 'bookcase';
    alternate.hidden = !scene.hidden;
    panel.setAttribute('aria-labelledby', scene.hidden ? 'alternate-title' : 'index-title');
    reset.hidden = scene.hidden || !buttons.some(button => button.style.left);
    if (!scene.hidden) return;
    const translate = portfolioPreferences.translate;
    const entries = buttons.slice(0, count).map((button, i) => {
      const project = projects[i];
      return {
        name: button.querySelector('strong').textContent,
        logo: button.querySelector('img').src, featured: picks.includes(i),
        category: project ? translate(project.category) : (pl ? 'Miejsce na projekt' : 'Future project'),
        image: project && translate(project.media.poster ?? project.media.src),
        sides: project?.media.sides?.map(translate),
      };
    });
    renderProjectIndex(alternate.querySelector('.project-index'), entries, view, pl, i => {
      if (!projects[i]) showExample(entries[i].name, entries[i].logo);
      else navigateTo(i + 1);
    });
  }

  options.forEach(option => option.addEventListener('click', () => {
    directoryWidgets.hidePreview();
    view = option.dataset.layout;
    panel.scrollTop = 0;
    render();
    const url = new URL(location.href);
    url.searchParams.set('view', view);
    if (location.protocol !== 'file:') history.replaceState(history.state, '', url);
  }));

  function update(total, featured) {
    const changed = count !== total;
    count = total;
    picks = featured;
    directoryWidgets.hidePreview();
    cards.replaceChildren();
    buttons.forEach((button, i) => {
      button.hidden = i >= count;
      button.querySelector('strong').textContent = items[i].querySelector('strong').textContent;
      const key = button.dataset.go || button.dataset.widget;
      const preview = previews.querySelector('[data-preview="' + key + '"]').cloneNode(true);
      preview.classList.remove('visible');
      cards.append(preview);
    });
    if (changed) arrange();
    prepareDirectoryMove(active);
    render();
  }
  return { update };
}
