import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const [row] = await db
  .select({ id: experiences.id, title: experiences.title, practicalInfo: experiences.practicalInfo })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-everglades-mvcm9ru1"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

const practicalInfo = {
  ...row.practicalInfo,
  website: "https://www.nps.gov/ever, https://www.recreation.gov/gateways/2677",
};

await db
  .update(experiences)
  .set({ practicalInfo })
  .where(eq(experiences.id, row.id));

console.log("Updated practicalInfo.website to include Recreation.gov link.");
await client.end();
process.exit(0);
