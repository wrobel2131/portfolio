const dogklejkiProject = {
  slug: 'dogklejki',
  title: 'Dogklejki',
  category: 'Online shop',
  status: 'In progress',
  summary: 'An online shop with illustrated sticker sets for dog lovers, organized by breed.',
  logo: 'projects/dogklejki/logo.png',
  media: {
    src: 'projects/dogklejki/shop-flow.gif',
    poster: 'projects/dogklejki/shop-home.webp',
    width: 880,
    height: 528,
    alt: 'A tour of Dogklejki, from the homepage and information pages through the shop to checkout',
  },
  links: [{ href: 'https://dogklejki.pl/', label: 'Visit the site' }],
  facts: [
    ['Role', 'Shop development and operations'],
    ['Period', 'Late 2025 – present'],
    ['Platform', 'Web'],
    ['Status', 'In progress'],
  ],
  technologies: [
    { name: 'WordPress', icon: 'projects/dogklejki/wordpress.png' },
    { name: 'WooCommerce', icon: 'projects/dogklejki/woocommerce.png' },
  ],
  problem: 'Someone looking for stickers of their dog’s breed needs an easy way to find the right set and see what it includes.',
  solution: 'Dogklejki organizes sets by breed and gives each set its own product page with a gallery, availability and an option to add the set to the cart.',
  storyPhotos: [
    { src: 'projects/dogklejki/shop-home.webp', label: 'Featured sets on the homepage' },
    { src: 'projects/dogklejki/product-page.webp', label: 'Doberman product page' },
  ],
  contribution: [
    'I’m responsible for building and running the online shop.',
    'I design, produce and pack the sticker sets.',
  ],
  contributionPhotos: [
    { src: 'projects/dogklejki/tour-o-nas.webp', label: 'About the shop' },
    { src: 'projects/dogklejki/tour-pomagaj-z-nami.webp', label: 'Help with us' },
  ],
  chapters: [{
    id: 'catalog',
    title: 'The catalog',
    paragraphs: [
      'The homepage highlights featured and recently added sets. Each product page shows the set and a gallery of examples, such as a sticker on a laptop, water bottle or notebook.',
      'Product imagery is provisional while the shop is in development.',
    ],
    photos: [
      { src: 'projects/dogklejki/tour-sklep.webp', label: 'Sticker catalog' },
      { src: 'projects/dogklejki/tour-checkout.webp', label: 'Checkout and order summary' },
    ],
  }, {
    id: 'production',
    title: 'Sticker production',
    paragraphs: [
      'Learning to make the stickers took several rounds of test prints. I tried papers mostly from Amazon and suppliers in China. Plenty looked fine at first, but fell short on durability, color or print quality. After comparing the results, I settled on a paper that met all three criteria.',
      'I finish the prints with ORAGUARD 215, a 75 µm polymeric PVC overlaminate with UV protection. ORAFOL also lists resistance to water in its room-temperature tests.',
      'Once a design is ready, I print it on an Epson EcoTank ET-2850. I laminate the sheet and cut around each illustration with a Silhouette Cameo 4, then put the finished stickers into sets and pack them for shipping.',
    ],
    sources: [{ href: 'https://www.orafol.com/en/europe/products/oraguard-215', label: 'ORAFOL technical data' }],
    equipment: [
      {
        src: 'projects/dogklejki/epson-et2850.webp', label: 'Epson EcoTank ET-2850',
        source: 'Epson', href: 'https://www.epson.co.nz/back-catalogue/product.asp?id=ET-2850&tab=specs-tab',
      },
      {
        src: 'projects/dogklejki/laminator-reference.webp', label: 'Laminator',
        source: 'Leroy Merlin', href: 'https://www.leroymerlin.pl/produkty/laminator-leitz-ilam-home-office-a4-szybkie-nagrzewanie-3-minuty-laminacja-60-sekund-86419058.html',
      },
      {
        src: 'projects/dogklejki/silhouette-cameo-4.webp', label: 'Silhouette Cameo 4',
        source: 'Silhouette', href: 'https://www.silhcdn.com/m/d/silh-catalog-2020.pdf#page=3',
      },
    ],
    photos: [
      { label: 'Paper samples and print tests', placeholder: 'Workshop photo coming later' },
      { label: 'Sticker sets ready to pack', placeholder: 'Workshop photo coming later' },
    ],
  }],
};

