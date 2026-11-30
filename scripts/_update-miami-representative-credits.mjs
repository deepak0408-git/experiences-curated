import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { and, eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const MIAMI_EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const TITLES = [
  "Campus Pass — Miami's General Admission",
  "Miami's Premium Hospitality Tier",
];

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

for (const title of TITLES) {
  const rows = await db.update(experiences)
    .set({ heroImageCredit: "Representative Image" })
    .where(and(eq(experiences.title, title), eq(experiences.sportingEventId, MIAMI_EVENT_ID)))
    .returning({ id: experiences.id, slug: experiences.slug });

  if (rows.length === 0) {
    console.error(`No experience found with title "${title}" for Miami GP event`);
  } else {
    console.log("Updated credit for", rows[0].slug);
  }
}

await client.end();
