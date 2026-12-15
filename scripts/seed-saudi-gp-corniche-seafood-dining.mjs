import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-corniche-seafood-dining-" + Date.now().toString(36);

const bodyContent = `Jeddah's Corniche carries one of the Gulf's strongest seafood dining scenes, with three very different restaurants worth naming specifically for a race-weekend visit.

**Twina Seafood — Corniche Alhamra** is the casual, local favourite of the three — a genuine neighbourhood seafood spot just off the Corniche with waterfront views, known for serving some of the freshest catch from the Red Sea in a relaxed, unpretentious setting rather than a formal dining room.

**Fish Market at InterContinental Jeddah** sits at the other end of the formality scale — a proper fine-dining room with live cooking stations and a seasonally-driven menu, and genuinely useful for race weekend specifically: its indoor and outdoor seating overlooks both the Red Sea and the Jeddah Corniche Circuit itself, making it one of the few restaurants in the city where you can watch the track from your table.

**Alieia**, at the Mövenpick Jeddah Al Nawras, is a different proposition again — a Greek and Mediterranean seafood restaurant that flies in fresh fish from Greece twice a week (sea bream, sea bass, Dover sole alongside grilled octopus), set directly on the Red Sea with a reputation for standout sunset views. It reads as a hidden Greek island restaurant transplanted to Ash Shati rather than a typical Jeddah seafood house.

Reservations matter at all three during race week — demand across Jeddah's dining scene spikes noticeably with the influx of international visitors.`;

const whyItsSpecial = `These three restaurants cover genuinely distinct registers of the same strength — Red Sea seafood — rather than three interchangeable versions of the same meal. Twina gives you the authentic, local, no-frills version; Fish Market gives you formal dining with a literal view of the circuit; Alieia gives you an entirely different culinary lens on the same coastline, built around imported Greek seafood rather than purely local catch.

For a race-weekend visitor, Fish Market's circuit sightline is the standout detail — a restaurant where the view of the track itself is part of the draw is a genuinely rare thing to be able to recommend, and it turns a dinner booking into part of the race-weekend experience rather than a separate errand.`;

const insiderTips = [
  "Book Fish Market at InterContinental Jeddah specifically for a race-weekend evening if a circuit view with your meal appeals — request outdoor seating when booking, since the circuit sightline depends on which section you're seated in.",
  "Reserve at all three well ahead of race week — demand across Jeddah's dining scene spikes with the international visitor influx, and walk-in availability at well-reviewed spots drops accordingly.",
];

const whatToAvoid = `Don't go to Alieia expecting traditional Saudi or generically 'Red Sea' seafood — it's a specifically Greek and Mediterranean menu, built around imported Greek fish alongside the Red Sea setting, not a local seafood house. Don't assume Twina's casual setting means lower quality — it's genuinely one of the most locally trusted seafood spots on the Corniche, not simply the budget option of the three.`;

const practicalInfo = {
  address: "Corniche Alhamra (Twina); InterContinental Jeddah, Corniche Road (Fish Market); Mövenpick Jeddah Al Nawras, Ash Shati (Alieia)",
  costRange: "Moderate (Twina) to splurge (Fish Market, Alieia)",
  bookingMethod: "Reservations recommended, especially during race week — book via each restaurant/hotel directly",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Corniche Seafood & Fine Dining",
      subtitle: "Twina Seafood, Fish Market (with a literal circuit view), and Alieia's Greek-inflected Red Sea dining",
      slug,
      experienceType: "dining",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Corniche / Ash Shati",
      address: "Jeddah Corniche, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Google Places API ratings (verified 13 Dec 2026, all OPERATIONAL, per CLAUDE.md's mandatory Places-API-not-WebSearch rule): Twina Seafood - Corniche Alhamra 4.2/5,950 reviews, Fish Market restaurant 4.0/806 reviews, Alieia 3.7/2,346 reviews (corrected from an initial lookup that mistakenly resolved to the Al Nawras Resort itself rather than the standalone restaurant — re-queried specifically for 'Alieia Restaurant Jeddah' to get the correct Place ID). Alieia's cuisine corrected via follow-up WebSearch after Google's own 'greek_restaurant' primaryType flagged a mismatch with this batch's initial 'Red Sea seafood' framing — confirmed via Gault&Millau's 2026 review and FACT Magazine as a genuinely Greek/Mediterranean seafood concept (fish imported from Greece twice weekly) at Mövenpick Jeddah Al Nawras, not a generic local seafood house; body copy corrected accordingly before seeding. Fish Market's circuit-view detail sourced from Marriott's own InterContinental Jeddah dining page description, cross-checked against emea.marriott.com's 'top culinary experiences in Jeddah' guide. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["fine-dining", "seaside", "night-race"],
      interestCategories: ["sport", "dining"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "splurge",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
      availability: "perennial",
      curationTier: "editorial",
      lastVerifiedDate: "2026-12-13",
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db.insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID })
    .onConflictDoNothing();

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
