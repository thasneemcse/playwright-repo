/*
locatores- it is uesd to locate aweb element
DOM structure- document object model
tag- angle bracket words
attributes-type,id,class
attribute value-inside double quotes

ID locator-will always be unique
class locator- not always unique
xpath locator- 2types
1.absolute xpath
2. relative xpath(more commam)

/html/body/section/div/div/div[2]/div[1]/div/div[2]/form/button (absolute xpath)
syntax (relative xpath)
//tagname[@attribute='attributevalue']

special locator(ARIA (accessible Rich Internet Application)application)
*/
import {test} from '@playwright/test'
test('locators in playwright',async({page})=>{
    await page.goto('https://selenium.qabible.in/simple-form-demo.php')
    const messagebox=page.locator('#single-input-field')
const messagebox2=page.locator('.form-control')
const showmessage=page.locator("//button[@id='button-one']")
const gettotal=page.locator("//button[text()='Get Total']")
})





console.log('****************Special locatrs in playwright*******')
/*
fill: enter value
click: click button
two comman special locators are used in playwright
1. getByRole
2. getByText
nth method
*/


test.only('special locators in playwright',async({page})=>{
    await page.goto('https://groceryapp.uniqassosiates.com/admin/login')
    const usernamefield=page.locator("//input[@name='username']")
    await usernamefield.fill('admin')
    const passwordfield=page.locator("//input[@name='password']")
    await passwordfield.fill('admin')
    const signin=page.locator("//button[text()='Sign In']")
    await signin.click()
    await page.goto('https://groceryapp.uniqassosiates.com/admin/list-admin')
   // await page.getByRole('button').nth(0).click()
   //await page.getByRole('button').first.click()
   //await page.getByRole('button').last.click()
   await page.getByText('Active').nth(1).click()
})
