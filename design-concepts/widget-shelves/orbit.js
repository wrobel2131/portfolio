function layoutOrbit(scene, buttons) {
  if (buttons.length <= 3) return;
  const art = scene.querySelector('.orbit-art');
  const track = art.querySelector('.orbit-expanded ellipse');
  const width = art.clientWidth;
  const height = art.clientHeight;
  if (!width || !height) return;

  // Equal arc lengths keep neighboring projects apart even on a flat ellipse.
  // Start at the top on tall phones, or the left on wider screens.
  const length = track.getTotalLength();
  const start = height > width ? .75 : .5;
  const spots = buttons.map((_, i) =>
    track.getPointAtLength(length * ((start + i / buttons.length) % 1))
  );
  buttons.forEach((button, i) => {
    button.style.setProperty('--orbit-x', 100 * spots[i].x / width + '%');
    button.style.setProperty('--orbit-y', 100 * spots[i].y / height + '%');
  });
}
