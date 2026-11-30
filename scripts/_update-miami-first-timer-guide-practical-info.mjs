import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const practicalInfo = {
  hours: "Friday (2 practice sessions), Saturday (practice + qualifying), Sunday (race) — 30 Apr – 2 May 2027, exact times TBC closer to the event",
  website: "https://www.formula1.com/en/racing/2027/miami",
};

const [row] = await db
  .select({ id: experiences.id, title: experiences.title })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-first-timer-guide-mvcltt1g"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

await db
  .update(experiences)
  .set({ practicalInfo, gettingThere: null })
  .where(eq(experiences.id, row.id));

console.log("Updated practicalInfo (Cost/Access removed) and gettingThere set to null.");
await client.end();
process.exit(0);
