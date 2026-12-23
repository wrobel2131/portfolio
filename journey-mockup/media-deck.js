function initializeMediaDeck(gallery) {
  const panel = gallery.closest('.panel');
  const stack = gallery.querySelector('.deck-stack');
  const slides = [...stack.children];
  const video = stack.querySelector('video');
  const playback = gallery.querySelector('.deck-play');
  const [previous, next] = gallery.querySelectorAll('.deck-controls button');
  const counter = gallery.querySelector('output');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let visible = false;
  let paused = false;
  let swipe;
  let suppressClick = false;

  function updatePlayback() {
    const label = video.ended ? 'Replay video' : video.paused ? 'Play video' : 'Pause video';
    playback.dataset.icon = video.ended ? 'replay' : video.paused ? 'play' : 'pause';
    playback.dataset.copyLabel = label;
    playback.setAttribute('aria-label', portfolioPreferences.translate(label));
  }

  function syncVideo() {
    if (slides[index] !== video || panel.inert || !visible || document.hidden || paused || video.ended) {
      video.pause();
    } else {
      video.play().catch(updatePlayback);
    }
    updatePlayback();
  }

  function render() {
    slides.forEach((slide, i) => {
      slide.dataset.depth = (i - index + slides.length) % slides.length;
      slide.setAttribute('aria-hidden', i !== index);
    });
    counter.value = String(index + 1).padStart(2, '0') + ' / 0' + slides.length;
    const slide = slides[index];
    counter.setAttribute('aria-label', counter.value + ' · ' + (slide.alt || slide.getAttribute('aria-label')));
    playback.hidden = slide !== video;
    syncVideo();
  }

  function turn(direction) {
    const outgoing = slides[index];
    if (outgoing === video) {
      if (document.activeElement === playback) stack.focus({ preventScroll: true });
      video.pause();
      video.currentTime = 0;
    }
    paused = false;
    index = (index + direction + slides.length) % slides.length;
    const moving = direction > 0 ? outgoing : slides[index];
    const start = getComputedStyle(moving).transform;
    moving.style.transform = '';
    render();
    if (reduced.matches) return;
    const end = direction > 0 ? 'rotate(-3deg) scale(.86)' : 'none';
    moving.animate([
      { transform: start, zIndex: direction > 0 ? 6 : 0 },
      { transform: 'translateX(-84%) rotate(-14deg) scale(.93)', zIndex: direction > 0 ? 6 : 0, offset: .46 },
      { transform: end, zIndex: direction > 0 ? 0 : 6 }
    ], { duration: 440, easing: 'ease-in-out' });
  }

  previous.onclick = () => turn(-1);
  next.onclick = () => turn(1);
  gallery.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    turn(event.key === 'ArrowRight' ? 1 : -1);
  });
  stack.onclick = event => {
    if (!suppressClick || !event.detail) turn(1);
  };
  stack.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
    stack.setPointerCapture(event.pointerId);
  };
  stack.onpointermove = event => {
    if (event.pointerId !== swipe?.id) return;
    const dx = event.clientX - swipe.x;
    if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - swipe.y)) return;
    suppressClick = true;
    if (!reduced.matches) slides[index].style.transform = 'translateX(' + dx * .5 + 'px) rotate(' + dx * .04 + 'deg)';
  };
  stack.onpointerup = event => {
    if (event.pointerId !== swipe?.id) return;
    const dx = event.clientX - swipe.x;
    slides[index].style.transform = '';
    swipe = null;
    if (suppressClick && Math.abs(dx) > 32) turn(dx < 0 ? 1 : -1);
  };
  stack.onlostpointercapture = () => {
    swipe = null;
    slides[index].style.transform = '';
  };

  playback.onclick = () => {
    paused = !video.paused;
    if (video.ended) video.currentTime = 0;
    syncVideo();
  };
  for (const event of ['play', 'pause', 'ended']) video.addEventListener(event, updatePlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .4;
    syncVideo();
  }, { threshold: .4 }).observe(stack);
  new MutationObserver(syncVideo).observe(panel, { attributeFilter: ['inert'] });
  document.addEventListener('visibilitychange', syncVideo);
  render();
}
