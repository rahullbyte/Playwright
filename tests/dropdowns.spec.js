const {test, Expect} =require('@playwright/test')

test('dropdown',async ({page})=>{
    await page.goto('https://formstone.it/components/dropdown/demo/')
    await page.selectOption("//select[@id='demo_basic']",'One')
    await page.selectOption("//select[@id='demo_cover']",'Three')
    await page.screenshot({path:'screenshot.png'})
})