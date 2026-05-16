import { test , expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import dotenv from 'dotenv';

test.use({storageState:{cookies:[],origins:[]}});

test.describe('Register Feature', () => {

    test('user should be able to register successfully', async ({ page }) => {
        const registerPage = new RegisterPage(page);
        await registerPage.goto();
        const newUser = {
            firstName: 'Test',
            lastName: 'User',
            dob: '1990-01-01',
            address: '123 Main St',
            postcode: '12345',
            city: 'Nablus',
            state: 'Palestine',
            country: 'PS',
            phone: '0599123456',
            email: `testuser${Date.now()}@example.com`,
            password: process.env.TEST_USER_PASSWORD || 'StrongPassword123!'
        };
        await registerPage.fillRegistrationForm(newUser);
        await registerPage.submit();

        await expect(page).toHaveURL('/.*login/');
    });
});