import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-corniche-seafood-dining-mxli5fdq";

// Founder found Alieia's own dress code policy directly on alieia.co, 13 Dec
// 2026: "smart casual... avoid flip flops, tank tops, shorts, & sports
// attire." Adding as a 3rd whatToAvoid item — primary-source, not previously
// covered anywhere in this experience's content.

const whatToAvoid = `Don't go to Alieia expecting traditional Saudi or generically 'Red Sea' seafood — it's a specifically Greek and Mediterranean menu, built around imported Greek fish alongside the Red Sea setting, not a local seafood house. Don't show up to Alieia in flip flops, tank tops, shorts, or sports attire — the restaurant's own site states a smart-casual dress code and asks guests to avoid all four specifically, a stricter line than Twina's relaxed, come-as-you-are setting. Don't assume Twina's casual setting means lower quality — it's genuinely one of the most locally trusted seafood spots on the Corniche, not simply the budget option of the three.`;

const editorialNote =
  "Dress code detail added 13 Dec 2026, sourced directly from Alieia's own official site (alieia.co) per founder's own finding — a primary source, stronger than the third-party aggregator sourcing used for most of this experience's other detail. Verified 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ whatToAvoid, editorialNote, lastVerifiedDate: "2026-12-13" })
    .where(eq(experiences.slug, SLUG))
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  if (!result) {
    console.error("No experience found with slug:", SLUG);
  } else {
    console.log("\n✓ Updated:", result.title, "|", result.slug, "| status:", result.status);
  }
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
