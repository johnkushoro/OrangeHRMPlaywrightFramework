import { expect, Page } from '@playwright/test';
import { LoginLocators } from './locators/LoginLocators';
import { TestCredentials } from '../../test-data/TestCredentials';

export class LoginPage {
    private readonly locators: LoginLocators;

    constructor(private readonly page: Page) {
        this.locators = new LoginLocators(page);
    }

    async login(username: string, password: string): Promise<void> {
        await this.locators.usernameInput().fill(username);
        await this.locators.passwordInput().fill(password);
        await this.locators.loginButton().click();
    }

    async verifyPageIsDisplayed(): Promise<void> {
        await expect(this.locators.usernameInput()).toBeVisible();
        await expect(this.locators.passwordInput()).toBeVisible();
        await expect(this.locators.loginButton()).toBeVisible();
    }
}

export class LoginValidationTestSuite {
    private readonly locators: LoginLocators;
    private readonly loginPage: LoginPage;

    constructor(private readonly page: Page) {
        this.locators = new LoginLocators(page);
        this.loginPage = new LoginPage(page);
    }

    async arrangeLoginPageIsOpen(): Promise<void> {
        await this.page.goto('/web/index.php/auth/login');
        await this.page.waitForLoadState('domcontentloaded');
    }

    async arrangeUserIsLoggedIn(): Promise<void> {
        await this.arrangeLoginPageIsOpen();

        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login(credentials.username, credentials.password);
    }

    async actViewLoginPage(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }

    async actLoginWithValidCredentials(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login(credentials.username, credentials.password);
    }

    async actLoginWithEmptyUsername(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login('', credentials.password);
    }

    async actLoginWithEmptyPassword(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login(credentials.username, '');
    }

    async actLoginWithEmptyFields(): Promise<void> {
        await this.loginPage.login('', '');
    }

    async actLoginWithInvalidCredentials(): Promise<void> {
        const credentials = TestCredentials.getInvalidCredentials();

        await this.loginPage.login(credentials.username, credentials.password);
    }

    async actLoginWithInvalidUsernameFormat(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login('invalid-email-format', credentials.password);
    }

    async actLoginWithWhitespaceUsername(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login('   ', credentials.password);
    }

    async actLoginWithWhitespacePassword(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login(credentials.username, '   ');
    }

    async actLoginWithSQLInjectionUsername(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login("' OR '1'='1", credentials.password);
    }

    async actLoginWithXSSPayloadUsername(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login('<script>alert(1)</script>', credentials.password);
    }

    async actLoginWithVeryLongUsername(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login('a'.repeat(256), credentials.password);
    }

    async actLoginWithSpecialCharactersUsername(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login('!£$%^&*()', credentials.password);
    }

    async actLoginWithUnicodeCharactersUsername(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login('用户测试', credentials.password);
    }

    async actEnterPasswordInField(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.locators.passwordInput().fill(credentials.password);
    }

    async actSubmitLoginWithEnterKey(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.locators.usernameInput().fill(credentials.username);
        await this.locators.passwordInput().fill(credentials.password);
        await this.locators.passwordInput().press('Enter');
    }

    async actAttemptMultipleFailedLogins(): Promise<void> {
        const credentials = TestCredentials.getInvalidCredentials();

        await this.loginPage.login(credentials.username, credentials.password);
        await this.loginPage.login(credentials.username, credentials.password);
    }

    async actRefreshPageAfterEnteringCredentials(): Promise<void> {
        await this.locators.usernameInput().fill('testuser');
        await this.locators.passwordInput().fill('password');

        await this.page.reload();
    }

    async actLoginWithMixedCaseUsername(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login(
            credentials.username.toUpperCase(),
            credentials.password
        );
    }

    async actInteractWithFormFields(): Promise<void> {
        await this.locators.usernameInput().focus();
        await this.locators.usernameInput().fill('testuser');

        await this.locators.passwordInput().focus();
        await this.locators.passwordInput().fill('password');
    }

    async actTriggerErrorMessage(): Promise<void> {
        await this.actLoginWithInvalidCredentials();
    }

    async actFillAndClearForm(): Promise<void> {
        await this.locators.usernameInput().fill('testuser');
        await this.locators.passwordInput().fill('password');

        await this.locators.usernameInput().clear();
        await this.locators.passwordInput().clear();
    }

    async actLoginWithMixedCasePassword(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login(credentials.username, 'PasswordTest');
    }

    async actLoginWithUppercasePassword(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login(
            credentials.username,
            credentials.password.toUpperCase()
        );
    }

    async actLoginWithNumericUsername(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login('123456789', credentials.password);
    }

    async actLoginWithCredentialsContainingSpaces(): Promise<void> {
        const credentials = TestCredentials.getValidCredentials();

        await this.loginPage.login(
            ` ${credentials.username} `,
            ` ${credentials.password} `
        );
    }

    async actFocusUsernameField(): Promise<void> {
        await this.locators.usernameInput().focus();
    }

    async assertUserIsOnDashboard(): Promise<void> {
        await expect(this.page).toHaveURL(/dashboard/);
    }

    async assertLoginFormElementsAreVisible(): Promise<void> {
        await expect(this.locators.usernameInput()).toBeVisible();
        await expect(this.locators.passwordInput()).toBeVisible();
        await expect(this.locators.loginButton()).toBeVisible();
    }

    async assertUsernameFieldIsFocused(): Promise<void> {
        await expect(this.locators.usernameInput()).toBeFocused();
    }

    async assertRequiredFieldErrorIsVisible(): Promise<void> {
        await expect(this.locators.requiredFieldError().first()).toBeVisible();
    }

    async assertTwoRequiredFieldErrorsAreVisible(): Promise<void> {
        await expect(this.locators.requiredFieldError()).toHaveCount(2);
    }

    async assertInvalidCredentialsErrorIsVisible(): Promise<void> {
        await expect(this.locators.invalidCredentialsError()).toBeVisible();
    }

    async assertPasswordFieldIsMasked(): Promise<void> {
        await expect(this.locators.passwordInput()).toHaveAttribute(
            'type',
            'password'
        );
    }

    async assertFormFieldsAreCleared(): Promise<void> {
        await expect(this.locators.usernameInput()).toHaveValue('');
        await expect(this.locators.passwordInput()).toHaveValue('');
    }

    async assertErrorMessageContentAndVisibility(): Promise<void> {
        await expect(this.locators.invalidCredentialsError()).toBeVisible();
        await expect(this.locators.invalidCredentialsError()).toContainText(
            'Invalid credentials'
        );
    }
}