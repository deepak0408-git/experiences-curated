// Reusable Booking.com hotel-search scraper for planner-data-researcher skill.
// Usage: node scripts/_booking-hotel-research-tool.mjs "<search term>" <checkin> <checkout> <outFile>
// Applies the skill's mandatory filters: ht_id=204 (Hotels only), review_score=70 (>=7.0),
// sort=review_score_and_price. Extracts name, star rating, review score, review count, price/night.

import { chromium } from "playwright";
import fs from "fs";

const [, , searchTerm, checkin, checkout, outFile] = process.argv;

if (!searchTerm || !checkin || !checkout || !outFile) {
  console.error("Usage: node _booking-hotel-research-tool.mjs \"<search term>\" <checkin> <checkout> <outFile>");
  process.exit(1);
}

const url = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(searchTerm)}&checkin=${checkin}&checkout=${checkout}&group_adults=2&no_rooms=1&group_children=0&selected_currency=USD&lang=en-us&order=review_score_and_price&nflt=ht_id%3D204%3Breview_score%3D70`;

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
  viewport: { width: 1366, height: 900 },
  locale: "en-US",
});
const page = await context.newPage();

try {
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(3000);

  // Dismiss cookie/sign-in overlays if present
  try {
    await page.click('[aria-label="Dismiss sign-in info."]', { timeout: 2000 });
  } catch {}
  try {
    await page.click('#onetrust-accept-btn-handler', { timeout: 2000 });
  } catch {}

  await page.waitForSelector('[data-testid="property-card"]', { timeout: 30000 });

  // Scroll to trigger lazy-loading of more results, then click "Load more" if present
  for (let i = 0; i < 10; i++) {
    await page.mouse.wheel(0, 2500);
    await page.waitForTimeout(700);
    try {
      const loadMore = page.locator('button:has-text("Load more results")');
      if (await loadMore.isVisible({ timeout: 500 })) {
        await loadMore.click();
        await page.waitForTimeout(1500);
      }
    } catch {}
  }

  const results = await page.$$eval('[data-testid="property-card"]', (cards) =>
    cards.map((card) => {
      const name = card.querySelector('[data-testid="title"]')?.textContent?.trim() || null;
      const score = card.querySelector('[data-testid="review-score"]')?.textContent?.trim() || null;
      const price = card.querySelector('[data-testid="price-and-discounted-price"]')?.textContent?.trim() || null;
      const address = card.querySelector('[data-testid="address"]')?.textContent?.trim() || null;
      // Star rating: the button wrapping [data-testid="rating-stars"] carries the real
      // aria-label, e.g. "Property rating: 1 out of 5 stars" — parse the two numbers.
      let stars = null;
      const starsDiv = card.querySelector('[data-testid="rating-stars"]');
      const starBtn = starsDiv?.closest("button") || card.querySelector('button[aria-label*="Property rating"]');
      if (starBtn) {
        const aria = starBtn.getAttribute("aria-label") || "";
        const m = aria.match(/(\d+(\.\d+)?)\s*out of\s*(\d+(\.\d+)?)/i);
        if (m) stars = parseFloat(m[1]);
      }
      return { name, score, price, stars, address };
    })
  );

  fs.writeFileSync(outFile, JSON.stringify({ url, count: results.length, results }, null, 2));
  console.log(`Saved ${results.length} properties to ${outFile}`);
} catch (err) {
  fs.writeFileSync(outFile, JSON.stringify({ url, error: String(err) }, null, 2));
  console.error("ERROR:", err.message);
  process.exit(1);
} finally {
  await browser.close();
}
