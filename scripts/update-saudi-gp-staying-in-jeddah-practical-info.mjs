import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-staying-in-jeddah-city-base-mxli2w86";

// Same Practical Info gap founder caught on Circuit-Side Luxury Stays
// (missing hours/cost/website) — auditing and fixing the rest of the
// batch's accommodation experiences, 13 Dec 2026.

const practicalInfo = {
  address: "Corniche waterfront, Jeddah, Saudi Arabia",
  website: "https://www.rosewoodhotels.com/en/jeddah, https://www.radissonhotels.com/en-us/hotels/radisson-blu-jeddah-corniche",
  hours: "Radisson Blu Jeddah Corniche: check-in 3:00pm, check-out 12:00pm (confirmed on radissonhotels.com). Rosewood Jeddah does not publish an exact time on its official site — standard luxury-hotel check-in (~2-4pm) is the reasonable expectation; confirm at booking.",
  costRange: "Mid-to-upper tier, below the circuit-side luxury cluster's rates — race-week demand still pushes both above standard non-event pricing.",
  bookingMethod: "Book directly via each hotel's official site (linked above) or a major booking platform; confirm race-week rates given seasonal demand",
};

const editorialNote =
  "Google Places API ratings (verified 13 Dec 2026, per CLAUDE.md's mandatory Places-API-not-WebSearch rule, both OPERATIONAL): Rosewood Jeddah 4.5/11,134 reviews, Radisson Blu Jeddah Corniche 4.6/7,807 reviews. Official hotel websites and Radisson's published check-in/out times confirmed via WebSearch 13 Dec 2026 (rosewoodhotels.com/en/jeddah, radissonhotels.com/en-us/hotels/radisson-blu-jeddah-corniche — the latter states check-in 15:00/check-out 12:00 directly on its own page). Rosewood's check-in/out time is not published on its official site, so a general luxury-hotel range is given instead of a specific unconfirmed time, per CLAUDE.md's no-unverified-facts-as-confirmed rule. MULTI_VENUE_RATINGS entry present in app/experience/[slug]/page.tsx (slug prefix: saudi-gp-staying-in-jeddah-city-base-, venueCount: 2, venueNoun: hotels). Verified 13 Dec 2026.";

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
