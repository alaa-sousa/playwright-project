import { Locator } from './../node_modules/playwright-core/types/types.d';
import { test, expect, } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import dotenv from 'dotenv';

test.describe('login Feature', () => {
  test("valid login",async({page})=>{
    const login = new LoginPage(page);
    await login.goto();
    await login.login(process.env.TEST_USER_EMAIL!, process.env.TEST_USER_PASSWORD!);
    await login.locator('[data-test="nav-sign-in"]').click();

  })
})