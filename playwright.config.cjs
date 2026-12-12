const { defineConfig, devices } = require("@playwright/test");

const baseURL = process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3110";

module.exports = defineConfig({
  testDir: "./tests/e2e",
  timeout: 60000,
  workers: 2,
  reporter: "list",
  use: { baseURL, screenshot: "only-on-failure", trace: "retain-on-failure" },
  projects: [
    { name: "chromium", testIgnore: "**/touch.spec.js", use: { browserName: "chromium" } },
    { name: "firefox", testMatch: ["**/studio.spec.js", "**/independent.spec.js"], use: { browserName: "firefox" } },
    { name: "webkit", testMatch: ["**/studio.spec.js", "**/independent.spec.js"], use: { browserName: "webkit" } },
    { name: "android", testMatch: ["**/touch.spec.js", "**/independent.spec.js"], use: { ...devices["Pixel 7"] } },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: "node node_modules/next/dist/bin/next dev --webpack -p 3110",
    url: baseURL, reuseExistingServer: !process.env.CI, timeout: 180000,
  },
});
