import { Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { LoginPage } from '../pages/login/LoginPage';
import { createLogger } from '../utils/Logger';

export class AuthHelper {
    static readonly AUTH_STORAGE_FILE = './auth-storage/auth-state.json';
    private static readonly logger = createLogger('AuthHelper');

    static async setupAuthDirectory(): Promise<void> {
        const authDir = path.dirname(this.AUTH_STORAGE_FILE);

        if (!fs.existsSync(authDir)) {
            fs.mkdirSync(authDir, { recursive: true });
        }
    }

    static async createAuthenticatedSession(page: Page): Promise<void> {
        this.logger.info('Creating authenticated session...');

        const loginPage = new LoginPage(page);

        await page.goto(`${process.env.BASE_URL}/web/index.php/dashboard/index`, {
            waitUntil: 'domcontentloaded',
            timeout: 60000,
        });

        await loginPage.login(
            process.env.ADMIN_USERNAME!,
            process.env.ADMIN_PASSWORD!
        );

        await page.waitForURL('**/dashboard/index', {
            timeout: 60000,
        });

        await page.context().storageState({
            path: this.AUTH_STORAGE_FILE,
        });

        this.logger.info('Authentication session saved successfully');
    }
}