function makeCaseElement(tag, text, className) {
  const node = document.createElement(tag);
  if (text) portfolioPreferences.copy(node, text);
  if (className) node.className = className;
  return node;
}

function renderCaseMedia(media) {
  const figure = makeCaseElement('figure', null, 'case-media');
  const frame = makeCaseElement('div', null, 'case-media-frame');
  const image = new Image(media.width, media.height);
  image.src = media.poster ?? media.src;
  image.alt = media.alt;
  image.dataset.copyAlt = media.alt;
  image.decoding = 'async';
  if (media.poster) {
    image.dataset.caseAnimation = media.src;
    image.dataset.casePoster = media.poster;
    const picture = document.createElement('picture');
    const fallback = document.createElement('source');
    fallback.media = '(prefers-reduced-motion: reduce)';
    fallback.srcset = media.poster;
    picture.append(fallback, image);
    frame.append(picture);
  } else frame.append(image);
  figure.append(frame);
  if (media.caption) figure.append(makeCaseElement('figcaption', media.caption));
  return figure;
}

function renderCasePhotos(items, className) {
  const gallery = makeCaseElement('div', null, 'case-photos ' + className);
  for (const { src, label, source, href, placeholder } of items) {
    const photo = makeCaseElement('figure', null, 'photo-print');
    if (src) {
      const image = new Image();
      image.src = src;
      image.alt = '';
      image.loading = 'lazy';
      photo.append(image);
    } else photo.append(makeCaseElement('div', placeholder, 'case-photo-placeholder'));
    const caption = makeCaseElement('figcaption');
    caption.append(makeCaseElement('strong', label));
    if (href && source) {
      const credit = makeCaseElement('a', source);
      credit.href = href;
      credit.target = '_blank';
      credit.rel = 'noopener noreferrer';
      caption.append(credit);
    }
    photo.append(caption);
    gallery.append(photo);
  }
  return gallery;
}

function renderEquipment(items) {
  const section = makeCaseElement('div', null, 'case-equipment-section');
  section.append(
    makeCaseElement('h4', 'Equipment'),
    makeCaseElement('p', 'Reference photos. The laminator is an example from Leroy Merlin.'),
    renderCasePhotos(items, 'case-equipment'),
  );
  return section;
}

