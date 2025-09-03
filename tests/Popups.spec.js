const { test, expect} = require ('@playwright/test')

test('Handel Popups', async({page})=>{
    await page.goto('http://autopract.com/selenium/alert5/')
    await page.locator("//button[@id='alert-button']").click()
    page.on('popup', async (newPage) => {
        await newPage.waitForLoadState();
        console.log('Popup page opened: ', newPage.url());
    })
    await page.locator("//button[@id='confirm-button']").click()
    page.on('popup', async (newPage) => {
        await newPage.waitForLoadState();
        console.log('Popup page opened: ', newPage.url());
    })
    await page.locator("//button[@id='prompt-button']").click()
    page.on('popup',async(newPage)=>{
        await newPage.waitForLoadState();
        console.log('Popup page opened:', newPage.url());
    })
})