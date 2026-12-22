// Fixed-step integration makes the aiming guide and the actual throw agree.
const fetchStep = 8;
const fetchGravity = .00155;

function fetchAirTime(range) {
  return Math.max(400, Math.min(630, 400 + range * .36));
}

function fetchTrajectory(origin, target, bounds) {
  const dx = target.x - origin.x;
  const dy = target.y - origin.y;
  const range = Math.hypot(dx, dy);
  const airTime = fetchAirTime(range);
  let vx = range > 2 ? dx / airTime * 1.055 : .10;
  let vy = range > 2 ? dy / airTime * 1.055 : 0;
  let vz = fetchGravity * airTime / 2;
  let { x, y } = origin;
  let z = 0;
  let landings = 0;
  let rolling = false;
  const points = [{ x, y, z }];

  for (let time = fetchStep; time <= 2400; time += fetchStep) {
    x += vx * fetchStep;
    y += vy * fetchStep;
    const hitsX = x < bounds.left || x > bounds.right;
    const hitsY = y < bounds.top || y > bounds.bottom;

    if (hitsX) {
      const edge = x < bounds.left ? bounds.left : bounds.right;
      x = Math.max(bounds.left, Math.min(bounds.right, edge + (edge - x) * .78));
      vx *= -.78;
      if (!hitsY) vy *= .91;
    }
    if (hitsY) {
      const edge = y < bounds.top ? bounds.top : bounds.bottom;
      y = Math.max(bounds.top, Math.min(bounds.bottom, edge + (edge - y) * .78));
      vy *= -.78;
      if (!hitsX) vx *= .91;
    }
    if ((hitsX || hitsY) && rolling && Math.hypot(vx, vy) > .10) {
      // A low hop can follow a wall impact even after the first ground bounces.
      rolling = false;
      vz = Math.min(.17, .08 + Math.hypot(vx, vy) * .1);
    }

    if (rolling) {
      const drag = Math.exp(-fetchStep / 100);
      vx *= drag;
      vy *= drag;
    } else {
      z += vz * fetchStep - .5 * fetchGravity * fetchStep * fetchStep;
      vz -= fetchGravity * fetchStep;
      if (z <= 0 && vz < 0) {
        z = 0;
        landings++;
        vx *= landings === 1 ? .75 : .66;
        vy *= landings === 1 ? .75 : .66;
        if (landings <= 2) vz = -vz * (landings === 1 ? .53 : .49);
        else rolling = true;
      }
    }

    points.push({ x, y, z });
    if (rolling && Math.hypot(vx, vy) < .024) break;
  }

  return { points, duration: (points.length - 1) * fetchStep, end: { x, y }, bounds };
}

function fetchFlightPoint(path, time, lift = true) {
  const index = Math.max(0, time) / fetchStep;
  const point = path.points[Math.floor(index)];
  const next = path.points[Math.floor(index) + 1];
  if (!point || !next) return path.end;
  const ratio = index % 1;
  const x = point.x + (next.x - point.x) * ratio;
  const y = point.y + (next.y - point.y) * ratio;
  const z = lift ? point.z + (next.z - point.z) * ratio : 0;
  return { x, y: Math.max(path.bounds.top, y - z) };
}

