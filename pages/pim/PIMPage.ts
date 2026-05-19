import {Page, expect} from "@playwright/test";
import {PIMLocators} from "./locators/PIMLocators";
import {BasePage} from "../BasePage";
import {NavigationService} from '../shared/services/NavigationService';

export class PIMPage extends BasePage {
    private readonly navigation: NavigationService;
    private readonly locators: PIMLocators;


    constructor(page: Page) {
        super(page);
        this.navigation = new NavigationService(page);
        this.locators = new PIMLocators(page);
    }

    async openPIMPage(): Promise<void> {
        await this.navigation.openSideMenu('PIM');
    }

    async openAddEmployeePage(): Promise<void> {
        await this.openPIMPage();
        await this.navigation.openPimTab('Add Employee');
        await expect(this.locators.addEmployeeTitle()).toBeVisible();
    }

    async openEmployeeListPage(): Promise<void> {
        await this.openPIMPage();
        await this.navigation.openPimTab('Employee List');
        await expect(this.page).toHaveURL(/viewEmployeeList/);
    }
}