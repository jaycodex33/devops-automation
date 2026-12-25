const { test, expect } = require('@playwright/test');

test('Website button displays success message', async ({ page }) => {
    await page.goto('http://localhost:8080');

    await page.locator('#clickBtn').click();

    await expect(page.locator('#message')).toHaveText(
        'JavaScript is working successfully!'
    );
});