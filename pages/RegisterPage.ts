import {Page} from "@playwright/test";

export class RegisterPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto("/#/auth/register");
    }

    async fillRegistrationForm(user: any) {
        await this.page.locator('[data-test="first-name"]').fill(user.firstName);
        await this.page.locator('[data-test="last-name"]').fill(user.lastName);
        await this.page.locator('[data-test="dob"]').fill(user.dob);
        await this.page.locator('[data-test="address"]').fill(user.address);
        await this.page.locator('[data-test="postcode"]').fill(user.postcode);
        await this.page.locator('[data-test="city"]').fill(user.city);
        await this.page.locator('[data-test="state"]').fill(user.state);
        await this.page.locator('[data-test="country"]').selectOption(user.country);
        await this.page.locator('[data-test="phone"]').fill(user.phone);
        await this.page.locator('[data-test="email"]').fill(user.email);
        await this.page.locator('[data-test="password"]').fill(user.password);
    }

    async submit() {
        await this.page.locator('[data-test="register-submit"]').click();
    }
}