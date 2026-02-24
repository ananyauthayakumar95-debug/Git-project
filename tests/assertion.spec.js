

const { test, expect } = require('@playwright/test')

test("Handling Assertions", async ({page})=>{

    //browser launch
    await page.goto('https://www.saucedemo.com/')

    //Assert
    await expect(page.locator('[class="login_logo"]')).toBeVisible()
    

    //Username
    await page.locator('[name="user-name"]').fill('standard_user')
    
    await expect(page.locator('[name="user-name"]')).toBeVisible()
    await expect.soft(page.locator('[name="user-name"]')).toBeEmpty()
    await expect(page.locator('[name="user-name"]')).toBeEnabled()
    await expect(page.locator('[name="user-name"]')).toBeEditable()


    //Password
    await page.locator('[name="password"]').fill('secret_sauce')
    
    await expect(page.locator('[name="password"]')).toBeVisible()
    await expect.soft(page.locator('[name="password"]')).toBeEmpty()
    await expect(page.locator('[name="password"]')).toBeEnabled()
    await expect(page.locator('[name="password"]')).toBeEditable()


})