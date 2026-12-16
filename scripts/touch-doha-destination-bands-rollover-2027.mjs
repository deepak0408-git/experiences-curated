import { config } from "dotenv";
config({ path: ".env.local" });
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import { plannerDestinationBands } from "../schema/database.ts";

// rollover-event-into-next-year skill §4 — founder-approved acknowledgment
// that Doha's food/local-travel figures are still accepted as current post
// Qatar GP 2026->2027 rollover, not a claim they were freshly re-researched.
const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DOHA_DEST_ID = "4e53af71-7526-4d55-bf81-5d57d6f22136";

const [updated] = await db
  .update(plannerDestinationBands)
  .set({ lastUpdated: new Date() })
  .where(eq(plannerDestinationBands.destinationId, DOHA_DEST_ID))
  .returning();

console.log("✓ lastUpdated bumped:", updated);
await client.end();
