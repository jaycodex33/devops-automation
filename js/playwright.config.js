const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './e2e',
  use: {
    browserName: 'chromium',
    headless: true,
    baseURL: 'http://localhost:8080',
  },
  reporter: 'list',
});