import { rm } from 'node:fs/promises';

const targets = ['dist', 'playwright-report', 'test-results', 'coverage'];

await Promise.all(
  targets.map((target) => rm(target, { recursive: true, force: true }))
);

console.log('Clean concluído.');
