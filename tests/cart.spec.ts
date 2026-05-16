import {test } from '../fixtures/test.fixture';
import { expect } from '@playwright/test';


test.describe('Cart - Add',()=>{
    test("add product to cart",async({loggedInPage})=>{

        await loggedInPage.goto("/");
        await loggedInPage.locator('[data-test="product-01KRRHCZZ7H825MHGR9KV8CDYZ"]').click();
        await loggedInPage.locator('[data-test="add-to-cart"]').click();

        await expect(loggedInPage.locator('.cart-count')).toHaveText('1');
    });
});