import { expect, test } from '@playwright/test';

test('opens Forms from the DemoQA homepage', async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await page.getByRole('link', { name: 'Forms' }).click();

  await expect(page).toHaveURL('https://demoqa.com/forms');
});
