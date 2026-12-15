import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-chef-driven-dining-mxli6otv";

// Founder audit, 13 Dec 2026: adding website + hours (both missing) for all
// 3 named restaurants. Habsburg's official Rosewood page gives clean,
// confirmed meal-period hours; Kuuru and Rasoi's hours vary slightly across
// sources (15-30 min on close time), so given with that caveat rather than
// false precision, per CLAUDE.md's no-unverified-facts-as-confirmed rule.

const practicalInfo = {
  address: "Kuuru and Habsburg: Corniche area; Rasoi by Vineet: Al Andalus district, Jeddah",
  website: "https://jeddah.kuururestaurant.com, https://rasoibyvineetjeddah.com, https://www.rosewoodhotels.com/en/jeddah/dining/habsburg",
  hours: "Kuuru: ~1pm-11:30pm Sun-Wed/Sat, ~1pm-12:30am Thu-Fri (sources vary by ~15-30 min). Rasoi by Vineet: 1pm-12am Mon-Thu, 1pm-1am Fri-Sat, closed Sundays (per its own site). Habsburg: lunch 12pm-4pm, dinner 7pm-12am Sat-Thu, dinner 7:30pm-12am Fri, closed between meal periods (per Rosewood's official page).",
  costRange: "Splurge",
  bookingMethod: "Reservations recommended, especially during race week — book via each restaurant directly",
};

const editorialNote =
  "Google Places API ratings (verified 13 Dec 2026, OPERATIONAL): Kuuru 4.6/2,091 (MENA 50 Best #6), Rasoi by Vineet 4.4/447, Habsburg 4.2/203. Official websites and hours confirmed via WebSearch 13 Dec 2026 (jeddah.kuururestaurant.com, rasoibyvineetjeddah.com, rosewoodhotels.com/en/jeddah/dining/habsburg — the last gives clean, confirmed meal-period hours directly on Rosewood's own page). Kuuru's and Rasoi's hours vary slightly (15-30 min) across third-party listings vs. their own sites, flagged in-copy rather than stated as single fixed times. Verified 13 Dec 2026.";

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
