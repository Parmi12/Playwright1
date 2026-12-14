import {test, expect} from '@playwright/test';

test('Skip login if storage state exists', async ({ page }) => {

    /*
    // Check if storage state file exists
    const fs = require('fs');
    const storageStatePath = 'test_data/storageState.json';
    if (fs.existsSync(storageStatePath)) {
        // If storage state exists, skip login
        console.log('Storage state exists, skipping login.');
    } else {
        // If storage state does not exist, perform login
        await page.goto('https://practicetestautomation.com/practice-test-login/');
        await page.getByLabel('Username').fill('student');
        await page.getByLabel('Password').fill('Password123');
        await page.getByRole('button', { name: 'Submit' }).click();
        await expect(page).toHaveURL(/logged-in-successfully\/$/);
    }

    */

    await page.goto('https://www.saucedemo.com/inventory-item.html?id=0');
    await page.waitForTimeout(4000); // Wait for 2 seconds to observe the result
});