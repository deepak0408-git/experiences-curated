import { chromium } from "playwright";
import fs from "fs";

const [, , slug, outFile] = process.argv;
if (!slug || !outFile) {
  console.error('Usage: node _budgetyourtrip-fetch.mjs "<country-slug>/<city-slug>" <outFile>');
  process.exit(1);
}

const url = `https://www.budgetyourtrip.com/${slug}`;
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
  viewport: { width: 1366, height: 900 },
  locale: "en-US",
});
const page = await context.newPage();

try {
  const resp = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2000);
  const status = resp.status();
  const bodyText = await page.innerText("body").catch(() => "");
  fs.writeFileSync(outFile, JSON.stringify({ url, status, bodyText }, null, 2));
  console.log(`status=${status} saved=${outFile} length=${bodyText.length}`);
} catch (err) {
  fs.writeFileSync(outFile, JSON.stringify({ url, error: String(err) }, null, 2));
  console.error("ERROR:", err.message);
} finally {
  await browser.close();
}
