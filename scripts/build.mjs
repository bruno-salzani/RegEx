import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { minify as minifyHtml } from 'html-minifier-terser';
import { minify as minifyJs } from 'terser';
import postcss from 'postcss';
import cssnano from 'cssnano';

await mkdir('dist', { recursive: true });

const [htmlRaw, cssRaw, jsRaw] = await Promise.all([
  readFile('index.html', 'utf8'),
  readFile('style.css', 'utf8'),
  readFile('script.js', 'utf8')
]);

const minifiedHtml = await minifyHtml(htmlRaw, {
  collapseWhitespace: true,
  removeComments: true,
  minifyCSS: false,
  minifyJS: false
});

const cssResult = await postcss([cssnano()]).process(cssRaw, { from: undefined });
const jsResult = await minifyJs(jsRaw, { compress: true, mangle: true });

await mkdir('dist/src', { recursive: true });

await Promise.all([
  writeFile('dist/index.html', minifiedHtml, 'utf8'),
  writeFile('dist/style.css', cssResult.css, 'utf8'),
  writeFile('dist/script.js', jsResult.code ?? '', 'utf8'),
  copyFile('src/regex-core.js', 'dist/src/regex-core.js'),
  copyFile('src/dom-render.js', 'dist/src/dom-render.js')
]);

console.log('Build concluído em dist/.');
