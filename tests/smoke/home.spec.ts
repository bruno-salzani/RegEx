import { expect, test } from '@playwright/test';

test('regex inválida mostra erro', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Expressão regular').fill('([a-z');
  await expect(page.locator('#regexStatus')).toContainText('Erro:');
});

test('exemplos rápidos preenchem campos', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'E-mail' }).click();
  await expect(page.locator('#regexInput')).not.toHaveValue('');
  await expect(page.locator('#testInput')).not.toHaveValue('');
});

test('estado vazio mantém resumo zerado', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Expressão regular').fill('');
  await page.getByLabel('Texto para teste').fill('qualquer texto');
  await expect(page.locator('#totalMatches')).toHaveText('0');
  await expect(page.locator('#firstIndex')).toHaveText('-');
  await expect(page.locator('#lastIndex')).toHaveText('-');
});

test('alternância de tema persiste após reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Tema' }).click();
  await expect(page.locator('html')).toHaveClass(/light/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/light/);
});
