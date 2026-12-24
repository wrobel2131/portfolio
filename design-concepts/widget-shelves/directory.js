// The bookcase occupies the open space directly below Home on the site's canvas.
let directoryWidgets;
let directoryTrigger;

// Home and the museum directly adjoin each other. A straight pan keeps the
// neighbouring case studies outside the frame throughout the movement.
function prepareMuseumPan(from, to, instant) {
  const vertical = (from === 0 && to === 6) || (from === 6 && to === 0);
  const pan = vertical && !instant && !reducedMotion.matches &&
    panels[6].querySelector('.book-scene').dataset.layout === 'museum';
  track.classList.toggle('museum-pan', pan);
  return pan;
}

function followMuseumPan() {
  const slide = () => track.getAnimations().find(a => a.transitionProperty === 'transform');
  const movement = slide();
  // An immediate reversal cancels this transition and starts another one.
  const restore = () => {
    if (!slide()) track.classList.remove('museum-pan');
  };
  if (movement) movement.finished.then(restore, restore);
  else restore();
}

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
  const buttons = items.map(item => {
    const button = item.cloneNode(true);
    cards.append(previews.querySelector('[data-preview="' + item.dataset.go + '"]').cloneNode(true));
    return button;
  });
  // The actual portfolio never creates the six demo buttons or loads their art.
  if (new URLSearchParams(location.search).get('compare') === '1') {
    addDemoProjects(nav, cards, buttons);
  }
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
  function arrange() {
    const visible = buttons.filter(button => !button.hidden);
    const layouts = {
      map: layoutTrail, exhibit: layoutExhibit, museum: layoutMuseum,
      orbit: layoutOrbit, bookcase: layoutBookcase,
    };
    layouts[scene.dataset.layout](scene, visible);
  }

  function layoutBookcase(scene, visible) {
    const columns = 3;
    const rows = Math.max(2, Math.ceil(visible.length / columns));
    cabinet.style.setProperty('--rows', rows);
    cabinet.style.setProperty('--columns', columns);
    if (boards.childElementCount !== rows) {
      boards.replaceChildren();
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
    }
    visible.forEach((button, index) => {
      button.style.setProperty('--column', (index % columns + .5) * 100 / columns + '%');
      button.style.setProperty('--level', (Math.floor(index / columns) + 1) * 100 / rows + '%');
    });
  }

  directoryWidgets.layout = (id, count) => {
    const total = Math.min(buttons.length, Math.max(items.length, count));
    scene.dataset.layout = id;
    scene.dataset.count = total;
    buttons.forEach((button, i) => button.hidden = i >= total);
    arrange();
  };
  new ResizeObserver(arrange).observe(scene);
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

function addDemoProjects(nav, previews, buttons) {
  const dialog = document.getElementById('demo-details').content.firstElementChild.cloneNode(true);
  document.body.append(dialog);
  const title = dialog.querySelector('h2');
  const template = document.getElementById('demo-project');
  for (let i = buttons.length + 1; i <= 9; i++) {
    const button = template.content.firstElementChild.cloneNode(true);
    button.dataset.widget = 'sample-' + i;
    button.querySelector('img').src = '../design-concepts/widget-shelves/art/samples/' + i + '.svg';
    const name = 'Sample 0' + i;
    button.querySelector('strong').textContent = name;
    const preview = document.createElement('section');
    preview.className = 'hover-preview contact-preview';
    preview.dataset.preview = button.dataset.widget;
    preview.append(button.querySelector('strong').cloneNode(true), document.createElement('span'));
    previews.append(preview);
    buttons.push(button);
  }

  function localize() {
    const pl = document.documentElement.lang === 'pl';
    const message = pl ? 'Przykładowy projekt do testowania układu.' : 'A demo project for testing the layout.';
    dialog.querySelector('p').textContent = message;
    dialog.querySelector('button').textContent = pl ? 'Zamknij' : 'Close';
    for (const span of previews.querySelectorAll('.contact-preview span')) span.textContent = message;
  }
  localize();
  document.addEventListener('portfolio-language', localize);
  nav.addEventListener('click', event => {
    const demo = event.target.closest('.demo-project');
    if (!demo) return;
    directoryWidgets.hidePreview();
    dialog.querySelector('img').src = demo.querySelector('img').src;
    title.textContent = demo.querySelector('strong').textContent;
    dialog.showModal();
  });
}
