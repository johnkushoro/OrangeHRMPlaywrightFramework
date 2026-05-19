import { expect, Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { EmployeeListLocators } from './locators/EmployeeListLocators';

export class EmployeeListPage extends BasePage {
    private readonly locators: EmployeeListLocators;

    constructor(page: Page) {
        super(page);
        this.locators = new EmployeeListLocators(page);
    }

    async searchEmployeeByName(
        firstName: string,
        lastName: string
    ): Promise<void> {
        await this.locators.employeeNameInput().clear();

        await this.locators.employeeNameInput().fill(
            `${firstName} ${lastName}`
        );

        await this.locators.searchButton().click();

        await this.page.waitForTimeout(1000);
    }

    async searchEmployeeById(employeeId: string): Promise<void> {
        await this.locators.employeeIdInput().fill(employeeId);

        await this.locators.searchButton().click();

        await this.page.waitForLoadState('networkidle');
    }

    async verifyEmployeeInSearchResults(
        employeeId: string, firstName: string, lastName: string    ): Promise<void> {

        await this.findEmployeeAcrossPages(employeeId);

        await expect(
            this.locators.employeeRow(employeeId)
        ).toBeVisible({
            timeout: 15000
        });
    }

    async openEmployeeDetails(
        employeeId: string, firstName: string, lastName: string    ): Promise<void> {

        await this.findEmployeeAcrossPages(employeeId);

        await this.locators
            .employeeRow(employeeId)
            .click();

        await expect(this.page).toHaveURL(
            /viewPersonalDetails/
        );
    }

    async deleteEmployee(
        employeeId: string

    ): Promise<void> {
        await this.findEmployeeAcrossPages(employeeId);

        await this.locators
            .employeeCheckbox(employeeId)
            .check({ force: true });

        await this.locators
            .employeeDeleteButton(employeeId)
            .click();

        await expect(this.locators.deleteConfirmationModal()).toBeVisible();

        await expect(this.locators.deleteConfirmationTitle()).toBeVisible();

        await expect(this.locators.deleteConfirmationMessage()).toBeVisible();

        await this.locators.confirmDeleteButton().click();

        await expect(
            this.locators.successToast().filter({
                hasText: 'Successfully Deleted'
            })
        ).toBeVisible();
    }

    async verifyNoRecordsFound(): Promise<void> {
        await expect(
            this.locators.noRecordsFoundToast()
        ).toBeVisible({
            timeout: 10000
        });
    }

    private async hasNextPage(): Promise<boolean> {
        const nextButton = this.locators.nextPageButton();

        const isVisible = await nextButton.isVisible().catch(() => false);

        if (!isVisible) {
            return false;
        }

        return !(await nextButton.isDisabled().catch(() => true));
    }

    private async findEmployeeAcrossPages(
        employeeId: string
    ): Promise<void> {
        for (let pageNumber = 1; pageNumber <= 10; pageNumber++) {
            const row = this.locators.employeeRow(employeeId);

            if (await row.isVisible().catch(() => false)) {
                return;
            }

            if (!(await this.hasNextPage())) {
                break;
            }

            await this.locators.nextPageButton().click();

            await this.page.waitForLoadState('networkidle');
        }

        throw new Error(
            `Employee not found across pages: ${employeeId}`
        );
    }
}