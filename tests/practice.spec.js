
import { test, expect } from "@playwright/test"
test("Practicing Playwright" , async function({page}){

  //Launch browser
  await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  await page.waitForTimeout(2000)

  //Role
  await page.getByRole('button', {name: "primary Action"}).click()
  await page.waitForTimeout(2000) 
  await page.getByRole('button', {name: "Toggle Button"}).click()
  await page.waitForTimeout(2000)
  
  //Alt Text
  let playwrightlogo = await page.getByAltText('[alt="logo image"]')
  await page.waitForTimeout(2000)

  //Text
  await expect(page.getByText('Locate elements by their text content.')).toBeVisible()
  await page.waitForTimeout(2000)

  await page.getByText('Submit Form').click()
  await page.waitForTimeout(2000)

  //Label
  await expect(page.getByLabel('Email Address:')).toBeVisible()
  await page.waitForTimeout(2000)

  await expect(page.getByLabel('Password:')).toBeVisible()
  await page.waitForTimeout(2000)

  await expect(page.getByLabel('Your Age:')).toBeVisible()
  await page.waitForTimeout(2000)





})