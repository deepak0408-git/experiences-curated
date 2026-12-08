import { chromium } from "playwright";
import fs from "fs";

const [, , hotelPath, checkin, checkout, outFile] = process.argv;

const url = `https://www.booking.com/${hotelPath}?checkin=${checkin}&checkout=${checkout}&group_adults=2&no_rooms=1&selected_currency=USD`;

const browser = await chromium.launch({ headless: true, args: ["--disable-http2"] });
const context = await browser.newContext({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  locale: "en-US",
  viewport: { width: 1400, height: 1000 },
});
const page = await context.newPage();

try {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(5000);
  try {
    await page.click('button:has-text("Accept")', { timeout: 3000 });
  } catch {}
  await page.waitForTimeout(2000);

  const info = await page.evaluate(() => {
    const bodyText = document.body.innerText;
    const starMatch = bodyText.match(/(\d) out of 5/) || bodyText.match(/(\d)-star/);
    const scoreEl = document.querySelector('[data-testid="review-score-right-component"], [aria-label*="Scored"]');
    const scoreText = scoreEl?.textContent || scoreEl?.getAttribute("aria-label") || "";
    const priceEls = Array.from(document.querySelectorAll('[data-testid="price-and-discounted-price"], .prco-valign-middle-helper, [class*="priceDisplay"]'));
    const prices = priceEls.map((el) => el.textContent.trim()).filter((t) => /\$|USD/.test(t));
    return { stars: starMatch ? parseInt(starMatch[1], 10) : null, scoreText, prices, bodySnippet: bodyText.slice(0, 1500) };
  });

  fs.writeFileSync(outFile, JSON.stringify({ url, ...info }, null, 2));
  console.log("done, see", outFile);
} catch (e) {
  fs.writeFileSync(outFile, JSON.stringify({ url, error: e.message }, null, 2));
  console.log("error:", e.message);
}

await browser.close();
