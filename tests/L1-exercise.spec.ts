import {test, expect} from '@playwright/test';

test.describe('Lesson 1 - Exercise', () => {
test.beforeEach('Go to meterial page', async ({page}) => {
    await test.step('access materials website', async () =>{
        await page.goto('https://material.playwrightvn.com');
        await expect(page).toHaveTitle(/Tài liệu học automation test/);
    });
});
   
test('Case 1: Register Page @smoke', async ({page})=> {
    await test.step('click on Register page', async () => {
        await page.getByRole('link',{name: 'Bài học 1: Register Page (có đủ các element)'}).click();
        await expect(page).toHaveTitle(/User Registration/);
    });

    await test.step('fill in the user name', async () => {
        await page.getByLabel('username').fill('ABCD');
        await page.getByLabel('email').fill('test01@gmail.com');
        await page.getByRole('radio', {name: 'female'}).check();
        await page.getByRole('checkbox', {name: 'traveling'}).check();
        await page.getByLabel('interests').selectOption('sports');
        await page.getByLabel('country').selectOption('Australia');
        await page.getByLabel('profile').setInputFiles('C:/Users/ThaoTran/Downloads/image/pexels-olly-927451.jpg');
        await page.getByLabel('Date of Birth:').fill('1995-02-28');
        await page.getByLabel('Biography:').fill('“I’m Sunitha, a final-year marketing student with a love for social media trends and creative campaigns. Always up for new challenges.”');
        await page.getByLabel('Rate Us:').fill('3');
        await page.getByLabel('Subscribe').check();
        await page.getByRole('button', {name: 'Register'}).click();
    });

    await test.step('verify empty input after submitting', async () => {
        await expect(page.getByLabel('username')).toBeEmpty();
        await expect(page.getByLabel('email')).toBeEmpty();
        await expect(page.getByRole('radio', {name: 'female'})).not.toBeChecked();
        await expect(page.getByRole('checkbox', {name: 'traveling'})).not.toBeChecked();
        await expect(page.getByLabel('Biography:')).toBeEmpty();
    })

    await test.step('verify result after registered', async () => {
        const expectedName = ['ABCD'];
        const rows = page.getByRole('row')
        for (const name of expectedName){
            await expect(rows.filter({hasText: name})).toBeVisible();
        }
    });
});

test('Case 2: Product page @smoke', async ({page}) => {
   await test.step('click on Product page', async () => {
        await page.getByRole('link', {name: 'Bài học 2: Product page'}).click();
        await expect(page).toHaveTitle(/Simple E-commerce/);
   });

   await test.step('add to cart', async () => {
        const addToCartBtn  = page.getByRole('button', {name: 'Add to Cart'});
        for(let i = 0; i< 2; i ++){
            await addToCartBtn.nth(0).click(); 
        };
        for(let i = 0; i<3; i++){
             await addToCartBtn.nth(1).click(); 
        };
    
    await test.step('verify the products in cart', async() => {
        const cartItems = page.locator('#cart-items tr');
        await expect(cartItems).toHaveCount(2);

    await test.step('verify quantity', async () => {
        await expect(cartItems.nth(0).locator('td').nth(2)).toHaveText('2');
        await expect(cartItems.nth(1).locator('td').nth(2)).toHaveText('3');
    });
    await test.step('verify line total items', async () => {
         await expect(cartItems.nth(0).locator('td').nth(3)).toHaveText('$20.00');
        await expect(cartItems.nth(1).locator('td').nth(3)).toHaveText('$60.00');
    });
    });
    });
});

test('Case 3: Todo page @smoke', async ({page}) => {
    await test.step('click on Todo page', async () => {
        await page.getByRole('link',{name: 'Bài học 3: Todo page'}).click();
        await expect(page).toHaveTitle(/To-Do List/)
    });

    await test.step('Add 100 todo', async () => {
        const inputField = page.locator('#new-task');
        const addTaskBtn = page.locator('#add-task');
        const todoTask = page.locator('#task-list li');

        for(let i=0; i < 100; i++){
            await inputField.fill(`Todo-${i}`);
            await addTaskBtn.click();
        }
        await expect(todoTask).toHaveCount(100);
    });

});
})







