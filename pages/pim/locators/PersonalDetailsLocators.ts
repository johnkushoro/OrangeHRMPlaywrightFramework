import {Locator, Page} from '@playwright/test';

export class PersonalDetailsLocators {

    constructor(private readonly page: Page) {
    }

    private inputGroup(labelText: string): Locator {
        return this.page.locator('.oxd-input-group').filter({
            has: this.page.locator('label', {hasText: labelText})
        });
    }

    personalDetailsTitle(): Locator {
        return this.page.locator('h6', {
            hasText: 'Personal Details'
        });
    }

    firstNameInput(): Locator {
        return this.page.locator('input[name="firstName"]');
    }

    lastNameInput(): Locator {
        return this.page.locator('input[name="lastName"]');
    }

    otherIdInput(): Locator {
        return this.inputGroup('Other Id').locator('input');
    }

    driverLicenseInput(): Locator {
        return this.inputGroup("Driver's License Number").locator('input');
    }

    licenseExpiryDateInput(): Locator {
        return this.inputGroup('License Expiry Date').locator('input');
    }

    nationalityDropdown(): Locator {
        return this.inputGroup('Nationality')
            .locator('.oxd-select-text');
    }

    maritalStatusDropdown(): Locator {
        return this.inputGroup('Marital Status')
            .locator('.oxd-select-text');
    }

    dateOfBirthInput(): Locator {
        return this.inputGroup('Date of Birth').locator('input');
    }

    maleGenderRadio(): Locator {
        return this.page.locator('label').filter({hasText: 'Male'});
    }

    femaleGenderRadio(): Locator {
        return this.page.locator('label').filter({hasText: 'Female'});
    }

    saveButton(): Locator {
        return this.page.locator('button[type="submit"]').first();
    }

    successMessage(): Locator {
        return this.page.locator('.oxd-toast-content--success');
    }

    dropdownOption(optionText: string): Locator {
        return this.page.getByRole('option', {
            name: optionText,
            exact: true,
        });
    }
}