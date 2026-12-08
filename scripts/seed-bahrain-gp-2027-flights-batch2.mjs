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

// Batch 2 — remaining 25 origin markets, researched 4 Dec 2026 via Google
// Flights + Kayak, combined-dataset density-boundary outlier exclusion.
// Presented to and approved by the founder via artifact
// https://claude.ai/artifact/9Sty81wsWRuuxcJJfSdXsd before seeding.
// Moscow is single-source (Kayak returned 0 results — no bookable Russia
// itineraries since the 2022 airspace closure; Google Flights alone used).
const ROWS = [
  { origin: "Miami", costLow: 1163, costHigh: 1289 },
  { origin: "Milan", costLow: 615, costHigh: 1247 },
  { origin: "Montreal", costLow: 1186, costHigh: 1398 },
  { origin: "Moscow", costLow: 1276, costHigh: 1962, singleSource: true },
  { origin: "Mumbai", costLow: 348, costHigh: 760 },
  { origin: "Munich", costLow: 395, costHigh: 1045 },
  { origin: "Nairobi", costLow: 491, costHigh: 781 },
  { origin: "New Delhi", costLow: 444, costHigh: 997 },
  { origin: "New York City", costLow: 996, costHigh: 1235 },
  { origin: "Paris", costLow: 545, costHigh: 959 },
  { origin: "Philadelphia", costLow: 1090, costHigh: 1168 },
  { origin: "Rio de Janeiro", costLow: 1446, costHigh: 1638 },
  { origin: "Rome", costLow: 414, costHigh: 480 },
  { origin: "San Francisco", costLow: 1366, costHigh: 1449 },
  { origin: "Sao Paulo", costLow: 1368, costHigh: 1797 },
  { origin: "Seoul", costLow: 1424, costHigh: 1754 },
  { origin: "Shanghai", costLow: 921, costHigh: 1024 },
  { origin: "Singapore", costLow: 674, costHigh: 993 },
  { origin: "Stockholm", costLow: 380, costHigh: 481 },
  { origin: "Sydney", costLow: 1391, costHigh: 1536 },
  { origin: "Tokyo", costLow: 1174, costHigh: 1314 },
  { origin: "Toronto", costLow: 1150, costHigh: 1687 },
  { origin: "Vancouver", costLow: 1507, costHigh: 1554 },
  { origin: "Washington D.C.", costLow: 934, costHigh: 1215 },
  { origin: "Zurich", costLow: 479, costHigh: 857 },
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
  console.log(`✓ ${row.origin}: $${row.costLow}-${row.costHigh}${row.singleSource ? " (single-source, Kayak gap)" : ""}`);
}

console.log(`\n✓ Batch 2 complete — ${inserted} rows seeded`);
await client.end();
