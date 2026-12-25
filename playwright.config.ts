import { defineConfig } from "@playwright/test";

// AQUA's testExecution server gives the runner exactly these names (open point O35).
// The app is hosted under a path (".../wellness-hub-proposal/"), so the base URL must end with
// a slash and tests open pages with paths WITHOUT a leading slash: page.goto("admin/content").
const configured = process.env.AQUA_BASE_URL ?? "https://<HOST>/<APP-PATH>/";

export default defineConfig({
  testDir: "tests",
  fullyParallel: false,
  retries: 0,
  use: {
    baseURL: configured.endsWith("/") ? configured : `${configured}/`,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
});
