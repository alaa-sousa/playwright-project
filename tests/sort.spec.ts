import { test } from '../fixtures/test.fixture';
import { expect } from '@playwright/test';

test.describe('Sorting', () => {
  test('sort A-Z', async ({ page }) => {
    await page.goto('/');

    await page.selectOption('[data-test="sort"]', 'name,asc');

    const items = page.locator('.product-title');

    await expect(items.first()).toContainText('A');
  });

  test('sort price high to low', async ({ page }) => {
    await page.goto('/');

    await page.selectOption('[data-test="sort"]', 'price,desc');

    const prices = await page.locator('.product-price').allTextContents();

    expect(Number(prices[0].replace('$', '')))
      .toBeGreaterThan(Number(prices[1].replace('$', '')));
  });
});