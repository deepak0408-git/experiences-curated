import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-budget-stay-ibis-malik-road-mxli3zgc";

// Same Practical Info audit as the other accommodation experiences in this
// batch — this one already had costRange, just missing website/hours.

const practicalInfo = {
  address: "Malik Road, Jeddah, Saudi Arabia",
  website: "https://all.accor.com/hotel/8378/index.en.shtml",
  hours: "Check-in 2:00pm, check-out 12:00pm (confirmed on all.accor.com).",
  costRange: "Budget tier — significantly below circuit-side or Corniche-front rates, though race-week demand still pushes prices above normal baseline",
  bookingMethod: "Book directly via ibis/Accor's official site or a major booking platform",
  gettingThere: "~1 mile from Jeddah Corniche; taxi or ride-hail required to reach the circuit",
};

const editorialNote =
  "Google Places API rating (verified 13 Dec 2026, OPERATIONAL): ibis Jeddah Malik Road 4.4/5,519 reviews. Official site and published check-in/out times (14:00/12:00) confirmed via WebSearch 13 Dec 2026 on all.accor.com's own hotel page. Cost range framed as relative tier, not a fixed rate, since Accor rates fluctuate independent of this pack's own research cycle. Verified 13 Dec 2026.";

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
