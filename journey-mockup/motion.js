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

function installPixelCursor(reducedMotion) {
  const root = document.body;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const dot = document.createElement('span');
  dot.className = 'pixel-cursor';
  dot.setAttribute('aria-hidden', 'true');
  root.append(dot);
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
    root.classList.remove('has-pixel-cursor');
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

  function follow(event) {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType !== 'mouse') {
      hide();
      return;
    }
    // A modal lives in the browser's top layer, above any page z-index.
    const layer = event.target.closest('dialog[open]') || root;
    if (dot.parentElement !== layer) layer.append(dot);
    targetX = event.clientX;
    targetY = event.clientY;
    if (!visible) {
      x = targetX;
      y = targetY;
      dot.style.translate = (x - 9) + 'px ' + (y - 9) + 'px';
      visible = true;
      root.classList.add('has-pixel-cursor');
      dot.classList.add('visible');
    }
    dot.classList.toggle('interactive', Boolean(event.target.closest('button:not([disabled]), a, summary')));
    if (!frame) frame = requestAnimationFrame(tick);
  }

  root.addEventListener('pointerover', follow);
  root.addEventListener('pointermove', follow);
  root.addEventListener('pointerleave', hide);
  root.addEventListener('close', event => {
    if (dot.parentElement === event.target) hide();
  }, true);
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
    if (item.pinned) return 0;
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

function previewOffset(point, midX, midY) {
  return {
    offsetX: Math.max(-13, Math.min(13, (point.x - midX) * .28)),
    offsetY: Math.max(-11, Math.min(11, (point.y - midY) * .28))
  };
}

// Content can scroll under the signature, but previews and drag targets should stay clear.
function panelContentHeight(panel) {
  return panel.clientHeight - parseFloat(getComputedStyle(panel).paddingBottom);
}

