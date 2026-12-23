import { readFileSync, statSync } from 'node:fs';
import { Script } from 'node:vm';

const root = new URL('../journey-mockup/', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const files = new Set();

function checkFile(path) {
  const file = new URL(path, root);
  if (!file.href.startsWith(root.href)) throw new Error('Outside asset directory: ' + path);
  const stat = statSync(file);
  if (!stat.isFile() || !stat.size || stat.size > 25 * 1024 * 1024) {
    throw new Error('Invalid static file: ' + path);
  }
  files.add(file.href);
  return file;
}

for (const [, path] of html.matchAll(/<(?:script\b[^>]*?src|link\b[^>]*?href)="([^"]+)"/g)) {
  const file = checkFile(path);
  if (path.endsWith('.js')) new Script(readFileSync(file, 'utf8'), { filename: path });
}
for (const [, source] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
  new Script(source, { filename: 'index.html' });
}
console.log('Verified local scripts and stylesheets:', files.size);
