import { test, expect } from '../../fixtures/PageFixtures';
import { TestCredentials } from '../../test-data/TestCredentials';

test.describe('Login Validation Tests', () => {

    test('Verify successful login with valid credentials', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithValidCredentials();
        await loginValidationTestSuite.assertUserIsOnDashboard();
    });

    test('Verify login form elements are present and functional', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actViewLoginPage();
        await loginValidationTestSuite.assertLoginFormElementsAreVisible();
    });

    test('Verify login form focus and accessibility', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actFocusUsernameField();
        await loginValidationTestSuite.assertUsernameFieldIsFocused();
    });

    test('Verify validation error for empty username field', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithEmptyUsername();
        await loginValidationTestSuite.assertRequiredFieldErrorIsVisible();
    });

    test('Verify validation error for empty password field', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithEmptyPassword();
        await loginValidationTestSuite.assertRequiredFieldErrorIsVisible();
    });

    test('Verify validation error for both empty fields', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithEmptyFields();
        await loginValidationTestSuite.assertTwoRequiredFieldErrorsAreVisible();
    });

    test('Verify error message for invalid credentials', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithInvalidCredentials();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify error handling for invalid username format', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithInvalidUsernameFormat();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify validation for whitespace only username', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithWhitespaceUsername();
        await loginValidationTestSuite.assertRequiredFieldErrorIsVisible();
    });

    test('Verify validation for whitespace only password', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithWhitespacePassword();
        await loginValidationTestSuite.assertRequiredFieldErrorIsVisible();
    });

    test('Verify security against SQL injection in username', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithSQLInjectionUsername();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify security against XSS payload in username', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithXSSPayloadUsername();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify handling of very long username input', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithVeryLongUsername();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify handling of special characters in username', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithSpecialCharactersUsername();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify handling of Unicode characters in username', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithUnicodeCharactersUsername();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify password field is properly masked', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actEnterPasswordInField();
        await loginValidationTestSuite.assertPasswordFieldIsMasked();
    });

    test('Verify form submission with Enter key', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actSubmitLoginWithEnterKey();
        await loginValidationTestSuite.assertUserIsOnDashboard();
    });

    test('Verify handling of multiple failed login attempts', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actAttemptMultipleFailedLogins();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify form state after page refresh', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actRefreshPageAfterEnteringCredentials();
        await loginValidationTestSuite.assertFormFieldsAreCleared();
    });

    test('Verify case sensitivity of credentials', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithMixedCaseUsername();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify field validation states and properties', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actInteractWithFormFields();
        await loginValidationTestSuite.assertLoginFormElementsAreVisible();
    });

    test('Verify error message content and visibility', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actTriggerErrorMessage();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify required field error visibility', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithEmptyFields();
        await loginValidationTestSuite.assertTwoRequiredFieldErrorsAreVisible();
    });

    test('Verify form clearing functionality', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actFillAndClearForm();
        await loginValidationTestSuite.assertLoginFormElementsAreVisible();
    });

    test('Verify login with mixed case password', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithMixedCasePassword();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });

    test('Verify login with uppercase password', async ({ loginValidationTestSuite }) => {
        await loginValidationTestSuite.arrangeLoginPageIsOpen();
        await loginValidationTestSuite.actLoginWithUppercasePassword();
        await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
    });


});