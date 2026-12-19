import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/browser",
  use: {
    baseURL: "http://localhost:4173",
    headless: true,
    launchOptions: {
      executablePath: process.env.VELORI_CHROMIUM || "/usr/bin/chromium",
    },
  },
  webServer: {
    command: "node scripts/serve.mjs",
    url: "http://localhost:4173",
    reuseExistingServer: true,
  },
  reporter: "list",
});
