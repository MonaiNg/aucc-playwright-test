import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'https://aucc-conf.org/submission/',
    video: 'on',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
