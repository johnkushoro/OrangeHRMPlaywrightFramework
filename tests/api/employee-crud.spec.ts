import { test, expect } from '../../fixtures/PageFixtures';

import { ApiHelper } from '../../helpers/ApiHelper';
import { EmployeeTestData } from '../../test-data/EmployeeTestData';

test.describe('Employee API CRUD Operations', () => {

    let apiHelper: ApiHelper;

    test.beforeEach(async ({ request }) => {

        apiHelper = new ApiHelper(request);
    });

    test('should create employee via API successfully', async () => {

        const employee = EmployeeTestData.validEmployee();

        const createdEmployee =
            await apiHelper.createEmployee(employee);

        expect(createdEmployee).toBeDefined();

        expect(createdEmployee.firstName).toBe(
            employee.firstName
        );

        expect(createdEmployee.lastName).toBe(
            employee.lastName
        );

        expect(createdEmployee.employeeId).toBe(
            employee.employeeId
        );

        await apiHelper.deleteEmployee(
            createdEmployee.empNumber!
        );
    });

    test('should get employee via API successfully', async () => {

        const employee = EmployeeTestData.validEmployee();

        const createdEmployee =
            await apiHelper.createEmployee(employee);

        const retrievedEmployee =
            await apiHelper.getEmployee(
                createdEmployee.empNumber!
            );

        expect(retrievedEmployee).toBeDefined();

        expect(retrievedEmployee.firstName).toBe(
            employee.firstName
        );

        expect(retrievedEmployee.lastName).toBe(
            employee.lastName
        );

        expect(retrievedEmployee.empNumber).toBe(
            createdEmployee.empNumber
        );

        await apiHelper.deleteEmployee(
            createdEmployee.empNumber!
        );
    });

    test('should update employee via API successfully', async () => {

        const employee = EmployeeTestData.validEmployee();

        const createdEmployee =
            await apiHelper.createEmployee(employee);

        const updatedData = {
            firstName: 'UpdatedFirstName',
            lastName: 'UpdatedLastName',
            employeeId: employee.employeeId
        };

        const updatedEmployee =
            await apiHelper.updateEmployee(
                createdEmployee.empNumber!,
                updatedData
            );

        expect(updatedEmployee).toBeDefined();

        expect(updatedEmployee.firstName).toBe(
            updatedData.firstName
        );

        expect(updatedEmployee.lastName).toBe(
            updatedData.lastName
        );

        await apiHelper.deleteEmployee(
            createdEmployee.empNumber!
        );
    });

    test('should search employee via API successfully', async () => {

        const employee = EmployeeTestData.validEmployee();

        const createdEmployee =
            await apiHelper.createEmployee(employee);

        const searchResults =
            await apiHelper.searchEmployees(
                `${employee.firstName} ${employee.lastName}`
            );

        const foundEmployee = searchResults.find(
            emp =>
                emp.empNumber === createdEmployee.empNumber
        );

        expect(searchResults).toBeDefined();

        expect(searchResults.length).toBeGreaterThan(0);

        expect(foundEmployee).toBeDefined();

        await apiHelper.deleteEmployee(
            createdEmployee.empNumber!
        );
    });

    test('should delete employee via API successfully', async () => {

        const employee = EmployeeTestData.validEmployee();

        const createdEmployee =
            await apiHelper.createEmployee(employee);

        await apiHelper.deleteEmployee(
            createdEmployee.empNumber!
        );

        const response =
            await apiHelper.getEmployeeResponse(
                createdEmployee.empNumber!
            );

        expect([404, 422]).toContain(
            response.status()
        );
    });

    test(
        'should create employee via API and verify employee appears in UI',
        async ({
                   page,
                   pimPage,
                   employeeListPage
               }) => {

            const employee =
                EmployeeTestData.validEmployee();

            const createdEmployee =
                await apiHelper.createEmployee(employee);

            await page.goto(
                '/web/index.php/dashboard/index'
            );

            await pimPage.openEmployeeListPage();

            await employeeListPage.searchEmployeeById(
                employee.employeeId!
            );

            await employeeListPage.verifyEmployeeInSearchResults(
                employee.employeeId!,
                employee.firstName,
                employee.lastName
            );

            await apiHelper.deleteEmployee(
                createdEmployee.empNumber!
            );
        }
    );
});