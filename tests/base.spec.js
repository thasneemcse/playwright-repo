import{test} from '@playwright/test'
test('browser context playwright test',async({browser})=>{
    const context=await browser.newContext()
    const page=await context.newPage()
    await page.goto('https://selenium.qabible.in/')
})  




test.only('page fixture text usage',async({page})=>{
    await page.goto('https://selenium.qabible.in/')
})





    /* fixture (pre defined)
    1. browser- is used to create a browser instance
    2. context- used to create an incognito window.
    3. page-is ued to create a single browser tab.
    4. request- is used to handle api request
    */