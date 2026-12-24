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
    directoryTrigger = panels[6].querySelector('.case-items [data-go="' + index + '"]');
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
  return panels[6].querySelector('.book-scene h2');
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
  // Fill the top tier first. Leave a second tier available for moving widgets.
  const columns = 3;
  const rows = Math.max(2, Math.ceil(items.length / columns));
  cabinet.style.setProperty('--rows', rows);
  cabinet.style.setProperty('--columns', columns);
  for (let row = 0; row < rows; row++) {
    const tier = document.createElement('div');
    tier.className = 'tier';
    for (let i = 0; i < columns; i++) {
      const cubby = document.createElement('div');
      cubby.className = 'cubby';
      tier.append(cubby);
    }
    boards.append(tier);
  }

  const buttons = items.map((item, index) => {
    const button = item.cloneNode(true);
    button.style.setProperty('--column', (index % columns + .5) * 100 / columns + '%');
    button.style.setProperty('--level', (Math.floor(index / columns) + 1) * 100 / rows + '%');
    cards.append(previews.querySelector('[data-preview="' + item.dataset.go + '"]').cloneNode(true));
    return button;
  });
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
      const copy = scene.cloneNode(true);
      for (const element of copy.querySelectorAll('[id], [data-go], [data-widget]')) {
        element.removeAttribute('id');
        element.removeAttribute('data-go');
        element.removeAttribute('data-widget');
      }
      copy.querySelector('nav')?.removeAttribute('aria-labelledby');
      miniature.replaceChildren(copy);
      const width = scene.offsetWidth;
      const height = Math.min(scene.offsetHeight, field.offsetHeight);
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
  directoryWidgets.restore = restore;
  reset.addEventListener('click', restore);
  new MutationObserver(() => {
    reset.hidden = !buttons.some(button => button.style.left);
  }).observe(nav, { subtree: true, attributes: true, attributeFilter: ['style'] });

  function localize() {
    reset.textContent = document.documentElement.lang === 'pl' ? 'Ustaw od nowa' : 'Reset positions';
    prepareDirectoryMove(active);
  }
  localize();
  document.addEventListener('portfolio-language', localize);
}
