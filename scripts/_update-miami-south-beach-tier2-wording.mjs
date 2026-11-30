import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences } from "../schema/database.ts";
import { eq } from "drizzle-orm";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const [row] = await db
  .select({ id: experiences.id, title: experiences.title, bodyContent: experiences.bodyContent, practicalInfo: experiences.practicalInfo })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-south-beach-grandstand-mvcloa8v"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

const newBody = row.bodyContent.replace(
  "this grandstand sits in the tier2 pricing band alongside its twin and the Marina Grandstand further round the lap",
  "this grandstand is priced the same as its twin and the Marina Grandstand further round the lap"
);

const newPracticalInfo = {
  ...row.practicalInfo,
  costRange: "US$700 for the 3-day grandstand pass, per official Miami GP ticketing",
};

if (newBody === row.bodyContent) {
  console.log("Body text pattern not found — no change made to bodyContent.");
} else {
  console.log("Body text pattern matched, will update.");
}

await db
  .update(experiences)
  .set({ bodyContent: newBody, practicalInfo: newPracticalInfo })
  .where(eq(experiences.id, row.id));

console.log("Updated bodyContent + practicalInfo.costRange.");
await client.end();
process.exit(0);
