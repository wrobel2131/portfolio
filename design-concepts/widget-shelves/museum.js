// The glass arches line up with the gaps in the back row, leaving the
// artwork silhouetted against the quiet parts of the gallery wall.
function layoutMuseum(scene, buttons) {
  const count = buttons.length;
  const wide = scene.clientWidth >= scene.clientHeight &&
    (scene.clientWidth >= 700 || scene.clientWidth > 1.3 * scene.clientHeight);
  const rows = Math.ceil(count / (wide ? 5 : 3));
  scene.dataset.museumRows = rows;
  const art = scene.querySelector('.museum-art');
  const windows = art.querySelector('.museum-windows');
  const stands = art.querySelector('.museum-plinths');
  const lights = art.querySelector('.museum-lights');
  const barrier = art.querySelector('.museum-barrier');
  // In a single portrait row the arches sit above the icons. Elsewhere,
  // leave a small gap on each side of the icon at its actual rendered size.
  const above = rows === 1 && scene.clientHeight >= scene.clientWidth;
  const clearance = above ? 0 : buttons[0].querySelector('.hotspot-art').clientHeight + 8;
  const frontCount = count - Math.round(count * (rows - 1) / rows);
  const spans = Math.max(frontCount, Math.round(barrier.clientWidth / (4.4 * Math.max(1, barrier.clientHeight))));
  const tall = stands.clientHeight > scene.clientWidth * 1.3;
  const shallow = stands.clientHeight < 250;
  windows.replaceChildren();
  stands.replaceChildren();
  lights.replaceChildren();
  // Align posts with the gaps in the front row, adding posts for panoramic views.
  barrier.replaceChildren(...Array.from({ length: spans }, () => document.createElement('i')));

  // Display height, top edge of the pedestal and its foot, in hall percentages.
  const tiers = [
    [tall ? { level: 60, spread: 8, foot: 82 } :
      shallow ? { level: 52, spread: 8, foot: 87 } : { level: 57, spread: 11, foot: 86 }],
    [{ level: 34, spread: 3.8, foot: 49 }, { level: 72, spread: 5, foot: 90 }],
    [{ level: 23, spread: 2, foot: 35 }, { level: 51, spread: 2.5, foot: 63 },
      { level: 78, spread: 3, foot: 91 }],
  ][rows - 1];
  const profiles = [[], [0], [-.65, .6], [.32, -1, .72],
    [.65, -.82, -.2, .95], [.6, -.36, -1, -.06, .83]];
  let index = 0;
  tiers.forEach(({ level, spread, foot }, row) => {
    const n = Math.round(count * (row + 1) / rows) - index;
    const front = row === rows - 1;
    const stride = (front ? 90 : 80 + row * 5) / n;
    for (let col = 0; col < n; col++) {
      const x = 50 + (col - (n - 1) / 2) * stride;
      const shape = profiles[n][row % 2 ? n - 1 - col : col];
      const y = level + shape * spread;
      const stand = document.createElement('div');
      stand.style.left = x + '%';
      stand.style.top = y + '%';
      stand.style.height = (foot + shape * spread * .25 - y) + '%';
      stand.style.setProperty('--span', stride * .76 + '%');

      // Point the visible sides towards the center of the room. Both skew
      // angles project the same depth onto the top, edge and foot.
      const slope = (50 - x) / 30;
      stand.dataset.side = slope > 0 ? 'right' : slope < 0 ? 'left' : 'center';
      stand.style.setProperty('--reach', Math.abs(slope));
      stand.style.setProperty('--top-angle', -Math.atan(slope) + 'rad');
      if (slope) stand.style.setProperty('--side-angle', -Math.atan(1 / slope) + 'rad');
      stand.innerHTML = '<i class="museum-shaft"></i><i class="museum-cap"></i><i class="museum-foot"></i>';
      stands.append(stand);

      if (!row) {
        const fixture = document.createElement('div');
        fixture.style.left = x + '%';
        fixture.style.height = y + '%';
        fixture.style.setProperty('--span', stride * .95 + '%');
        fixture.innerHTML = '<i class="museum-beam"></i><i class="museum-lamp"></i>';
        lights.append(fixture);
      }
      const button = buttons[index++];
      button.style.setProperty('--museum-x', x + '%');
      button.style.setProperty('--museum-y', y + '%');
      if (!row && col) {
        const arch = document.createElement('i');
        arch.style.left = (x - stride / 2) + '%';
        arch.style.setProperty('--span', `min(${stride * .6}%, ${stride}% - ${clearance}px)`);
        windows.append(arch);
      }
    }
  });
}
