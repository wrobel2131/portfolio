import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { transform } from 'esbuild';

const source = new URL('../journey-mockup/', import.meta.url);
const output = new URL('./dist/', import.meta.url);
const read = path => readFileSync(new URL(path, source), 'utf8');
const write = (path, data) => writeFileSync(new URL(path, output), data);
let html = read('index.html');

// Keep the source page usable directly from disk. For delivery, preserve the
// cascade and classic script order without separate round trips per file.
const styles = [];
const scripts = [];
html = html.replace(/<link rel="stylesheet" href="([^"]+)">\s*/g, (_, file) => {
  styles.push(read(file));
  return '';
}).replace(/<script defer src="([^"]+)"><\/script>\s*/g, (_, file) => {
  scripts.push(read(file));
  return '';
});
if (!styles.length || !scripts.length) throw new Error('Missing stylesheets or scripts');
const css = await transform(styles.join('\n'), { loader: 'css', minify: true });
const js = await transform(scripts.join('\n;\n'), { minify: true, target: 'es2022', format: 'iife' });
const hash = createHash('sha256').update(js.code).digest('hex').slice(0, 12);
const bundle = `portfolio-${hash}.js`;
html = html.replace('</head>', () =>
  `<style>${css.code}</style>\n<script defer src="${bundle}"></script>\n</head>`);

// Only publish artwork used by the page. Case studies also construct
// localized media paths at runtime, so keep each active project's media.
const contents = [html, ...styles, ...scripts].join('\n');
const sourcePath = fileURLToPath(source);
rmSync(output, { recursive: true, force: true });
cpSync(source, output, {
  recursive: true,
  filter(path) {
    const file = relative(sourcePath, path).replaceAll('\\', '/');
    if (/(^|\/)\.|\.(css|js|html)$/.test(file)) return false;
    const project = file.match(/^projects\/([^/]+)/);
    if (project) return html.includes(`projects/${project[1]}/`);
    if (/\.(png|svg|jpe?g|webp|gif|mp4|ico)$/i.test(file)) return contents.includes(file);
    return true;
  },
});
write('index.html', html);
write(bundle, js.code);
write('_headers', `/${bundle}\n  Cache-Control: public, max-age=31536000, immutable\n`);
