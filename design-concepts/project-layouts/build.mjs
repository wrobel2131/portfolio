// Use the original page (including inline startup code) without changing the deployed files.
import { readFileSync, writeFileSync } from 'node:fs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8');
const source = read('../../journey-mockup/index.html');
const head = `<meta name="robots" content="noindex">
<link rel="stylesheet" href="../design-concepts/project-layouts/layouts.css">
<link rel="stylesheet" href="../design-concepts/project-layouts/switcher.css">`;
const controls = read('switcher.html') + '\n<script src="../design-concepts/project-layouts/switcher.js"></script>';

const page = source
  .replace('<link rel="icon"', '<base href="../../journey-mockup/">\n<link rel="icon"')
  .replace('</head>', head + '\n</head>')
  .replace('</body>', controls + '\n</body>');

writeFileSync(new URL('index.html', import.meta.url), page);
