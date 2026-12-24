import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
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

rmSync(output, { recursive: true, force: true });
cpSync(source, output, {
  recursive: true,
  filter: path => !/\.(?:css|js|html)$/.test(path),
});
write('index.html', html);
write(bundle, js.code);
write('_headers', `/${bundle}\n  Cache-Control: public, max-age=31536000, immutable\n`);
