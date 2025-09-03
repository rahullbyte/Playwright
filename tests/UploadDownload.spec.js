const { test, expect } = require('@playwright/test')

test('uploading ', async ({ page }) => {
    await page.goto('https://demoqa.com/upload-download')
    await page.locator("//input[@id='uploadFile']")
    const fileinput = await page.$("//input[@id='uploadFile']")
    await fileinput.setInputFiles("C:\\Users\\patil\\Downloads\\Playwright POMDEMOProject.html")
    await page.click("//a[@id='downloadButton']")
    const down = await page.waitForEvent()
    const filePath = 'C:\\Users\\patil\\PlaywrightAuto\\test-results\\ pic.jpg'
    await down.saveAs(filePath)
    await page.close()
})