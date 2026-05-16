import { test , expect } from '@playwright/test';

test("register",async({page})=>{
    await page.goto("https://practicesoftwaretesting.com/");
    await page.locator('[data-test="nav-sign-in"]').click();
    await page.locator('[data-test="register-link"]').click();
    await page.locator('[data-test="first-name"]').click();
    await page.locator('[data-test="first-name"]').fill('alaa');
    await page.locator('[data-test="last-name"]').click();
    await page.locator('[data-test="last-name"]').fill('sousa');
    await page.locator('[data-test="dob"]').click();
    await page.locator('[data-test="dob"]').fill('2006-03-13');
    await page.locator('[data-test="country"]').selectOption('PW');
    await page.locator('[data-test="country"]').selectOption('PS');
    await page.locator('[data-test="postal_code"]').click();
    await page.locator('[data-test="postal_code"]').fill('4001');
    await page.locator('[data-test="house_number"]').click();
    await page.locator('[data-test="house_number"]').fill('0593049268');
    await page.locator('[data-test="street"]').click();
    await page.locator('[data-test="street"]').fill('aseera street');
    await page.locator('[data-test="city"]').click();
    await page.locator('[data-test="city"]').fill('Nablus');
    await page.locator('[data-test="state"]').click();
    await page.locator('[data-test="phone"]').click();
    await page.locator('[data-test="phone"]').fill('0593049268');
    await page.locator('[data-test="email"]').click();
    await page.locator('[data-test="email"]').fill('alaa.sousa7@gmail.com');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('Aabb.2006');
    await page.locator('[data-test="register-submit"]').click();
})