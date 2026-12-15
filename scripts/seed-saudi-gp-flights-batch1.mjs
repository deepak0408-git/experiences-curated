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
// Flights + Kayak, combined density-boundary outlier exclusion. Batch 1 of
// 2 (24 of 48 remaining origin markets; London already seeded separately).
// Moscow is single-source (Google Flights only) — Kayak returned 0 results,
// the established recurring pattern for this origin market per the skill.
// Founder-approved 14 Dec 2026.
const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah

const ROWS = [
  { originMarket: "Atlanta", costLow: "1018.00", costHigh: "1219.00" },
  { originMarket: "Boston", costLow: "898.00", costHigh: "1620.00" },
  { originMarket: "Chicago", costLow: "935.00", costHigh: "1453.00" },
  { originMarket: "Dallas", costLow: "923.00", costHigh: "1583.00" },
  { originMarket: "Los Angeles", costLow: "1072.00", costHigh: "1239.00" },
  { originMarket: "Miami", costLow: "1300.00", costHigh: "1703.00" },
  { originMarket: "Montreal", costLow: "1156.00", costHigh: "1538.00" },
  { originMarket: "New York City", costLow: "832.00", costHigh: "1486.00" },
  { originMarket: "Philadelphia", costLow: "1074.00", costHigh: "1205.00" },
  { originMarket: "San Francisco", costLow: "1183.00", costHigh: "1531.00" },
  { originMarket: "Toronto", costLow: "1247.00", costHigh: "1620.00" },
  { originMarket: "Vancouver", costLow: "1440.00", costHigh: "1707.00" },
  { originMarket: "Washington D.C.", costLow: "868.00", costHigh: "1326.00" },
  { originMarket: "Amsterdam", costLow: "563.00", costHigh: "1478.00" },
  { originMarket: "Barcelona", costLow: "562.00", costHigh: "1359.00" },
  { originMarket: "Berlin", costLow: "622.00", costHigh: "1024.00" },
  { originMarket: "Dublin", costLow: "794.00", costHigh: "1616.00" },
  { originMarket: "Madrid", costLow: "706.00", costHigh: "1525.00" },
  { originMarket: "Manchester", costLow: "654.00", costHigh: "1206.00" },
  { originMarket: "Milan", costLow: "487.00", costHigh: "1364.00" },
  // Single-source: Kayak returned 0 results, confirmed recurring pattern.
  { originMarket: "Moscow", costLow: "634.00", costHigh: "1012.00" },
  { originMarket: "Munich", costLow: "633.00", costHigh: "1059.00" },
  { originMarket: "Paris", costLow: "597.00", costHigh: "1183.00" },
  { originMarket: "Rome", costLow: "450.00", costHigh: "1049.00" },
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
