import {Page, expect} from '@playwright/test';
import {BasePage} from '../BasePage';
import {PersonalDetailsLocators} from './locators/PersonalDetailsLocators';

export interface PersonalDetails {
    otherId?: string;
    driverLicenseNumber?: string;
    licenseExpiryDate?: string;
    nationality?: string;
    maritalStatus?: string;
    dateOfBirth?: string;
    gender?: 'Male' | 'Female';
    bloodType?: string;
}

export class PersonalDetailsPage extends BasePage {
    private readonly locators: PersonalDetailsLocators;


    constructor(page: Page) {
        super(page);
        this.locators = new PersonalDetailsLocators(page);
    }

    async verifyEmployeeDetailsPage(): Promise<void> {
        await expect(this.locators.personalDetailsTitle()).toBeVisible();
    }

    async verifyEmployeeName(firstName: string, lastName: string): Promise<void> {
        await expect(this.locators.firstNameInput()).toHaveValue(firstName);
        await expect(this.locators.lastNameInput()).toHaveValue(lastName);
    }

    async updatePersonalDetails(details: PersonalDetails): Promise<void> {
        if (details.otherId) {
            await this.locators.otherIdInput().fill(details.otherId);
        }

        if (details.driverLicenseNumber) {
            await this.locators.driverLicenseInput().fill(details.driverLicenseNumber);
        }

        if (details.licenseExpiryDate) {
            await this.locators.licenseExpiryDateInput().fill(details.licenseExpiryDate);
        }

        if (details.nationality) {
            await this.locators.nationalityDropdown().click();
            await this.locators.dropdownOption(details.nationality).click();
        }

        if (details.maritalStatus) {
            await this.locators.maritalStatusDropdown().click();
            await this.locators.dropdownOption(details.maritalStatus).click();
        }

        if (details.dateOfBirth) {
            await this.locators.dateOfBirthInput().fill(details.dateOfBirth);
        }

        if (details.gender) {
            if (details.gender === 'Male') {
                await this.locators.maleGenderRadio().click();
            } else {
                await this.locators.femaleGenderRadio().click();
            }
        }
    }

    async savePersonalDetails(): Promise<void> {
        await this.locators.saveButton().click();
    }

    async verifySuccessMessage(): Promise<void> {
        await expect(this.locators.successMessage()).toBeVisible();
        await expect(this.locators.successMessage()).toContainText('Successfully Updated');
    }
}