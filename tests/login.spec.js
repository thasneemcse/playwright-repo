import {test} from '@playwright/test'
import { LoginPage } from '../pages/login'
import testData from '../utils/testDataCrdentials.json' with {type:'json'}



test.only('verity user login with valid credentials',async({page})=>{
   // await page.goto('https://www.saucedemo.com/')
   // const usernamefield=page.locator("//input[@id='user-name']")
   // await usernamefield.fill('standard_user')
   // const passwordfield=page.locator("//input[@id='password']")
   // await passwordfield.fill('secret_sauce')
   // const loginbutton=page.locator("//input[@id='login-button']")
  //  await loginbutton.click()
  const username=testData.validUserName
  const password=testData.validPassWord
  const login=new LoginPage(page)//this is kown as object creation
  await login.navigateToApplication()
  await login.applicationLogin(username,password)
})



test('verity user login with invalid credentials',async({page})=>{
  const username=testData.invalidUserName
  const password=testData.invalidPassWord
  const login=new LoginPage(page)//this is kown as object creation
  await login.navigateToApplication()
  await login.applicationLogin(username,password)
})





test('verity user login with valid username and invalid password',async({page})=>{
  const username=testData.validUserName
  const password=testData.invalidPassWord
  const login=new LoginPage(page)//this is kown as object creation
  await login.navigateToApplication()
  await login.applicationLogin(username,password)
})





test.only('verity user login with invalid username and valid password',async({page})=>{
  const username=testData.invalidUserName
  const password=testData.validPassWord
  const login=new LoginPage(page)//this is kown as object creation
  await login.navigateToApplication()
  await login.applicationLogin(username,password)
})



    
//pageobjectmodel[pom]:it is a page desinging techniques