function installWidgetField(fieldElement, previews, reducedMotion, heading) {
  const panel = fieldElement.closest('.panel');
  const isDirectory = fieldElement.classList.contains('directory');
  const narrowScreen = matchMedia('(max-width: 650px)');
  const toolbar = panel.querySelector(':scope > .project-bar');
  const hotspots = [...fieldElement.querySelectorAll('.hotspot')];
  let hoverTarget;
  let previewState;
  let previewFrame = 0;

  // The navigation group sets the initial positions, not the limits of a drag.
  // Use the visible panel even for equipment partway down a scrolled case study.
  function visibleArea() {
    const bounds = panel.getBoundingClientRect();
    return {
      left: bounds.left, right: bounds.left + panel.clientWidth,
      top: toolbar ? toolbar.getBoundingClientRect().bottom : bounds.top,
      bottom: bounds.top + panelContentHeight(panel),
    };
  }

  function hidePreview() {
    hoverTarget = null;
    previewState?.element.classList.remove('visible');
    previewState = null;
    cancelAnimationFrame(previewFrame);
    previewFrame = 0;
  }

  function paintPreview(time) {
    previewFrame = 0;
    const state = previewState;
    if (!state) return;
    const step = state.time ? Math.min(time - state.time, 34) : 16;
    const distance = Math.hypot(state.toX - state.x, state.toY - state.y);
    const blend = distance < .15 || reducedMotion.matches ? 1 : 1 - Math.exp(-step / 63);
    state.x += (state.toX - state.x) * blend;
    state.y += (state.toY - state.y) * blend;
    state.element.style.translate = state.x + 'px ' + state.y + 'px';
    if (blend < 1) {
      state.time = time;
      previewFrame = requestAnimationFrame(paintPreview);
    } else state.time = 0;
  }

  function movePreview(widget, target, point, remeasure = false) {
    if (panel.inert) return;
    const fresh = previewState?.widget !== widget;
    // Keep the same card geometry from pointer hover through pickup and release.
    const followPointer = isDirectory && narrowScreen.matches &&
      (drag?.object === widget || !widget.matches(keyboardFocus));
    const measure = fresh || remeasure || previewState?.followPointer !== followPointer;
    if (fresh) {
      hidePreview();
      const element = [...previews.children].find(card => card.dataset.preview === (widget.dataset.widget || widget.dataset.go));
      if (!element) return;
      for (const image of element.querySelectorAll('[data-preview-src]')) {
        portfolioPreferences.setImage(image, image.dataset.previewSrc);
        delete image.dataset.previewSrc;
      }
      previewState = { widget, element };
    }
    const state = previewState;
    state.point = point;
    if (measure) {
      state.followPointer = followPointer;
      state.element.classList.toggle('pointer-preview', followPointer);
      cancelAnimationFrame(previewFrame);
      previewFrame = 0;
      state.time = 0;
      state.side = null;
      state.field = visibleArea();
      state.origin = previews.getBoundingClientRect();
      state.heading = heading?.getBoundingClientRect();
      state.width = state.element.offsetWidth;
      state.height = state.element.offsetHeight;
      // On phones the card spans most of the row. Only the active icon needs clearance.
      state.neighbors = followPointer ? [] : hotspots.filter(item => item !== widget).map(item => item.getBoundingClientRect());
    }
    const { field, heading: headingBounds, width, height } = state;
    // Hover may precede pickup, so ignore cached neighbors only while dragging.
    const neighbors = drag?.moved ? [] : state.neighbors;
    const inset = 9;
    const gap = 9;
    const midX = (target.left + target.right) / 2;
    const midY = (target.top + target.bottom) / 2;
    const { offsetX, offsetY } = previewOffset(point, midX, midY);
    const minY = (isDirectory ? headingBounds.bottom : field.top) + inset;
    const maxY = field.bottom - height - inset;
    const clampX = x => Math.max(field.left + inset, Math.min(field.right - width - inset, x));
    const centerX = clampX(midX - width / 2 + offsetX);
    let above = target.top - height - gap + offsetY;
    let below = target.bottom + gap + offsetY;
    if (isDirectory) {
      // An adjacent exhibit can still be raised by keyboard focus.
      // Reserve the maximum lift (12px at 112%) across the card's span.
      const lift = 12 + (target.bottom - target.top) * .06;
      const row = neighbors.filter(item => item.right + gap > centerX && item.left < centerX + width + gap);
      above = Math.min(target.top, ...row.map(item => item.top)) - lift - height - gap + Math.min(0, offsetY);
      below = Math.max(target.bottom, ...row.map(item => item.bottom)) + gap + Math.max(0, offsetY);
    }
    const options = [
      ['right', target.right + gap + offsetX, midY - height / 2 + offsetY],
      ['left', target.left - width - gap + offsetX, midY - height / 2 + offsetY],
      ['above', centerX, above],
      ['below', widget.dataset.previewSide === 'below' ? target.left + offsetX : centerX, below],
    ];
    let best;
    let current;
    let preferred;
    const preferredSide = widget.dataset.previewSide || 'above';
    for (const [side, proposedX, proposedY] of options) {
      const x = clampX(proposedX);
      const y = Math.max(minY, Math.min(maxY, proposedY));
      const rect = { left: x, right: x + width, top: y, bottom: y + height };
      const primaryShift = side === 'right' || side === 'left' ? Math.abs(x - proposedX) : Math.abs(y - proposedY);
      const headingCover = headingBounds ? intersectionArea(rect, headingBounds) : 0;
      const widgetCover = intersectionArea(rect, target);
      const obstruction = headingCover * .035 + widgetCover * .07;
      const crowding = neighbors.reduce((total, item) => total + intersectionArea(rect, item), 0);
      const score = primaryShift * 2 + obstruction + crowding * (isDirectory ? .07 : .002) +
        Math.hypot(x + width / 2 - midX, y + height / 2 - midY) * .12;
      const clear = !isDirectory || (!crowding && !widgetCover && !headingCover);
      const candidate = { side, x, y, score, primaryShift, headingCover, clear };
      if (side === state.side) current = candidate;
      if (clear && side === preferredSide && primaryShift < 12 && headingCover < 250 && widgetCover === 0) {
        preferred = candidate;
      }
      if (!best || (clear !== best.clear ? clear : score < best.score)) best = candidate;
    }
    if (measure && preferred) best = preferred;
    // Hold on to the chosen side through small movements and borderline fits.
    if (followPointer) {
      // Leave space for the lifted icon and avoid flipping at the boundary.
      if (preferred && above >= minY + (state.side === 'below' ? 12 : 0)) best = preferred;
      else if (current?.clear && current.primaryShift === 0) best = current;
    } else if (current?.clear && ((current.primaryShift < 23 && current.headingCover < 700) || current.score < best.score + 34)) best = current;
    state.side = best.side;
    state.toX = best.x - state.origin.left;
    state.toY = best.y - state.origin.top;
    if (measure) {
      state.x = state.toX;
      state.y = state.toY;
      state.element.dataset.enterFrom = best.side;
      state.element.style.translate = state.x + 'px ' + state.y + 'px';
      state.element.classList.add('visible');
    } else if (reducedMotion.matches) {
      paintPreview(0);
    } else if (!previewFrame) previewFrame = requestAnimationFrame(paintPreview);
    hoverTarget = widget;
  }

  function refreshPreview() {
    if (!previewState || drag) return;
    const { widget, point } = previewState;
    const hovered = widget.matches(':hover');
    if (panel.inert || (!hovered && !widget.matches(keyboardFocus))) return hidePreview();
    const bounds = widget.getBoundingClientRect();
    const center = { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
    movePreview(widget, bounds, hovered ? point : center, true);
  }

  let drag;
  let queuedFrame = 0;
  let suppressedWidget;
  let suppressUntil = 0;

  function intersectionArea(a, b) {
    return Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) *
      Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  }

  function applyDrag() {
    queuedFrame = 0;
    if (!drag?.moved) return;
    const { object, bounds, field, dx, dy } = drag;
    const x = Math.max(field.left - bounds.left, Math.min(field.right - bounds.right, dx));
    const y = Math.max(field.top - bounds.top, Math.min(field.bottom - bounds.bottom, dy));
    drag.x = x;
    drag.y = y;
    object.style.translate = x + 'px ' + y + 'px';
    movePreview(object, { left: bounds.left + x, right: bounds.right + x,
      top: bounds.top + y, bottom: bounds.bottom + y },
      { x: drag.startX + x, y: drag.startY + y });
  }

  function settleWidget(object, field, bounds, dx, dy) {
    const left = Math.max(field.left, Math.min(field.right - bounds.width, bounds.left + dx));
    const top = Math.max(field.top, Math.min(field.bottom - bounds.height, bounds.top + dy));
    const previous = hotspots.map(widget => ({ widget, rect: widget.getBoundingClientRect() }));
    const starts = previous.map(({ widget, rect }) => ({
      widget, pinned: widget === object, width: rect.width, height: rect.height,
      x: widget === object ? left : rect.left,
      y: widget === object ? top : rect.top,
    }));
    const spread = spreadWidgets(starts, field);
    spread.forEach(({ widget, x, y, width, height }, index) => {
      const old = previous[index].rect;
      if (widget !== object && Math.hypot(x - old.left, y - old.top) < .1) return;
      // Keep each button in its original navigation group. Position it relative
      // to that group, even when its visual position ends up outside the group.
      const parent = widget.closest('.hotspots').getBoundingClientRect();
      widget.style.left = 100 * (x - parent.left + width / 2) / parent.width + '%';
      widget.style.top = 100 * (y - parent.top + height / 2) / parent.height + '%';
      const shiftX = old.left - x, shiftY = old.top - y;
      if (!reducedMotion.matches && Math.hypot(shiftX, shiftY) >= 1) {
        widget.animate([
          { translate: shiftX + 'px ' + shiftY + 'px' },
          { translate: (-shiftX * .065) + 'px ' + (-shiftY * .065) + 'px', offset: .78 },
          { translate: '0px 0px' },
        ], { duration: 330, easing: 'cubic-bezier(.2,.7,.25,1)' });
      }
    });
  }

  for (const object of hotspots) {
    function showCenteredPreview() {
      const bounds = object.getBoundingClientRect();
      movePreview(object, bounds, { x: (bounds.left + bounds.right) / 2, y: (bounds.top + bounds.bottom) / 2 });
    }
    const previewButton = object.matches('button[data-widget][aria-describedby]');
    if (object.matches('a') || previewButton) object.addEventListener('focus', () => {
      if (object.matches(keyboardFocus)) showCenteredPreview();
    });
    object.addEventListener('blur', () => {
      if (!drag && hoverTarget === object) hidePreview();
    });
    object.addEventListener('pointerenter', event => {
      if (drag || event.pointerType === 'touch') return;
      movePreview(object, object.getBoundingClientRect(), { x: event.clientX, y: event.clientY });
    });
    object.addEventListener('pointerleave', () => {
      if (!drag && hoverTarget === object) hidePreview();
    });
    const canDrag = enableTouchHold(object, () => {
      if (drag?.object !== object) return;
      drag.moved = true;
      object.classList.add('dragging');
      if (isDirectory && narrowScreen.matches) {
        movePreview(object, drag.bounds, { x: drag.startX, y: drag.startY });
      } else showCenteredPreview();
    });
    object.addEventListener('pointerdown', event => {
      if (event.button !== 0 || drag) return;
      suppressedWidget = null;
      const bounds = object.getBoundingClientRect();
      drag = { object, bounds, field: visibleArea(), id: event.pointerId,
        startX: event.clientX, startY: event.clientY, dx: 0, dy: 0, moved: false };
      object.setPointerCapture(event.pointerId);
    });
    object.addEventListener('pointermove', event => {
      if (!drag || drag.id !== event.pointerId || drag.object !== object) {
        if (!drag && hoverTarget === object && event.pointerType !== 'touch') {
          movePreview(object, object.getBoundingClientRect(), { x: event.clientX, y: event.clientY });
        }
        return;
      }
      if (!canDrag(event)) return;
      drag.dx = event.clientX - drag.startX;
      drag.dy = event.clientY - drag.startY;
      if (!drag.moved && Math.hypot(drag.dx, drag.dy) < 5) return;
      if (!drag.moved) {
        drag.moved = true;
        object.classList.add('dragging');
      }
      if (!queuedFrame) queuedFrame = requestAnimationFrame(applyDrag);
    });
    function finishDrag(event) {
      if (!drag || drag.id !== event.pointerId || drag.object !== object) return;
      cancelAnimationFrame(queuedFrame);
      queuedFrame = 0;
      if (drag.moved) {
        suppressedWidget = object;
        suppressUntil = performance.now() + 500;
        if (event.type === 'pointerup') {
          drag.dx = event.clientX - drag.startX;
          drag.dy = event.clientY - drag.startY;
          applyDrag();
          settleWidget(object, drag.field, drag.bounds, drag.x, drag.y);
          // Keep the most recently moved item reachable if two widgets meet.
          for (const widget of hotspots) widget.classList.toggle('last-moved', widget === object);
        }
      }
      object.style.translate = '';
      object.classList.remove('dragging');
      const released = drag.moved && event.type === 'pointerup' && event.pointerType === 'mouse';
      drag = null;
      if (released && object.matches(':hover')) {
        movePreview(object, object.getBoundingClientRect(), { x: event.clientX, y: event.clientY });
      } else if (released || event.type === 'pointercancel' || event.pointerType === 'touch') hidePreview();
    }
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      object.addEventListener(event, finishDrag);
    }
    function suppressDragActivation(event) {
      if (object !== suppressedWidget || event.detail === 0 || performance.now() > suppressUntil) return;
      event.preventDefault();
      event.stopPropagation();
    }
    object.addEventListener('click', suppressDragActivation);
    if (previewButton) {
      object.addEventListener('click', showCenteredPreview);
      object.addEventListener('keydown', event => {
        if (event.key === 'Escape' && hoverTarget === object) {
          event.stopPropagation();
          hidePreview();
        }
      });
    }
    object.addEventListener('auxclick', suppressDragActivation);
    object.addEventListener('keydown', event => {
      const step = { ArrowLeft: [-18, 0], ArrowRight: [18, 0], ArrowUp: [0, -18], ArrowDown: [0, 18] }[event.key];
      if (!event.altKey || !step) return;
      event.preventDefault();
      settleWidget(object, visibleArea(), object.getBoundingClientRect(), ...step);
      hidePreview();
    });
  }

  narrowScreen.addEventListener('change', () => {
    for (const object of hotspots) {
      object.style.removeProperty('left');
      object.style.removeProperty('top');
    }
    if (!isDirectory) hidePreview();
  });
  panel.addEventListener('scroll', () => {
    if (!drag) hidePreview();
  }, { passive: true });

  window.addEventListener('resize', () => {
    // The museum repositions its open card once the exhibits have been laid out.
    if (!isDirectory) hidePreview();
    // Hidden cards still contribute to scroll width at their old coordinates.
    for (const card of previews.children) {
      if (card !== previewState?.element) card.style.removeProperty('translate');
    }
    if (drag || !hotspots.some(widget => widget.style.left)) return;
    const field = visibleArea();
    for (const object of hotspots) {
      if (!object.style.left) continue;
      const bounds = object.getBoundingClientRect();
      const outsideX = bounds.left < field.left || bounds.right > field.right;
      const scrolledAway = bounds.bottom <= field.top || bounds.top >= field.bottom;
      // Keep equipment beside its chapter even when resizing from another chapter.
      if (scrolledAway && !panel.classList.contains('home')) {
        if (outsideX) settleWidget(object, { ...field, top: bounds.top, bottom: bounds.bottom }, bounds, 0, 0);
      } else if (outsideX || bounds.top < field.top || bounds.bottom > field.bottom) {
        settleWidget(object, field, bounds, 0, 0);
      }
    }
  });

  return { hidePreview, movePreview, refreshPreview };
}
