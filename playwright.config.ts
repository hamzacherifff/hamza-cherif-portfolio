import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3200);
const BASE = process.env.E2E_BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL: BASE, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /responsive|smoke/ },
  ],
  // Runs against the production build; set E2E_BASE_URL to test a deployment instead.
  webServer: process.env.E2E_BASE_URL ? undefined : { command: `npm run start -- -p ${PORT}`, url: `${BASE}/en`, reuseExistingServer: !process.env.CI, timeout: 120_000 },
});
