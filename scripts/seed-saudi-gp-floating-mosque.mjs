import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-floating-mosque-" + Date.now().toString(36);

const bodyContent = `Masjid Al-Rahma, built in 1985 on the edge of Jeddah's Corniche, sits far enough out over the water that at high tide it genuinely appears to float — the effect that's earned it the "Floating Mosque" name far more widely used than its formal one. It's one of the most-photographed landmarks on the entire Corniche waterfront, rated 4.6 across nearly 7,500 Google reviews.

It's a working mosque, not a museum piece — open 24 hours and observing all five daily prayers, with access via the Corniche promenade or near the Jeddah Yacht Club. The surrounding area is genuinely popular with Jeddah families, who treat the waterfront around it as a picnic and evening-stroll spot rather than purely a tourist stop, and King Fahd's Fountain and the Red Sea Mall both sit within easy reach nearby.

For non-Muslim visitors, it's generally fine to view and photograph the mosque from outside and from the surrounding Corniche — but because it's an active place of worship, visiting during one of the five daily prayer times means stepping back and giving space rather than treating it as open sightseeing at that moment. Modest dress is expected for anyone approaching closely, consistent with the general Jeddah dress-code norms covered in this pack's First-Timer's Guide.`;

const whyItsSpecial = `A handful of buildings anywhere genuinely earn a nickname purely from how they look, and the Floating Mosque is one of them — a functioning, actively-used place of worship that happens to double as one of the most striking pieces of architecture on the entire Corniche. That combination, rather than either quality alone, is what makes it worth the stop.

Its location directly on the race-weekend Corniche corridor is the practical bonus: this isn't a detour requiring a special trip, it's a landmark you can genuinely fold into an evening walk along the same stretch of waterfront as the Fan Village and Art Promenade, at golden hour or after dark when the building's lighting and the tide both do the most work.`;

const insiderTips = [
  "Visit at sunset or just after for the best combination of light, tide, and crowd levels — the water is more likely to be up (for the 'floating' effect to actually read) and the photography light is at its best.",
  "Fold this into the same Corniche walk as the Fan Village or Art Promenade rather than treating it as a separate outing — it sits directly along the same waterfront corridor.",
];

const whatToAvoid = `Don't approach for close viewing during one of the five daily prayer times expecting normal sightseeing access — step back and give the mosque's active worshippers space during those windows. Don't show up expecting the floating effect regardless of tide — it's genuinely tide-dependent, so if the visual is the main draw, check tide timing rather than assuming it'll look the same at any hour.`;

const practicalInfo = {
  address: "Masjid Al-Rahma, Jeddah Corniche, Ash Shati, Jeddah, Saudi Arabia",
  hours: "Open 24 hours; observes 5 daily prayers — avoid close approach during prayer times as a visitor",
  costRange: "Free",
  gettingThere: "Accessible via the Jeddah Corniche promenade or near the Jeddah Yacht Club; walkable from several Corniche-front hotels",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Masjid Al-Rahma — the Floating Mosque",
      subtitle: "A working mosque on the Corniche that appears to float at high tide",
      slug,
      experienceType: "cultural_site",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Ash Shati (Corniche)",
      address: "Masjid Al-Rahma, Jeddah Corniche, Ash Shati, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere: "Accessible via the Jeddah Corniche promenade or near the Jeddah Yacht Club.",
      googleMapsRating: "4.6",
      googleMapsReviewCount: 7490,
      googleMapsUrl: "https://maps.google.com/?cid=17810316828842561324",
      editorialNote:
        "Google Places API rating (verified 13 Dec 2026, OPERATIONAL, per CLAUDE.md's mandatory Places-API-not-WebSearch rule): Al Rahmah Mosque 4.6/7,490 reviews. Background (built 1985, tidal floating effect) sourced from Atlas Obscura, The National, and Arab News coverage, cross-checked across 3 independent sources. Prayer-time/dress-code etiquette framing written deliberately respectful of the site's status as an active mosque, not a tourist attraction first — consistent with this pack's First-Timer's Guide dress-code section. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["cultural", "photogenic", "family-friendly"],
      interestCategories: ["culture"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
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
