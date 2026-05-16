import { test as setup , expect } from '@playwright/test';
import *as dotenv from 'dotenv';

const authFile = 'Playwright/.auth/user.json';

setup('authentication', async ({ page }) => {
  await page.goto(`${process.env.BASE_URL}/#/auth/login`);
  await page.getByPlaceholder('Email').fill(process.env.TEST_USER_EMAIL!);
  await page.getByPlaceholder('Password').fill(process.env.TEST_USER_PASSWORD!);
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByTestId('nav-menu')).toBeVisible();
  await page.context().storageState({ path: authFile });
});