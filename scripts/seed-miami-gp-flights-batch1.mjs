// Miami GP 2027 — Season Planner flight cost data, batch 1 of 2 (24 origins
// researched, 20 seeded here with real combined data).
// Methodology: planner-data-researcher skill, Flights section (locked).
// Google Flights + Kayak, round-trip economy <=1 stop, 2027-04-25 ->
// 2027-05-07 window (event dates 30 Apr - 2 May +/- 5 days), combined-
// dataset density-boundary outlier exclusion. Fetched 1 Dec 2026, after a
// Google-wide soft rate-limit block (triggered by this session's own
// earlier request volume) cleared.
//
// NOT seeded in this pass — Google Flights failed all 4 built-in retries
// on these 4 specific routes (Kayak-only data exists, but single-source is
// reserved for the known Moscow gap, not a blanket substitute): Cairo,
// Doha, Dubai, Manila. Flagged to the founder; pending a decision on
// retry vs. accepting single-source for just these 4.
//
// Miami is itself one of the 49 origin markets — same-city rule applies,
// seeded as $0/$0 (no flight needed), not researched.

import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { plannerFlightCost } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const MIAMI_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const SEASONAL_BAND = "apr";
const EDITION_YEAR = 2027;

const ROUTES = [
  ["Miami", 0, 0], // same-city rule — no flight needed
  ["Amsterdam", 968, 1439],
  ["Atlanta", 189, 681],
  ["Bangalore", 1230, 1504],
  ["Barcelona", 585, 855],
  ["Beijing", 1369, 1839],
  ["Berlin", 641, 854],
  ["Boston", 396, 539],
  ["Buenos Aires", 661, 1265],
  ["Casablanca", 744, 1016],
  ["Chicago", 177, 648],
  ["Dallas", 299, 713],
  ["Dublin", 554, 855],
  ["Hong Kong", 1250, 1664],
  ["Johannesburg", 1232, 1948],
  ["London", 635, 1254],
  ["Los Angeles", 427, 756],
  ["Madrid", 603, 930],
  ["Manchester", 740, 995],
  ["Melbourne", 1070, 1122],
  ["Mexico City", 362, 847],
];

const inserted = await db
  .insert(plannerFlightCost)
  .values(
    ROUTES.map(([originMarket, costLow, costHigh]) => ({
      destinationId: MIAMI_ID,
      originMarket,
      seasonalBand: SEASONAL_BAND,
      editionYear: EDITION_YEAR,
      costLow: costLow.toFixed(2),
      costHigh: costHigh.toFixed(2),
      currency: "USD",
    }))
  )
  .onConflictDoNothing()
  .returning();

console.log(`Inserted ${inserted.length} / ${ROUTES.length} planner_flight_cost rows for Miami GP 2027 batch 1:`);
inserted.forEach((r) => console.log(`  ${r.originMarket}: $${r.costLow}-$${r.costHigh}`));

await client.end();
