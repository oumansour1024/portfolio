import { defineConfig } from "@playwright/test";

const path = process.env.PORTFOLIO_SITE_URL
  ? new URL(process.env.PORTFOLIO_SITE_URL).pathname.replace(/\/+$/, "") + "/"
  : "/";
const baseURL = "http://127.0.0.1:4173" + path;

export default defineConfig({
  testDir: "./tests",
  workers: 2,
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.PORTFOLIO_CHROME }
  },
  webServer: {
    command: "node scripts/preview.mjs",
    url: baseURL,
    reuseExistingServer: !process.env.CI
  }
});
