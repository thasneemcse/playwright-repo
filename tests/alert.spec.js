import {text,expect} from '@playwright/test'
test('alerts in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/javascript-alert.php')
    page.on('dialog',async dialog=>{
        expect(dialog.message()).toBe('I am a Javascript alert box!')
        await dialog.accept()
    })
    await page.locator("//button[@class='btn btn-success']").click()
})

//if a dialog box contains ok button accepts(),if contains a cancel button use dismiss()

//End To End testing= auomating the complete user journey