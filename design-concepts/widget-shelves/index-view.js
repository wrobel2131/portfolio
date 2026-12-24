function renderProjectIndex(container, items, view, pl, onSelect) {
  function make(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function image(src, className) {
    const img = make('img', className);
    img.src = src;
    img.alt = '';
    img.draggable = false;
    return img;
  }

  function artwork(item) {
    const logo = image(item.logo, 'index-logo');
    if (view !== 'gallery') return logo;
    const stage = make('span', 'index-print');
    if (!item.image) {
      stage.classList.add('index-sketch');
      stage.append(logo);
    } else if (item.sides?.length === 2) {
      const phones = make('span', 'case-phones');
      for (const src of [item.sides[0], item.image, item.sides[1]]) {
        const device = make('span', 'case-device');
        device.append(image(src, 'index-screen'));
        phones.append(device);
      }
      stage.append(phones);
    } else {
      stage.append(image(item.image, 'index-poster'));
    }
    return stage;
  }

  function entry(item, index) {
    const button = make('button', 'index-entry');
    button.type = 'button';
    button.dataset.index = index;
    button.addEventListener('click', () => onSelect(index));
    const title = make('strong', 'index-title', item.name);
    if (item.featured) {
      const pin = make('span', 'index-pin');
      pin.title = pl ? 'Na stronie głównej' : 'Featured on the homepage';
      pin.setAttribute('role', 'img');
      pin.setAttribute('aria-label', pin.title);
      title.append(pin);
    }
    if (view === 'list') {
      const number = make('span', 'index-number', String(index + 1).padStart(2, '0'));
      number.setAttribute('aria-hidden', 'true');
      button.append(number);
    }
    button.append(artwork(item), title);
    button.append(make('span', 'index-category', item.category), make('span', 'index-arrow'));
    return button;
  }

  const catalogue = make('div', 'index-catalogue');
  catalogue.dataset.format = view;
  catalogue.append(...items.map(entry));
  container.replaceChildren(catalogue);
}