function initializeFetch(panel) {
  const yard = panel.querySelector('.fetch-yard');
  const article = panel.querySelector('.personal-article');
  const toolbar = panel.querySelector('.project-bar');
  const player = panel.querySelector('.fetch-player');
  const dog = panel.querySelector('.fetch-dog');
  const ball = panel.querySelector('.fetch-ball');
  const aim = panel.querySelector('.fetch-aim');
  const context = aim.getContext('2d');
  const status = panel.querySelector('.fetch-status');
  const hint = panel.querySelector('.fetch-hint');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const sprites = {
    player: 'fetch-david-idle',
    aim: 'fetch-windup',
    throw: 'fetch-release',
    sit: 'fetch-dog-sit-chunky',
    watch: 'fetch-dog-watch-chunky',
    run: ['fetch-gallop-0-chunky', 'fetch-gallop-1-chunky', 'fetch-gallop-2-chunky', 'fetch-gallop-3-chunky'],
  };

  let pointer;
  let mode = 'ready';
  let target;
  let home;
  let handler;
  let looking = false;
  let releaseDirection = 1;

  function sprite(element, name) {
    const source = 'widgets/' + name + '.png';
    if (element.getAttribute('src') !== source) element.src = source;
  }
  for (const name of [sprites.aim, sprites.throw, sprites.sit, sprites.watch, ...sprites.run]) {
    const image = new Image();
    image.src = 'widgets/' + name + '.png';
  }

  function place(element, x, y) {
    element.style.translate = Math.round(x) + 'px ' + Math.round(y) + 'px';
  }

  function placeBall(point) {
    place(ball, point.x - 21, point.y - 21);
  }

  function showPlayer(pose, direction = 1) {
    sprite(player, sprites[pose]);
    // The original idle pose faces left. The two throwing poses face right.
    player.style.transform = 'scaleX(' + (pose === 'player' ? -direction : direction) + ')';
  }

  function hand(raised = false) {
    return {
      x: handler.x + releaseDirection * player.offsetWidth * (raised ? .36 : .39),
      y: handler.y - player.offsetHeight * (raised ? .72 : .49),
    };
  }

  function dogAt(point, direction, pose) {
    place(dog, point.x - dog.offsetWidth / 2, point.y - dog.offsetHeight);
    dog.style.setProperty('--dog-facing', -direction);
    sprite(dog, pose);
  }

  function ready(message) {
    mode = 'ready';
    yard.classList.remove('busy');
    releaseDirection = 1;
    showPlayer('player');
    dogAt(home, -1, sprites.sit);
    const origin = hand();
    placeBall(origin);
    const x = Math.max(4, Math.min(yard.clientWidth - hint.offsetWidth - 3, origin.x + 19));
    place(hint, x, origin.y - hint.offsetHeight - 14);
    ball.setAttribute('aria-disabled', 'false');
    ball.classList.remove('held');
    portfolioPreferences.copy(status, message);
  }

  function layout() {
    const compact = article.clientWidth < 570;
    const gutter = (yard.clientWidth - article.clientWidth) / 2;
    handler = { x: gutter + article.clientWidth * (compact ? .74 : .77),
      y: panel.querySelector('.about-header').offsetTop + (compact ? 114 : 162) };
    home = { x: Math.min(yard.clientWidth - dog.offsetWidth / 2 - 9, handler.x + (compact ? 60 : 94)), y: handler.y + 13 };
    place(player, handler.x - player.offsetWidth / 2, handler.y - player.offsetHeight);
    if (mode === 'ready') ready(status.dataset.copy || status.textContent);
  }

  function field() {
    const world = yard.getBoundingClientRect();
    const screen = panel.getBoundingClientRect();
    const radius = 6;
    const header = toolbar.getBoundingClientRect();
    return {
      left: Math.max(0, screen.left - world.left) + radius,
      right: Math.min(yard.clientWidth, screen.right - world.left) - radius,
      top: Math.max(0, header.bottom - world.top) + radius,
      bottom: Math.min(yard.clientHeight, screen.bottom - world.top) - radius,
    };
  }

  function limit(x, y, bounds = field()) {
    return { x: Math.max(bounds.left, Math.min(bounds.right, x)),
      y: Math.max(bounds.top, Math.min(bounds.bottom, y)) };
  }

  function plan(destination) {
    const origin = hand(true);
    const visible = field();
    // A long drag can scroll the thrower out of view. Its release point still
    // belongs to the field, so the flight can visibly enter from above.
    return fetchTrajectory(origin, destination, {
      left: Math.min(visible.left, origin.x), right: Math.max(visible.right, origin.x),
      top: Math.min(visible.top, origin.y), bottom: Math.max(visible.bottom, origin.y),
    });
  }

  function aimAt(point) {
    target = point;
    releaseDirection = point.x >= handler.x ? 1 : -1;
    showPlayer('aim', releaseDirection);
    dogAt(home, home.x >= handler.x ? -1 : 1, sprites.watch);
    placeBall(point);
    drawAim();
  }

  function drawAim() {
    context.clearRect(0, 0, aim.width, aim.height);
    if (mode !== 'aiming' || !target || reducedMotion.matches) return;
    const origin = hand(true);
    const bounds = field();
    const distance = Math.hypot(target.x - origin.x, target.y - origin.y);
    const airTime = fetchAirTime(distance);
    const lift = fetchGravity * airTime * airTime / 2;
    context.fillStyle = document.documentElement.dataset.theme === 'dark' ? '#ddd' : '#303030';
    for (let i = 1; i <= 18; i++) {
      const progress = i / 18;
      const point = mix(origin, target, progress);
      const y = Math.max(bounds.top, point.y - lift * progress * (1 - progress));
      context.fillRect(Math.round(point.x / 4), Math.round(y / 4), 1, 1);
    }
  }

  function mix(a, b, amount) {
    return { x: a.x + (b.x - a.x) * amount, y: a.y + (b.y - a.y) * amount };
  }

  function mouth(point, direction) {
    return { x: point.x + dog.offsetWidth * .38 * direction, y: point.y - dog.offsetHeight * .42 };
  }

  function throwBall(destination) {
    mode = 'running';
    yard.classList.add('busy');
    ball.classList.remove('held');
    ball.setAttribute('aria-disabled', 'true');
    releaseDirection = destination.x >= handler.x ? 1 : -1;
    showPlayer('throw', releaseDirection);
    drawAim();
    const path = plan(destination);
    const restingBall = path.end;
    const outward = restingBall.x >= home.x ? 1 : -1;
    const pickup = limit(restingBall.x - outward * dog.offsetWidth * .33, restingBall.y + dog.offsetHeight * .36, path.bounds);
    const distance = Math.hypot(pickup.x - home.x, pickup.y - home.y);
    const runTime = Math.max(440, Math.min(2900, distance * 1.65));
    const dropEnd = path.duration;
    const runEnd = dropEnd + runTime;
    const turnEnd = runEnd + 120;
    const backEnd = turnEnd + runTime;
    const giveEnd = backEnd + 180;
    const start = performance.now();
    const reduced = reducedMotion.matches;
    portfolioPreferences.copy(status, 'Ball thrown.');

    function frame(now) {
      const elapsed = (now - start) * (reduced ? 2 : 1);
      const gallop = reduced ? sprites.run[1] : sprites.run[Math.floor(elapsed / 79) % sprites.run.length];
      if (elapsed < dropEnd) {
        placeBall(fetchFlightPoint(path, elapsed, !reduced));
        dogAt(home, outward, sprites.watch);
      } else if (elapsed < runEnd) {
        showPlayer('player');
        dogAt(mix(home, pickup, (elapsed - dropEnd) / runTime), outward, gallop);
        placeBall(restingBall);
      } else if (elapsed < turnEnd) {
        dogAt(pickup, -outward, sprites.run[2]);
        placeBall(mix(restingBall, mouth(pickup, -outward), (elapsed - runEnd) / (turnEnd - runEnd)));
      } else if (elapsed < backEnd) {
        const position = mix(pickup, home, (elapsed - turnEnd) / runTime);
        dogAt(position, -outward, gallop);
        placeBall(mouth(position, -outward));
      } else if (elapsed < giveEnd) {
        dogAt(home, -1, sprites.watch);
        placeBall(mix(mouth(home, -1), hand(), (elapsed - backEnd) / (giveEnd - backEnd)));
      } else {
        ready('Ball returned. Ready to fetch again.');
        return;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function pointFromClient(x, y) {
    const bounds = yard.getBoundingClientRect();
    return limit(x - bounds.left, y - bounds.top);
  }

  function followPointer() {
    if (!pointer) return;
    const bounds = panel.getBoundingClientRect();
    const edge = 55;
    const distance = pointer.y < bounds.top + edge ? pointer.y - bounds.top - edge
      : pointer.y > bounds.bottom - edge ? pointer.y - bounds.bottom + edge : 0;
    if (distance) panel.scrollTop += Math.sign(distance) * Math.min(18, Math.abs(distance) * .28);
    aimAt(pointFromClient(pointer.x, pointer.y));
    requestAnimationFrame(followPointer);
  }

  ball.addEventListener('pointerdown', event => {
    if (event.button !== 0 || mode === 'running' || pointer) return;
    mode = 'aiming';
    yard.classList.add('busy');
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY };
    ball.setPointerCapture(event.pointerId);
    ball.classList.add('held');
    portfolioPreferences.copy(status, 'Drag to aim, then release.');
    followPointer();
  });
  ball.addEventListener('pointermove', event => {
    if (pointer?.id !== event.pointerId) return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  ball.addEventListener('pointerup', event => {
    if (pointer?.id !== event.pointerId) return;
    const moved = Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) >= 5;
    pointer = null;
    throwBall(moved ? pointFromClient(event.clientX, event.clientY) : limit(handler.x - 140, handler.y + 68));
  });
  for (const type of ['pointercancel', 'lostpointercapture']) {
    ball.addEventListener(type, event => {
      if (pointer?.id !== event.pointerId) return;
      pointer = null;
      ready('Ready to fetch.');
      drawAim();
    });
  }
  ball.addEventListener('click', event => {
    if (event.detail === 0 && mode !== 'running') throwBall(mode === 'aiming' && target ? target : limit(handler.x - 140, handler.y + 68));
  });
  ball.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mode === 'aiming' && !pointer) {
      event.stopPropagation();
      ready('Ready to fetch.');
      drawAim();
      return;
    }
    const direction = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] }[event.key];
    if (!direction || mode === 'running' || pointer) return;
    event.preventDefault();
    if (mode === 'ready') target = hand();
    mode = 'aiming';
    yard.classList.add('busy');
    aimAt(limit(target.x + direction[0], target.y + direction[1]));
  });

  new ResizeObserver(() => {
    aim.width = Math.max(1, Math.round(yard.clientWidth / 4));
    aim.height = Math.max(1, Math.round(yard.clientHeight / 4));
    layout();
    drawAim();
  }).observe(yard);
  layout();
  setInterval(() => {
    if (panel.inert || mode !== 'ready' || reducedMotion.matches) return;
    looking = !looking;
    dogAt(home, -1, looking ? sprites.watch : sprites.sit);
  }, 920);

  const photos = panel.querySelector('.about-photos');
  photos.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;
    const bounds = photos.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    [...photos.children].forEach((photo, index) => {
      const direction = index === 0 ? -1 : 1;
      const proximity = index === 0 ? 1 - x : x;
      photo.style.setProperty('--photo-x', direction * (4 + 8 * proximity) + 'px');
      photo.style.setProperty('--photo-y', y * 7 * proximity + 'px');
    });
  });
  photos.addEventListener('pointerleave', () => {
    for (const photo of photos.children) {
      photo.style.removeProperty('--photo-x');
      photo.style.removeProperty('--photo-y');
    }
  });
}
