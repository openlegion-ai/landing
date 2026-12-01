import { defineConfig } from "@playwright/test";

const origin = "http://127.0.0.1:3478";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: 3,
  use: { baseURL: origin, contextOptions: { reducedMotion: "reduce" } },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3478",
    url: origin + "/en",
    reuseExistingServer: !process.env.CI,
  },
});
