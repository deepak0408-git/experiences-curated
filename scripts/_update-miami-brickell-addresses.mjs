import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const address = "Brickell Arch: 1395 Brickell Ave, Miami, FL 33131. EAST, Miami: 788 Brickell Plaza, Miami, FL 33131.";

const [row] = await db
  .select({ id: experiences.id, title: experiences.title })
  .from(experiences)
  .where(eq(experiences.slug, "miami-gp-brickell-stay-mvclzoss"));

if (!row) {
  console.log("Row not found by slug — aborting, no changes made.");
  process.exit(1);
}

console.log("Found:", row.title, "|", row.id);

await db
  .update(experiences)
  .set({ address })
  .where(eq(experiences.id, row.id));

console.log("Updated address with both hotels' exact street addresses.");
await client.end();
process.exit(0);