function renderProjectCase(project) {
  const panel = document.getElementById('case-template').content.firstElementChild.cloneNode(true);
  const title = panel.querySelector('h2');
  title.id = 'title-' + project.slug;
  title.textContent = project.title;
  panel.setAttribute('aria-labelledby', title.id);
  for (const [mode, color] of Object.entries(project.background ?? {})) {
    panel.style.setProperty('--case-background-' + mode, color);
  }

  const overview = panel.querySelector('.case-overview');
  overview.prepend(renderCaseMedia(project.media));
  const logo = panel.querySelector('.case-logo');
  logo.src = project.logo;
  portfolioPreferences.copy(panel.querySelector('.case-summary'), project.summary);

  const links = panel.querySelector('.case-links');
  for (const { href, label } of project.links ?? []) {
    const link = makeCaseElement('a', label);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    links.append(link);
  }

  const facts = panel.querySelector('.case-facts');
  for (const [label, value] of project.facts) {
    const entry = makeCaseElement('div');
    entry.append(makeCaseElement('dt', label), makeCaseElement('dd', value));
    facts.append(entry);
  }
  if (project.technologies?.length) {
    const entry = makeCaseElement('div', null, 'case-technologies');
    const list = makeCaseElement('ul');
    for (const { name, icon } of project.technologies) {
      const item = makeCaseElement('li');
      if (icon) {
        const mark = new Image(22, 22);
        mark.src = icon;
        mark.alt = '';
        item.append(mark);
      }
      item.append(document.createTextNode(name));
      list.append(item);
    }
    const detail = makeCaseElement('dd');
    detail.append(list);
    entry.append(makeCaseElement('dt', 'Technologies'), detail);
    facts.append(entry);
  }

  const chapters = panel.querySelector('.case-chapters');
  function addChapter(label, ...content) {
    const section = makeCaseElement('section', null, 'case-chapter');
    const heading = makeCaseElement('h3', label);
    heading.tabIndex = -1;
    section.append(heading, ...content);
    chapters.append(section);
    return heading;
  }

  const story = makeCaseElement('div', null, 'case-story');
  for (const [label, description] of [['What the shop needed', project.problem], ['How the shop works', project.solution]]) {
    const part = makeCaseElement('div');
    part.append(makeCaseElement('h4', label), makeCaseElement('p', description));
    story.append(part);
  }
  const storyHeading = addChapter('Problem and solution', story);
  if (project.storyPhotos?.length) storyHeading.parentElement.append(renderCasePhotos(project.storyPhotos, 'case-screens'));

  const roles = makeCaseElement('div', null, 'case-contribution');
  for (const item of project.contribution) roles.append(makeCaseElement('p', item));
  const contributionHeading = addChapter('My contribution', roles);
  if (project.contributionPhotos?.length) contributionHeading.parentElement.append(renderCasePhotos(project.contributionPhotos, 'case-screens'));
  const entries = [
    { label: 'Overview', target: overview, focus: title },
    { label: 'Problem and solution', target: storyHeading, focus: storyHeading },
    { label: 'My contribution', target: contributionHeading, focus: contributionHeading },
  ];
  for (const chapter of project.chapters ?? []) {
    const content = (chapter.paragraphs ?? []).map(text => makeCaseElement('p', text));
    for (const { href, label } of chapter.sources ?? []) {
      const link = makeCaseElement('a', label, 'case-source');
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      content.push(link);
    }
    for (const media of chapter.media ?? []) content.push(renderCaseMedia(media));
    if (chapter.equipment?.length) content.push(renderEquipment(chapter.equipment));
    if (chapter.photos?.length) content.push(renderCasePhotos(chapter.photos, 'case-screens'));
    const heading = addChapter(chapter.title, ...content);
    heading.id = project.slug + '-' + chapter.id;
    entries.push({ label: chapter.title, target: heading, focus: heading });
  }

  installCaseContents(panel, entries);
  return panel;
}

function installCaseContents(panel, entries) {
  const lists = [...panel.querySelectorAll('.case-toc ol')];
  const toolbar = panel.querySelector('.project-bar');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = entries.map(({ label, target, focus }) => lists.map(list => {
    const item = makeCaseElement('li');
    const button = makeCaseElement('button', label);
    button.type = 'button';
    button.addEventListener('click', () => {
      button.closest('details')?.removeAttribute('open');
      const offset = target.getBoundingClientRect().top - panel.getBoundingClientRect().top;
      focus.focus({ preventScroll: true });
      panel.scrollTo({
        top: target === entries[0].target ? 0 : panel.scrollTop + offset - toolbar.offsetHeight - 22,
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
      });
    });
    item.append(button);
    list.append(item);
    return button;
  }));

  function markActive(index) {
    buttons.forEach((group, entryIndex) => group.forEach(button => {
      if (entryIndex === index) button.setAttribute('aria-current', 'location');
      else button.removeAttribute('aria-current');
    }));
  }

  panel.addEventListener('scroll', () => {
    const top = panel.getBoundingClientRect().top;
    const threshold = top + toolbar.offsetHeight + Math.min(panel.clientHeight * .15, 105);
    const index = entries.findLastIndex(({ target }) => target.getBoundingClientRect().top <= threshold);
    markActive(Math.max(0, index));
  }, { passive: true });
  markActive(0);
}
