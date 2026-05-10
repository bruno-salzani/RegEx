import { copyFile, mkdir } from 'node:fs/promises';

const files = ['robots.txt', 'sitemap.xml'];

await mkdir('dist', { recursive: true });

for (const file of files) {
  await copyFile(file, `dist/${file}`);
}

console.log('Assets copiados para dist.');
