// Miami GP 2027 — Season Planner flight cost data, batch 2 of 2.
// Methodology: planner-data-researcher skill, Flights section (locked).
// Google Flights + Kayak, round-trip economy <=1 stop, 2027-04-25 ->
// 2027-05-07 window, combined-dataset density-boundary outlier exclusion.
// Fetched 1 Dec 2026.
//
// Nairobi, Shanghai: GF failed all 4 built-in retries — seeded as
// single-source exceptions (Kayak only), same founder-approved exception
// as batch 1's Cairo/Doha/Dubai/Manila.
//
// Sydney: GF ($1,261-$2,479) and Kayak ($1,018-$1,073) never overlapped at
// all — same non-overlap pattern as the Qatar GP Buenos Aires precedent.
// Founder-approved 1 Dec 2026: use Kayak's own internally-consistent range
// directly, $1,018-$1,073, rather than a combined result that doesn't exist.
//
// Moscow EXCLUDED from this pass — zero data on both sites this run (not
// the usual single-site Kayak gap), no founder decision yet on how to
// handle it. Left unseeded, flagged separately.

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
  ["Milan", 639, 936],
  ["Montreal", 381, 716],
  ["Mumbai", 966, 1486],
  ["Munich", 724, 910],
  ["Nairobi", 990, 1260], // single-source exception (Kayak only, GF failed)
  ["New Delhi", 1003, 1651],
  ["New York City", 351, 589],
  ["Paris", 675, 1396],
  ["Philadelphia", 201, 863],
  ["Rio de Janeiro", 710, 1301],
  ["Rome", 577, 894],
  ["San Francisco", 356, 841],
  ["Sao Paulo", 485, 1108],
  ["Seoul", 1187, 2651],
  ["Shanghai", 1410, 1634], // single-source exception (Kayak only, GF failed)
  ["Singapore", 1293, 1661],
  ["Stockholm", 508, 790],
  ["Sydney", 1018, 1073], // no-overlap exception — Kayak's own range used directly
  ["Tokyo", 1231, 2254],
  ["Toronto", 285, 715],
  ["Vancouver", 477, 930],
  ["Washington D.C.", 260, 412],
  ["Zurich", 686, 1001],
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

console.log(`Inserted ${inserted.length} / ${ROUTES.length} planner_flight_cost rows for Miami GP 2027 batch 2:`);
inserted.forEach((r) => console.log(`  ${r.originMarket}: $${r.costLow}-$${r.costHigh}`));
console.log(`\nMoscow NOT seeded this pass (zero data both sites, no decision yet).`);

await client.end();
