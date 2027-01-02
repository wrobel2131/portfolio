const projects = [dogklejkiProject, spooveProject, amedareProject, pikomoProject];
const museumIndex = projects.length + 3;
const track = document.querySelector('.track');
const camera = document.querySelector('.camera');

// Keep the entire canvas in place without fetching galleries for unopened pages.
const lazyPanels = new Map(projects.map((project, index) => [index + 1, () => renderProjectCase(project)]));
const clonePanel = id => document.getElementById(id).content.firstElementChild.cloneNode(true);
lazyPanels.set(projects.length + 1, () => clonePanel('about-template'));
lazyPanels.set(projects.length + 2, () => clonePanel('contact-template'));
for (let index = 0; index < lazyPanels.size; index++) {
  const placeholder = document.createElement('section');
  placeholder.className = 'panel project';
  placeholder.inert = true;
  track.append(placeholder);
}
track.append(clonePanel('bookcase-template'));
const panels = [...track.children];
const positions = [[0, 0], [0, -1], [-1, 0], [1, 0], [0, 2], [-1, 1], [1, 1], [0, 1]];
const sectionHashes = new Map([[0, ''], [projects.length + 1, '#about'], [projects.length + 2, '#contact'], [museumIndex, '#projects']]);
projects.forEach((project, index) => sectionHashes.set(index + 1, '#' + project.slug));
panels.forEach((panel, index) => {
  const [x, y] = positions[index];
  panel.style.left = (x * 100) + '%';
  panel.style.top = (y * 100) + '%';
});

// WebKit can match :focus-visible after a click moves focus to a heading or dialog.
// Capture input before controls transfer focus, including when Escape restores it.
const keyboardFocus = ':focus-visible:not(.pointer-input *)';
window.addEventListener('pointerdown', () => {
  document.documentElement.classList.add('pointer-input');
}, true);
window.addEventListener('keydown', event => {
  if (event.key.startsWith('Arrow') ||
      ['Tab', 'Enter', ' ', 'Escape', 'Home', 'End', 'PageUp', 'PageDown'].includes(event.key)) {
    document.documentElement.classList.remove('pointer-input');
  }
}, true);

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const activateSectionScroll = createSectionScroll(reducedMotion);
installPixelCursor(reducedMotion);
const home = panels[0];
const previews = document.querySelector('.previews');
let active = 0;
let homeTrigger;

const homeWidgets = installWidgetField(home, previews, reducedMotion, home.querySelector('.hero'));
let contactWidgets;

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
  if (panel.matches('.contact-panel')) {
    const field = panel.querySelector('.contact-field');
    paintContactSprites(field);
    contactWidgets = installWidgetField(field, field.querySelector('.previews'), reducedMotion, panel.querySelector('#contact-title'));
  }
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
  contactWidgets?.hidePreview();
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
  // Home and the museum fit the viewport. Neither needs a scroll animation loop.
  activateSectionScroll(index === 0 || index === museumIndex ? null : destination);
  const [x, y] = positions[index];
  if (instant) track.style.transition = 'none';
  track.style.transform = 'translate3d(' + (-100 * x) + '%, ' + (-100 * y) + '%, 0)';
  if (museumPan && camera.getAnimations().length) {
    // A quick reversal shortens the CSS slide. Ease back from the current zoom
    // before the side panels become visible again.
    const duration = track.getAnimations()[0]?.effect.getComputedTiming().duration ?? 0;
    const scale = getComputedStyle(camera).scale;
    for (const zoom of camera.getAnimations()) zoom.cancel();
    camera.animate([{ scale }, { scale: 1 }], { duration, easing: 'ease-out' });
  } else if (!instant && !reducedMotion.matches) {
    camera.animate([{ scale: 1 }, { scale: .963, offset: .36 }, { scale: 1 }], {
      duration: 880, easing: 'ease-in-out',
    });
  }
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
    history.pushState({ fromProjects: active === museumIndex }, '', url);
  }
  moveTo(index);
}

createDirectory(home.querySelector('.open-library'));
portfolioPreferences.initialize();
showHashSection({ instant: true });
portfolioPreferences.enterPortfolio();

const notice = document.getElementById('notice');
const privacyButton = document.querySelector('.signature button');
privacyButton.addEventListener('click', () => {
  // Safari doesn't focus tapped buttons. Give the dialog a return target.
  privacyButton.focus({ preventScroll: true });
  notice.showModal();
  notice.querySelector('.notice-body').scrollTop = 0;
});

window.addEventListener('hashchange', () => {
  if (notice.open) notice.close();
  showHashSection();
});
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
