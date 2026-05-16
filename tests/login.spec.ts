import { test, expect, } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import dotenv from 'dotenv';

test.use({storageState:{cookies:[],origins:[]}});

test.describe('login Feature', () => {
  test("user should be able to login successfully",async({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      process.env.TEST_USER_EMAIL!,
      process.env.TEST_USER_PASSWORD!
    );

    await expect(page.locator('[data-test="nav-menu"]')).toBeVisible();
  })
})