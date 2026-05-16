import { Page } from "@playwright/test";

export class CartPage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    async addToCart() {
        await this.page.locator('[data-test="add-to-cart"]').click();
    }
    async gotoCart() {
        await this.page.locator('[data-test="nav-cart"]').click();
    }
    async removeFirstItem(itemName: string) {
        await this.page.locator('button.btn-danger').click();
    }
}