import {test,expect} from '@playwright/test'
test('calender validation in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/')
    const dateInput=page.locator("//input[@id='single-input-field']")
    await dateInput.click()
    const targetyear=1997
    await expect(page.locator('.datepicker-dropdown')).toBeVisible()
    const switchButton=page.locator('.datepicker-switch:visible')
    await switchButton.click()
    await switchButton.click()
    let attempt=10
    while(attempt--){
        const decadeText=await switchButton.innerText()
       const startYear=parseInt(decadeText.split('-')[0].trim())
       if(targetyear=startYear && targetyear<=startYear+9)break
       await page.locator('.prev:visible').click()
}
await page.locator('.year:visible').filter({hasTest:"1997"}).click()
await page.locator('.month:visible').filter({hasTest:"jan"}).click()
await page.locator('.day:not(.old)',{hasTest:/^13$/}).click()
const showDate=page.locator("//button[@id='button-one']")
showDate.click()
})