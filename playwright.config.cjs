const { defineConfig } = require('playwright/test');

module.exports = defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  workers: 3,
  retries: 0,
  timeout: 35000,
  expect: { timeout: 3000 },
  reporter: [['list'], ['json', { outputFile: 'test-results/resultados.json' }], ['html', { open: 'never' }]],
  use: {
    channel: process.env.PW_CHANNEL || 'chrome',
    locale: 'es-CO',
    timezoneId: 'America/Bogota',
    actionTimeout: 4000,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
