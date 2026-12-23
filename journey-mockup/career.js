function initializeCareer(panel) {
  let active, card, pinned, timer;

  function position() {
    if (!active) return;
    const row = active.closest('li').getBoundingClientRect();
    const anchor = active.getBoundingClientRect();
    const left = row.left - card.offsetWidth - 10;
    const beside = left >= 14;
    const above = anchor.top - 24;
    const below = innerHeight - anchor.bottom - 26;
    card.style.maxHeight = beside ? '' : Math.max(above, below) + 'px';
    const top = beside ? row.top : above >= below
      ? anchor.top - card.offsetHeight - 10
      : anchor.bottom + 12;
    card.style.left = (beside ? left : (innerWidth - card.offsetWidth) / 2) + 'px';
    card.style.top = Math.max(12, Math.min(top, innerHeight - card.offsetHeight - 14)) + 'px';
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
    preview.tabIndex = 0;
    button.addEventListener('pointerenter', event => {
      if (!pinned && event.pointerType !== 'touch') show(button);
    });
    button.addEventListener('focus', () => show(button));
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
          if (!button.matches(':focus-visible') && !preview.matches(':focus-within')) close();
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
