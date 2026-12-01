import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { plannerHotelTierCost } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6"; // Miami
const SEASONAL_BAND = "apr";
const EDITION_YEAR = 2027;

// Miami GP 2027 hotel tiers. destinations.next_closest_hotel_destination_id
// is NULL for Miami (self-contained destination), but the pack's own real
// editorial content (HotelsSpoke.tsx) says proximity to the circuit (Miami
// Gardens) isn't the real decision here — every genuine fan base is a real
// drive away, and the pack names THREE real neighborhoods: South Beach,
// Brickell/Downtown, Key Biscayne. Founder confirmed (30 Nov 2026): sample
// South Beach and Brickell 50/50, same manual-split pattern as Milan/Monza
// (no formal destinations row needed for a sub-area with no standalone page).
//
// Booking.com, checkin 2027-04-28 / checkout 2027-05-05 (7 nights),
// order=review_score_and_price, nflt=review_score=70;ht_id=204, >=50 real
// reviews filter applied client-side (scripts/_hotel-research-tool-v2.mjs).
// South Beach: 25 qualifying hotels (full real sample). Brickell: 14
// qualifying hotels — the real ceiling for that filter in that market, not
// an under-scrape (confirmed via direct inspection: Brickell search page
// itself reports only 27 total properties before the review-count filter).
//
// Two hotels force-included per skill §2 step 5 (already named in the
// pack's own published Where-to-Stay copy, regardless of generic-search
// rank): Loews Miami Beach Hotel ($829/night, 4★, 2523 reviews) and The
// Betsy Hotel, South Beach ($976.14/night, 5★, 1310 reviews).
//
// REAL FINDING, flagged separately to the founder, 30 Nov 2026: the third
// hotel the pack's copy names for Brickell — Mandarin Oriental, Miami —
// permanently closed 31 May 2025 and is being demolished for a 2030
// rebuild (Swire Properties redevelopment). It will not exist for this
// event. NOT force-included here; the pack's Brickell copy needs its own
// fix, separate from this planner-data pass.
//
// Star rating failed the skill's clean-bucketing assumption — 3★ and 4★
// properties span almost the entire price range with no sharp density
// gap (same "smooth climb" pattern as the Doha/Qatar GP precedent, 13 Sep
// 2026) — so tiers are split by real price-rank at the closest available
// local density gaps, founder-approved 30 Nov 2026:
// - budget/moderate: 5.4% gap, $162.86 (Landon Bay Harbor) -> $171.71 (Dorchester)
// - moderate/splurge: 7.5% gap, $281.29 (citizenM Brickell) -> $302.43 (Riu Plaza)
// - splurge/luxury: real 5★ star-rating boundary, $417.00 -> $483.71
//
// Price-driven reclassification exception (same precedent as NYC's
// Riverside Tower/Bayard, 21 Jul 2026): Loews Miami Beach Hotel is
// officially 4★ but priced at $829/night — far above every other 4★
// ($142.86-$417.00) and above 2 of the 3 real 5★ Brickell hotels. Moved
// into luxury by real price, founder-approved 30 Nov 2026, not left
// stranded in splurge by its star label alone.
const rows = [
  { tier: "budget", costLow: "104.86", costHigh: "162.86" },
  { tier: "moderate", costLow: "171.71", costHigh: "281.29" },
  { tier: "splurge", costLow: "302.43", costHigh: "417.00" },
  { tier: "luxury", costLow: "483.71", costHigh: "976.14" },
];

const inserted = await db
  .insert(plannerHotelTierCost)
  .values(rows.map((r) => ({
    destinationId: DESTINATION_ID,
    tier: r.tier,
    seasonalBand: SEASONAL_BAND,
    editionYear: EDITION_YEAR,
    costLow: r.costLow,
    costHigh: r.costHigh,
    currency: "USD",
    refreshPass: "initial",
  })))
  .onConflictDoNothing()
  .returning();

console.log(`Inserted ${inserted.length} planner_hotel_tier_cost rows for Miami GP 2027:`);
inserted.forEach((r) => console.log(`  ${r.tier}: $${r.costLow}-$${r.costHigh}`));

await client.end();
