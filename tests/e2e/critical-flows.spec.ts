import { expect, test } from '@playwright/test';

test('carrega aplicação e executa fluxo crítico', async ({ page }) => {
  const appConsoleErrors: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    if (text.includes('adsbygoogle') || text.includes('googlesyndication')) return;
    appConsoleErrors.push(text);
  });

  await page.goto('/');
  await expect(page).toHaveTitle(/RegEx Tester Live/);

  await page.getByLabel('Expressão regular').fill('(\\d+)');
  await page.getByLabel('Texto para teste').fill('abc 123 def 45');

  await expect(page.locator('#totalMatches')).toHaveText('2');
  await expect(page.locator('#regexStatus')).toContainText('Expressão válida');
  await expect(page.locator('#groupsOutput .group-card')).toHaveCount(2);

  await page.getByRole('button', { name: 'Flag i' }).click();
  await expect(page.locator('#flagsInput')).toHaveValue('g');

  await page.getByRole('button', { name: 'Tema' }).click();
  await expect(page.locator('html')).toHaveClass(/light/);

  const adsCount = await page.locator('.adsbygoogle').count();
  expect(adsCount).toBeGreaterThanOrEqual(3);
  expect(appConsoleErrors).toEqual([]);
});
