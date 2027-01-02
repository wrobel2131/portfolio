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
    image.alt = item.label;
    image.dataset.copyAlt = item.label;
    portfolioPreferences.setImage(image, item.poster ?? item.src);
    const device = framePhone(image);
    figure.append(device);
    if (item.video || item.frames?.length > 1 || item.poster) installDemo(device, image, item);
    if (item.tier) {
      const badge = makeCaseElement('figcaption', null, 'case-tier');
      badge.dataset.tier = item.tier;
      badge.textContent = item.tier;
      figure.append(badge);
    }
    gallery.append(figure);
  }
  return gallery;
}

// Keep the original screenshot as the layout anchor, accessible label and static fallback.
function installDemo(container, image, item) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let playing = false;
  let timer;
  let index = 0;
  let video;
  let tap;
  if (item.video) {
    video = makeCaseElement('video');
    video.setAttribute('aria-hidden', 'true');
    video.muted = true;
    video.playsInline = true;
    video.disablePictureInPicture = true;
    video.preload = 'none';
    video.onplaying = () => { video.hidden = false; };
    video.hidden = true;
    video.onended = () => {
      if (playing) timer = setTimeout(playVideo, 950);
    };
    container.append(video);
  }
  if (item.taps) {
    tap = makeCaseElement('span', null, 'case-touch');
    tap.setAttribute('aria-hidden', 'true');
    container.append(tap);
  }

  function playVideo() {
    const src = portfolioPreferences.translate(item.video);
    if (video.getAttribute('src') !== src) {
      video.hidden = true;
      video.src = src;
    }
    video.play().catch(error => {
      if (error.name !== 'AbortError') video.hidden = true;
    });
  }

  function showFrame() {
    const { frames, taps, durations } = item;
    portfolioPreferences.setImage(image, frames[index]);
    const last = index === frames.length - 1;
    const duration = durations?.[index] ?? (last ? 2300 : 1550);
    const point = taps?.[index];
    if (point) {
      const [x, y, gesture] = point;
      tap.style.left = image.offsetLeft + image.offsetWidth * x / 100 + 'px';
      tap.style.top = image.offsetTop + image.offsetHeight * y / 100 + 'px';
      if (gesture === 'hold') {
        const hold = Math.min(duration, 1000);
        tap.animate([
          { opacity: 0, scale: 1.4 },
          { opacity: 1, scale: .9, '--case-hold': '0turn', offset: .15 },
          { opacity: 1, scale: .9, '--case-hold': '1turn', offset: .9 },
          { opacity: 0, scale: 1.2, '--case-hold': '1turn' },
        ], { duration: hold, delay: duration - hold });
      } else tap.animate([
        { opacity: 0, scale: 1.4 },
        { opacity: 1, scale: .8, offset: .48 },
        { opacity: 0, scale: 1.6 },
      ], { duration: 440, delay: Math.max(0, duration - 300) });
    }
    timer = setTimeout(() => {
      index = last ? 0 : index + 1;
      showFrame();
    }, duration);
  }

  function playGif() {
    portfolioPreferences.setImage(image, item.src);
    timer = setTimeout(() => {
      portfolioPreferences.setImage(image, item.poster);
      timer = setTimeout(playGif, 900);
    }, item.duration ?? 5000);
  }

  function sync() {
    const active = visible && !document.hidden && !motion.matches;
    if (active === playing) return;
    playing = active;
    if (!active) {
      clearTimeout(timer);
      video?.pause();
      tap?.getAnimations().forEach(animation => animation.cancel());
      if (video) video.hidden = true;
      index = 0;
      portfolioPreferences.setImage(image, item.poster ?? item.src);
    } else if (video) playVideo();
    else if (item.frames) showFrame();
    else playGif();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= .08;
    sync();
  }, { threshold: .08 });
  observer.observe(container);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  if (video) {
    document.addEventListener('portfolio-language', () => {
      if (!playing) return;
      clearTimeout(timer);
      playVideo();
    });
  }
}

function frameMacBook(image, desktop = true) {
  const shell = makeCaseElement('div', null, 'case-macbook');
  if (desktop) shell.classList.add('mac-desktop');
  shell.append(image);
  return shell;
}

