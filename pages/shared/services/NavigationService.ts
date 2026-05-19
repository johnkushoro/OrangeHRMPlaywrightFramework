import { expect, Page } from '@playwright/test';
export class NavigationService {
    constructor(private readonly page: Page) {}
    async openSideMenu(menuName: string): Promise<void> {
        const menu = this.page.getByRole('link', {
            name: menuName,
            exact: true,
        });
        await expect(menu).toBeVisible({ timeout: 10000 });
        await menu.click();
    }

    async openPimTab(tabName: string): Promise<void> {
        const tab = this.page.getByRole('link', {
            name: tabName,
            exact: true,
        });
        await expect(tab).toBeVisible({ timeout: 10000 });
        await tab.click();
    }
}