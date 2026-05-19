import { test } from '../../fixtures/PageFixtures';
import { EmployeeTestData } from '../../test-data/EmployeeTestData';

import { PIMPage } from '../../pages/pim/PIMPage';
import { AddEmployeePage } from '../../pages/pim/AddEmployeePage';
import { EmployeeListPage } from '../../pages/pim/EmployeeListPage';

type CreateEmployeeFixtures = {
    pimPage: PIMPage;
    addEmployeePage: AddEmployeePage;
};

type SearchEmployeeFixtures = {
    pimPage: PIMPage;
    employeeListPage: EmployeeListPage;
    employee: {
        employeeId?: string;
        firstName: string;
        lastName: string;
    };
};

test.describe('PIM - Delete Employee Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/web/index.php/dashboard/index');
    });

    async function createEmployee({
                                      pimPage,
                                      addEmployeePage
                                  }: CreateEmployeeFixtures) {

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

    test(
        'should create employee and find employee using employee ID',
        async ({
                   pimPage,
                   addEmployeePage,
                   employeeListPage
               }) => {

            const employee = await createEmployee({
                pimPage,
                addEmployeePage
            });

            await searchEmployeeById({
                pimPage,
                employeeListPage,
                employee
            });

            await employeeListPage.verifyEmployeeInSearchResults(
                employee.employeeId!,
                employee.firstName,
                employee.lastName
            );
        }
    );

    test(
        'should delete employee successfully',
        async ({
                   pimPage,
                   addEmployeePage,
                   employeeListPage
               }) => {

            const employee = await createEmployee({
                pimPage,
                addEmployeePage
            });

            await searchEmployeeById({
                pimPage,
                employeeListPage,
                employee
            });

            await employeeListPage.verifyEmployeeInSearchResults(
                employee.employeeId!,
                employee.firstName,
                employee.lastName
            );

            await employeeListPage.deleteEmployee(
                employee.employeeId!,
                employee.firstName,
                employee.lastName
            );

            await employeeListPage.searchEmployeeById(
                employee.employeeId!
            );

            await employeeListPage.verifyNoRecordsFound();
        }
    );
});