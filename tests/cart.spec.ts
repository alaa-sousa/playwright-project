import { test,expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';


test.describe('Cart Feature',()=>{
    test("add item to cart",async({page})=>{
        const homePage = new HomePage(page);
        const cartPage = new CartPage(page);

        await homePage.goto();
        await homePage.openFirstProduct();
        await cartPage.addToCart();
        
        const cartBadge = page.locator('[data-test="cart-quantity"]');
        await expect(cartBadge).toHaveText('1');

    });

    test("remove item from cart",async({page})=>{
        const cartPage = new CartPage(page);
        await cartPage.gotoCart();
        await cartPage.removeFirstItem('Test Product');

        await expect(page.locator('[text=Cart is empty]')).toBeVisible({timeout: 5000});
    });
});