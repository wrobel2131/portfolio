// Build beside the first comparison so both use the same local portfolio assets.
import { readFileSync, writeFileSync } from 'node:fs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const root = '../design-concepts/widget-shelves/';
const scenes = ['map', 'orbit', 'exhibit', 'museum'];
const styles = ['staging', 'collection', 'controls', 'directory', 'contact-desk', 'contact-scenes', ...scenes];
const scripts = [...scenes, 'collection', 'controls', 'routes'];
const head = '<meta name="robots" content="noindex">\n' +
  styles.map(name => `<link rel="stylesheet" href="${root}${name}.css">`).join('\n');
const footer = read('controls.html') + '\n' +
  scripts.map(name => `<script src="${root}${name}.js"></script>`).join('\n');

const art = scenes.map(id =>
  `<div class="project-art ${id}-art" aria-hidden="true">${read(id + '.html')}</div>`).join('\n');
const directory = read('directory.html').replace('<!-- artwork -->', art);

const source = read('../../journey-mockup/index.html');
// Keep the site's canvas, camera, hash history and widget motion in the study.
// The text link uses the normal preview engine without becoming draggable.
const motion = read('../../journey-mockup/motion.js')
  .replace('return { hidePreview };', 'return { hidePreview, movePreview };');
// Keep the site's preference storage and system-theme listener. Fade the
// complete rendered view, including SVGs that cannot interpolate as colours.
const preferences = read('../../journey-mockup/preferences.js')
  .replace('function renderTheme() {', `function renderTheme() {
    if (root.dataset.theme === theme || reducedMotion.matches || !document.startViewTransition) {
      applyTheme();
      return;
    }
    // A second click can supersede the first snapshot before it is ready.
    document.startViewTransition(applyTheme).ready.catch(error => {
      if (error.name !== 'AbortError') throw error;
    });
  }

  function applyTheme() {`);
const page = source
  .replace('<link rel="icon"', '<base href="../../journey-mockup/">\n<link rel="icon"')
  .replace('<script src="preferences.js"></script>', () => `<script>\n${preferences}\n</script>`)
  .replace('</head>', head + '\n</head>')
  .replaceAll('About and contact', 'About me')
  .replace('<template id="contact-template">', tag => directory + tag)
  .replace('<script src="motion.js"></script>', () =>
    `<script>\n${motion}\n</script>\n<script src="${root}directory.js"></script>`)
  .replace("'about-template', 'contact-template'", "$&, 'bookcase-template'")
  .replace('[-1, 1], [1, 1]', '$&, [0, 1]')
  .replace("[5, '#contact']", "$&, [6, '#projects']")
  .replace('panels[active].inert = true;', 'const museumPan = prepareMuseumPan(active, index, instant);\n    $&')
  .replace('if (!instant && !reducedMotion.matches) {', 'if (!instant && !reducedMotion.matches && !museumPan) {')
  .replace('if (instant) {', 'if (museumPan) followMuseumPan();\n    $&')
  .replace('contactWidgets.hidePreview();', '$&\n    prepareDirectoryMove(index);')
  .replace('history.pushState(null,', 'history.pushState({ fromProjects: active === 6 },')
  .replace('if (active !== 0) navigateTo(0);',
    "if (document.querySelector('dialog[open]')) return;\n    if (active !== 0) navigateTo(caseReturnIndex(active));")
  .replace('? homeTrigger : destination.querySelector', '? homeTrigger : directoryFocus(index) ?? destination.querySelector')
  .replace('</body>', footer + '\n</body>');

for (const token of ['class="hotspots project-links"', 'hidePreview, movePreview', " [0, 1]]", "[6, '#projects']",
  "'bookcase-template'", 'prepareDirectoryMove(index)', 'caseReturnIndex(active)', 'directoryFocus(index)',
  'startViewTransition(applyTheme)', 'prepareMuseumPan(active, index, instant)', '&& !museumPan', 'followMuseumPan()']) {
  if (!page.includes(token)) throw new Error('Missing canvas integration: ' + token);
}
writeFileSync(new URL('index.html', import.meta.url), page);

// Preserve links to the old comparison without maintaining a second portfolio.
writeFileSync(new URL('projects.html', import.meta.url), `<!doctype html>
<meta charset="utf-8"><title>My Projects</title>
<script>location.replace('index.html' + location.search + '#projects')</script>
<a href="index.html#projects">My Projects</a>\n`);
