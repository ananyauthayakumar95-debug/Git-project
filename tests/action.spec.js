

import {test, expect} from "@playwright/test"
test("Handling Radio & Checkbox", async function({page}){

    //Browser launch
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.waitForTimeout(2000)

    //scroll
    await page.locator('//label[text()="Days:"]').scrollIntoViewIfNeeded

    //scroll approach-2
    //await page.$eval(()=>{
        //window.scroll(0,500)
    //})

    //Radio approach 1
    await page.locator('[for="female"]').click()
    await expect(page.locator('[for="female"]')).toBeChecked()
    await page.waitForTimeout(2000)

    //Radio approach 2
    await page.locator('//label[text()="Male"]').check()
    await expect(await page.locator('//label[text()="Male"]').isChecked()).not.toBeFalsy
    await page.waitForTimeout(2000)


    //Single checkbox
    await page.locator('[id="sunday"]').click
    await page.waitForTimeout(2000)

    //Multiple checkbox
    let multiChecks=[
       page.locator('[id="tuesday"]'), page.locator('[id="thursday"]'), page.locator('[id="saturday"]')
    ]
    
    //Select Multiple checkboxes
    for(const element of multiChecks){
        await element.check()
        await expect(element).toBeChecked()
        await page.waitForTimeout(2000)
    }

    //De Select Multiple checkboxes
     for(const element of multiChecks){
        await element.uncheck()
        await expect(element).not.toBeChecked()
        await page.waitForTimeout(2000)
    }



})