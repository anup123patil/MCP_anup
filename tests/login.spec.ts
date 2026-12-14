import { expect, test } from '@playwright/test';

test('user can log in and log out', async ({ page }) => {
  await page.goto('https://ctcorphyd.com/SureshIT/login.php');

  await page.locator('input[name="txtUserName"]').fill('sureshit');
  await page.locator('input[name="txtPassword"]').fill('sureshit');
  await page.locator('input[name="Submit"]').click();

  await expect(page.getByText('Welcome sureshit')).toBeVisible();

  await page.getByRole('link', { name: 'Logout' }).click();
  console.log('User has logged out successfully');

  const rightMenu = page.frameLocator('iframe[name="rightMenu"]');
  await expect(rightMenu.locator('input[name="txtUserName"]')).toBeVisible();
});