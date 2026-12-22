import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  workers: 2,
  timeout: 90000,
  reporter: "list",
  use: {
    baseURL: process.env.TEST_URL || "http://localhost:3000",
    channel: process.env.PW_BUNDLED ? undefined : "chrome",
    timezoneId: "America/Bogota",
    viewport: { width: 1440, height: 900 },
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "npm run start -- -H localhost",
    url: process.env.TEST_URL || "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 60000,
  },
});
