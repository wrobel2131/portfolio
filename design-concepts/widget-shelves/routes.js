(() => {
  // Use the original widget positions for both the contact flight and project trail.
  function installRoute(links, name, connect, finish, start) {
    const svg = document.getElementById('route-template').content.firstElementChild.cloneNode(true);
    svg.classList.add(name);
    links.append(svg);
    const path = svg.querySelector('path');
    const directory = links.closest('.directory');
    const mask = svg.querySelector('mask');
    // Only the project trail needs cutouts. On Contact, the transparent
    // sprite margins and the space around each caption must show the route.
    if (directory) {
      mask.id = name + '-gaps';
      path.setAttribute('mask', 'url(#' + mask.id + ')');
    } else {
      mask.remove();
    }
    const portrait = matchMedia('(max-width: 650px) and (orientation: portrait)');
    const stops = [...links.querySelectorAll('.hotspot')].map(link => {
      const art = link.querySelector('.hotspot-art');
      if (!directory) return { link, art };
      const gap = document.createElementNS(svg.namespaceURI, 'rect');
      mask.append(gap);
      return { link, art, gap };
    });

    let frame;
    function draw() {
      cancelAnimationFrame(frame);
      const field = svg.getBoundingClientRect();
      if (!field.width || !field.height) return;

      // Measure everything in the same frame so camera motion and the bounce
      // after a drop affect the artwork and the line equally.
      const tall = portrait.matches;
      const width = tall ? 400 : 1000;
      const area = directory?.getBoundingClientRect();
      const sx = width / field.width;
      const sy = 600 / field.height;
      const visible = stops.filter(({ link }) => !link.hidden);
      const points = visible.map(({ link, art }) => {
        const icon = art.getBoundingClientRect();
        const x = (icon.left + icon.width / 2 - field.left) * sx;
        const y = (icon.top + icon.height / 2 - field.top) * sy;
        if (!area) return { x, y };
        const bounds = link.getBoundingClientRect();
        const padding = icon.width * .15;
        return {
          x, y, width: Math.max(bounds.width, icon.width + 2 * padding) * sx,
          top: (icon.top - field.top - padding) * sy,
          bottom: (bounds.bottom - field.top) * sy,
          radius: icon.width * .28,
        };
      });
      svg.setAttribute('viewBox', `0 0 ${width} 600`);
      // Projects can be dragged beyond the illustration into the page margins.
      if (area) {
        for (const layer of [mask, mask.firstElementChild]) {
          layer.setAttribute('x', (area.left - field.left) * sx);
          layer.setAttribute('y', (area.top - field.top) * sy);
          layer.setAttribute('width', area.width * sx);
          layer.setAttribute('height', area.height * sy);
        }
        for (const { gap, link } of stops) gap.style.display = link.hidden ? 'none' : '';
        points.forEach((point, index) => {
          const gap = visible[index].gap;
          gap.setAttribute('x', point.x - point.width / 2);
          gap.setAttribute('y', point.top);
          gap.setAttribute('width', point.width);
          gap.setAttribute('height', point.bottom - point.top);
          gap.setAttribute('rx', point.radius * sx);
          gap.setAttribute('ry', point.radius * sy);
        });
      }
      // Restart the dash pattern at each stop so unrelated segments stay still.
      const expanded = directory && points.length > 3 ? points.length : 0;
      const segments = points.map((point, i) => {
        const next = points[i + 1];
        return `M ${point.x} ${point.y} ${next ? connect(point, next, tall, expanded) : finish(point, tall, expanded)}`;
      });
      if (start) segments.unshift(start(points[0], tall, expanded));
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
    if (directory) sizes.observe(directory);
    for (const { link } of stops) {
      positions.observe(link, { attributes: true, attributeFilter: ['style'] });
      sizes.observe(link);
    }
    links.addEventListener('transitionrun', draw);
    portrait.addEventListener('change', draw);
    draw();
  }

  // Preserve the little loop beside the plane. The first curve starts at the
  // last contact wherever it is, including when dragged to the other side.
  function toPlane({ x, y }, tall) {
    if (tall) {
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

  // The return leg on a narrow trail runs down the page between the two rows.
  function trailCurve(a, b, tall, expanded) {
    if (expanded) {
      const dx = b.x - a.x, dy = b.y - a.y;
      if (Math.abs(dx) < (tall ? 48 : 120)) {
        const curve = a.x < (tall ? 200 : 500) ? -1 : 1;
        const x = (a.x + b.x) / 2 + curve * (tall ? 67 : 115);
        return `C ${x} ${a.y} ${x} ${b.y} ${b.x} ${b.y}`;
      }
      return `C ${a.x + dx * .5} ${a.y + dy * .1} ${b.x - dx * .5} ${b.y - dy * .1} ${b.x} ${b.y}`;
    }
    if (!tall) return connect(a, b);
    const bend = (b.y - a.y) * .78;
    return `C ${a.x} ${a.y + bend} ${b.x} ${b.y - bend} ${b.x} ${b.y}`;
  }

  function toPeak({ x, y }, tall, expanded) {
    if (expanded) {
      if (!tall) return `C ${x - 70} ${y} 92 535 65 469`;
      return expanded === 4 ? `Q 85 579 32 493` : `Q 278 551 352 519`;
    }
    return tall
      ? `C ${x + 80} ${y + 90} 253 553 297 504`
      : `C ${x + 155} ${y + 20} 979 124 847 119`;
  }

  function fromSign({ x, y }, tall, expanded) {
    if (expanded) return tall ? `M 27 72 Q 51 24 ${x} ${y}` : `M 60 124 Q 105 53 ${x} ${y}`;
    return tall
      ? `M 75 277 C 8 247 22 ${y} ${x} ${y}`
      : `M 87 169 C 3 202 8 ${y} ${x} ${y}`;
  }

  installRoute(document.querySelector('.contact-links'), 'contact-route', connect, toPlane);
  installRoute(document.querySelector('.bookcase-panel .case-items'), 'project-trail', trailCurve, toPeak, fromSign);
})();
