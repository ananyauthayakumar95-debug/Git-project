
import {test, expect} from "@playwright/test"
test("Handling BuiltIn", async function({page}){

    //launch browser
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.waitForTimeout(2000)

    //Alt text
    let orangelogo = await page.getByAltText('company-branding')
    await page.waitForTimeout

    //Placeholder
    await page.getByPlaceholder('Username').fill('Admin')
    await page.waitForTimeout(2000)

    await page.getByPlaceholder('Password').fill('admin123')
    await page.waitForTimeout(2000)

    //Role
    await page.getByRole('button', {name: " Login "}).click()
    await page.waitForTimeout(2000)

    //Assert
    let userName = await page.locator('[class="oxd-userdropdown-name"]').textContent()
    console.log(userName)


    //Text
    await expect(page.getByText(userName)).toBeVisible()
    await page.waitForTimeout(2000)

    //Label
    await expect(page.getByLabel('Sidepanel')).toBeVisible()
    await page.waitForTimeout(2000)

    //Title
    await page.getByTitle('Help').click()
    await page.waitForTimeout(2000)






  
})