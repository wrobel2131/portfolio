function pixelObject(id) {
  const canvas = document.getElementById(id);
  const context = canvas.getContext('2d');
  return (color, x, y, width, height) => {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
  };
}

const envelope = pixelObject('mail-art');
envelope('#3a3230', 6, 7, 52, 35);
envelope('#e9d8b7', 8, 9, 48, 31);
envelope('#fff2d6', 9, 9, 46, 7);
envelope('#ae8266', 9, 38, 46, 2);
for (let step = 0; step < 6; step++) {
  envelope('#a37565', 9 + step * 4, 11 + step * 3, 5, 2);
  envelope('#a37565', 50 - step * 4, 11 + step * 3, 5, 2);
}
envelope('#9b4c39', 26, 24, 12, 8);
envelope('#b96049', 28, 22, 8, 12);
envelope('#f29a70', 29, 24, 4, 2);

for (const id of ['mail-art']) {
  const canvas = document.getElementById(id);
  const context = canvas.getContext('2d');
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
  let left = canvas.width, top = canvas.height, right = 0, bottom = 0;
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      if (!pixels.data[(y * canvas.width + x) * 4 + 3]) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  canvas.width = right - left + 1;
  canvas.height = bottom - top + 1;
  context.putImageData(pixels, -left, -top);
}

function paintContactSprites(field) {
  const mail = field.querySelector('[data-widget="email"] canvas');
  const original = document.getElementById('mail-art');
  mail.width = original.width;
  mail.height = original.height;
  mail.getContext('2d').drawImage(original, 0, 0);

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
