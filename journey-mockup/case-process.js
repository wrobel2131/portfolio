// Integer coordinates keep the 16 × 16 pictograms sharp at two or three pixels per unit.
const processIcons = {
  cart: 'M1 2h3v3h10v2h-1v3H5V3H1z M5 12h2v2H5z M11 12h2v2h-2z',
  payment: 'M1 3h14v10H1z M2 4v2h12V4z M2 8v4h12V8z M3 9h4v2H3z',
  clock: 'M5 1h6v1h2v2h2v8h-2v2h-2v1H5v-1H3v-2H1V4h2V2h2z M5 3v1H3v8h2v1h6v-1h2V4h-2V3z M7 4h2v4h2v2H7z',
  check: 'M1 7h3v2h2v2h1V9h2V7h2V5h2V3h2v4h-2v2h-2v2H9v2H5v-2H3V9H1z',
  total: 'M3 1h10v14H3z M5 3v3h6V3z M5 8v2h2V8z M9 8v2h2V8z M5 11v2h2v-2z M9 11v2h2v-2z',
  heart: 'M1 4h2V2h4v2h2V2h4v2h2v5h-2v2h-2v2H9v2H7v-2H5v-2H3V9H1z M3 4v3h1V5h2V4z',
  design: 'M1 15v-5h2V8h2V6h2V4h2V2h2V1h2v2h2v2h-1v2h-2v2h-2v2H8v2H6v2z M3 11v2h2v-2z M9 4v2h2v2h1V6h-1V4z',
  studio: 'M1 2h14v10H9v1h3v2H4v-2h3v-1H1z M2 4v6h12V4z M5 6h2V5h2v1h2v2H9v1H7V8H5z',
  printer: 'M4 1h8v4h3v7h-3v3H4v-3H1V5h3z M5 2v3h6V2z M5 10v4h6v-4z M11 6v1h2V6z',
  scissors: 'M2 1h2v2h2v2h2v2h1V5h2V3h2V1h2v3h-2v2h-2v2H9v1h4v1h2v4h-2v1H9v-1H8v-4H7v4H6v1H2v-1H1v-4h2V9h3V8H5V6H3V4H2z M3 11v2h2v-2z M10 11v2h3v-2z',
  laminate: 'M6 1h5v1h2v1h2v2h-2v1h-2v1H6V6H4V5H1V3h3V2h2z M1 7h3v1h2v1h5V8h2V7h2v2h-2v1h-2v1H6v-1H4V9H1z M1 11h3v1h2v1h5v-1h2v-1h2v2h-2v1h-2v1H6v-1H4v-1H1z',
  cutter: 'M2 2h12v2h1v8h-3v3H4v-3H1V4h1z M3 5v3h10V5z M5 10v4h6v-4z M6 5h3v2H6z',
  box: 'M1 3h14v11H1z M2 4v2h12V4z M2 7v6h12V7z M6 8h4v1H6z',
  code: 'M1 7h2V5h2V3h2v3H5v2H3v1h2v2h2v3H5v-2H3v-2H1z M15 7h-2V5h-2V3H9v3h2v2h2v1h-2v2H9v3h2v-2h2v-2h2z',
};

function renderProcess(steps) {
  const process = makeCaseElement('figure', null, 'case-process');
  const caption = makeCaseElement('figcaption', 'Process diagram');
  const list = makeCaseElement('ol');
  steps.forEach(({title, text, icon}, i) => {
    const item = makeCaseElement('li');
    const mark = makeCaseElement('span');
    mark.setAttribute('aria-hidden', 'true');
    mark.textContent = String(i + 1).padStart(2, '0');
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', processIcons[icon] ?? processIcons.check);
    svg.append(path);
    mark.append(svg);
    item.append(mark, makeCaseElement('strong', title), makeCaseElement('p', text));
    item.style.setProperty('--step', i);
    list.append(item);
  });
  const replay = makeCaseElement('button', 'Replay');
  replay.type = 'button';
  replay.onclick = () => {
    list.classList.remove('is-playing');
    void list.offsetWidth;
    list.classList.add('is-playing');
  };
  process.append(caption, replay, list);
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    list.classList.add('is-playing');
    observer.disconnect();
  }, {threshold:.12});
  observer.observe(process);
  return process;
}
