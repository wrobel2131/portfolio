function layoutTrail(scene, buttons) {
  if (buttons.length <= 3) return;
  const tall = matchMedia('(max-width: 650px) and (orientation: portrait)').matches;
  const rows = tall && buttons.length > 4 ? 3 : 2;
  let index = 0;
  // Read across one row and return along the next, without skipping any stops.
  for (let row = 0; row < rows; row++) {
    const size = Math.ceil((buttons.length - index) / (rows - row));
    const backwards = row % 2 === 1;
    const left = tall ? (row === 0 ? 26 : 20) : 21;
    const right = tall ? (row === 2 ? 68 : 79) : 84;
    for (let j = 0; j < size; j++) {
      const col = backwards ? size - 1 - j : j;
      const x = size === 1 ? 40 : left + (right - left) * col / (size - 1);
      const level = rows === 2 ? [22, 76][row] : [14, 49, 83][row];
      const lift = tall ? 3 : 7;
      const y = level + (col % 2 === 0 ? lift : -lift) * (backwards ? -1 : 1);
      const button = buttons[index++];
      button.style.setProperty('--trail-x', x + '%');
      button.style.setProperty('--trail-y', y + '%');
    }
  }
}
