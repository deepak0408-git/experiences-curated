import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { plannerDestinationBands } from "../schema/database.ts";

// rollover-event-into-next-year skill §4 — founder-approved acknowledgment
// that Abu Dhabi's food/local-travel figures are still accepted as current post
// Abu Dhabi GP 2026->2027 rollover, not a claim they were freshly re-researched.
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const ABU_DHABI_DEST_ID = "d4d2ed49-0217-441d-8d1f-38c9b03db2ca";

const [updated] = await db
  .update(plannerDestinationBands)
  .set({ lastUpdated: new Date() })
  .where(eq(plannerDestinationBands.destinationId, ABU_DHABI_DEST_ID))
  .returning();

console.log("✓ lastUpdated bumped:", updated);
await client.end();
