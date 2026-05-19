import { chromium, FullConfig } from '@playwright/test';
import fs from 'fs';
import { AuthHelper } from './helpers/AuthHelper';
import { createLogger } from './utils/Logger';

async function globalSetup(config: FullConfig) {
    const logger = createLogger('GlobalSetup');

    logger.info('Starting global setup...');

    await AuthHelper.setupAuthDirectory();

    const browser = await chromium.launch({
        headless: process.env.HEADLESS === 'true',
    });

    try {

        if (fs.existsSync(AuthHelper.AUTH_STORAGE_FILE)) {

            const context = await browser.newContext({
                storageState: AuthHelper.AUTH_STORAGE_FILE,
            });

            const page = await context.newPage();

            await page.goto(
                `${process.env.BASE_URL}/web/index.php/dashboard/index`,
                {
                    waitUntil: 'domcontentloaded',
                    timeout: 30000,
                }
            );

            if (!page.url().includes('/auth/login')) {

                logger.info('Existing auth state is valid.');

                await context.close();

                return;
            }

            logger.info('Auth session expired. Recreating auth state.');

            await context.close();

            fs.unlinkSync(AuthHelper.AUTH_STORAGE_FILE);
        }

        const context = await browser.newContext();

        const page = await context.newPage();

        logger.info('Creating authenticated session...');

        await AuthHelper.createAuthenticatedSession(page);

        await context.close();

        logger.info('Global setup completed successfully');

    } catch (error) {

        logger.error('Global setup failed:', error);

        throw error;

    } finally {

        await browser.close();
    }
}

export default globalSetup;