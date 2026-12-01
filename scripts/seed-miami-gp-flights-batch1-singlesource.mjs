// Miami GP 2027 — Season Planner flight cost data, single-source exception.
// Cairo, Doha, Dubai, Manila: Google Flights failed all 4 built-in retries
// on these specific routes (Kayak returned real data throughout). Per the
// planner-data-researcher skill, single-source is normally reserved for
// the known Moscow gap, not a general substitute — founder explicitly
// approved treating these 4 as a one-time exception, 1 Dec 2026, rather
// than re-running them. Kayak's own observed low/high used directly (no
// combined-dataset test possible with only one site's data).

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
  ["Cairo", 821, 851],
  ["Doha", 1023, 1611],
  ["Dubai", 862, 1182],
  ["Manila", 1021, 1224],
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

console.log(`Inserted ${inserted.length} / ${ROUTES.length} single-source planner_flight_cost rows for Miami GP 2027:`);
inserted.forEach((r) => console.log(`  ${r.originMarket}: $${r.costLow}-$${r.costHigh} (Kayak-only)`));

await client.end();
