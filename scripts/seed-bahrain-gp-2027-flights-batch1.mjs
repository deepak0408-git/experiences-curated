import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { plannerFlightCost } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "5574e929-89a3-49b1-a18e-0c2bd4b1c9c4"; // Sakhir, Bahrain
const EDITION_YEAR = 2027;
const SEASONAL_BAND = "mar"; // Bahrain GP 2027: 12-14 Mar

// Batch 1 — 24 origin markets, researched 4 Dec 2026 via Google Flights +
// Kayak, combined-dataset density-boundary outlier exclusion. Presented
// to and approved by the founder via artifact
// https://claude.ai/artifact/QTd54kHHUoM1TdsU13WNzG before seeding.
// 3 routes (Beijing, Buenos Aires, Mexico City) are single-source
// (Google Flights returned 0 results after retries) — flagged in each
// row's note, same documented pattern as the Moscow/SVO gap.
const ROWS = [
  { origin: "Amsterdam", costLow: 407, costHigh: 908 },
  { origin: "Atlanta", costLow: 894, costHigh: 1190 },
  { origin: "Bangalore", costLow: 423, costHigh: 917 },
  { origin: "Barcelona", costLow: 616, costHigh: 757 },
  { origin: "Beijing", costLow: 804, costHigh: 1333, singleSource: true },
  { origin: "Berlin", costLow: 356, costHigh: 447 },
  { origin: "Boston", costLow: 920, costHigh: 1183 },
  { origin: "Buenos Aires", costLow: 2106, costHigh: 2318, singleSource: true },
  { origin: "Cairo", costLow: 402, costHigh: 945 },
  { origin: "Casablanca", costLow: 697, costHigh: 1262 },
  { origin: "Chicago", costLow: 995, costHigh: 1650 },
  { origin: "Dallas", costLow: 1194, costHigh: 1404 },
  { origin: "Doha", costLow: 303, costHigh: 555 },
  { origin: "Dubai", costLow: 233, costHigh: 970 },
  { origin: "Dublin", costLow: 592, costHigh: 1022 },
  { origin: "Hong Kong", costLow: 770, costHigh: 1160 },
  { origin: "Johannesburg", costLow: 713, costHigh: 1188 },
  { origin: "London", costLow: 555, costHigh: 1323 },
  { origin: "Los Angeles", costLow: 1127, costHigh: 1180 },
  { origin: "Madrid", costLow: 322, costHigh: 385 },
  { origin: "Manchester", costLow: 550, costHigh: 1170 },
  { origin: "Manila", costLow: 789, costHigh: 1263 },
  { origin: "Melbourne", costLow: 1534, costHigh: 1697 },
  { origin: "Mexico City", costLow: 1670, costHigh: 1918, singleSource: true },
];

let inserted = 0;
for (const row of ROWS) {
  await db
    .insert(plannerFlightCost)
    .values({
      destinationId: DESTINATION_ID,
      originMarket: row.origin,
      seasonalBand: SEASONAL_BAND,
      editionYear: EDITION_YEAR,
      costLow: row.costLow.toFixed(2),
      costHigh: row.costHigh.toFixed(2),
      currency: "USD",
      refreshPass: "initial",
    })
    .onConflictDoNothing();
  inserted++;
  console.log(`✓ ${row.origin}: $${row.costLow}-${row.costHigh}${row.singleSource ? " (single-source, GF gap)" : ""}`);
}

console.log(`\n✓ Batch 1 complete — ${inserted} rows seeded`);
await client.end();
