import {Locator, Page} from '@playwright/test';
export class ActionHelper {
    private page: Page;


    constructor(page: Page) {
        this.page = page;
    }

    async click(locator: Locator): Promise<void> {
        await locator.click();
    }

    async fill(locator: Locator, value: string): Promise<void> {
        await locator.clear();
        await locator.fill(value);
    }

    async uploadFile(locator: Locator, filePath: string): Promise<void> {
        await locator.setInputFiles(filePath);
    }
}