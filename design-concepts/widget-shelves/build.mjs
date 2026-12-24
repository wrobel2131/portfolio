// Build beside the first comparison so both use the same local portfolio assets.
import { readFileSync, writeFileSync } from 'node:fs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const root = '../design-concepts/widget-shelves/';
const styles = ['../project-layouts/layouts', 'staging', 'collection', 'controls'];
const scripts = ['collection', 'controls'];
const head = '<meta name="robots" content="noindex">\n' +
  styles.map(name => `<link rel="stylesheet" href="${root}${name}.css">`).join('\n');
const footer = read('controls.html') + read('example.html') + '\n' +
  scripts.map(name => `<script src="${root}${name}.js"></script>`).join('\n');

// Include the examples before the original drag and preview handlers are installed.
const samples = [4, 5, 6, 7, 8, 9].map(n => `
          <button type="button" class="hotspot shelf-example" data-widget="sample-${n}" hidden>
            <span class="hotspot-art"><img alt="" src="${root}art/samples/${n}.svg" draggable="false"></span>
            <strong>Sample 0${n}</strong>
          </button>`).join('');
const source = read('../../journey-mockup/index.html');
const page = source
  .replace('<link rel="icon"', '<base href="../../journey-mockup/">\n<link rel="icon"')
  .replace('</head>', head + '\n</head>')
  .replace(/(<nav class="hotspots project-links"[^>]*>[\s\S]*?)(\s*<\/nav>)/, '$1' + samples + '$2')
  .replace('</body>', footer + '\n</body>');

if (!page.includes('data-widget="sample-9"')) throw new Error('Project links missing');
writeFileSync(new URL('index.html', import.meta.url), page);

// Keep the site's real case panels, URL navigation, language and theme on the index.
const directory = page
  .replace('<body>', '<body class="directory-page">')
  .replace('</head>', ['directory', 'index-view'].map(name =>
    `<link rel="stylesheet" href="${root}${name}.css">`).join('\n') + '\n</head>')
  .replace('<section class="panel home" aria-labelledby="home-title">',
    '<section class="panel home" aria-labelledby="index-title">' + read('directory.html'))
  .replace(footer, read('directory-tools.html') + read('example.html') +
    `<script src="${root}index-view.js"></script><script src="${root}directory.js"></script>`);
writeFileSync(new URL('projects.html', import.meta.url), directory);