function renderGuide({src, label, points, macbook}) {
  const guide = makeCaseElement('figure', null, 'case-guide');
  const image = new Image();
  image.loading = 'lazy';
  image.alt = label;
  image.dataset.copyAlt = label;
  portfolioPreferences.setImage(image, src);
  const device = macbook ? frameMacBook(image) : framePhone(image);
  const arrows = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  arrows.setAttribute('aria-hidden', 'true');
  guide.append(device, arrows);

  const notes = points.map(point => {
    const right = point.side ? point.side === 'right' : point.x >= 50;
    const note = makeCaseElement('span', point.text, 'case-note');
    note.classList.add(right ? 'from-right' : 'from-left');
    const path = document.createElementNS(arrows.namespaceURI, 'path');
    // Keep the theme-coloured connector separate from the screenshot's fixed colours.
    const halo = path.cloneNode();
    const tip = path.cloneNode();
    halo.classList.add('case-arrow-halo');
    tip.classList.add('case-arrow-tip');
    if (point.darkTarget) {
      halo.classList.add('on-dark');
      tip.classList.add('on-dark');
    }
    arrows.append(path, halo, tip);
    guide.append(note);
    return { point, note, right, path, halo, tip };
  });

  // On narrow screens show one direct callout at a time, keeping the capture legible.
  let current = 0;
  const controls = makeCaseElement('div', null, 'case-guide-controls');
  const status = makeCaseElement('span');
  status.setAttribute('aria-live', 'polite');
  function step(direction) {
    current = (current + direction + notes.length) % notes.length;
    draw();
  }
  function button(label, symbol, direction) {
    const action = makeCaseElement('button');
    action.type = 'button';
    action.textContent = symbol;
    action.dataset.copyLabel = label;
    action.onclick = () => step(direction);
    return action;
  }
  controls.append(button('Previous hint', '←', -1), status, button('Next hint', '→', 1));
  guide.append(controls);

  let swipe;
  guide.addEventListener('touchstart', event => {
    swipe = controls.offsetWidth && event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  guide.addEventListener('touchcancel', () => { swipe = null; });
  guide.addEventListener('touchend', event => {
    if (!swipe) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - swipe.clientX;
    const dy = end.clientY - swipe.clientY;
    swipe = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (event.cancelable) event.preventDefault();
    step(dx < 0 ? 1 : -1);
  }, { passive: false });

  function draw() {
    const width = guide.clientWidth;
    if (!width) return;
    const compact = controls.offsetWidth > 0;
    const left = device.offsetLeft + device.clientLeft + image.offsetLeft;
    const top = device.offsetTop + device.clientTop + image.offsetTop;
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
        const {point, note, path, halo, tip} = n;
        note.style.top = Math.round(n.start) + 'px';
        if (compact && n !== notes[current]) {
          for (const part of [path, halo, tip]) part.removeAttribute('d');
          continue;
        }
        const sign = right ? -1 : 1;
        const x = Math.round(left + phoneWidth * point.x / 100);
        const y = Math.round(top + height * point.y / 100);
        const edge = right ? left + phoneWidth : left;
        const bezel = device.offsetLeft + (right ? device.offsetWidth : 0);
        const rail = macbook ? bezel - sign * Math.min(20, device.offsetLeft - 3) : edge - sign * (compact ? 23 : 27);
        // On mobile the caption sits below the phone. Start directly above
        // its first line, then turn towards the outer edge of the device.
        const startX = compact ? Math.round(status.offsetLeft + status.offsetWidth / 2)
          : right ? note.offsetLeft - 10 : note.offsetLeft + note.offsetWidth + 10;
        const startY = compact ? status.offsetTop - 9 : Math.round(n.start + n.h / 2);
        const origin = compact
          ? `M${startX - 3} ${startY - 3}h6v6h-6Z M${startX} ${startY}V${controls.offsetTop - 23}`
          : `M${startX} ${startY}`;
        // Pixel arrowhead, drawn on the same centreline as the unframed caption.
        const vertical = point.vertical && point.at != null;
        const entryY = vertical ? (compact ? Math.round(top + height * point.at / 100) : startY) : y;
        const dx = vertical ? 0 : sign;
        const dy = vertical ? Math.sign(y - entryY) : 0;
        path.setAttribute('d', `${origin}H${rail}V${entryY}H${bezel}`);
        let line = `M${bezel} ${entryY}H${x - dx * 6}`;
        if (vertical) line += 'V' + (y - dy * 6);
        for (const s of [-1, 1]) {
          line += 'M' + (x - dx * 6) + ' ' + (y - dy * 6);
          for (let i = 0; i < 3; i++) line += 'l' + (-2 * dx) + ' ' + (-2 * dy) + 'l' + (2 * s * dy) + ' ' + (2 * s * dx);
        }
        halo.setAttribute('d', line);
        tip.setAttribute('d', line);
      }
    }
  }
  const resize = new ResizeObserver(draw);
  resize.observe(device);
  resize.observe(image);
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
  const frame = makeCaseElement('div', null, 'case-table-frame');
  frame.append(table);
  return frame;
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
