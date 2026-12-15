import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-sculpture-museum-art-promenade-" + Date.now().toString(36);

const bodyContent = `Jeddah's Corniche holds one of the more genuinely surprising cultural assets in Saudi Arabia: an open-air collection of international modern sculpture, stretching roughly seven kilometres along the waterfront, free to access at any hour.

The collection traces back to the 1970s and 80s, when the city's mayor at the time commissioned public artworks across Jeddah as part of a deliberate beautification push — at its peak, an estimated 400-plus sculptures across the city. Decades of salt air and wind took a toll on many of the pieces, and around 2013 the municipality partnered with Art Jameel on a restoration project that preserved and relocated a core group — sources vary on the exact number (reports range from 20 to 27) — into what's now referred to as the Jeddah Sculpture Museum, spanning that stretch of waterfront.

The names involved are genuinely significant: the restored collection includes works by Alexander Calder, Henry Moore, Joan Miró, Jean Arp, and César Baldaccini — artists whose work anchors major museum collections worldwide, here displayed outdoors, free, and largely unguarded along a public promenade. The newer Jeddah Art Promenade project, a separate but adjacent waterfront development, adds contemporary installations (a large golden falcon sculpture was its first major piece) alongside leisure, dining, and retail space.

Walking the full stretch takes a couple of hours at an easy pace; most visitors treat it as something to dip into along a broader Corniche walk rather than a single dedicated outing, especially since it sits directly along the same waterfront corridor as the Fan Village and the Floating Mosque.`;

const whyItsSpecial = `Finding Calder, Moore, and Miró on an open, free, outdoor promenade rather than behind museum admission and security glass is a genuinely unusual proposition — this isn't a minor civic art project, it's a collection built around names that anchor major international museum collections, displayed with a level of public access those same works almost never get elsewhere.

For a race-weekend visitor, it's also one of the more efficient cultural stops in this entire pack: no admission, no advance booking, directly along the same stretch of Corniche as the Fan Village and other race-weekend activity, genuinely rewarding whether you give it twenty minutes or two hours.`;

const insiderTips = [
  "Walk it in the late afternoon or early evening — both for comfort given the heat, and because it folds naturally into the same walk as the Floating Mosque or an evening at the Fan Village.",
  "Don't expect extensive on-site signage or interpretation for every piece — this reads more as a public promenade than a formal museum experience, so a little research beforehand on which specific works you want to find helps.",
];

const whatToAvoid = `Don't expect every sculpture from the collection's peak era to still be standing — pieces have been removed over the decades (one well-known work was relocated to make way for the Jeddah Corniche Circuit itself), and sources disagree on the exact current count. Don't confuse the restored Sculpture Museum stretch with the separate, newer Jeddah Art Promenade development — they sit along the same general waterfront but are distinct projects from different eras with different characters.`;

const practicalInfo = {
  address: "Jeddah Waterfront / Corniche, spanning roughly 7km, Jeddah, Saudi Arabia",
  costRange: "Free",
  hours: "Open-air, accessible at any hour",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Jeddah Sculpture Museum & Art Promenade",
      subtitle: "Calder, Moore, and Miró on a free, open-air Corniche walk",
      slug,
      experienceType: "cultural_site",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Jeddah Corniche",
      address: "Jeddah Waterfront, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      googleMapsRating: "4.5",
      googleMapsReviewCount: 1810,
      googleMapsUrl: "https://maps.google.com/?cid=8745628815053335771",
      editorialNote:
        "Google Places API rating (verified 13 Dec 2026, OPERATIONAL, per CLAUDE.md's mandatory Places-API-not-WebSearch rule) used as the area's representative anchor: 'Jeddah Promenade' 4.5/1,810 reviews — a dedicated 'Jeddah Sculpture Museum' Place lookup returned only a single named sculpture (Discovery Monument by Hisham Mortada) with just 4 reviews, too thin a sample to anchor on, so the broader Promenade rating was used instead, same reasoning as other district-level pieces in this batch. History/artist roster sourced from Wikipedia 'Jeddah Beautification Project,' theculturetrip.com's public-art features, and agsiw.org, cross-checked across 3+ independent sources; sources disagree on exact sculpture counts (20 vs 24 vs 27) and this is flagged honestly in whatToAvoid rather than resolved by guessing. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["cultural", "art", "walkable", "free"],
      interestCategories: ["culture", "art"],
      pace: "slow",
      physicalIntensity: 2,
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
