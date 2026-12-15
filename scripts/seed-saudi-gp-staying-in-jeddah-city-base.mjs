import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-staying-in-jeddah-city-base-" + Date.now().toString(36);

const bodyContent = `Not every Saudi Arabian Grand Prix visitor wants or needs a hotel literally inside walking distance of the circuit — the premium those three properties command during race week is real, and a short ride-hail away along the Corniche opens up two genuinely excellent alternatives at a less extreme price point.

**Rosewood Jeddah** is perched on the 17th floor with panoramic Red Sea views, three gourmet restaurants on site, a rooftop pool, and a full fitness centre — a destination hotel in its own right rather than simply a base for the race. It's a short drive from the circuit along the Corniche, not a walk, but close enough that race-day transfers stay simple.

**Radisson Blu Jeddah Corniche** sits directly along the Red Sea with modern rooms offering sea or city views, its own stylish seaside dining, and a more accessible price point than the circuit-side luxury cluster or Rosewood — a genuinely strong mid-to-upper-tier choice for travelers who want Corniche-front positioning without the top-tier rate.

<a id="ratings"></a>Both carry strong, very large review samples: Rosewood Jeddah rates 4.5 (11,134 reviews) and Radisson Blu Jeddah Corniche rates 4.6 (7,811 reviews) — [see live ratings on Google Maps](https://www.google.com/maps/search/?api=1&query=Rosewood+Jeddah+Radisson+Blu+Jeddah+Corniche).

Both are reachable from the circuit via taxi or ride-hail in well under 15 minutes outside race-day road closures, and both sit close enough to the Corniche to walk a stretch of the waterfront, the Floating Mosque, or the Art Promenade on a non-race day.`;

const whyItsSpecial = `The circuit-side cluster gets all the attention in race-week hotel guides, but it isn't the only way to stay close to the action, and for a lot of travelers it isn't even the better choice. Rosewood and Radisson Blu both deliver a genuine Red Sea waterfront stay with real amenities and strong, high-volume review ratings, at rates that don't carry the full premium of the walk-to-the-gate properties.

This is the base for a traveler who wants proximity without paying circuit-side prices, or who wants a hotel that functions just as well on the two or three days of the trip you're not at the track — Rosewood's dining alone makes it a credible standalone destination, not just a race-weekend crash pad.`;

const insiderTips = [
  "If your schedule includes non-race days in Jeddah, Rosewood's own restaurants and rooftop pool make it worth considering even over a marginally closer circuit-side property — you'll use the hotel itself, not just sleep in it.",
  "Radisson Blu Jeddah Corniche is a strong value pick for travelers prioritizing Corniche-front positioning on a tighter budget than Rosewood or the circuit-side luxury cluster — don't overlook it assuming 'mid-tier' means a worse location.",
];

const whatToAvoid = `Don't book either expecting a walk to the circuit — both require a short taxi or ride-hail, unlike the three circuit-side properties covered separately. Don't underestimate race-day transfer times even over this short distance — road closures around the Corniche can extend a normally sub-15-minute ride meaningfully on race days themselves.`;

const practicalInfo = {
  address: "Corniche waterfront, Jeddah, Saudi Arabia",
  bookingMethod: "Book directly via each hotel's official site or a major booking platform; confirm race-week rates given seasonal demand",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Staying in Jeddah — the City Base Strategy",
      subtitle: "Rosewood Jeddah and Radisson Blu Jeddah Corniche — strong Red Sea stays a short ride from the circuit",
      slug,
      experienceType: "accommodation",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Corniche waterfront",
      address: "Corniche waterfront, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Google Places API ratings (verified 13 Dec 2026, both OPERATIONAL, per CLAUDE.md's mandatory Places-API-not-WebSearch rule): Rosewood Jeddah Hotel 4.5/11,134 reviews, Radisson Blu Hotel Jeddah Corniche 4.6/7,811 reviews. Amenity/location detail sourced from curlytales.com and destinationksa.com F1-hotel roundups (Rosewood's 17th-floor Red Sea views, 3 restaurants, rooftop pool; Radisson Blu's seaside dining, sea/city view rooms), cross-checked against the hotels' own official sites. Needs MULTI_VENUE_RATINGS entry added to app/experience/[slug]/page.tsx after seeding (slug prefix: saudi-gp-staying-in-jeddah-city-base-, venueCount: 2, venueNoun: hotels). Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["night-race"],
      interestCategories: ["sport", "accommodation"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "splurge",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
      availability: "event_only",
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
