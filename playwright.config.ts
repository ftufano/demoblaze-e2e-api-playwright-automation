import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "https://www.demoblaze.com",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      testIgnore: "**/*.api.spec.ts",
      // Not spreading devices["Desktop Chrome"]: its fixed viewport would override viewport: null
      use: {
        browserName: "chromium",
        viewport: null,
        launchOptions: { args: ["--start-maximized"] },
      },
    },
    {
      name: "firefox",
      testIgnore: "**/*.api.spec.ts",
      // Firefox has no --start-maximized flag, so use a large fixed viewport
      use: {
        browserName: "firefox",
        viewport: { width: 1920, height: 1080 },
      },
    },
    {
      name: "api",
      testMatch: "**/*.api.spec.ts",
      use: { baseURL: "https://api.demoblaze.com" },
    },
  ],
});
