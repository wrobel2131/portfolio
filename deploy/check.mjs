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

const canonical = 'https://dwrobel.dev/';
if (!html.includes(`<link rel="canonical" href="${canonical}">`) || /\bnoindex\b/i.test(html)) {
  throw new Error('Invalid canonical URL or indexing disabled');
}
checkFile('robots.txt');
checkFile('sitemap.xml');
JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
// Each portrait row fits three exhibits and the gallery defines three tiers.
const gallery = html.match(/<nav class="[^"]*\bcase-items\b[^"]*"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? '';
const exhibits = [...gallery.matchAll(/<a\b[^>]*href="#([\w-]+)"[^>]*>([\s\S]*?)<\/a>/g)];
if (!exhibits.length || exhibits.length > 9) throw new Error('Review the museum layout for this project count');
// Preview keys must stay paired even when a new project shifts the panel indices.
for (const [offset, key] of ['about', 'contact', 'projects'].entries()) {
  const link = html.match(new RegExp('<a\\b[^>]*href="#' + key + '"[^>]*>'))?.[0];
  if (!link?.includes(`data-go="${exhibits.length + offset + 1}"`)) throw new Error('Invalid panel for ' + key);
  // The museum preview is built dynamically from the link in museum.js.
  if (key !== 'projects' && (!link.includes(`data-widget="${key}"`) || !html.includes(`data-preview="${key}"`))) {
    throw new Error('Missing home preview for ' + key);
  }
}
for (const [index, [anchor, slug, content]] of exhibits.entries()) {
  if (!anchor.includes(`data-go="${index + 1}"`)) throw new Error('Invalid museum panel for ' + slug);
  const logo = content.match(/<img\b[^>]*>/)?.[0];
  if (!logo?.includes(`src="projects/${slug}/`)) throw new Error('Missing museum artwork for ' + slug);
  if (!logo.match(/\balt="([^"]*)"/)?.[1].trim()) throw new Error('Missing museum link name for ' + slug);
}
for (const [tag, path] of html.matchAll(/<(?:(?:script|img|video|source)\b[^>]*?\bsrc|link\b[^>]*?href)="([^"]+)"/g)) {
  if (tag.includes('rel="canonical"')) continue;
  const file = checkFile(path);
  if (path.endsWith('.js')) {
    const code = readFileSync(file, 'utf8');
    new Script(code, { filename: path });
    for (const [, sprite] of code.matchAll(/["'](widgets\/[\w.-]+\.png)["']/g)) checkFile(sprite);
  }
  if (path.endsWith('.css')) {
    for (const [, asset] of readFileSync(file, 'utf8').matchAll(/url\(["']?([\w./-]+)["']?\)/g)) checkFile(asset);
  }
}
for (const [, source] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
  new Script(source, { filename: 'index.html' });
}
console.log('Verified local assets and SEO files:', files.size);
