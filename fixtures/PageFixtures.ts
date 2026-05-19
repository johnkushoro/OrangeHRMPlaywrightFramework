import { test as base, expect } from '@playwright/test';

import {LoginPage, LoginValidationTestSuite} from '../pages/login/LoginPage';
import { PIMPage } from '../pages/pim/PIMPage';
import { AddEmployeePage } from '../pages/pim/AddEmployeePage';
import { EmployeeListPage } from '../pages/pim/EmployeeListPage';
import { PersonalDetailsPage } from '../pages/pim/PersonalDetailsPage';


type PageFixtures = {
    loginPage: LoginPage;
    pimPage: PIMPage;
    addEmployeePage: AddEmployeePage;
    employeeListPage: EmployeeListPage;
    personalDetailsPage: PersonalDetailsPage;
    loginValidationTestSuite: LoginValidationTestSuite;
};

export const test = base.extend<PageFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    pimPage: async ({ page }, use) => {
        await use(new PIMPage(page));
    },

    addEmployeePage: async ({ page }, use) => {
        await use(new AddEmployeePage(page));
    },

    employeeListPage: async ({ page }, use) => {
        await use(new EmployeeListPage(page));
    },

    personalDetailsPage: async ({ page }, use) => {
        await use(new PersonalDetailsPage(page));
    },

    loginValidationTestSuite: async ({ page }, use) => {
        await use(new LoginValidationTestSuite(page));
    },
});

export { expect };