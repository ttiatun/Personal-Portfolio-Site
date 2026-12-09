// Renders the Resume window to client/public/Tiatun-Resume.pdf.
// Usage (first time only: npx playwright install chromium; or set CHROMIUM_PATH):
//   npm run build && npx vite preview --port 4173 &  then  npm run resume:pdf [baseUrl]
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:4173";
const out = fileURLToPath(new URL("../client/public/Tiatun-Resume.pdf", import.meta.url));

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
await page.addInitScript(() => sessionStorage.setItem("os-booted", "1"));
await page.goto(base, { waitUntil: "networkidle" });
await page.locator("nav[aria-label=Taskbar]").getByRole("button", { name: "Resume", exact: true }).click();
await page.waitForSelector(".resume-print img");
await page.waitForTimeout(1200); // let the window open animation finish
await page.emulateMedia({ media: "print" });
await page.pdf({ path: out, format: "Letter", printBackground: true });
await browser.close();
console.log("wrote", out);
