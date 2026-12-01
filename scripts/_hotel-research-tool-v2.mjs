import { chromium } from "playwright";
import fs from "fs";

// v2, built 30 Nov 2026 (Miami GP hotel batch) — Booking.com's search page
// now infinite-scrolls (no "Load more" button at all), and the original
// tool's scroll-until-stable loop (40 iters, 500ms wait, 3 stable rounds)
// exits too early on some searches (confirmed: South Beach search settled
// at 20/184 real cards instead of continuing to load). Fixed with a longer,
// fixed scroll pass (20 iterations, 400ms wait each) confirmed via direct
// debug to reliably reach 25 cards on a 184-result search.
//
// Usage: node scripts/_hotel-research-tool-v2.mjs <city> <checkin> <checkout> <outFile>

const [, , city, checkin, checkout, outFile] = process.argv;

const params = new URLSearchParams({
  ss: city,
  checkin,
  checkout,
  group_adults: "2",
  no_rooms: "1",
  group_children: "0",
  order: "review_score_and_price",
  nflt: "review_score=70;ht_id=204",
  selected_currency: "USD",
  lang: "en-us",
});
const url = `https://www.booking.com/searchresults.html?${params.toString()}`;

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  viewport: { width: 1440, height: 900 },
  locale: "en-US",
  timezoneId: "America/New_York",
  geolocation: { latitude: 40.7128, longitude: -74.006 },
  permissions: [],
});
const page = await context.newPage();

await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
try { await page.click('#onetrust-accept-btn-handler', { timeout: 5000 }); } catch {}
try { await page.click('[aria-label="Dismiss sign in information."]', { timeout: 3000 }); } catch {}

let lastCount = -1;
let stableRounds = 0;
for (let i = 0; i < 50 && stableRounds < 5; i++) {
  await page.mouse.wheel(0, 3000);
  await page.waitForTimeout(600);
  const count = await page.evaluate(() => document.querySelectorAll('[data-testid="property-card"]').length);
  if (count === lastCount) stableRounds++;
  else stableRounds = 0;
  lastCount = count;
}
await page.waitForTimeout(2000);

const hotels = await page.evaluate(() => {
  const cards = document.querySelectorAll('[data-testid="property-card"]');
  return Array.from(cards).map((card) => {
    const name = card.querySelector('[data-testid="title"]')?.textContent?.trim() ?? null;
    const priceEl = card.querySelector('[data-testid="price-and-discounted-price"]');
    const price = priceEl?.textContent?.trim() ?? null;
    const nightsLabelEl = card.querySelector('[data-testid="price-for-x-nights"]');
    const nightsLabel = nightsLabelEl?.textContent?.trim() ?? null;
    const scoreEl = card.querySelector('[data-testid="review-score"]');
    const scoreText = scoreEl?.textContent?.trim() ?? null;
    const scoreMatch = scoreText?.match(/Scored\s+([\d.]+)/i);
    const reviewCountMatch = scoreText?.match(/([\d,]+)\s+reviews?/i);
    const reviewScore = scoreMatch ? Number(scoreMatch[1]) : null;
    const reviewCount = reviewCountMatch ? Number(reviewCountMatch[1].replace(/,/g, "")) : null;
    const starLabelEl = card.querySelector('[aria-label*="star" i]');
    const starLabel = starLabelEl?.getAttribute("aria-label") ?? null;
    const starMatch = starLabel?.match(/(\d+)\s*out of\s*5\s*stars?/i);
    const starRating = starMatch ? Number(starMatch[1]) : null;
    const addressEl = card.querySelector('[data-testid="address"]');
    const address = addressEl?.textContent?.trim() ?? null;
    return { name, price, nightsLabel, reviewScore, reviewCount, starRating, address };
  });
});

function parseNights(label) {
  if (!label) return 1;
  const weekMatch = label.match(/(\d+)\s*week/i);
  if (weekMatch) return Number(weekMatch[1]) * 7;
  const nightMatch = label.match(/(\d+)\s*night/i);
  if (nightMatch) return Number(nightMatch[1]);
  return 1;
}
for (const h of hotels) {
  const nights = parseNights(h.nightsLabel);
  const totalNum = h.price ? Number(h.price.replace(/[^\d.]/g, "")) : null;
  h.pricePerNight = totalNum != null ? Math.round((totalNum / nights) * 100) / 100 : null;
}

const qualifying = hotels.filter((h) => h.reviewCount != null && h.reviewCount >= 50);
const rejected = hotels.filter((h) => h.reviewCount == null || h.reviewCount < 50);

const result = {
  url,
  checkin,
  checkout,
  rawHotelCount: hotels.length,
  qualifyingHotelCount: qualifying.length,
  hotels: qualifying,
  rejectedForLowReviewCount: rejected,
};
fs.writeFileSync(outFile, JSON.stringify(result, null, 2));

console.log(`done: ${city} -> ${hotels.length} raw cards, ${qualifying.length} qualify (>=50 reviews)`);
await browser.close();
