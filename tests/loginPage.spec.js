
import {test, expect} from "@playwright/test"
import { text } from "node:stream/consumers"
test('Handling loginPage', async function({page}){
  
  //Launch browser
  await page.goto('https://www.demoblaze.com/')
  await page.waitForTimeout(3000)

  //Click Login
  await page.locator('[id="login2"]').click()                   
  await page.waitForTimeout(3000)

  //Username
  await page.locator('[id="loginusername"]').fill('Ananya@123')
  await page.waitForTimeout(2000)

  //Password
  await page.locator('#loginpassword').fill('90944939')
  await page.waitForTimeout(2000)

  //loginbutton
  await page.locator('//button[@onclick="logIn()"]').click()
  await page.waitForTimeout(2000)


  //Assertion
  await expect(page).toHaveTitle('STORE')
  await expect(page).toHaveURL('https://www.demoblaze.com/')
  await expect(page.locator('[id="loginusername"]')).toBeVisible()
  await expect(page.locator('//a[@id="nava"]//img')).toBeVisible()

  let anu = await page.locator('//button[@onclick="logIn()"]').textContent()
  console.log(anu.trim())

  let multiple = await page.$$('//div[@id="tbodyid"]//div//div//h4')
  for(const element of multiple){
    let text = await element.textContent()
    console.log(text.trim())
  }

})