import { test, expect } from '@playwright/test';

test('should login with valid credentials', async ({ page }) => {

    // Navigate to the login page
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');

  await page.locator('#password').fill('secret_sauce');

  await page.locator('#login-button').click();

  await expect(page.getByText('Products')).toBeVisible();
  
  // Wait for 2 seconds to observe the result
  await page.waitForTimeout(4000); 

  //Save Storage State
    await page.context().storageState({ path: 'test_data/storageState.json' });

});     