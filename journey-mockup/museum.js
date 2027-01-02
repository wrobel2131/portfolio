// The museum is the panel directly below Home on the canvas.
let directoryWidgets;
let directoryTrigger;

// Home and the museum directly adjoin each other. A straight pan keeps the
// neighbouring case studies outside the frame throughout the movement.
function prepareMuseumPan(from, to, instant) {
  const vertical = (from === 0 && to === museumIndex) || (from === museumIndex && to === 0);
  const pan = vertical && !instant && !reducedMotion.matches;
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
  return index > 0 && index <= projects.length && history.state?.fromProjects ? museumIndex : 0;
}

function prepareDirectoryMove(index) {
  directoryWidgets?.hidePreview();
  if (index < 1 || index > projects.length) return;
  const back = panels[index].querySelector('.project-bar button');
  back.dataset.go = caseReturnIndex(index);
  if (back.dataset.go === String(museumIndex)) {
    portfolioPreferences.copy(back, '← Projects');
    directoryTrigger = panels[museumIndex].querySelector('.case-items [data-go="' + index + '"]');
  } else {
    portfolioPreferences.copy(back, '← Home');
    directoryTrigger = null;
  }
}

function directoryFocus(index) {
  if (index !== museumIndex) return;
  const target = directoryTrigger;
  directoryTrigger = null;
  if (target?.getClientRects().length) return target;
  return panels[museumIndex].querySelector('.book-scene h2');
}

function projectPreview(project, index) {
  const preview = document.createElement('section');
  preview.className = 'hover-preview project-preview case-preview';
  preview.dataset.preview = String(index + 1);
  const image = new Image(project.media.width, project.media.height);
  image.dataset.previewSrc = project.media.poster ?? project.media.src;
  image.alt = '';
  const visual = project.media.sides ? renderPhoneGroup(project.media, image, true) : image;
  if (project.media.macbook) {
    const previewFrame = makeCaseElement('div', null, 'case-preview-image mac-preview');
    previewFrame.append(frameMacBook(image));
    preview.append(previewFrame);
  } else {
    visual.classList.add('case-preview-image');
    preview.append(visual);
  }
  const caption = document.createElement('div');
  caption.className = 'preview-caption';
  const title = document.createElement('strong');
  title.textContent = project.title;
  const category = document.createElement('span');
  portfolioPreferences.copy(category, project.category);
  caption.append(title, category);
  preview.append(caption);
  return preview;
}

