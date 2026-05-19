import {Locator, Page} from '@playwright/test';

export class AddEmployeeLocators {
    constructor(private readonly page: Page) {
    }

    firstNameInput(): Locator {
        return this.page.locator('input[name="firstName"]');
    }

    middleNameInput(): Locator {
        return this.page.locator('input[name="middleName"]');
    }

    lastNameInput(): Locator {
        return this.page.locator('input[name="lastName"]');
    }

    employeeIdInput(): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({
                has: this.page.locator('label', {hasText: 'Employee Id'}),
            })
            .locator('input');
    }

    createLoginDetailsSwitch(): Locator {
        return this.page.locator('.oxd-switch-input');
    }

    usernameInput(): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({
                has: this.page.locator('label', {hasText: 'Username'}),
            })
            .locator('input');
    }

    passwordInput(): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({
                has: this.page.locator('label', {hasText: 'Password'}),
            })
            .locator('input')
            .first();
    }

    confirmPasswordInput(): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({
                has: this.page.locator('label', {hasText: 'Confirm Password'}),
            })
            .locator('input');
    }

    enabledStatusRadio(): Locator {
        return this.page.getByText('Enabled', {exact: true});
    }

    disabledStatusRadio(): Locator {
        return this.page.getByText('Disabled', {exact: true});
    }

    saveButton(): Locator {
        return this.page.locator('button[type="submit"]');
    }

    successMessage(): Locator {
        return this.page.locator('.oxd-toast-content--success');
    }

    validationError(): Locator {
        return this.page.locator('.oxd-input-field-error-message');
    }
}