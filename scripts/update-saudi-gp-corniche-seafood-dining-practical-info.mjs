import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";
import { experiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const SLUG = "saudi-gp-corniche-seafood-dining-mxli5fdq";

// Founder audit, 13 Dec 2026: adding website + hours (both missing) for all
// 3 named restaurants. Hours genuinely conflict across sources for all
// three (branch-dependent for Twina, source-dependent for Fish Market and
// Alieia), so given as a range with the conflict flagged rather than a
// fabricated precise time, per CLAUDE.md's no-unverified-facts-as-confirmed rule.

const practicalInfo = {
  address: "Corniche Alhamra (Twina); InterContinental Jeddah, Corniche Road (Fish Market); Mövenpick Jeddah Al Nawras, Ash Shati (Alieia)",
  website: "https://twina.net, https://www.ihg.com/intercontinental/hotels/gb/en/jeddah/jedha/hoteldetail/dining, https://www.alieia.co",
  hours: "Twina: roughly 1pm-1am daily (varies slightly by branch). Fish Market: dinner from ~7pm nightly, Friday lunch 1-4pm (confirm with the hotel — sources disagree on exact close time). Alieia: roughly 2:30-10:30pm, closed Sundays per most sources — call ahead, hours vary across listings.",
  costRange: "Moderate (Twina) to splurge (Fish Market, Alieia)",
  bookingMethod: "Reservations recommended, especially during race week — book via each restaurant/hotel directly",
};

const editorialNote =
  "Google Places API ratings (verified 13 Dec 2026, per CLAUDE.md's mandatory Places-API-not-WebSearch rule): Twina Seafood 4.2/5,950, Fish Market 4.0/806, Alieia 3.7/2,346 (corrected mid-write from an initial Places mismatch — see project memory). Official websites confirmed via WebSearch 13 Dec 2026 (twina.net, ihg.com IC Jeddah dining page, alieia.co). Hours given as ranges, not fixed times, since third-party sources genuinely conflict for all three (Twina varies by branch location; Fish Market's own IHG page disagrees with OpenTable/Tripadvisor on dinner start time; Alieia's hours vary across Google, Visit Saudi, Tripadvisor, and Time Out snapshots) — stating a single fabricated precise time would violate CLAUDE.md's no-unverified-facts-as-confirmed rule. Verified 13 Dec 2026.";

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
