function makeCaseElement(tag, text, className) {
  const node = document.createElement(tag);
  if (text) portfolioPreferences.copy(node, text);
  if (className) node.className = className;
  return node;
}

function renderPhoneGroup(media, main, preview = false) {
  const group = makeCaseElement('div', null, 'case-phones');
  const sides = media.sides.map(src => {
    const image = new Image(media.width, media.height);
    if (preview) image.dataset.previewSrc = src;
    else portfolioPreferences.setImage(image, src);
    image.alt = '';
    return image;
  });
  for (const screen of [sides[0], main, sides[1]]) group.append(framePhone(screen));
  return group;
}

function renderCaseMedia(media) {
  const figure = makeCaseElement('figure', null, 'case-media');
  const frame = makeCaseElement('div', null, 'case-media-frame');
  const image = new Image(media.width, media.height);
  if (media.poster) image.src = media.poster;
  else portfolioPreferences.setImage(image, media.src);
  image.alt = media.alt;
  image.dataset.copyAlt = media.alt;
  image.decoding = 'async';
  let demoContainer = frame;
  if (media.macbook) {
    const laptop = frameMacBook(image, media.macbook !== 'website');
    frame.append(laptop);
    demoContainer = laptop;
  } else if (media.poster) {
    image.dataset.caseAnimation = media.src;
    image.dataset.casePoster = media.poster;
    const picture = document.createElement('picture');
    const fallback = document.createElement('source');
    fallback.media = '(prefers-reduced-motion: reduce)';
    fallback.srcset = media.poster;
    picture.append(fallback, image);
    frame.append(picture);
  } else frame.append(media.sides ? renderPhoneGroup(media, image) : image);
  if (media.video || media.frames?.length > 1) installDemo(demoContainer, image, media);
  figure.append(frame);
  if (media.caption) figure.append(makeCaseElement('figcaption', media.caption));
  return figure;
}

function renderCasePhotos(items, className) {
  const gallery = makeCaseElement('div', null, 'case-photos ' + className);
  for (const { src, label, source, href, placeholder, hideCaption } of items) {
    const photo = makeCaseElement('figure', null, 'case-photo');
    if (src) {
      const image = new Image();
      portfolioPreferences.setImage(image, src);
      image.alt = hideCaption ? label : '';
      if (hideCaption) image.dataset.copyAlt = label;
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
    if (!hideCaption) photo.append(caption);
    gallery.append(photo);
  }
  return gallery;
}

function renderEquipment(items) {
  const section = makeCaseElement('div', null, 'case-equipment-section');
  section.append(makeCaseElement('h4', 'Equipment'));
  const field = makeCaseElement('div', null, 'case-equipment-field');
  const controls = makeCaseElement('div', null, 'hotspots');
  const previews = makeCaseElement('div', null, 'previews');
  for (const {device, label, description} of items) {
    const button = makeCaseElement('button', null, 'hotspot');
    button.type = 'button';
    button.dataset.widget = device;
    const art = makeCaseElement('span', null, 'hotspot-art');
    const image = new Image();
    image.src = 'projects/dogklejki/' + device + '.webp';
    image.alt = '';
    image.draggable = false;
    image.loading = 'lazy';
    art.append(image);
    button.append(art, makeCaseElement('strong', label));
    const details = makeCaseElement('div', null, 'hover-preview contact-preview');
    details.dataset.preview = device;
    details.setAttribute('role', 'tooltip');
    details.id = 'equipment-' + device;
    details.append(makeCaseElement('strong', label), makeCaseElement('span', description));
    button.setAttribute('aria-describedby', details.id);
    controls.append(button);
    previews.append(details);
  }
  field.append(controls, previews);
  section.append(field);
  // The field needs its parent panel, which is attached after rendering the chapters.
  queueMicrotask(() => installWidgetField(field, previews, matchMedia('(prefers-reduced-motion: reduce)')));
  return section;
}

function renderProjectCase(project) {
  const panel = document.getElementById('case-template').content.firstElementChild.cloneNode(true);
  if (project.photoLayout) panel.classList.add(project.photoLayout);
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
  for (const [label, description] of [[project.problemLabel ?? 'The problem', project.problem], [project.solutionLabel ?? 'How it works', project.solution]]) {
    const part = makeCaseElement('div');
    part.append(makeCaseElement('h4', label), makeCaseElement('p', description));
    story.append(part);
  }
  const storyHeading = addChapter('Problem and solution', story);
  if (project.storyPhotos?.length) storyHeading.parentElement.append(renderCasePhotos(project.storyPhotos, 'case-screens'));

  if (project.storyPhones?.length) storyHeading.parentElement.append(renderPhones(project.storyPhones));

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
    const heading = addChapter(chapter.title, ...renderCaseBlocks(chapter));
    heading.id = project.slug + '-' + chapter.id;
    entries.push({ label: chapter.title, target: heading, focus: heading });
    for (const feature of heading.parentElement.querySelectorAll('.case-feature > h4')) {
      feature.tabIndex = -1;
      entries.push({ label: feature.dataset.copy, target: feature, focus: feature, nested: true });
    }
  }

  installCaseContents(panel, entries);
  return panel;
}

function installCaseContents(panel, entries) {
  const lists = [...panel.querySelectorAll('.case-toc ol')];
  const toolbar = panel.querySelector('.project-bar');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = entries.map(({ label, target, focus, nested }) => lists.map(list => {
    const item = makeCaseElement('li', null, nested ? 'case-subtopic' : '');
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

  let activeIndex = -1;
  function markActive(index) {
    if (activeIndex === index) return;
    activeIndex = index;
    buttons.forEach((group, entryIndex) => group.forEach(button => {
      if (entryIndex === index) button.setAttribute('aria-current', 'location');
      else button.removeAttribute('aria-current');
      if (entries[entryIndex].nested) {
        const chapter = entries[entryIndex].target.closest('.case-chapter');
        button.parentElement.classList.toggle('is-open', chapter.contains(entries[index].target));
      }
    }));
    const active = buttons[index].find(button => button.closest('.case-toc-desktop'));
    const toc = active.closest('nav');
    if (active.offsetTop < toc.scrollTop || active.offsetTop + active.offsetHeight > toc.scrollTop + toc.clientHeight) {
      toc.scrollTop = active.offsetTop - toc.clientHeight / 2;
    }
  }

  panel.addEventListener('scroll', () => {
    const top = panel.getBoundingClientRect().top;
    const threshold = top + toolbar.offsetHeight + Math.min(panel.clientHeight * .15, 105);
    const index = entries.findLastIndex(({ target }) => target.getBoundingClientRect().top <= threshold);
    markActive(Math.max(0, index));
  }, { passive: true });
  markActive(0);
}
