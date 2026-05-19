import { Locator, Page } from '@playwright/test';

export class LoginLocators {

    constructor(private readonly page: Page) {}

    usernameInput(): Locator {
        return this.page.locator('input[name="username"]');
    }

    passwordInput(): Locator {
        return this.page.locator('input[name="password"]');
    }

    loginButton(): Locator {
        return this.page.locator('button[type="submit"]');
    }

    requiredFieldError(): Locator {
        return this.page.locator(
            '.oxd-input-field-error-message.oxd-input-group__message'
        );
    }

    invalidCredentialsError(): Locator {
        return this.page.getByText('Invalid credentials');
    }
}