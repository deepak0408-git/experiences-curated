import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { plannerFlightCost } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

// planner-data-researcher skill, Flights section. Round-trip, economy,
// max 1 stop, search window 14-26 Mar 2027 (event startDate-5/endDate+5)
// for the Saudi Arabian GP 2027 (19-21 Mar), destination Jeddah. Google
// Flights + Kayak, combined density-boundary outlier exclusion. Batch 2 of
// 2 — the remaining 24 origin markets (London + batch 1's 24 already
// seeded). Buenos Aires and Mexico City are single-source (Google Flights
// failed 3x with an identical locator timeout both times; Kayak-only
// result used, density-boundary computed manually on Kayak's raw array).
// Founder-approved 14 Dec 2026.
const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah

const ROWS = [
  { originMarket: "Stockholm", costLow: "632.00", costHigh: "1197.00" },
  { originMarket: "Zurich", costLow: "572.00", costHigh: "1269.00" },
  { originMarket: "Bangalore", costLow: "338.00", costHigh: "1241.00" },
  { originMarket: "Beijing", costLow: "948.00", costHigh: "1425.00" },
  { originMarket: "Doha", costLow: "329.00", costHigh: "628.00" },
  { originMarket: "Dubai", costLow: "243.00", costHigh: "975.00" },
  { originMarket: "Hong Kong", costLow: "750.00", costHigh: "1373.00" },
  { originMarket: "Manila", costLow: "887.00", costHigh: "1293.00" },
  { originMarket: "Melbourne", costLow: "1307.00", costHigh: "1816.00" },
  { originMarket: "Mumbai", costLow: "291.00", costHigh: "1167.00" },
  { originMarket: "New Delhi", costLow: "360.00", costHigh: "1138.00" },
  { originMarket: "Seoul", costLow: "1026.00", costHigh: "1364.00" },
  { originMarket: "Shanghai", costLow: "914.00", costHigh: "1215.00" },
  { originMarket: "Singapore", costLow: "612.00", costHigh: "1193.00" },
  { originMarket: "Sydney", costLow: "1366.00", costHigh: "1796.00" },
  { originMarket: "Tokyo", costLow: "1544.00", costHigh: "2156.00" },
  // Single-source: Google Flights failed 3x (locator timeout), Kayak only.
  { originMarket: "Buenos Aires", costLow: "1825.00", costHigh: "2233.00" },
  // Single-source: Google Flights failed 3x (locator timeout), Kayak only.
  { originMarket: "Mexico City", costLow: "1477.00", costHigh: "1614.00" },
  { originMarket: "Rio de Janeiro", costLow: "1619.00", costHigh: "1740.00" },
  { originMarket: "Sao Paulo", costLow: "1540.00", costHigh: "1820.00" },
  { originMarket: "Cairo", costLow: "251.00", costHigh: "738.00" },
  { originMarket: "Casablanca", costLow: "715.00", costHigh: "1321.00" },
  { originMarket: "Johannesburg", costLow: "692.00", costHigh: "1246.00" },
  { originMarket: "Nairobi", costLow: "554.00", costHigh: "1094.00" },
];

for (const row of ROWS) {
  const [result] = await db
    .insert(plannerFlightCost)
    .values({
      destinationId: DESTINATION_ID,
      originMarket: row.originMarket,
      seasonalBand: "mar",
      editionYear: 2027,
      costLow: row.costLow,
      costHigh: row.costHigh,
      currency: "USD",
    })
    .returning();
  console.log("✓ Seeded:", result.originMarket, "->", result.costLow, "-", result.costHigh, result.currency);
}

await client.end();
