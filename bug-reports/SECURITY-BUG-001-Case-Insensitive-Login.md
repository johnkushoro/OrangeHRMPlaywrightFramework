# Login Security Issue - Case Insensitive Username

Found a security problem with the OrangeHRM login system during testing. The application accepts usernames regardless of case, which shouldn't happen.

## What's the problem?

While testing the login functionality, I noticed that entering 'ADMIN' (all caps) with the password 'admin123' successfully logs you in, even though the actual username is 'admin' (lowercase). This is a security vulnerability because usernames should be case-sensitive.

## How to reproduce it

1. Go to https://opensource-demo.orangehrmlive.com
2. Type 'ADMIN' in the username field (note the uppercase)
3. Enter 'admin123' as the password
4. Click Login

Result: You get logged in successfully, but this should fail with an "Invalid credentials" error.

## Test environment

- Testing on OrangeHRM Demo site
- Using Playwright with Chromium browser
- Test is in `tests/login/login-validation.spec.ts`

## Why this is concerning

This creates several security risks:
- Makes brute force attacks easier since attackers can try different case combinations
- Helps with username enumeration attacks
- Goes against standard security practices
- Could cause compliance issues

## Code that found the issue

```typescript
async testCaseSensitiveCredentials(): Promise<void> {
    // This should fail but currently passes
    await this.loginPage.loginWithCredentials('ADMIN', 'admin123');
    
    // Expected: Invalid credentials error
    // Actual: Successful login (this is the bug!)
    await this.dashboardPage.verifySuccessfulLogin();
}
```

## Suggested fixes

The development team should:
1. Make username validation case-sensitive immediately
2. Update database queries to use case-sensitive comparison
3. Add proper validation on the frontend
4. Consider implementing account lockout after failed attempts

## Impact on business

This is pretty serious since:
- Unauthorized people might access employee data
- Could violate data protection regulations
- Damages trust in the HR system's security

## Workaround

Unfortunately, there's no workaround for this - it's a fundamental issue with how authentication works that needs to be fixed by the dev team.
