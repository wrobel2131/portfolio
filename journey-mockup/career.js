function initializeCareer(panel) {
  let active, card, pinned, timer;

  function position() {
    if (!active) return;
    const panelHeight = panelContentHeight(panel);
    const row = active.closest('li').getBoundingClientRect();
    const anchor = active.getBoundingClientRect();
    // Keep the entire card visible even in a short landscape viewport.
    card.style.zoom = '';
    if (card.offsetHeight > panelHeight - 48) {
      card.style.zoom = (panelHeight - 48) / card.offsetHeight;
    }
    const { width, height } = card.getBoundingClientRect();
    const left = row.left - width - 10;
    const beside = left >= 14;
    const above = anchor.top - 24;
    const below = panelHeight - anchor.bottom - 26;
    const top = beside ? row.top : above >= below
      ? anchor.top - height - 10
      : anchor.bottom + 12;
    const zoom = Number(card.style.zoom) || 1;
    card.style.left = (beside ? left : (innerWidth - width) / 2) / zoom + 'px';
    card.style.top = Math.max(24, Math.min(top, panelHeight - height - 24)) / zoom + 'px';
  }

  function close(restore = false) {
    clearTimeout(timer);
    if (!active) return;
    if (restore) active.focus({ preventScroll: true });
    active.setAttribute('aria-expanded', 'false');
    card.classList.remove('visible');
    card.hidePopover();
    card.style.translate = '';
    active = card = null;
    pinned = false;
  }

  function show(button, pin = false) {
    clearTimeout(timer);
    if (active !== button) {
      close();
      active = button;
      card = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-expanded', 'true');
      card.showPopover();
      card.classList.add('visible');
      position();
    }
    pinned ||= pin;
  }

  for (const button of panel.querySelectorAll('.company')) {
    const preview = document.getElementById(button.getAttribute('aria-controls'));
    preview.tabIndex = -1;
    button.addEventListener('pointerenter', event => {
      if (!pinned && event.pointerType !== 'touch') show(button);
    });
    button.addEventListener('focus', () => {
      if (button.matches(keyboardFocus)) show(button);
    });
    button.addEventListener('click', () => {
      if (active === button && pinned) close();
      else show(button, true);
    });
    button.addEventListener('pointermove', event => {
      if (pinned || active !== button || event.pointerType === 'touch') return;
      const logo = button.closest('li').querySelector('.organization-logo').getBoundingClientRect();
      const name = button.getBoundingClientRect();
      const { offsetX, offsetY } = previewOffset(event, (logo.left + name.right) / 2, (logo.top + logo.bottom) / 2);
      card.style.translate = offsetX + 'px ' + offsetY + 'px';
    });
    preview.addEventListener('pointerenter', () => clearTimeout(timer));
    for (const node of [button, preview]) {
      node.addEventListener('pointerleave', () => {
        if (!pinned && active === button) timer = setTimeout(() => {
          if (!button.matches(keyboardFocus) && !preview.matches(':focus-within')) close();
        }, 200);
      });
      node.addEventListener('focusout', event => {
        if (active === button && event.relatedTarget !== button && !preview.contains(event.relatedTarget)) close();
      });
    }
  }

  document.addEventListener('pointerdown', event => {
    if (active && !active.contains(event.target) && !card.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (active && event.key === 'Escape') {
      event.stopPropagation();
      close(true);
    }
  }, true);
  new MutationObserver(() => { if (panel.inert) close(); }).observe(panel, { attributeFilter: ['inert'] });
  panel.addEventListener('scroll', position);
  window.addEventListener('resize', position);
}
