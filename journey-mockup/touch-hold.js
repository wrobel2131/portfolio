// Leave scrolling native until a stationary press has picked the item up.
function enableTouchHold(item, onLift) {
  let press;
  let suppressClickUntil = 0;
  function cancel() {
    clearTimeout(press?.timer);
    item.classList.remove('lifted');
    press = null;
  }
  item.addEventListener('pointerdown', event => {
    suppressClickUntil = 0;
    if (!event.isPrimary) return cancel();
    if (event.pointerType !== 'touch') return;
    press = { id: event.pointerId, x: event.clientX, y: event.clientY };
    press.timer = setTimeout(() => {
      press.held = true;
      item.classList.add('lifted');
      onLift();
      navigator.vibrate?.(18);
    }, 350);
  });
  item.addEventListener('pointermove', event => {
    if (event.pointerId !== press?.id || press.held) return;
    if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 9) cancel();
  });
  item.addEventListener('touchmove', event => {
    if (press?.held && event.cancelable) event.preventDefault();
  }, { passive: false });
  item.addEventListener('contextmenu', event => {
    if (press) event.preventDefault();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    item.addEventListener(type, event => {
      if (event.pointerId !== press?.id) return;
      if (press.held && type === 'pointerup') {
        suppressClickUntil = performance.now() + 500;
        navigator.vibrate?.(10);
      }
      cancel();
    });
  }
  item.addEventListener('click', event => {
    if (event.detail && performance.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
  return event => event.pointerType !== 'touch' || press?.held;
}
