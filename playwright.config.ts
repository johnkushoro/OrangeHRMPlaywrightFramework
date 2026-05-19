import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
const ENV = process.env.ENV || 'qa';
dotenv.config({
  path: path.resolve(__dirname, `.env.${ENV}`),
});
dotenv.config({
  path: path.resolve(__dirname, '.env.test-data'),
});
export default defineConfig({
  testDir: './tests',
  globalSetup: './global-setup.ts',
  timeout: 60000,
  expect: {
    timeout: 10000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', {
      open: 'always',
      outputFolder: 'playwright-report',
      host: 'localhost',
      port: 9323
    }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],
  use: {
    baseURL: process.env.BASE_URL,
    headless: process.env.HEADLESS === 'true',
    actionTimeout: 65000,
    navigationTimeout: 30000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1920, height: 1080 },
  },
  projects: [
    {
      name: 'login-tests',
      testMatch: '**/login*.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
        }
      },
    },
    {
      name: 'pim-tests',
      testMatch: '**/pim*.spec.ts',
      use: {
        ...devices['Desktop Chrome'],
        storageState: './auth-storage/auth-state.json',
      },
    },
    {
      name: 'chromium',
      testIgnore: ['**/login*.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: './auth-storage/auth-state.json',
      },
    },
  ],
});