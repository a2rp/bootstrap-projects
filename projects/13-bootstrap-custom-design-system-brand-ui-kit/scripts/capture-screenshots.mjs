import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const baseUrl = process.env.SCREENSHOT_BASE_URL ?? "http://localhost:5173";
const outputDir = resolve("docs/screenshots");
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
});
const pageErrors = [];
page.on("pageerror", (error) => pageErrors.push(error.message));

const captureRoute = async (path, file, heading) => {
    await page.goto(baseUrl + path, { waitUntil: "networkidle" });
    await page.getByRole("heading", { level: 1, name: heading }).waitFor();
    const pageHeight = await page
        .locator("main")
        .evaluate((main) =>
            Math.ceil(
                main.scrollHeight +
                    main.parentElement.firstElementChild.getBoundingClientRect().height,
            ),
        );
    await page.setViewportSize({ width: 1440, height: Math.max(1000, Math.min(2400, pageHeight)) });
    await page.screenshot({ path: resolve(outputDir, file), fullPage: true });
};

try {
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.keyboard.press("Tab");
    if (
        (await page.evaluate(() => document.activeElement?.getAttribute("href"))) !==
        "#main-content"
    ) {
        throw new Error("The skip link is not the first keyboard focus target.");
    }
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await captureRoute("/", "overview.png", "A system for clear, consistent UI.");
    await captureRoute("/foundations", "foundations.png", "The details that make a system.");
    await captureRoute("/components", "components.png", "Patterns you can put to work.");
    await page.getByRole("button", { name: "Code", exact: true }).first().click();
    await page.getByRole("button", { name: "Copy code" }).click();
    await page.getByRole("status").filter({ hasText: "Code copied to clipboard" }).waitFor();
    await page.getByRole("button", { name: "Preview", exact: true }).first().click();
    await page.getByRole("tab", { name: "Tokens" }).click();
    await page.getByText("Tokens content").waitFor();
    await page.getByRole("button", { name: "Why use progressive disclosure?" }).click();
    if (
        (await page
            .getByRole("button", { name: "Why use progressive disclosure?" })
            .getAttribute("aria-expanded")) !== "false"
    ) {
        throw new Error("The accordion example did not collapse.");
    }
    await captureRoute("/forms", "forms.png", "Inputs that guide, not guess.");
    await page.getByRole("button", { name: "Continue" }).click();
    if (!(await page.locator("#workspace-name").evaluate((field) => !field.checkValidity()))) {
        throw new Error("The empty workspace form did not report invalid input.");
    }
    await captureRoute("/themes", "themes.png", "One system, three ways to see it.");
    await page.getByRole("button", { name: "Use Dark theme" }).click();
    if ((await page.locator("html").getAttribute("data-bs-theme")) !== "dark") {
        throw new Error("Theme selection did not update data-bs-theme.");
    }
    if ((await page.evaluate(() => localStorage.getItem("forma-theme"))) !== "dark") {
        throw new Error("Theme preference was not persisted to localStorage.");
    }
    await page.getByRole("button", { name: "Use High contrast theme" }).click();
    if ((await page.locator("html").getAttribute("data-bs-theme")) !== "contrast") {
        throw new Error("High contrast theme did not activate.");
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => localStorage.setItem("forma-theme", "light"));
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.getByRole("navigation", { name: "Design system sections" }).waitFor();
    await page.screenshot({ path: resolve(outputDir, "mobile-navigation.png"), fullPage: true });
    await page.locator('aside[aria-label="Mobile navigation"] a[href="/foundations"]').click();
    await page
        .getByRole("heading", { level: 1, name: "The details that make a system." })
        .waitFor();
    const mobileMenuClosed =
        (await page.getByRole("navigation", { name: "Design system sections" }).count()) === 0;
    if (!mobileMenuClosed)
        throw new Error("The mobile navigation stayed open after selecting a route.");
    if (pageErrors.length) throw new Error("Browser errors: " + pageErrors.join("; "));
    await page.setViewportSize({ width: 1200, height: 630 });
    await page.evaluate(() => window.localStorage.setItem("forma-theme", "light"));
    await page.goto(baseUrl + "/", { waitUntil: "networkidle" });
    await page.addStyleTag({
        content:
            "#root > .vh-100 > aside, #root > .vh-100 > div > header { display: none !important; } #root > .vh-100 { height: auto !important; min-height: 100vh; overflow: visible !important; } #root > .vh-100 > div, #root main { overflow: visible !important; } #root main { height: auto !important; } #main-content .container-fluid { padding-top: 1.25rem !important; } #main-content .lead { display: none !important; } #main-content section.rounded-4 { padding: 2rem !important; margin-bottom: 1.5rem !important; } #main-content .display-5 { font-size: 2.6rem !important; }",
    });
    await page.screenshot({ path: resolve("public/preview.png") });
    console.log(
        "Captured 6 route screenshots and the social preview; verified keyboard skip link, code copy, component tabs, accordion, form validation, theme persistence, and mobile navigation.",
    );
} finally {
    await browser.close();
}
