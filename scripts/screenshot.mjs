/**
 * Takes screenshots of all key pages of the tea shop.
 * Usage: node scripts/screenshot.mjs [baseUrl]
 * Default baseUrl: http://localhost:3000
 */
import puppeteer from "puppeteer";
import { mkdir } from "fs/promises";
import { existsSync } from "fs";

const BASE_URL = process.argv[2] || "http://localhost:3000";

const PAGES = [
  { name: "home", path: "/" },
  { name: "products", path: "/products" },
  { name: "product-detail", path: "/products/gyokuro-supreme" },
  { name: "collection-green", path: "/collections/green" },
  { name: "collection-oolong", path: "/collections/oolong" },
  { name: "cart", path: "/cart" },
  { name: "checkout", path: "/checkout" },
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

async function run() {
  const outDir = "./screenshots";
  if (!existsSync(outDir)) await mkdir(outDir, { recursive: true });

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  for (const viewport of VIEWPORTS) {
    const page = await browser.newPage();
    await page.setViewport({ width: viewport.width, height: viewport.height });

    for (const { name, path } of PAGES) {
      const url = `${BASE_URL}${path}`;
      console.log(`📸  ${viewport.name} · ${name}  →  ${url}`);
      try {
        await page.goto(url, { waitUntil: "networkidle2", timeout: 15000 });
        // Small settle time for CSS transitions
        await new Promise((r) => setTimeout(r, 400));
        const file = `${outDir}/${viewport.name}-${name}.png`;
        await page.screenshot({ path: file, fullPage: true });
        console.log(`    ✓ saved: ${file}`);
      } catch (err) {
        console.warn(`    ✗ failed: ${err.message}`);
      }
    }

    await page.close();
  }

  await browser.close();
  console.log("\nDone. Screenshots saved to ./screenshots/");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
