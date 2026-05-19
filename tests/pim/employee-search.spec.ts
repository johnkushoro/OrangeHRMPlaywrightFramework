import { test } from '../../fixtures/PageFixtures';
import { EmployeeTestData } from '../../test-data/EmployeeTestData';

import { PIMPage } from '../../pages/pim/PIMPage';
import { AddEmployeePage } from '../../pages/pim/AddEmployeePage';
import { EmployeeListPage } from '../../pages/pim/EmployeeListPage';

type Employee = {
    employeeId?: string;
    firstName: string;
    lastName: string;
};

type CreateEmployeeFixtures = {
    pimPage: PIMPage;
    addEmployeePage: AddEmployeePage;
};

type SearchEmployeeFixtures = {
    pimPage: PIMPage;
    employeeListPage: EmployeeListPage;
    employee: Employee;
};

type CreateAndSearchFixtures = {
    pimPage: PIMPage;
    addEmployeePage: AddEmployeePage;
    employeeListPage: EmployeeListPage;
};

test.describe('PIM - Search and Edit Employee Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/web/index.php/dashboard/index');
    });

    async function createEmployee({
                                      pimPage,
                                      addEmployeePage
                                  }: CreateEmployeeFixtures): Promise<Employee> {

        const employee = EmployeeTestData.validEmployee();

        await pimPage.openAddEmployeePage();

        await addEmployeePage.addEmployee(employee);

        await addEmployeePage.verifySavedSuccessMsg();

        return employee;
    }

    async function searchEmployeeById({
                                          pimPage,
                                          employeeListPage,
                                          employee
                                      }: SearchEmployeeFixtures): Promise<void> {

        await pimPage.openEmployeeListPage();

        await employeeListPage.searchEmployeeById(
            employee.employeeId!
        );
    }

    async function createEmployeeAndSearchById({
                                                   pimPage,
                                                   addEmployeePage,
                                                   employeeListPage
                                               }: CreateAndSearchFixtures): Promise<Employee> {

        const employee = await createEmployee({
            pimPage,
            addEmployeePage
        });

        await searchEmployeeById({
            pimPage,
            employeeListPage,
            employee
        });

        return employee;
    }

    test('should search employee by ID successfully', async ({
                                                                 pimPage,
                                                                 addEmployeePage,
                                                                 employeeListPage
                                                             }) => {

        const employee = await createEmployeeAndSearchById({
            pimPage,
            addEmployeePage,
            employeeListPage
        });

        await employeeListPage.verifyEmployeeInSearchResults(
            employee.employeeId!,
            employee.firstName,
            employee.lastName
        );
    });

    test('should open correct employee details using employee ID', async ({
                                                                              pimPage,
                                                                              addEmployeePage,
                                                                              employeeListPage,
                                                                              personalDetailsPage
                                                                          }) => {

        const employee = await createEmployeeAndSearchById({
            pimPage,
            addEmployeePage,
            employeeListPage
        });

        await employeeListPage.openEmployeeDetails(
            employee.employeeId!,
            employee.firstName,
            employee.lastName
        );

        await personalDetailsPage.verifyEmployeeDetailsPage();

        await personalDetailsPage.verifyEmployeeName(
            employee.firstName,
            employee.lastName
        );
    });

    test('should edit employee personal details successfully', async ({
                                                                          pimPage,
                                                                          addEmployeePage,
                                                                          employeeListPage,
                                                                          personalDetailsPage
                                                                      }) => {

        const employee = await createEmployeeAndSearchById({
            pimPage,
            addEmployeePage,
            employeeListPage
        });

        const updatedDetails = {
            otherId: 'UPDATED123',
            nationality: 'Canadian',
            maritalStatus: 'Married'
        };

        await employeeListPage.openEmployeeDetails(
            employee.employeeId!,
            employee.firstName,
            employee.lastName
        );

        await personalDetailsPage.updatePersonalDetails(updatedDetails);

        await personalDetailsPage.savePersonalDetails();

        await personalDetailsPage.verifySuccessMessage();
    });

    test('should show no records when searching non-existent employee', async ({
                                                                                   pimPage,
                                                                                   employeeListPage
                                                                               }) => {

        const nonExistentFirstName = 'NonExistentEmployee12345';
        const nonExistentLastName = 'TestLastName';

        await pimPage.openEmployeeListPage();

        await employeeListPage.searchEmployeeByName(
            nonExistentFirstName,
            nonExistentLastName
        );

        await employeeListPage.verifyNoRecordsFound();
    });
});