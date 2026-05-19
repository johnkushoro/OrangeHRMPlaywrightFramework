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

type CreateEmployeeAndOpenPersonalDetailsFixtures = {
    pimPage: PIMPage;
    addEmployeePage: AddEmployeePage;
    employeeListPage: EmployeeListPage;
};

test.describe('PIM - Update Employee Personal Details Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/web/index.php/dashboard/index');
    });

    async function createEmployeeAndOpenPersonalDetails({
                                                            pimPage,
                                                            addEmployeePage,
                                                            employeeListPage
                                                        }: CreateEmployeeAndOpenPersonalDetailsFixtures): Promise<Employee> {

        const employee = EmployeeTestData.validEmployee();

        await pimPage.openAddEmployeePage();

        await addEmployeePage.addEmployee(employee);

        await addEmployeePage.verifySavedSuccessMsg();

        await pimPage.openEmployeeListPage();

        await employeeListPage.searchEmployeeById(
            employee.employeeId!
        );

        await employeeListPage.openEmployeeDetails(
            employee.employeeId!,
            employee.firstName,
            employee.lastName
        );

        return employee;
    }

    test(
        'should update employee personal details successfully',
        async ({
                   pimPage,
                   addEmployeePage,
                   employeeListPage,
                   personalDetailsPage
               }) => {

            await createEmployeeAndOpenPersonalDetails({
                pimPage,
                addEmployeePage,
                employeeListPage
            });

            const personalDetails = {
                otherId: 'UPDATED123',
                nationality: 'Canadian',
                maritalStatus: 'Married',
                dateOfBirth: '1990-01-15'
            };

            await personalDetailsPage.updatePersonalDetails(
                personalDetails
            );

            await personalDetailsPage.savePersonalDetails();

            await personalDetailsPage.verifySuccessMessage();
        }
    );

    test(
        'should verify employee name in personal details',
        async ({
                   pimPage,
                   addEmployeePage,
                   employeeListPage,
                   personalDetailsPage
               }) => {

            const employee =
                await createEmployeeAndOpenPersonalDetails({
                    pimPage,
                    addEmployeePage,
                    employeeListPage
                });

            await personalDetailsPage.verifyEmployeeDetailsPage();

            await personalDetailsPage.verifyEmployeeName(
                employee.firstName,
                employee.lastName
            );
        }
    );

    test(
        'should update employee gender successfully',
        async ({
                   pimPage,
                   addEmployeePage,
                   employeeListPage,
                   personalDetailsPage
               }) => {

            await createEmployeeAndOpenPersonalDetails({
                pimPage,
                addEmployeePage,
                employeeListPage
            });

            const genderUpdate = {
                gender: 'Female' as const
            };

            await personalDetailsPage.updatePersonalDetails(
                genderUpdate
            );

            await personalDetailsPage.savePersonalDetails();

            await personalDetailsPage.verifySuccessMessage();
        }
    );
});