import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-red-sea-diving-mxli8psc";

// Founder audit, 13 Dec 2026: adding website for the named operator, West
// Coast Diver. Its own domain (westcoastdiversa.com) could not be confirmed
// live via WebSearch, so using its stable PADI dive-center profile page
// instead of an unconfirmed operator domain. `hours` genuinely doesn't apply
// here — dive trip timing is booking-dependent, not a fixed daily schedule,
// so left out rather than forcing a fabricated value.

const practicalInfo = {
  address: "Multiple departure points including Jeddah city dive shops and Obhur Marina, north of Jeddah",
  website: "https://www.padi.com/dive-center/saudi-arabia/west-coast-diver/",
  costRange: "Moderate to splurge, depending on half-day vs full-day and diving vs snorkeling",
  bookingMethod: "Book directly with the dive operator or via established booking platforms (PADI's own travel site lists several Jeddah operators)",
};

const editorialNote =
  "Google Places API rating (verified 13 Dec 2026, OPERATIONAL): West Coast Diver 4.7/145. Operator's own domain (westcoastdiversa.com) could not be confirmed live via WebSearch 13 Dec 2026 — using its PADI dive-center profile page as a stable official-channel link instead. `hours` deliberately left unset: dive trip timing is scheduled per booking, not a fixed daily operating window, so a fabricated 'open X-Y' value would misrepresent how this actually works. Verified 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ practicalInfo, editorialNote, lastVerifiedDate: "2026-12-13" })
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
