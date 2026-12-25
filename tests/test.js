const { test, expect } = require('@playwright/test');

test('Website button displays success message', async ({ page }) => {

    // Open website
    await page.goto('/');

    // Click the button
    await page.locator('#clickBtn').click();

    // Verify success message
    await expect(page.locator('#message')).toHaveText(
        'JavaScript is working successfully!'
    );

});