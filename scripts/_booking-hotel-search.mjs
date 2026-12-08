import { chromium } from "playwright";
import fs from "fs";

// Usage: node scripts/_booking-hotel-search.mjs "<city, country>" <checkin> <checkout> <outFile> [targetCount]
const [, , query, checkin, checkout, outFile, targetCountArg] = process.argv;
const targetCount = targetCountArg ? parseInt(targetCountArg, 10) : 18;

const url = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(query)}&checkin=${checkin}&checkout=${checkout}&group_adults=2&no_rooms=1&nflt=review_score%3D70%3Bht_id%3D204&order=review_score_and_price&selected_currency=USD`;

async function attempt() {
  const browser = await chromium.launch({ headless: true, args: ["--disable-http2"] });
  const context = await browser.newContext({
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    locale: "en-US",
    viewport: { width: 1400, height: 1000 },
  });
  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(4000);
    try {
      await page.click('button:has-text("Accept")', { timeout: 3000 });
    } catch {}
    await page.waitForSelector('[data-testid="property-card"]', { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(2000);

    // Click "Load more results" repeatedly — Booking's search results page
    // uses an explicit button for this, not pure infinite scroll. This
    // click (and the page load generally) is intermittently flaky — same
    // class of issue the planner-data-researcher skill documents for
    // Google Flights/Kayak — so the outer retry loop (below) re-attempts
    // the whole fetch when the result count comes up short, rather than
    // trying to make a single attempt bulletproof.
    for (let i = 0; i < 4; i++) {
      try {
        await page.getByRole("button", { name: /load more results/i }).click({ timeout: 4000 });
        await page.waitForTimeout(2500);
      } catch {
        break;
      }
    }

    const results = await page.evaluate(() => {
      const cards = document.querySelectorAll('[data-testid="property-card"]');
      return Array.from(cards).map((card) => {
        const name = card.querySelector('[data-testid="title"]')?.textContent?.trim() ?? null;
        const priceText = card.querySelector('[data-testid="price-and-discounted-price"]')?.textContent?.trim() ?? null;
        const priceMatch = priceText?.match(/[\d,]+/);
        const totalPrice = priceMatch ? parseInt(priceMatch[0].replace(/,/g, ""), 10) : null;
        const reviewAriaLabel = card.querySelector('[data-testid="review-score-link"]')?.getAttribute("aria-label") ?? "";
        const scoreMatch = reviewAriaLabel.match(/Scored (\d+(?:\.\d+)?)/);
        const reviewCountMatch = reviewAriaLabel.match(/([\d,]+) (?:external )?reviews?/);
        const starLabel = Array.from(card.querySelectorAll("[aria-label]")).find((el) =>
          /property rating: \d out of 5 stars/i.test(el.getAttribute("aria-label") || "")
        )?.getAttribute("aria-label");
        const starMatch = starLabel?.match(/(\d) out of 5/);
        return {
          name,
          totalPriceUsd: totalPrice,
          reviewScore: scoreMatch ? parseFloat(scoreMatch[1]) : null,
          reviewCount: reviewCountMatch ? parseInt(reviewCountMatch[1].replace(/,/g, ""), 10) : null,
          stars: starMatch ? parseInt(starMatch[1], 10) : null,
        };
      });
    });

    await browser.close();
    return results;
  } catch (e) {
    await browser.close();
    throw e;
  }
}

// ≥50 real reviews (skill rule, applied client-side — review_score=70 in
// the URL only filters by minimum SCORE, not review count). Drop any
// result with no star rating at all — these are consistently individual
// apartment/room listings slipping through the ht_id=204 "Hotels only"
// filter, not genuine hotel properties.
function filterResults(results) {
  const seen = new Set();
  return results.filter((r) => {
    if (!r.name || seen.has(r.name)) return false;
    seen.add(r.name);
    return (r.reviewCount ?? 0) >= 50 && r.stars !== null;
  });
}

let best = [];
for (let attemptNum = 1; attemptNum <= 3; attemptNum++) {
  try {
    const raw = await attempt();
    const filtered = filterResults(raw);
    if (filtered.length > best.length) best = filtered;
    if (filtered.length >= targetCount) break;
    if (attemptNum < 3) await new Promise((r) => setTimeout(r, 5000 * attemptNum));
  } catch (e) {
    console.log(`attempt ${attemptNum} error: ${e.message}`);
  }
}

fs.writeFileSync(outFile, JSON.stringify({ query, url, filteredCount: best.length, results: best }, null, 2));
console.log(`done: ${query} -> ${best.length} filtered hotels`);
