const projects = [dogklejkiProject, spooveProject, amedareProject];
const track = document.querySelector('.track');
const camera = document.querySelector('.camera');

// Keep the entire canvas in place without fetching galleries for unopened pages.
const lazyPanels = new Map(projects.map((project, index) => [index + 1, () => renderProjectCase(project)]));
const clonePanel = id => document.getElementById(id).content.firstElementChild.cloneNode(true);
lazyPanels.set(4, () => clonePanel('about-template'));
for (let index = 0; index < lazyPanels.size; index++) {
  const placeholder = document.createElement('section');
  placeholder.className = 'panel project';
  placeholder.inert = true;
  track.append(placeholder);
}
track.append(clonePanel('contact-template'), clonePanel('bookcase-template'));
const panels = [...track.children];
const positions = [[0, 0], [0, -1], [-1, 0], [1, 0], [-1, 1], [1, 1], [0, 1]];
const sectionHashes = new Map([[0, ''], [4, '#about'], [5, '#contact'], [6, '#projects']]);
projects.forEach((project, index) => sectionHashes.set(index + 1, '#' + project.slug));
panels.forEach((panel, index) => {
  const [x, y] = positions[index];
  panel.style.left = (x * 100) + '%';
  panel.style.top = (y * 100) + '%';
});

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const activateSectionScroll = createSectionScroll(reducedMotion);
installPixelCursor(document.querySelector('.viewport'), reducedMotion);
const home = panels[0];
const previews = document.querySelector('.previews');
let active = 0;
let homeTrigger;

function projectPreview(project, index) {
  const preview = document.createElement('section');
  preview.className = 'hover-preview project-preview case-preview';
  preview.dataset.preview = String(index + 1);
  const image = new Image(project.media.width, project.media.height);
  image.dataset.previewSrc = project.media.poster ?? project.media.src;
  image.alt = '';
  const visual = project.media.sides ? renderPhoneGroup(project.media, image, true) : image;
  visual.classList.add('case-preview-image');
  preview.append(visual);
  const caption = document.createElement('div');
  caption.className = 'preview-caption';
  const title = document.createElement('strong');
  title.textContent = project.title;
  const category = document.createElement('span');
  portfolioPreferences.copy(category, project.category);
  caption.append(title, category);
  preview.append(caption);
  previews.append(preview);
}

projects.forEach(projectPreview);
const homeWidgets = installWidgetField(home, previews, reducedMotion, home.querySelector('.hero'));
const contactField = track.querySelector('.contact-field');
paintContactSprites(contactField);
const contactWidgets = installWidgetField(contactField, contactField.querySelector('.previews'), reducedMotion, track.querySelector('#contact-title'));

function openPanel(index) {
  const create = lazyPanels.get(index);
  if (!create) return;
  const previous = panels[index];
  const panel = create();
  panel.style.left = previous.style.left;
  panel.style.top = previous.style.top;
  portfolioPreferences.localize(panel);
  previous.replaceWith(panel);
  panels[index] = panel;
  lazyPanels.delete(index);
  if (panel.matches('.about-panel')) {
    initializeMediaDeck(panel.querySelector('.about-photos'));
    initializeCareer(panel);
    initializeFetch(panel);
  }
}

function moveTo(index, { instant = false } = {}) {
  if (index === active || !panels[index]) return;
  if (active === 0) homeTrigger = home.querySelector('[data-go]:focus');
  const previousAnimation = panels[active].querySelector('[data-case-animation]');
  if (previousAnimation) previousAnimation.src = previousAnimation.dataset.casePoster;
  openPanel(index);
  const museumPan = prepareMuseumPan(active, index, instant);
  panels[active].inert = true;
  active = index;
  homeWidgets.hidePreview();
  contactWidgets.hidePreview();
  prepareDirectoryMove(index);
  const destination = panels[index];
  destination.inert = false;
  // Keep the safe area independent of the animated camera in iOS Safari.
  for (const mode of ['light', 'dark']) {
    const color = destination.style.getPropertyValue('--case-background-' + mode);
    document.documentElement.style.setProperty('--edge-' + mode, color);
  }
  const animation = destination.querySelector('[data-case-animation]');
  if (animation) animation.src = animation.dataset.caseAnimation;
  destination.scrollTop = 0;
  activateSectionScroll(index === 0 ? null : destination);
  const [x, y] = positions[index];
  if (!instant && !reducedMotion.matches && !museumPan) {
    camera.animate([{ scale: 1 }, { scale: .963, offset: .36 }, { scale: 1 }], {
      duration: 880, easing: 'ease-in-out',
    });
  }
  if (instant) track.style.transition = 'none';
  track.style.transform = 'translate3d(' + (-100 * x) + '%, ' + (-100 * y) + '%, 0)';
  if (museumPan) followMuseumPan();
  if (instant) {
    // Apply the starting position before restoring transitions for navigation.
    track.getBoundingClientRect();
    track.style.removeProperty('transition');
    return;
  }
  const target = index === 0 && homeTrigger
    ? homeTrigger : directoryFocus(index) ?? destination.querySelector('h1, h2');
  target.focus({ preventScroll: true });
}

function showHashSection(options) {
  const match = [...sectionHashes].find(([, hash]) => hash === location.hash);
  moveTo(match?.[0] ?? 0, options);
}

function navigateTo(index) {
  if (index === active || !panels[index]) return;
  const hash = sectionHashes.get(index) ?? '';
  if (location.hash !== hash) {
    const url = new URL(location.href);
    url.hash = hash;
    history.pushState({ fromProjects: active === 6 }, '', url);
  }
  moveTo(index);
}

createDirectory([...home.querySelectorAll('.project-links [data-go]')], home.querySelector('.open-library'));
portfolioPreferences.initialize();
showHashSection({ instant: true });
portfolioPreferences.enterPortfolio();

window.addEventListener('hashchange', () => showHashSection());
document.addEventListener('click', event => {
  const button = event.target.closest('[data-go]');
  if (!button || event.defaultPrevented) return;
  if (button.matches('a') && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)) return;
  event.preventDefault();
  navigateTo(Number(button.dataset.go));
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (document.querySelector('dialog[open]')) return;
  if (active !== 0) navigateTo(caseReturnIndex(active));
  else {
    homeWidgets.hidePreview();
  }
});
