import { expect, test } from '@playwright/test';

test('pantry to results flow', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Pantry free text').fill('chickpeas, tin tomatoes, courgette');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByText('Chickpea & Courgette Curry')).toBeVisible();
});

test('dietary toggle and servings updates', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Load sample pantry' }).click();
  await page.getByLabel('Servings').fill('4');
  await page.getByLabel('vegan').check();
  await expect(page.getByText('Spring Onion Frittata')).toHaveCount(0);
  await page.getByRole('button', { name: 'View details' }).first().click();
  await expect(page.getByRole('dialog', { name: 'Recipe detail' })).toContainText('Ingredients');
});
