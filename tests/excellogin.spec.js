import {test,expect} from '@playwright/test'
import { getCellData } from '../utils/excelread'

test('login using excelread',async({page})=>{
    const username=getCellData(2,1)
    const password=getCellData(2,2)
    await page.goto('https://www.saucedemo.com/')
    const usernamefield=page.locator("//input[@id='user-name']")
    await usernamefield.fill(username)
    const passwordfield=page.locator("//input[@id='password']")
    await passwordfield.fill(password)
    const loginbutton=page.locator("//input[@id='login-button']")
    await loginbutton.click()
})