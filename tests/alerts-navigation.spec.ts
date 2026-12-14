import { expect, test } from '@playwright/test';

test('opens the Alerts page and accepts the alert dialog', async ({ page }) => {
  await page.goto('https://demoqa.com/');
  await page.getByRole('link', { name: 'Alerts, Frame & Windows' }).click();
  await page.getByText('Alerts', { exact: true }).click();

  await expect(page).toHaveURL('https://demoqa.com/alerts');

  await expect(page.getByText('Click Button to see alert', { exact: true })).toBeVisible();
  const dialogPromise = page.waitForEvent('dialog').then(async (dialog) => {
    expect(dialog.message()).toBe('You clicked a button');
    await dialog.accept();
  });

  await page.locator('#alertButton').click();
  await dialogPromise;
});
