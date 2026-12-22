function createSectionScroll(reducedMotion) {
  let panel, lenis;

  function activate(next) {
    lenis?.destroy();
    lenis = null;
    panel = next;
    if (!panel || reducedMotion.matches || typeof Lenis !== 'function') return;
    lenis = new Lenis({
      wrapper: panel,
      content: panel.querySelector('.article'),
      autoRaf: true,
      lerp: .105,
      smoothWheel: true,
      syncTouch: false,
      overscroll: false,
    });
  }

  reducedMotion.addEventListener('change', () => activate(panel));
  return activate;
}

function installPixelCursor(viewport, reducedMotion) {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const dot = document.createElement('span');
  dot.className = 'pixel-cursor';
  dot.setAttribute('aria-hidden', 'true');
  document.body.append(dot);
  let frame = 0;
  let previousTime = 0;
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;
  let visible = false;

  function hide() {
    visible = false;
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = 0;
    viewport.classList.remove('has-pixel-cursor');
    dot.classList.remove('visible', 'interactive');
  }

  function tick(time) {
    frame = 0;
    const step = previousTime ? Math.min(time - previousTime, 40) : 16;
    previousTime = time;
    const weight = 1 - Math.exp(-step / 49);
    x += (targetX - x) * weight;
    y += (targetY - y) * weight;
    dot.style.translate = (x - 9) + 'px ' + (y - 9) + 'px';
    if (Math.hypot(targetX - x, targetY - y) > .12) frame = requestAnimationFrame(tick);
    else previousTime = 0;
  }

  viewport.addEventListener('pointermove', event => {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType !== 'mouse') {
      hide();
      return;
    }
    targetX = event.clientX;
    targetY = event.clientY;
    if (!visible) {
      x = targetX;
      y = targetY;
      dot.style.translate = (x - 9) + 'px ' + (y - 9) + 'px';
      visible = true;
      viewport.classList.add('has-pixel-cursor');
      dot.classList.add('visible');
    }
    dot.classList.toggle('interactive', Boolean(event.target.closest('button:not([disabled]), a')));
    if (!frame) frame = requestAnimationFrame(tick);
  });

  viewport.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  finePointer.addEventListener('change', hide);
  reducedMotion.addEventListener('change', hide);
}

function spreadWidgets(items, field, gap = 9) {
  items = items.map(item => ({ ...item }));
  const edges = {
    x: ['left', 'right', 'width'],
    y: ['top', 'bottom', 'height'],
  };

  function room(item, axis, direction) {
    const [start, end, size] = edges[axis];
    return Math.max(0, direction < 0 ? item[axis] - field[start] : field[end] - item[axis] - item[size]);
  }

  for (let pass = 0; pass < 28; pass++) {
    let moved = false;
    for (let i = 0; i < items.length; i++) {
      for (let j = i + 1; j < items.length; j++) {
        const a = items[i], b = items[j];
        const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
        if (overlapX <= 0 || overlapY <= 0) continue;
        const choices = [];
        for (const axis of ['x', 'y']) {
          const size = edges[axis][2];
          for (const [first, second] of [[a, b], [b, a]]) {
            const amount = first[axis] + first[size] + gap - second[axis];
            const before = room(first, axis, -1), after = room(second, axis, 1);
            if (before + after >= amount - .01) choices.push({ first, second, axis, amount, before, after });
          }
        }
        choices.sort((a, b) => a.amount - b.amount);
        const choice = choices[0];
        if (!choice) continue;
        const { first, second, axis, amount, before, after } = choice;
        const left = Math.max(amount - after, Math.min(amount / 2, before));
        first[axis] -= left;
        second[axis] += amount - left;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return items;
}
