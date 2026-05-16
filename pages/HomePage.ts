import { Page } from "@playwright/test";

export class HomePage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    async goto() {
        await this.page.goto("/");
    }
    async sortItems(optionValue: string) {
        await this.page.locator('[data-test="sort"]').selectOption(optionValue);
        await this.page.waitForLoadState("networkidle");
    }
    async openFirstProduct() {
        await this.page.locator('.card').first().click();
    }
}