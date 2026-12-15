import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-circuit-side-luxury-stays-mxli1zag";

// Founder caught Practical Info missing hours/cost/website for all 3 hotels
// (only `address` + `bookingMethod` had been set). Filling the gap with real
// per-hotel official sites and a sourced cost range; check-in/out times are
// deliberately given as a general luxury-hotel range rather than a specific
// time, since third-party aggregators disagree on exact times per hotel and
// none could be confirmed on an official source (editionhotels.com redirects
// to a Marriott page that returned 403; shangri-la.com and hilton.com don't
// publish a check-in/out time on their public pages either) — stating an
// unconfirmed specific time risks it being wrong, per CLAUDE.md's no-stating-
// unverified-facts-as-confirmed rule.

const practicalInfo = {
  address: "Corniche Road / Al Hamra District, Jeddah, Saudi Arabia (all three within walking-to-short-drive distance of Jeddah Corniche Circuit)",
  website: "https://www.editionhotels.com/jeddah/, https://www.shangri-la.com/jeddah/shangrila/, https://www.hilton.com/en/hotels/jedwawa-waldorf-astoria-jeddah-qasr-al-sharq/",
  hours: "Standard luxury-hotel check-in/check-out (typically ~2-4pm check-in, ~12pm check-out) — exact times vary by property and aren't published on each hotel's own site; confirm at booking.",
  costRange: "US$400-1,000+ per night during Grand Prix week across the three properties — well above standard non-event rates.",
  bookingMethod: "Book directly via each hotel's official site (linked above) or a major booking platform; confirm race-week rates and cancellation policy given the premium pricing window",
};

const gettingThere = "All three sit on or just off Corniche Road in the Al Hamra District, within walking distance (EDITION, Shangri-La) to a short drive (Waldorf Astoria) of Jeddah Corniche Circuit — see this pack's Getting There experience for airport/taxi logistics into the area.";

const editorialNote =
  "Google Places API ratings (verified 13 Dec 2026, per CLAUDE.md's mandatory Places-API-not-WebSearch rule, all 3 OPERATIONAL): The Jeddah EDITION 4.2/1,570 reviews, Shangri-La Jeddah 4.6/4,305 reviews, Waldorf Astoria Jeddah - Qasr Al Sharq 4.7/1,328 reviews. Official hotel websites confirmed via WebSearch 13 Dec 2026 (editionhotels.com/jeddah, shangri-la.com/jeddah/shangrila, hilton.com/en/hotels/jedwawa-waldorf-astoria-jeddah-qasr-al-sharq). Race-week cost range ($400-1,000+/night) sourced from curlytales.com and destinationksa.com 'best F1 Jeddah hotels' roundups, framed as historical pattern not a guaranteed current rate. Check-in/out times deliberately given as a general range, not a specific time per hotel — third-party aggregators (Google Travel, Trip.com, HRS, Hotels.com) disagree on exact times (check-in ranges 2pm-4pm depending on source) and no official hotel page publishes one; stating a specific unconfirmed time would violate CLAUDE.md's no-unverified-facts-as-confirmed rule. MULTI_VENUE_RATINGS entry present in app/experience/[slug]/page.tsx (slug prefix: saudi-gp-circuit-side-luxury-stays-, venueCount: 3, venueNoun: hotels). Verified 13 Dec 2026.";

try {
  const [result] = await db
    .update(experiences)
    .set({ practicalInfo, gettingThere, editorialNote, lastVerifiedDate: "2026-12-13" })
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
