// Captures public pages of the live Internship Hunter AI site (no sign-in, no personal data).
import { chromium } from "@playwright/test";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "dark" });
await page.goto("https://internship-hunter-ai-one.vercel.app", { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(1500);
await page.screenshot({ path: "public/images/work/ih-landing.png" });
console.log(await page.title(), (await page.locator("body").innerText()).slice(0, 600));
await browser.close();
