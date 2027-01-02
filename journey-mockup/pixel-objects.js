function paintContactSprites(field) {
  const tiles = {
    linkedin: {
      colors: ['#142735', '#25475c', '#4785a5', '#74acc5', '#ecf5f8'],
      mark: [[8, 8, 3, 3], [8, 14, 3, 10], [14, 14, 3, 10], [17, 14, 5, 3], [21, 16, 3, 8]],
    },
    github: {
      colors: ['#211c2b', '#302838', '#51435f', '#7d6a8c', '#f0e9f5'],
      mark: [[9, 8, 3, 5], [20, 8, 3, 5], [9, 11, 14, 8], [11, 19, 10, 2],
        [14, 20, 4, 5], [10, 22, 4, 2], [8, 20, 2, 2]],
    },
    instagram: {
      colors: ['#362737', '#68435a', '#a56a86', '#d09199', '#fff1ed'],
      mark: [[10, 7, 12, 2], [8, 9, 2, 13], [22, 9, 2, 13], [10, 22, 12, 2],
        [13, 12, 6, 2], [12, 14, 2, 4], [18, 14, 2, 4], [13, 18, 6, 2], [19, 10, 2, 2]],
    },
  };
  for (const [name, { colors, mark }] of Object.entries(tiles)) {
    const canvas = field.querySelector('[data-widget="' + name + '"] canvas');
    canvas.width = canvas.height = 32;
    const context = canvas.getContext('2d');
    const [outline, edge, face, light, ink] = colors;
    const rect = (color, x, y, width, height) => {
      context.fillStyle = color;
      context.fillRect(x, y, width, height);
    };
    rect(outline, 2, 5, 28, 22);
    rect(outline, 5, 2, 22, 28);
    rect(edge, 3, 5, 26, 22);
    rect(edge, 5, 3, 22, 26);
    rect(face, 3, 5, 24, 18);
    rect(face, 5, 3, 20, 23);
    rect(light, 5, 3, 20, 2);
    rect(light, 3, 5, 2, 16);
    for (const area of mark) rect(ink, ...area);
  }
}
