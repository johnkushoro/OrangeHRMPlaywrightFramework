import {Locator, Page} from '@playwright/test';

export class PIMLocators {
    constructor(private readonly page: Page) {
    }

    addEmployeeTitle(): Locator {
        return this.page.locator('h6.orangehrm-main-title', {
            hasText: 'Add Employee',
        });
    }

    employeeListTab(): Locator {
        return this.page.getByRole('link', {
            name: 'Employee List',
            exact: true,
        });
    }
}