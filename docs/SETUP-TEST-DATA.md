# Test Data Setup Guide

## Quick Setup

To run the tests, you need to create a `.env.test-data` file with your test credentials.

### Step 1: Copy the Example File
```bash
cp .env.test-data.example .env.test-data
```

### Step 2: Update Credentials
Edit `.env.test-data` with your actual test credentials:

```bash
# Valid Login Credentials for Testing
VALID_USERNAME=Admin
VALID_PASSWORD=admin123

# Invalid Test Credentials for Negative Testing
INVALID_USERNAME=invaliduser
INVALID_PASSWORD=invalidpassword

# Test User Variations for Security Testing
TEST_USERNAME_UPPERCASE=ADMIN
TEST_USERNAME_LOWERCASE=admin
TEST_USERNAME_MIXED=Admin

# Edge Case Test Data
LONG_USERNAME=verylongusernamethatexceedsnormallimitsfortestingpurposes
SPECIAL_CHARS_USERNAME=user@#$%^&*()
UNICODE_USERNAME=用户名测试
SQL_INJECTION_USERNAME=admin'; DROP TABLE users; --
XSS_PAYLOAD_USERNAME=<script>alert('XSS')</script>

# Whitespace Test Data
WHITESPACE_USERNAME=   
EMPTY_USERNAME=
SPACES_USERNAME= admin 
SPACES_PASSWORD= password 

# Security Test Passwords
WEAK_PASSWORD=123
STRONG_PASSWORD=StrongP@ssw0rd123!
MIXED_CASE_PASSWORD=Admin123

# Employee Test Data
TEST_EMPLOYEE_FIRST_NAME=John
TEST_EMPLOYEE_LAST_NAME=Doe
TEST_EMPLOYEE_MIDDLE_NAME=Michael
TEST_EMPLOYEE_EMAIL=john.doe@company.com
TEST_EMPLOYEE_PHONE=+44 20 1234 5678
```

### Step 3: Run Tests
```bash
npm test
```

## Security Notes

- The `.env.test-data` file is in `.gitignore` and will NOT be committed
- Never commit actual credentials to version control
- Use the `.env.test-data.example` file as a template for team members
- In CI/CD, set these as environment variables in your pipeline

## Troubleshooting

**Error: "Missing required environment variables"**
- Ensure `.env.test-data` file exists
- Check that all required variables are set
- Verify no typos in variable names

**Tests failing with credential errors**
- Verify credentials are correct for your test environment
- Check that the OrangeHRM instance is accessible
- Ensure credentials have appropriate permissions