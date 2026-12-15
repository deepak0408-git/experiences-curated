import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { sportingEvents } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

// editorialOverview was never set for this event — no seed script wrote it,
// so the pack page's SEO title/description/OpenGraph tags were silently
// falling back to the generic auto-generated string in
// app/event-pack/[slug]/page.tsx's generateMetadata(). Written in the same
// style/length as US GP/Abu Dhabi/Bahrain/Singapore/Las Vegas GP's own
// overviews (1-3 short sentences, a distinctive real fact, under 160 chars).
// Caught during test-event-pack-before-deployment audit, 15 Dec 2026.
const EDITORIAL_OVERVIEW = "The world's fastest street circuit, run under floodlights along Jeddah's Red Sea Corniche. 27 corners taken flat-out, with barely a straight to breathe on.";

const [row] = await db
  .select({ id: sportingEvents.id })
  .from(sportingEvents)
  .where(eq(sportingEvents.slug, "saudi-arabian-grand-prix"));

if (!row) {
  console.error("Event not found");
  process.exit(1);
}

await db.update(sportingEvents).set({ editorialOverview: EDITORIAL_OVERVIEW }).where(eq(sportingEvents.id, row.id));

console.log("✓ Updated editorialOverview:", EDITORIAL_OVERVIEW);
console.log("  Length:", EDITORIAL_OVERVIEW.length, "chars");
await client.end();
