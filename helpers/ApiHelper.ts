import { APIRequestContext, expect } from '@playwright/test';

export interface Employee {
    empNumber?: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    employeeId?: string;
}

export class ApiHelper {

    constructor(
        private readonly request: APIRequestContext
    ) {}

    async createEmployee(employee: Employee): Promise<Employee> {

        const response = await this.request.post(
            '/web/index.php/api/v2/pim/employees',
            {
                data: {
                    firstName: employee.firstName,
                    middleName: employee.middleName || '',
                    lastName: employee.lastName,
                    employeeId: employee.employeeId
                }
            }
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        return responseBody.data;
    }

    async getEmployee(empNumber: string): Promise<Employee> {

        const response = await this.request.get(
            `/web/index.php/api/v2/pim/employees/${empNumber}`
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        return responseBody.data;
    }

    async updateEmployee(
        empNumber: string,
        employee: Partial<Employee>
    ): Promise<Employee> {

        const response = await this.request.put(
            `/web/index.php/api/v2/pim/employees/${empNumber}/personal-details`,
            {
                data: {
                    firstName: employee.firstName,
                    middleName: employee.middleName || '',
                    lastName: employee.lastName,
                    employeeId: employee.employeeId,
                    otherId: '',
                    drivingLicenseNo: '',
                    gender: null,
                    birthday: null,
                    drivingLicenseExpiredDate: null
                }
            }
        );

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        return responseBody.data;
    }

    async deleteEmployee(empNumber: string): Promise<void> {

        const response = await this.request.delete(
            '/web/index.php/api/v2/pim/employees',
            {
                data: {
                    ids: [empNumber]
                }
            }
        );

        expect(response.status()).toBe(200);
    }

    async searchEmployees(searchTerm?: string): Promise<Employee[]> {

        const url = searchTerm
            ? `/web/index.php/api/v2/pim/employees?nameOrId=${searchTerm}`
            : '/web/index.php/api/v2/pim/employees';

        const response = await this.request.get(url);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        return responseBody.data;
    }

    async getEmployeeResponse(empNumber: string) {

        return await this.request.get(
            `/web/index.php/api/v2/pim/employees/${empNumber}`
        );
    }
}