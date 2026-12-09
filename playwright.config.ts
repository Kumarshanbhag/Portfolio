import { defineConfig, devices } from "@playwright/test";

// Runs against the production build: `npm run build` first (or let CI do it), then `npm run test:e2e`.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3100" },
  webServer: { command: "npx next start -p 3100", port: 3100, reuseExistingServer: !process.env.CI },
  projects: [
    { name: "phone", use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, hasTouch: true } },
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
  ],
});
