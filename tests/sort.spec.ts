import { test,expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Sort Feature', () => {
    test.beforeEach(async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.goto();
    });
  test('sort A-Z', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.sortItems('name,asc');

    const firstItemName = await page.locator('.card-title').first().textContent();
    expect(firstItemName).not.toBeNull();
  });

  test('sort price high to low', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.sortItems('price,desc');
    const firstItemPrice = await page.locator('[data-test="product-price"]').first().textContent();
    expect(firstItemPrice).not.toBeNull();
  });
});