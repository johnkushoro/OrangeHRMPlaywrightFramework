# OrangeHRM Playwright Automation Framework

Professional automation framework for OrangeHRM testing with advanced features - Interview Ready!

## Test Coverage

**Login/Authentication** - Comprehensive login validation with 26+ test scenarios
**PIM Module** - Complete employee lifecycle management
**API Testing** - Employee CRUD operations via REST API
**Cross-Browser** - Chrome, Firefox, Safari support
**Parallel Execution** - Fast test execution with worker threads

## Framework Architecture

```
├── fixtures/                  # Playwright Fixtures & Custom Test Setup
│   └── PageFixtures.ts       # Centralized page object injection
├── pages/                    # Page Object Model Implementation
│   ├── login/
│   │   ├── LoginPage.ts      # Login functionality & validation
│   │   └── locators/         # Locator management
│   ├── pim/                  # PIM module pages
│   │   ├── PIMPage.ts        # Main PIM navigation
│   │   ├── AddEmployeePage.ts # Employee creation
│   │   ├── EmployeeListPage.ts # Search & list employees
│   │   ├── PersonalDetailsPage.ts # Employee details editing
│   │   └── locators/         # PIM-specific locators
│   └── shared/               # Shared components
│       └── services/         # Navigation services
├── tests/                    # Test Suites
│   ├── login/
│   │   └── login-validation.spec.ts # 26 login scenarios
│   ├── pim/
│   │   ├── create-employee.spec.ts  # Employee creation tests
│   │   ├── employee-search.spec.ts  # Search functionality
│   │   ├── delete-employee.spec.ts  # Employee deletion
│   │   └── employee-search-delete.spec.ts # Combined workflows
│   └── api/
│       └── employee-crud.spec.ts    # API testing
├── helpers/                  # Utility Classes
│   ├── AuthHelper.ts         # Authentication management
│   ├── ApiHelper.ts          # API testing utilities
│   └── ActionHelper.ts       # Common actions
├── test-data/                # Test Data Management
│   ├── EmployeeTestData.ts   # Employee data factory
│   └── TestCredentials.ts    # Login credentials
├── utils/                    # Utilities
│   └── Logger.ts             # Structured logging
├── auth-storage/             # Session Management
│   └── auth-state.json       # Persistent authentication
├── global-setup.ts           # Global test setup with smart auth
└── playwright.config.ts      # Playwright configuration
```

## Key Features

**Smart Authentication** - Validates existing sessions, recreates when expired
**Fixture-Based Testing** - Dependency injection for page objects
**Comprehensive Logging** - Structured logging with context
**Data-Driven Tests** - Faker.js integration for dynamic test data
**Multiple Reporters** - HTML, JSON, JUnit, List reporters
**Environment Management** - Multi-environment support (.env files)
**Type Safety** - Full TypeScript implementation
**Parallel Execution** - Configurable worker threads

## Test Pattern Examples

### Fixture-Based Testing
```typescript
test('should add employee successfully', async ({ pimPage, addEmployeePage }) => {
    // Arrange - Setup test data
    const employee = EmployeeTestData.validEmployee();

    // Act - Perform the action
    await pimPage.openAddEmployeePage();
    await addEmployeePage.addEmployee(employee);

    // Assert - Verify the result
    await addEmployeePage.verifySavedSuccessMsg();
});
```

### API Testing
```typescript
test('should create employee via API successfully', async ({ request }) => {
    const apiHelper = new ApiHelper(request);
    const employee = EmployeeTestData.validEmployee();

    const createdEmployee = await apiHelper.createEmployee(employee);

    expect(createdEmployee.firstName).toBe(employee.firstName);
    expect(createdEmployee.employeeId).toBe(employee.employeeId);
});
```

### Login Validation
```typescript
test('Verify security against SQL injection', async ({ loginValidationTestSuite }) => {
    await loginValidationTestSuite.arrangeLoginPageIsOpen();
    await loginValidationTestSuite.actLoginWithSQLInjectionUsername();
    await loginValidationTestSuite.assertInvalidCredentialsErrorIsVisible();
});
```

## Quick Start

### Prerequisites
```bash
# Install Node.js 18+ and npm
node --version  # Should be 18+
npm --version
```

### Installation
```bash
# Clone and install
git clone <repository-url>
cd OrangeHRMPlaywrightFramework
npm install

# Install Playwright browsers
npx playwright install
```

### Environment Setup
```bash
# Copy environment template
cp .env.test-data.example .env.test-data

# Configure your test environment
# Edit .env.qa and .env.test-data with your settings
```

### Running Tests
```bash
# Run all tests
npm test

# Run specific test suites
npm run test:pim          # PIM module tests
npm run test:api          # API tests
npm run test:add-employee # Employee creation tests

# Run with UI mode
npm run test:ui

# Run in headed mode (see browser)
npm run test:headed

# Debug mode
npm run test:debug
```

## Test Execution Options

### Individual Test Files
```bash
# Run specific test file
npx playwright test tests/pim/create-employee.spec.ts

# Run with specific browser
npx playwright test --project=chromium

# Run with trace for debugging
npx playwright test --trace=on
```

### Reporting
```bash
# Generate and view HTML report
npm run test:report

# View JSON results
npm run report:json

# Clean all reports
npm run clean:reports
```

## Configuration

### Multi-Environment Support
- `.env.qa` - QA environment settings
- `.env.test-data` - Test data configuration
- Environment switching via `ENV` variable

### Playwright Projects
- `login-tests` - Login validation tests (no auth required)
- `pim-tests` - PIM module tests (authenticated)
- `chromium` - General tests (authenticated)

### Authentication Management
- Automatic session validation
- Smart session recreation on expiry
- Persistent auth storage in `auth-storage/`

## Advanced Features

### Smart Authentication System
The framework includes intelligent session management:
- Validates existing authentication before tests
- Automatically recreates expired sessions
- Reduces test execution time by reusing valid sessions

### Fixture-Based Architecture
- Centralized page object injection
- Consistent test setup across all tests
- Easy maintenance and extensibility

### Comprehensive Test Data
- Dynamic test data generation with Faker.js
- Centralized test data management
- Environment-specific configurations

## Interview Demonstration Commands

```bash
# Show framework structure
tree -I 'node_modules|playwright-report|test-results'

# Run tests with detailed output
npx playwright test tests/pim/create-employee.spec.ts --reporter=list

# Generate comprehensive report
npx playwright test --reporter=html

# Show parallel execution
npx playwright test tests/pim/ --workers=4

# Demonstrate debugging
npx playwright test tests/pim/create-employee.spec.ts --debug
```

## Best Practices Implemented

**Page Object Model** - Clean separation of test logic and page interactions
**Fixture Pattern** - Dependency injection for better test isolation
**AAA Pattern** - Arrange, Act, Assert structure in all tests
**DRY Principle** - Reusable components and utilities
**Type Safety** - Full TypeScript implementation
**Logging** - Structured logging for debugging and monitoring
**Environment Management** - Multi-environment support
**Data Management** - Centralized and dynamic test data

Perfect for demonstrating modern automation engineering skills in technical interviews!