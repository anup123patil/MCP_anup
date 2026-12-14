import { expect, test } from '@playwright/test';

test('searches for T-shirts and lists the Faded Short Sleeve T-shirt', async ({ page }) => {
  await page.goto('http://www.automationpractice.pl/index.php');

  await page.locator('#search_query_top').fill('T-shirts');
  await page.locator('#search_query_top').press('Enter');

  await expect(
    page.getByRole('link', { name: 'Faded Short Sleeve T-shirt', exact: true }),
  ).toBeVisible();
});
