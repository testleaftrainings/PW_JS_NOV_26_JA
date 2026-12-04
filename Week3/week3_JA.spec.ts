import {test,expect,Locator} from "@playwright/test"

/* test('sample test', async ({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/main')
await page.locator('#username').type('demoSalesmanager',{timeout:2000})
await page.locator('#username').fill('democsr2')
await page.waitForTimeout(2000)
    
}) */

// test('hover method', async ({page}) => {

// await page.goto('https://www.myntra.com/')

// await page.hover('//a[@data-group="men"]')

// await expect (page.locator(`//a[text()="Sweaters"]`)).toBeVisible({timeout:2000})
// await page.click(`//a[text()="Sweaters"]`)
    
// })


/* test('scrollable container', async ({page}) => {

await page.goto('https://www.telerik.com/contact')

let locatorRef=page.locator('[title="Country dropdown"]')
await locatorRef.scrollIntoViewIfNeeded()
await page.waitForTimeout(2000)
await locatorRef.selectOption({value:"Algeria"})
await page.waitForTimeout(1000)


}) */

/* test('red bus',async ({page}) => {

await page.goto('https://www.redbus.in/')

await page.locator('[role="combobox"]').first().pressSequentially('ban',{delay:500})
await page.waitForTimeout(2000)
    
}) */


// test('multiple element ',async ({page}) => {

// await page.goto('https://testautomationpractice.blogspot.com/')

// let multDD=page.locator('#colors')
// await page.keyboard.press('PageDown')

// //non-retry assertion
// expect(multDD.selectOption).toBeNull()
// await multDD.selectOption([{value:"blue"},{index:3},{label:"White"}])
// await page.waitForTimeout(2000)

// })

async function isReady(locator:Locator):Promise<boolean> {

    return await locator.isVisible() &&
           await locator.isEnabled()
}


test('reusable function ',async ({page}) => {

await page.goto('https://leaftaps.com/opentaps/control/main')

const username=page.locator('#username')

if(await isReady(username)){

    await username.fill('democsr2')
}

const password=page.locator('#password')

if(await isReady(password)){

    await password.fill('crmsfa')
}

const loginButton=page.locator('.decorativeSubmit')

if(await isReady(loginButton)){

    await loginButton.click()
}


})