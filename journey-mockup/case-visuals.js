function framePhone(image) {
  const shell = makeCaseElement('div', null, 'case-device');
  shell.append(image);
  return shell;
}

function renderPhones(items) {
  const gallery = makeCaseElement('div', null, 'case-mobile-gallery');
  for (const item of items) {
    const figure = makeCaseElement('figure');
    const image = new Image();
    image.loading = 'lazy';
    image.alt = '';
    portfolioPreferences.setImage(image, item.poster ?? item.src);
    figure.append(framePhone(image));
    if (item.frames?.length > 1 || item.poster) installDemo(figure, image, item);
    if (!item.hideCaption) figure.append(makeCaseElement('figcaption', item.label));
    else {
      image.alt = item.label;
      image.dataset.copyAlt = item.label;
    }
    gallery.append(figure);
  }
  return gallery;
}

// Play once in view. All frames remain accessible manually with reduced motion.
function installDemo(figure, image, item) {
  const controls = makeCaseElement('div', null, 'case-playback');
  const frames = item.frames;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const play = makeCaseElement('button', 'Play');
  const count = makeCaseElement('span');
  let index = 0, timer, started = false;
  function show(next) {
    index = (next + frames.length) % frames.length;
    portfolioPreferences.setImage(image, frames[index]);
    count.textContent = (index + 1) + '/' + frames.length;
  }
  function stop() {
    clearTimeout(timer);
    timer = null;
    if (!frames) portfolioPreferences.setImage(image, item.poster);
    portfolioPreferences.copy(play, 'Play');
  }
  function start() {
    started = true;
    portfolioPreferences.copy(play, 'Pause');
    if (!frames) {
      portfolioPreferences.setImage(image, item.src);
      timer = setTimeout(stop, item.duration ?? 9000);
      return;
    }
    if (index === frames.length - 1) show(0);
    function next() {
      show(index + 1);
      if (index < frames.length - 1) timer = setTimeout(next, 1650);
      else {
        timer = null;
        portfolioPreferences.copy(play, 'Replay');
      }
    }
    timer = setTimeout(next, 1650);
  }
  play.onclick = () => timer ? stop() : start();
  if (frames) {
    const step = (direction, label, symbol) => {
      const button = makeCaseElement('button');
      button.textContent = symbol;
      button.dataset.copyLabel = label;
      button.onclick = () => {
        started = true;
        stop();
        show(index + direction);
      };
      return button;
    };
    controls.append(step(-1, 'Previous screen', '‹'), count, step(1, 'Next screen', '›'));
    show(0);
  }
  controls.append(play);
  figure.append(controls);
  const visibility = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      if (timer) stop();
    } else if (!started && !motion.matches) start();
  }, { threshold: .2 });
  visibility.observe(figure);
  motion.addEventListener('change', () => { if (motion.matches) stop(); });
}

