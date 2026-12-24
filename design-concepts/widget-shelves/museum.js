// The glass arches line up with the gaps in the back row, leaving the
// artwork silhouetted against the quiet parts of the gallery wall.
function layoutMuseum(scene, buttons) {
  const count = buttons.length;
  const wide = scene.clientWidth >= 700 || scene.clientWidth > 1.22 * scene.clientHeight;
  const rows = Math.ceil(count / (wide ? 5 : 3));
  scene.dataset.museumRows = rows;
  const art = scene.querySelector('.museum-art');
  const windows = art.querySelector('.museum-windows');
  const stands = art.querySelector('.museum-plinths');
  windows.replaceChildren();
  stands.replaceChildren();

  // Display height, top edge of the pedestal and its foot, in hall percentages.
  const tiers = [
    [{ level: 58, spread: 11, foot: 87 }],
    [{ level: 34, spread: 3.8, foot: 49 }, { level: 73, spread: 5, foot: 91 }],
    [{ level: 23, spread: 2, foot: 35 }, { level: 51, spread: 2.5, foot: 63 },
      { level: 79, spread: 3, foot: 92 }],
  ][rows - 1];
  const profiles = [[], [0], [-.65, .6], [.32, -1, .72],
    [.65, -.82, -.2, .95], [.6, -.36, -1, -.06, .83]];
  let index = 0;
  tiers.forEach(({ level, spread, foot }, row) => {
    const n = Math.round(count * (row + 1) / rows) - index;
    const stride = (row === rows - 1 ? 92 : 86) / n;
    for (let col = 0; col < n; col++) {
      const x = 50 + (col - (n - 1) / 2) * stride;
      const shape = profiles[n][row % 2 ? n - 1 - col : col];
      const y = level + shape * spread;
      const stand = document.createElement('div');
      stand.style.left = x + '%';
      stand.style.top = y + '%';
      stand.style.height = (foot + shape * spread * .25 - y) + '%';
      stand.style.setProperty('--span', stride * .8 + '%');
      stands.append(stand);
      const button = buttons[index++];
      button.style.setProperty('--museum-x', x + '%');
      button.style.setProperty('--museum-y', y + '%');
      if (!row && col) {
        const arch = document.createElement('i');
        arch.style.left = (x - stride / 2) + '%';
        arch.style.setProperty('--span', `min(${stride * .6}%, ${stride}% - var(--mark-height) - 12px)`);
        windows.append(arch);
      }
    }
  });
}
