// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright configuration for TechZone UI Automation Project.
 * Runs cross-browser tests on Chromium and Firefox and starts the local
 * demo store automatically using `webServer`.
 */
module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 4,
  timeout: 45_000,
  expect: {
    timeout: 7_000
  },

  // Pro QA HTML reporter (does not block terminal waiting for manual close)
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: 'http://127.0.0.1:4173',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    viewport: { width: 1280, height: 800 }
  },

  // Cross-browser testing across Chromium and Firefox
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] }
    }
  ],

  // Automatically start the local static server before running tests
  webServer: {
    command: 'node scripts/serve.js',
    url: 'http://127.0.0.1:4173/health',
    reuseExistingServer: !process.env.CI,
    timeout: 15_000
  }
});
