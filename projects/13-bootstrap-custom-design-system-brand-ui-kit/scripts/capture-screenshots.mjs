import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const baseUrl = process.env.SCREENSHOT_BASE_URL ?? "http://localhost:5174";
const outputDir = resolve("docs/screenshots");
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
page.on("pageerror", (error) => console.error("Page error:", error.message));

const captureRoute = async (path, file, heading) => {
    await page.goto(baseUrl + path, { waitUntil: "networkidle" });
    await page.getByRole("heading", { level: 1, name: heading }).waitFor();
    await page.evaluate(() => {
        const app = document.querySelector(".vh-100.overflow-hidden");
        const workspace = document.querySelector("main")?.parentElement;
        const main = document.querySelector("main");
        if (app) {
            app.style.height = "auto";
            app.style.minHeight = "100vh";
            app.style.overflow = "visible";
        }
        if (workspace) workspace.style.overflow = "visible";
        if (main) {
            main.style.flex = "none";
            main.style.height = "auto";
            main.style.overflow = "visible";
        }
    });
    await page.screenshot({ path: resolve(outputDir, file), fullPage: true });
};

try {
    await captureRoute("/", "overview.png", "A system for clear, consistent UI.");
    await captureRoute("/foundations", "foundations.png", "The details that make a system.");
    await captureRoute("/components", "components.png", "Patterns you can put to work.");
    await page.getByRole("button", { name: "Code", exact: true }).first().click();
    await page.getByRole("button", { name: "Copy code" }).waitFor();
    await page.getByRole("button", { name: "Preview", exact: true }).first().click();
    await captureRoute("/forms", "forms.png", "Inputs that guide, not guess.");
    await page.getByRole("button", { name: "Continue" }).click();
    if (!(await page.locator("#workspace-name").evaluate((field) => !field.checkValidity()))) {
        throw new Error("The empty workspace form did not report invalid input.");
    }
    await captureRoute("/themes", "themes.png", "One system, three ways to see it.");
    await page.getByRole("button", { name: "Use Dark theme" }).click();
    if (await page.locator("html").getAttribute("data-bs-theme") !== "dark") {
        throw new Error("Theme selection did not update data-bs-theme.");
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.getByRole("navigation", { name: "Design system sections" }).waitFor();
    await page.screenshot({ path: resolve(outputDir, "mobile-navigation.png"), fullPage: true });
    await page.locator('aside[aria-label="Mobile navigation"] a[href="/foundations"]').click();
    await page.getByRole("heading", { level: 1, name: "The details that make a system." }).waitFor();
    const mobileMenuClosed = await page.getByRole("navigation", { name: "Design system sections" }).count() === 0;
    if (!mobileMenuClosed) throw new Error("The mobile navigation stayed open after selecting a route.");
    console.log("Captured 6 route screenshots and verified form validation, theme switching, and mobile navigation.");
} finally {
    await browser.close();
}
