function initializePrints(gallery) {
  const prints = [...gallery.querySelectorAll('.photo-print')];
  const reset = gallery.querySelector('.photo-reset');
  let drag;

  function select(print) {
    for (const item of prints) item.classList.toggle('selected', item === print);
    prints.splice(prints.indexOf(print), 1);
    prints.push(print);
    prints.forEach((item, index) => item.style.zIndex = index);
    reset.hidden = false;
  }

  function move(print, x, y) {
    const { clientWidth: width, clientHeight: height } = gallery;
    const inset = width * .06;
    const clamp = (value, max) => Math.min(Math.max(inset, value), max - inset);
    print.style.left = clamp(x, width - print.offsetWidth) / width * 100 + '%';
    print.style.top = clamp(y, height - print.offsetHeight) / height * 100 + '%';
  }

  for (const print of prints) {
    print.addEventListener('click', () => select(print));
    print.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || drag) return;
      print.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX - print.offsetLeft, y: event.clientY - print.offsetTop };
    });
    print.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId) return;
      if (!print.classList.contains('selected')) select(print);
      move(print, event.clientX - drag.x, event.clientY - drag.y);
    });
    print.addEventListener('lostpointercapture', event => {
      if (drag?.id === event.pointerId) drag = null;
    });
    print.addEventListener('keydown', event => {
      const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key];
      if (!step) return;
      event.preventDefault();
      select(print);
      move(print, print.offsetLeft + step[0], print.offsetTop + step[1]);
    });
  }

  reset.addEventListener('click', () => {
    for (const print of prints) {
      print.classList.remove('selected');
      print.removeAttribute('style');
    }
    reset.hidden = true;
    gallery.querySelector('.photo-print').focus({ preventScroll: true });
  });
}