function renderGuide({src, label, points}) {
  const guide = makeCaseElement('figure', null, 'case-guide');
  const image = new Image();
  image.loading = 'lazy';
  image.alt = label;
  image.dataset.copyAlt = label;
  portfolioPreferences.setImage(image, src);
  const device = framePhone(image);
  const arrows = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  arrows.setAttribute('aria-hidden', 'true');
  guide.append(device, arrows);

  const notes = points.map(point => {
    const right = point.side ? point.side === 'right' : point.x >= 50;
    const note = makeCaseElement('span', point.text, 'case-note');
    note.classList.add(right ? 'from-right' : 'from-left');
    const path = document.createElementNS(arrows.namespaceURI, 'path');
    arrows.append(path);
    guide.append(note);
    return { point, note, right, path };
  });

  // On narrow screens show one direct callout at a time, keeping the capture legible.
  let current = 0;
  const controls = makeCaseElement('div', null, 'case-guide-controls');
  const status = makeCaseElement('span');
  status.setAttribute('aria-live', 'polite');
  function button(label, symbol, direction) {
    const action = makeCaseElement('button');
    action.type = 'button';
    action.textContent = symbol;
    action.dataset.copyLabel = label;
    action.onclick = () => {
      current = (current + direction + notes.length) % notes.length;
      draw();
    };
    return action;
  }
  controls.append(button('Previous hint', '←', -1), status, button('Next hint', '→', 1));
  guide.append(controls);

  function draw() {
    const width = guide.clientWidth;
    if (!width) return;
    const compact = controls.offsetWidth > 0;
    const left = device.offsetLeft + image.offsetLeft;
    const top = device.offsetTop + image.offsetTop;
    const height = image.offsetHeight;
    const phoneWidth = image.offsetWidth;
    if (compact) {
      status.textContent = notes[current].note.textContent;
    }
    for (const right of [false, true]) {
      const side = notes.filter(n => n.right === right);
      side.sort((a,b) => (a.point.at ?? a.point.y) - (b.point.at ?? b.point.y));
      // Fit notes to the actual font and language. Push a crowded group back from the bottom.
      let cursor = 0;
      for (const n of side) {
        n.h = n.note.offsetHeight;
        n.start = Math.max(cursor, top + height * (n.point.at ?? n.point.y) / 100 - n.h / 2);
        cursor = n.start + n.h + 18;
      }
      cursor = device.offsetHeight;
      for (const n of side.reverse()) {
        n.start = Math.min(n.start, cursor - n.h);
        cursor = n.start - 18;
      }
      for (const n of side) {
        const {point, note, path} = n;
        note.style.top = Math.round(n.start) + 'px';
        if (compact && n !== notes[current]) {
          path.removeAttribute('d');
          continue;
        }
        const sign = right ? -1 : 1;
        const x = Math.round(left + phoneWidth * point.x / 100);
        const y = Math.round(top + height * point.y / 100);
        const edge = right ? left + phoneWidth : left;
        const rail = edge - sign * (compact ? 23 : 27);
        const startX = compact ? Math.round(width * (right ? .78 : .22)) : right ? note.offsetLeft - 10 : note.offsetLeft + note.offsetWidth + 10;
        const startY = compact ? controls.offsetTop - 8 : Math.round(n.start + n.h / 2);
        // Pixel arrowhead, drawn on the same centreline as the unframed caption.
        let line = 'M' + startX + ' ' + startY;
        let dx = sign, dy = 0;
        if (point.vertical && point.at != null) {
          dx = 0;
          if (compact) line += 'H' + rail + 'V' + Math.round(top + height * point.at / 100);
          dy = Math.sign(y - (top + height * point.at / 100));
          line += 'H' + x + 'V' + (y - dy * 6);
        } else {
          line += 'H' + rail + 'V' + y + 'H' + (x - sign * 6);
        }
        for (const s of [-1, 1]) {
          line += 'M' + (x - dx * 6) + ' ' + (y - dy * 6);
          for (let i = 0; i < 3; i++) line += 'l' + (-2 * dx) + ' ' + (-2 * dy) + 'l' + (2 * s * dy) + ' ' + (2 * s * dx);
        }
        path.setAttribute('d', line);
      }
    }
  }
  const resize = new ResizeObserver(draw);
  resize.observe(device);
  resize.observe(guide);
  for (const {note} of notes) resize.observe(note);
  // The text may change without changing the note's height.
  new MutationObserver(draw).observe(image, { attributeFilter: ['alt'] });
  return guide;
}

function renderComparison({headers, rows}) {
  const table = makeCaseElement('table', null, 'case-comparison');
  function row(values, header) {
    const tr = makeCaseElement('tr');
    values.forEach((value,i) => {
      const cell = makeCaseElement(header || !i ? 'th' : 'td', value);
      if (header || !i) cell.scope = header ? 'col' : 'row';
      tr.append(cell);
    });
    return tr;
  }
  table.createTHead().append(row(headers, true));
  const body = table.createTBody();
  for (const values of rows) body.append(row(values, false));
  return table;
}

function renderCaseBlocks(block) {
  const content = (block.paragraphs ?? []).map(text => makeCaseElement('p', text));
  for (const { href, label } of block.sources ?? []) {
    const link = makeCaseElement('a', label, 'case-source');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    content.push(link);
  }
  for (const media of block.media ?? []) content.push(renderCaseMedia(media));
  if (block.steps?.length) content.push(renderProcess(block.steps));
  if (block.photos?.length) content.push(renderCasePhotos(block.photos, 'case-screens'));
  if (block.phones?.length) content.push(renderPhones(block.phones));
  if (block.guide) content.push(renderGuide(block.guide));
  if (block.comparison) content.push(renderComparison(block.comparison));
  if (block.equipment?.length) content.push(renderEquipment(block.equipment));
  for (const feature of block.features ?? []) {
    const section = makeCaseElement('section', null, 'case-feature');
    section.append(makeCaseElement('h4', feature.title), ...renderCaseBlocks(feature));
    content.push(section);
  }
  return content;
}
