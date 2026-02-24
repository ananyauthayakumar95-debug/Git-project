

import {test, expect} from "@playwright/test"
import { link } from "node:fs"
test("Handling browserpage" , async function({page}){

    //launch browser
    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.waitForTimeout(2000)

    //UserName
    await page.locator('[id="username"]').fill('student')
    await page.waitForTimeout(2000)

    //Password
    await page.locator('#password').fill('Password123')
    await page.waitForTimeout(2000)

    //Submit
    await page.locator('//button[@class="btn"]').click()
    await page.waitForTimeout(2000)

    //Assertion
    await expect(page).toHaveTitle("Logged In Successfully | Practice Test Automation")
    await page.waitForTimeout(2000)

    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/')
    await page.waitForTimeout(2000)

    await expect(page.locator('//img[@class="custom-logo"]')).toBeVisible()
    await page.waitForTimeout(2000)

    await page.getByRole('link' , {name : "Log out"}).click()
    await page.waitForTimeout(2000)

    let anu = await page.locator('//button[@id="submit"]').textContent()
    console.log(anu.trim())



})