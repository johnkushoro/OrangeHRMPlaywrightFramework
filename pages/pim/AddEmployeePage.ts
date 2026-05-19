import {Page, expect} from "@playwright/test";
import {BasePage} from "../BasePage";
import {AddEmployeeLocators} from "./locators/AddEmployeeLocators";
import {Employee} from "../../test-data/EmployeeTestData";

export class AddEmployeePage extends BasePage {
    private readonly locators: AddEmployeeLocators;


    constructor(page: Page) {
        super(page);
        this.locators = new AddEmployeeLocators(page);
    }

    async addEmployee(employee: Employee): Promise<void> {
        await this.fillEmployeeForm(employee);
        await this.clickSave();
    }

    async addEmployeeWithLogin(employee: Employee): Promise<void> {
        await this.fillEmployeeForm(employee);

        if (employee.createLoginDetails) {
            await this.enableLoginDetails();
            await this.fillLoginDetails(employee);
        }
        await this.clickSave();
    }

    async fillEmployeeForm(employee: Employee): Promise<void> {
        await this.locators.firstNameInput().fill(employee.firstName);

        if (employee.middleName) {
            await this.locators.middleNameInput().fill(employee.middleName);
        }
        await this.locators.lastNameInput().fill(employee.lastName);

        if (employee.employeeId) {
            await this.locators.employeeIdInput().fill(employee.employeeId);
        }
    }

    async enableLoginDetails(): Promise<void> {
        await this.locators.createLoginDetailsSwitch().click();
    }

    async fillLoginDetails(employee: Employee): Promise<void> {

        if (employee.username) {
            await this.locators.usernameInput().fill(employee.username);
        }

        if (employee.password) {
            await this.locators.passwordInput().fill(employee.password);
        }

        if (employee.confirmPassword) {
            await this.locators.confirmPasswordInput().fill(employee.confirmPassword);
        }

        if (employee.status === 'Enabled') {
            await this.locators.enabledStatusRadio().click();
        } else if (employee.status === 'Disabled') {
            await this.locators.disabledStatusRadio().click();
        }
    }

    async clickSave(): Promise<void> {
        await this.locators.saveButton().click();
    }

    async verifySavedSuccessMsg(): Promise<void> {
        await expect(this.locators.successMessage()).toBeVisible({timeout: 15000});
        await expect(this.locators.successMessage()).toContainText('Successfully Saved');
    }

    async verifyValidationError(errorText: string): Promise<void> {
        await expect(this.locators.validationError()).toBeVisible();
        await expect(this.locators.validationError()).toContainText(errorText);
    }
}