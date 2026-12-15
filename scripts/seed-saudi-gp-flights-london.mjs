import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { plannerFlightCost } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

// planner-data-researcher skill, Flights section. Round-trip, economy,
// max 1 stop, search window event startDate-5/endDate+5 (14-26 Mar 2027)
// for the Saudi Arabian GP 2027 (19-21 Mar). Google Flights ($665-1,702,
// n=160) + Kayak ($641-1,020, n=54), combined density-boundary test
// excluded 1 high outlier ($2,715, isolated). Founder-approved 14 Dec 2026.
const [row] = await db
  .insert(plannerFlightCost)
  .values({
    destinationId: "6d2eef97-536a-4b7d-8c6e-5f3ef4147297", // Jeddah
    originMarket: "London",
    seasonalBand: "mar",
    editionYear: 2027,
    costLow: "653.00",
    costHigh: "1361.00",
    currency: "USD",
  })
  .returning();

console.log("✓ Seeded:", row.originMarket, "->", row.costLow, "-", row.costHigh, row.currency);
await client.end();