function createDirectory(seeAll) {
  const panel = panels[museumIndex];
  const field = panel.querySelector('.directory');
  const scene = field.querySelector('.book-scene');
  const nav = scene.querySelector('.case-items');
  const cards = field.querySelector('.previews');
  const widgets = [...nav.querySelectorAll('.hotspot')];
  cards.append(...projects.map(projectPreview));
  scene.dataset.count = widgets.length;
  directoryWidgets = installWidgetField(field, cards, reducedMotion, scene.querySelector('h2'));
  new ResizeObserver(() => {
    layoutMuseum(scene, widgets);
    directoryWidgets.refreshPreview();
  }).observe(scene);
  // Escape restores focus before the camera has arrived at the museum.
  track.addEventListener('transitionend', event => {
    if (event.target === track && event.propertyName === 'transform') directoryWidgets.refreshPreview();
  });
  const miniature = document.createElement('section');
  miniature.className = 'hover-preview project-preview index-preview';
  miniature.dataset.preview = seeAll.dataset.go;
  miniature.inert = true;
  previews.append(miniature);

  function previewDirectory(event) {
    if (event.pointerType === 'touch' || home.inert) return;
    const rect = seeAll.getBoundingClientRect();
    if (!miniature.classList.contains('visible')) {
      miniature.style.removeProperty('width');
      const width = scene.offsetWidth;
      const height = Math.min(scene.offsetHeight, field.offsetHeight);
      // Fit the room under the desktop link, or above the centered mobile link.
      // Match the frame to the room's aspect ratio so it has no empty sidebars.
      const gapBelow = home.getBoundingClientRect().bottom - rect.bottom;
      const below = gapBelow > home.clientHeight * .2 && gapBelow > 110;
      const frame = miniature.offsetWidth - miniature.clientWidth;
      const available = below ? gapBelow - 32 - frame : home.clientHeight * .38;
      const scale = Math.min(miniature.clientWidth / width, available / height);
      seeAll.dataset.previewSide = below ? 'below' : 'above';
      miniature.style.width = width * scale + frame + 'px';
      miniature.style.height = height * scale + frame + 'px';

      // Size the copy off-DOM so its first layout already matches the room.
      const copy = scene.cloneNode(true);
      for (const element of copy.querySelectorAll('[id], [href], [data-go]')) {
        element.removeAttribute('id');
        element.removeAttribute('href');
        element.removeAttribute('data-go');
      }
      copy.querySelector('nav')?.removeAttribute('aria-labelledby');
      Object.assign(copy.style, {
        width: width + 'px', height: height + 'px',
        left: '0',
        transform: 'scale(' + scale + ')',
      });
      miniature.replaceChildren(copy);
    }
    const point = event.type === 'focus'
      ? { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 }
      : { x: event.clientX, y: event.clientY };
    homeWidgets.movePreview(seeAll, rect, point);
  }
  seeAll.addEventListener('pointerenter', previewDirectory);
  seeAll.addEventListener('pointermove', previewDirectory);
  seeAll.addEventListener('focus', e => { if (seeAll.matches(keyboardFocus)) previewDirectory(e); });
  for (const type of ['pointerleave', 'blur']) {
    seeAll.addEventListener(type, () => {
      if (miniature.classList.contains('visible')) homeWidgets.hidePreview();
    });
  }

  document.addEventListener('portfolio-language', () => prepareDirectoryMove(active));
}

