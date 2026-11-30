import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences } from "../schema/database.ts";
import { eq } from "drizzle-orm";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const [row] = await db
  .select({
    id: experiences.id,
    title: experiences.title,
    bodyContent: experiences.bodyContent,
    whatToAvoid: experiences.whatToAvoid,
    practicalInfo: experiences.practicalInfo,
  })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-grandstand-pass-mvclp4n6"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

const newBody = row.bodyContent.replace(
  "Priced in the same tier as the Beach and Marina Grandstands,",
  "Priced the same as the Beach and Marina Grandstands,"
);
const newWhatToAvoid = row.whatToAvoid.replace(
  "it sits in the same tier2 price band as the fixed Marina and Beach grandstands",
  "it's priced the same as the fixed Marina and Beach grandstands"
);
const newPracticalInfo = {
  ...row.practicalInfo,
  costRange: "US$845 for the 3-day rotating pass, per official Miami GP ticketing",
};

console.log("bodyContent changed:", newBody !== row.bodyContent);
console.log("whatToAvoid changed:", newWhatToAvoid !== row.whatToAvoid);

await db
  .update(experiences)
  .set({ bodyContent: newBody, whatToAvoid: newWhatToAvoid, practicalInfo: newPracticalInfo })
  .where(eq(experiences.id, row.id));

console.log("Updated bodyContent + whatToAvoid + practicalInfo.costRange.");
await client.end();
process.exit(0);
