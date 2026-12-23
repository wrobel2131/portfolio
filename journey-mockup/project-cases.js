const dogklejkiProject = {
  slug: 'dogklejki',
  title: 'Dogklejki',
  category: 'Online shop',
  status: 'In progress',
  summary: 'An online shop with illustrated sticker sets for dog lovers, organized by breed.',
  logo: 'projects/dogklejki/logo.png',
  media: {
    src: 'projects/dogklejki/doberman.webp',
    width: 600,
    height: 647,
    alt: 'Illustration of a Doberman from a Dogklejki sticker set',
    caption: 'Product imagery is provisional while the shop is in development.',
  },
  links: [{ href: 'https://dogklejki.pl/', label: 'Visit the site' }],
  facts: [
    ['Role', 'Website and shop operations, sticker design and production'],
    ['Period', 'Late 2025 – present'],
    ['Platform', 'Web'],
    ['Technologies', 'WordPress, WooCommerce'],
    ['Status', 'In progress'],
  ],
  problem: 'Someone looking for stickers of their dog’s breed needs an easy way to find the right set and see what it includes.',
  solution: 'Dogklejki organizes sets by breed and gives each set its own product page with a gallery, availability and an option to add the set to the cart.',
  contribution: [
    'I’m responsible for building and running the online shop.',
    'I design, produce and pack the sticker sets.',
  ],
  chapters: [{
    id: 'catalog',
    title: 'The catalog',
    paragraphs: [
      'The homepage highlights featured and recently added sets. Each product page shows the set and a gallery of examples, such as a sticker on a laptop, water bottle or notebook.',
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
  image.src = media.src;
  image.alt = media.alt;
  image.dataset.copyAlt = media.alt;
  image.decoding = 'async';
  frame.append(image);
  figure.append(frame);
  if (media.caption) figure.append(makeCaseElement('figcaption', media.caption));
  return figure;
}

function renderProjectCase(project) {
  const panel = document.getElementById('case-template').content.firstElementChild.cloneNode(true);
  const title = panel.querySelector('h2');
  title.id = 'title-' + project.slug;
  title.textContent = project.title;
  panel.setAttribute('aria-labelledby', title.id);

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

  const chapters = panel.querySelector('.case-chapters');
  function addChapter(label, ...content) {
    const section = makeCaseElement('section', null, 'case-chapter');
    const heading = makeCaseElement('h3', label);
    heading.tabIndex = -1;
    section.append(heading, ...content);
    chapters.append(section);
    return heading;
  }

  const storyHeading = addChapter('Problem and solution',
    makeCaseElement('h4', 'The problem'), makeCaseElement('p', project.problem),
    makeCaseElement('h4', 'The solution'), makeCaseElement('p', project.solution),
  );

  const roles = makeCaseElement('ul');
  for (const item of project.contribution) roles.append(makeCaseElement('li', item));
  const contributionHeading = addChapter('My contribution', roles);
  const entries = [
    { label: 'Overview', target: overview, focus: title },
    { label: 'Problem and solution', target: storyHeading, focus: storyHeading },
    { label: 'My contribution', target: contributionHeading, focus: contributionHeading },
  ];
  for (const chapter of project.chapters ?? []) {
    const content = (chapter.paragraphs ?? []).map(text => makeCaseElement('p', text));
    for (const media of chapter.media ?? []) content.push(renderCaseMedia(media));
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
