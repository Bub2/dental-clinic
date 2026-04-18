import { expect, test } from '@playwright/test';

test('homepage renders key CTA', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /book appointment/i }).first()).toBeVisible();
});
