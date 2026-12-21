import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const baseUrl = process.env.SCREENSHOT_BASE_URL ?? "http://127.0.0.1:5173";
const outputDir = resolve("docs/screenshots");
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
});
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));

const expandPageForCapture = async () =>
    page.addStyleTag({
        content: `
    html, body, #root { height: auto !important; min-height: 100% !important; overflow: visible !important; }
    .admin-shell { height: auto !important; min-height: 100vh !important; overflow: visible !important; }
    .app-sidebar { position: static !important; height: auto !important; min-height: 100vh !important; }
    .app-main { height: auto !important; min-height: 100vh !important; overflow: visible !important; }
    .app-content { height: auto !important; overflow: visible !important; }
    .app-topbar { position: static !important; }
`,
    });

const capture = async (path, file, heading) => {
    await page.goto(`${baseUrl}${path}`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { level: 1, name: heading }).waitFor();
    await page.waitForTimeout(250);
    await expandPageForCapture();
    await page.screenshot({ path: resolve(outputDir, file), fullPage: true });
};

try {
    await capture("/overview", "overview.png", "Good morning, Ashish.");

    await page.goto(`${baseUrl}/orders`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { level: 1, name: "Orders" }).waitFor();
    await page.locator("#order-status-filter").selectOption("Processing");
    await expandPageForCapture();
    await page.screenshot({ path: resolve(outputDir, "orders.png"), fullPage: true });

    await capture("/inventory", "inventory.png", "Inventory");

    await page.goto(`${baseUrl}/analytics`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { level: 1, name: "Analytics" }).waitFor();
    await page.getByLabel("Analytics reporting period").selectOption("6");
    await expandPageForCapture();
    await page.screenshot({ path: resolve(outputDir, "analytics.png"), fullPage: true });

    await page.goto(`${baseUrl}/inventory`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Add product" }).click();
    await page.getByRole("dialog", { name: "Add product" }).waitFor();
    await expandPageForCapture();
    await page.screenshot({ path: resolve(outputDir, "product-modal.png"), fullPage: true });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${baseUrl}/overview`, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.getByRole("navigation", { name: "Marketplace workspace" }).waitFor();
    await page.screenshot({ path: resolve(outputDir, "mobile-sidebar.png"), fullPage: true });

    if (errors.length) throw new Error(`Browser errors: ${errors.join("; ")}`);
    console.log(
        "Captured overview, filtered orders, inventory, analytics, product modal, and mobile sidebar screenshots.",
    );
} finally {
    await browser.close();
}
