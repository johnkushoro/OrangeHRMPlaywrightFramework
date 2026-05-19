import { Locator, Page } from '@playwright/test';

export class EmployeeListLocators {
    constructor(private readonly page: Page) {}

    private inputGroupByLabel(labelText: string): Locator {
        return this.page
            .locator('.oxd-input-group')
            .filter({
                has: this.page.locator('label', {
                    hasText: labelText,
                }),
            });
    }

    employeeNameInput(): Locator {
        return this.inputGroupByLabel('Employee Name')
            .locator('input[placeholder="Type for hints..."]');
    }

    employeeIdInput(): Locator {
        return this.inputGroupByLabel('Employee Id')
            .locator('input');
    }

    searchButton(): Locator {
        return this.page.getByText('Search', {
            exact: true,
        });
    }

    tableRows(): Locator {
        return this.page.locator('.oxd-table-row');
    }

    employeeRow(employeeId: string): Locator {
        return this.tableRows()
            .filter({ hasText: employeeId });
    }

    employeeCheckbox(employeeId: string): Locator {
        return this.employeeRow(employeeId)
            .locator('input[type="checkbox"]');
    }

    employeeDeleteButton(employeeId: string): Locator {
        return this.employeeRow(employeeId)
            .locator('button')
            .filter({
                has: this.page.locator('.bi-trash'),
            });
    }

    nextPageButton(): Locator {
        return this.page
            .locator('.oxd-pagination-page-item--previous-next')
            .last();
    }

    noRecordsFoundToast(): Locator {
        return this.page
            .locator('.oxd-toast')
            .filter({ hasText: 'No Records Found' });
    }

    confirmDeleteButton(): Locator {
        return this.page.getByRole('button', {
            name: 'Yes, Delete',
        });
    }

    deleteConfirmationModal(): Locator {
        return this.page.locator('.orangehrm-dialog-popup');
    }

    deleteConfirmationTitle(): Locator {
        return this.page.getByText('Are you Sure?');
    }

    deleteConfirmationMessage(): Locator {
        return this.page.getByText(
            'The selected record will be permanently deleted. Are you sure you want to continue?'
        );
    }

    successToast(): Locator {
        return this.page.locator('.oxd-toast');
    }
}