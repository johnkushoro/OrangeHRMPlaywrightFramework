import { test } from '../../fixtures/PageFixtures';
import { EmployeeTestData } from '../../test-data/EmployeeTestData';

test.describe('PIM - Add Employee Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/web/index.php/dashboard/index');
    });

    test(
        'should add employee successfully',
        async ({ pimPage, addEmployeePage }) => {

            const employee = EmployeeTestData.validEmployee();

            await pimPage.openAddEmployeePage();

            await addEmployeePage.addEmployee(employee);

            await addEmployeePage.verifySavedSuccessMsg();
        }
    );

    test(
        'should add employee with middle name',
        async ({ pimPage, addEmployeePage }) => {

            const employee = EmployeeTestData.employeeWithMiddleName();

            await pimPage.openAddEmployeePage();

            await addEmployeePage.addEmployee(employee);

            await addEmployeePage.verifySavedSuccessMsg();
        }
    );

    test(
        'should add employee with login details',
        async ({ pimPage, addEmployeePage }) => {

            const employee = EmployeeTestData.employeeWithLoginDetails();

            await pimPage.openAddEmployeePage();

            await addEmployeePage.addEmployeeWithLogin(employee);

            await addEmployeePage.verifySavedSuccessMsg();
        }
    );

    test(
        'should show validation error when first name is missing',
        async ({ pimPage, addEmployeePage }) => {

            const employee = {
                firstName: '',
                lastName: 'TestLastName',
                employeeId: '100001'
            };

            await pimPage.openAddEmployeePage();

            await addEmployeePage.fillEmployeeForm(employee);

            await addEmployeePage.clickSave();

            await addEmployeePage.verifyValidationError('Required');
        }
    );

    test(
        'should show validation error when last name is missing',
        async ({ pimPage, addEmployeePage }) => {

            const employee = {
                firstName: 'TestFirstName',
                lastName: '',
                employeeId: '100002'
            };

            await pimPage.openAddEmployeePage();

            await addEmployeePage.fillEmployeeForm(employee);

            await addEmployeePage.clickSave();

            await addEmployeePage.verifyValidationError('Required');
        }
    );
});