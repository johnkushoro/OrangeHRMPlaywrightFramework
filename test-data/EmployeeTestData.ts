export interface Employee {
    firstName: string;
    middleName?: string;
    lastName: string;
    employeeId?: string;
    createLoginDetails?: boolean;
    username?: string;
    password?: string;
    confirmPassword?: string;
    status?: 'Enabled' | 'Disabled';
}

export class EmployeeTestData {

    static uniqueId(): string {
        const timestamp = Date.now().toString().slice(-4);

        const random = Math.floor(
            100 + Math.random() * 900
        );

        return `${timestamp}${random}`;
    }

    static validEmployee(): Employee {
        const id = this.uniqueId();

        return {
            firstName: `John${id}`,
            lastName: `Doe${id}`,
            employeeId: id
        };
    }

    static employeeWithMiddleName(): Employee {
        const id = this.uniqueId();

        return {
            firstName: `Jane${id}`,
            middleName: 'Marie',
            lastName: `Smith${id}`,
            employeeId: id
        };
    }

    static employeeWithLoginDetails(): Employee {
        const id = this.uniqueId();

        return {
            firstName: `Admin${id}`,
            lastName: `User${id}`,
            employeeId: id,
            createLoginDetails: true,
            username: `admin${id}`,
            password: 'Password123!',
            confirmPassword: 'Password123!',
            status: 'Enabled'
        };
    }
}