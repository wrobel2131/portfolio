(() => {
  const links = document.querySelector('.contact-links');
  const svg = document.getElementById('contact-route').content.firstElementChild.cloneNode(true);
  links.prepend(svg);
  const path = svg.querySelector('path');
  const mask = svg.querySelector('mask');
  const portrait = matchMedia('(max-width: 650px) and (orientation: portrait)');
  const stops = [...links.querySelectorAll('.contact-link')].map(link => {
    const gap = document.createElementNS(svg.namespaceURI, 'rect');
    mask.append(gap);
    return { link, art: link.querySelector('.hotspot-art'), gap };
  });

  // Preserve the little loop beside the plane. The first curve starts at the
  // last contact wherever it is, including when dragged to the other side.
  function toPlane({ x, y }) {
    if (portrait.matches) {
      return `C 395 ${y} 342 269 367 202 C 402 103 274 113 294 152 C 310 184 358 154 344 84`;
    }
    return `C ${x} ${y - 85} 944 310 944 234 C 944 193 918 157 884 180 C 842 209 907 243 925 126`;
  }

  function connect(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    // On the return leg, approach vertically to separate the two lines
    // entering the same side of a widget (especially on small screens).
    if (dx < 0) {
      return `C ${a.x + .2 * dx} ${a.y + .67 * dy} ${b.x - .07 * dx} ${b.y - .56 * dy} ${b.x} ${b.y}`;
    }
    const bend = dx * .78;
    return `C ${a.x + bend} ${a.y} ${b.x - bend} ${b.y} ${b.x} ${b.y}`;
  }

  let frame;
  function draw() {
    cancelAnimationFrame(frame);
    const field = svg.getBoundingClientRect();
    if (!field.width || !field.height) return;

    // Measure everything in the same frame so camera motion and the bounce
    // after a drop affect the artwork and the line equally.
    const width = portrait.matches ? 400 : 1000;
    const sx = width / field.width;
    const sy = 600 / field.height;
    const points = stops.map(({ link, art }) => {
      const icon = art.getBoundingClientRect();
      const bounds = link.getBoundingClientRect();
      const padding = icon.width * .15;
      const x = (icon.left + icon.width / 2 - field.left) * sx;
      const y = (icon.top + icon.height / 2 - field.top) * sy;
      return {
        x, y, width: Math.max(bounds.width, icon.width + 2 * padding) * sx,
        top: (icon.top - field.top - padding) * sy,
        bottom: (bounds.bottom - field.top) * sy,
        radius: icon.width * .28,
      };
    });
    svg.setAttribute('viewBox', `0 0 ${width} 600`);
    // Cut out each icon and its caption even if another segment crosses them.
    points.forEach((point, index) => {
      const gap = stops[index].gap;
      gap.setAttribute('x', point.x - point.width / 2);
      gap.setAttribute('y', point.top);
      gap.setAttribute('width', point.width);
      gap.setAttribute('height', point.bottom - point.top);
      gap.setAttribute('rx', point.radius * sx);
      gap.setAttribute('ry', point.radius * sy);
    });
    // Restart the dash pattern at each stop so unrelated segments stay still.
    const segments = points.map((point, i) => {
      const next = points[i + 1];
      return `M ${point.x} ${point.y} ${next ? connect(point, next) : toPlane(point)}`;
    });
    path.setAttribute('d', segments.join(' '));

    // Follow the site's settling animations, then stop until the next movement.
    if (links.getAnimations({ subtree: true }).some(a => a.playState === 'running')) {
      frame = requestAnimationFrame(draw);
    }
  }

  // The shared drag handler changes translate during a drag, then left/top
  // on drop or keyboard movement. Observe its results without taking over input.
  const positions = new MutationObserver(draw);
  const sizes = new ResizeObserver(draw);
  sizes.observe(svg);
  for (const { link } of stops) {
    positions.observe(link, { attributes: true, attributeFilter: ['style'] });
    sizes.observe(link);
  }
  links.addEventListener('transitionrun', draw);
  portrait.addEventListener('change', draw);
  draw();
})();
