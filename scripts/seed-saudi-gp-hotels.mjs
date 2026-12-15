import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { plannerHotelTierCost } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

// planner-data-researcher skill, Hotels section. Jeddah has no
// nextClosestHotelDestinationId zone-link (it's its own fan booking base) —
// per the Milan/Monza manual-split precedent, ran 2 direct Booking.com
// searches ("Jeddah Corniche" and "Jeddah") instead, combined into one pool,
// roughly 50/50 per founder instruction (not the default 70/30, which only
// applies when a real zone-link destination exists). ht_id=204 + review_score=70
// filters, order=review_score_and_price sort, 7-night window 17-24 Mar 2027
// (eventStartDate-2/+5). 40 qualifying hotels (>=50 reviews) after dedup.
//
// Bucketed by REAL PRICE RANK, not Booking's own star field — Booking's
// self-reported star rating is confirmed broken for this market (verified
// live: InterContinental Jeddah by IHG at $1,676/night-total shows as
// "1 out of 5 stars" on Booking's own page; Le Beaurivage at $544 likewise).
// Same precedent as the Wimbledon wholesale tier-overlap exception, applied
// market-wide since the star field isn't usable at all here. Founder-
// approved 15 Dec 2026, after reviewing the splurge-tier hotel list directly
// and confirming the splurge/luxury gap ($697->$1,676, no hotel in between)
// is real, not a bucketing artifact — no tier price changes made, only
// rounding to whole dollars per night.
const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const SEASONAL_BAND = "mar";
const EDITION_YEAR = 2027;

// Representative hotel per tier (for later use naming a real hotel in the
// Cost Spoke copy) — not a DB field, kept here as a code comment only:
// budget: idles Serviced Apartments ($54/night, score 8.9, 2303 reviews, city)
// moderate: Ewaa Express Hotel - Al Hamra ($60/night, score 8.5, 1391 reviews, corniche)
// splurge: Swissotel Jeddah Al Hamra ($93/night, score 8.3, 967 reviews, corniche)
// luxury: InterContinental Jeddah by IHG ($239/night, score 8.0, 1945 reviews, corniche)

const ROWS = [
  { tier: "budget", costLow: "27.00", costHigh: "58.00" },
  { tier: "moderate", costLow: "59.00", costHigh: "68.00" },
  { tier: "splurge", costLow: "72.00", costHigh: "100.00" },
  { tier: "luxury", costLow: "239.00", costHigh: "970.00" },
];

for (const row of ROWS) {
  const [result] = await db
    .insert(plannerHotelTierCost)
    .values({
      destinationId: DESTINATION_ID,
      tier: row.tier,
      seasonalBand: SEASONAL_BAND,
      editionYear: EDITION_YEAR,
      costLow: row.costLow,
      costHigh: row.costHigh,
      currency: "USD",
      refreshPass: "initial",
    })
    .returning();
  console.log("✓ Seeded:", result.tier, "->", result.costLow, "-", result.costHigh, result.currency, "/night");
}

await client.end();
