const { test, except, expect } = require('@playwright/test')
test('Built-inLocatores', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')
    await page.getByRole('button', { type: 'submit' }).click();
    await page.getByAltText('profile picture').click();
    await page.getByText('Logout').click();
})