// Project the checkerboard once per layout, using the original 60° tilt
// and 90cqh perspective. Overlapping row and column bands cancel via evenodd.
function layoutFloor(floor, sceneHeight) {
  const width = floor.clientWidth, height = floor.clientHeight;
  if (!width || !height || !sceneHeight) return;
  const tile = width * .06;
  const distance = .9 * sceneHeight;
  const spread = 1 + height * Math.sqrt(3) / distance;
  const x = (column, scale) => width / 2 + column * tile * scale;
  const y = row => {
    const depth = row * tile;
    const denominator = 2 - Math.sqrt(3) * depth / distance;
    return denominator > 0 ? Math.min(height, depth / denominator) : height;
  };
  let path = '';
  for (let col = -8; col <= 8; col += 2) {
    path += `M${x(col, 1)} 0h${tile}L${x(col + 1, spread)} ${height}H${x(col, spread)}Z`;
  }
  for (let row = 1; y(row) < height; row += 2) {
    path += `M0 ${y(row)}H${width}V${y(row + 1)}H0Z`;
  }
  const svg = floor.querySelector('svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.querySelector('path').setAttribute('d', path);
}

// The glass arches line up with the gaps in the back row, leaving the
// artwork silhouetted against the quiet parts of the gallery wall.
function layoutMuseum(scene, widgets) {
  const count = widgets.length;
  const wide = scene.clientWidth >= scene.clientHeight &&
    (scene.clientWidth >= 700 || scene.clientWidth > 1.3 * scene.clientHeight);
  const rows = Math.ceil(count / (wide ? 5 : 3));
  scene.dataset.museumRows = rows;
  const art = scene.querySelector('.museum-art');
  const windows = art.querySelector('.museum-windows');
  const stands = art.querySelector('.museum-plinths');
  const lights = art.querySelector('.museum-lights');
  const barrier = art.querySelector('.museum-barrier');
  // In a single portrait row the arches sit above the icons. Elsewhere,
  // leave a small gap on each side of the icon at its actual rendered size.
  const above = rows === 1 && scene.clientHeight >= scene.clientWidth;
  const frame = widgets[0].querySelector('.hotspot-art').clientHeight;
  const clearance = above ? 0 : frame * 1.12 + 8;
  const frontCount = count - Math.round(count * (rows - 1) / rows);
  const spans = Math.max(frontCount, Math.round(barrier.clientWidth / (4.4 * Math.max(1, barrier.clientHeight))));
  const roomHeight = stands.clientHeight;
  const tall = roomHeight > scene.clientWidth * 1.3;
  const shallow = roomHeight < 250;
  layoutFloor(art.querySelector('.museum-floor'), scene.clientHeight);
  windows.replaceChildren();
  stands.replaceChildren();
  lights.replaceChildren();
  // Align posts with the gaps in the front row, adding posts for panoramic views.
  barrier.replaceChildren(...Array.from({ length: spans }, () => document.createElement('i')));

  // Display height, top edge of the pedestal and its foot, in hall percentages.
  const tiers = [
    [tall ? { level: 60, spread: 8, foot: 82 } :
      shallow ? { level: 52, spread: 8, foot: 87 } : { level: 57, spread: 11, foot: 86 }],
    [{ level: 34, spread: 3.8, foot: 49 }, { level: 72, spread: 5, foot: 90 }],
    [{ level: 23, spread: 2, foot: 35 }, { level: 51, spread: 2.5, foot: 63 },
      { level: 78, spread: 3, foot: 91 }],
  ][rows - 1];
  const profiles = [[], [0], [-.65, .6], [.32, -1, .72],
    [.65, -.82, -.2, .95], [.6, -.36, -1, -.06, .83]];
  let index = 0;
  tiers.forEach(({ level, spread, foot }, row) => {
    const n = Math.round(count * (row + 1) / rows) - index;
    const front = row === rows - 1;
    const stride = (front ? 90 : 80 + row * 5) / n;
    // A held icon grows by 12% around its center and lifts by 12px.
    // Keep the sill above its top edge with a little room for the plinth rim.
    const sill = roomHeight * (level - spread) / 100 - frame * 1.06 - 18;
    for (let col = 0; col < n; col++) {
      const x = 50 + (col - (n - 1) / 2) * stride;
      const shape = profiles[n][row % 2 ? n - 1 - col : col];
      const y = level + shape * spread;
      const stand = document.createElement('div');
      stand.style.left = x + '%';
      stand.style.top = y + '%';
      stand.style.height = (foot + shape * spread * .25 - y) + '%';
      stand.style.setProperty('--span', stride * .76 + '%');

      // Point the visible sides towards the center of the room. Both skew
      // angles project the same depth onto the top, edge and foot.
      const slope = (50 - x) / 30;
      stand.dataset.side = slope > 0 ? 'right' : slope < 0 ? 'left' : 'center';
      stand.style.setProperty('--reach', Math.abs(slope));
      stand.style.setProperty('--top-angle', -Math.atan(slope) + 'rad');
      if (slope) stand.style.setProperty('--side-angle', -Math.atan(1 / slope) + 'rad');
      stand.innerHTML = '<i class="museum-shaft"></i><i class="museum-cap"></i><i class="museum-foot"></i>';
      stands.append(stand);

      if (!row) {
        const fixture = document.createElement('div');
        fixture.style.left = x + '%';
        fixture.style.height = y + '%';
        fixture.style.setProperty('--span', stride * .95 + '%');
        fixture.innerHTML = '<i class="museum-beam"></i><i class="museum-lamp"></i>';
        lights.append(fixture);
      }
      const widget = widgets[index++];
      widget.style.setProperty('--museum-x', x + '%');
      widget.style.setProperty('--museum-y', y + '%');
      if (!row && col) {
        const arch = document.createElement('i');
        arch.style.left = (x - stride / 2) + '%';
        if (above) arch.style.setProperty('--sill', sill + 'px');
        arch.style.setProperty('--span', `min(${stride * .6}cqw, ${stride}cqw - ${clearance}px)`);
        windows.append(arch);
      }
    }
  });
}
