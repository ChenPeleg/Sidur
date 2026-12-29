import { defineConfig, devices } from "@playwright/test";

// Not Vite's usual port 3000, so a dev server that is already running is never used by mistake
const PORT = 3100;

export default defineConfig({
    testDir: "./e2e",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI
        ? [["github"], ["html", { open: "never" }]]
        : "list",
    use: {
        baseURL: `http://localhost:${PORT}`,
        locale: "he-IL",
        screenshot: "only-on-failure",
        trace: "retain-on-failure",
    },
    projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
    webServer: {
        command: `npm run dev -- --port ${PORT} --strictPort`,
        url: `http://localhost:${PORT}`,
        env: { BROWSER: "none" },
        reuseExistingServer: false,
    },
});
