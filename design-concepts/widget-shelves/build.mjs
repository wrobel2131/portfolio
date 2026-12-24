// Build beside the first comparison so both use the same local portfolio assets.
import { readFileSync, writeFileSync } from 'node:fs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const root = '../design-concepts/widget-shelves/';
const styles = ['../project-layouts/layouts', 'staging', 'collection', 'controls', 'directory', 'index-view'];
const scripts = ['index-view', 'collection', 'controls'];
const head = '<meta name="robots" content="noindex">\n' +
  styles.map(name => `<link rel="stylesheet" href="${root}${name}.css">`).join('\n');
const footer = read('controls.html').replace('<label class="sizing">', read('directory-tools.html') + '<label class="sizing">') + read('example.html') + '\n' +
  scripts.map(name => `<script src="${root}${name}.js"></script>`).join('\n');

// Include the examples before the original drag and preview handlers are installed.
const samples = [4, 5, 6, 7, 8, 9].map(n => `
          <button type="button" class="hotspot shelf-example" data-widget="sample-${n}" hidden>
            <span class="hotspot-art"><img alt="" src="${root}art/samples/${n}.svg" draggable="false"></span>
            <strong>Sample 0${n}</strong>
          </button>`).join('');
const source = read('../../journey-mockup/index.html');
// Keep the site's canvas, camera, hash history and widget motion in the study.
// The text link uses the normal preview engine without becoming draggable.
const motion = read('../../journey-mockup/motion.js')
  .replace('return { hidePreview };', 'return { hidePreview, movePreview };');
const page = source
  .replace('<link rel="icon"', '<base href="../../journey-mockup/">\n<link rel="icon"')
  .replace('</head>', head + '\n</head>')
  .replace(/(<nav class="hotspots project-links"[^>]*>[\s\S]*?)(\s*<\/nav>)/, '$1' + samples + '$2')
  .replaceAll('About and contact', 'About me')
  .replace('<template id="contact-template">', read('directory.html') + '$&')
  .replace('<script src="motion.js"></script>', () =>
    `<script>\n${motion}\n</script>\n<script src="${root}directory.js"></script>`)
  .replace("'about-template', 'contact-template'", "$&, 'bookcase-template'")
  .replace('[-1, 1], [1, 1]', '$&, [0, 1]')
  .replace("[5, '#contact']", "$&, [6, '#projects']")
  .replace('contactWidgets.hidePreview();', '$&\n    prepareDirectoryMove(index);')
  .replace('history.pushState(null,', 'history.pushState({ fromProjects: active === 6 },')
  .replace('if (active !== 0) navigateTo(0);',
    "if (document.querySelector('dialog[open]')) return;\n    if (active !== 0) navigateTo(caseReturnIndex(active));")
  .replace('? homeTrigger : destination.querySelector', '? homeTrigger : directoryFocus(index) ?? destination.querySelector')
  .replace('</body>', footer + '\n</body>');

for (const token of ['sample-9', 'hidePreview, movePreview', " [0, 1]]", "[6, '#projects']",
  "'bookcase-template'", 'prepareDirectoryMove(index)', 'caseReturnIndex(active)', 'directoryFocus(index)']) {
  if (!page.includes(token)) throw new Error('Missing canvas integration: ' + token);
}
writeFileSync(new URL('index.html', import.meta.url), page);

// Preserve links to the old comparison without maintaining a second portfolio.
writeFileSync(new URL('projects.html', import.meta.url), `<!doctype html>
<meta charset="utf-8"><title>My Projects</title>
<script>location.replace('index.html' + location.search + '#projects')</script>
<a href="index.html#projects">My Projects</a>\n`);
