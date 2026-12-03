import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "5574e929-89a3-49b1-a18e-0c2bd4b1c9c4"; // Sakhir, Bahrain
const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain Grand Prix 2027

const heroImageUrl = null; // pending separate curator image-selection pass

const slug = "block-338-nightlife-rooftop-dining-" + Date.now().toString(36);

const bodyContent = `Block 338 — commonly called Adliya, though the district technically sits in neighbouring Qudaibiya — is Manama's real nightlife and dining core, and it didn't get there by accident. What was a quiet residential area through the 1990s grew into Bahrain's most established restaurant-and-bar district on the back of licensing laws more liberal than most of the wider Gulf, letting quiet side streets fill with what locals call resto-bars rather than confining alcohol service to hotel properties the way many neighbouring countries do.

JJ's Irish Restaurant anchors one corner of the district as a proper pub — live sport, a solid beer list, and the kind of straightforward pub food that works as a counterpoint to the district's more design-led venues. The building it shares also houses a rooftop bar above it, part of the layered, stacked-venue pattern that defines a lot of Block 338's buildings — ground-floor restaurant, rooftop bar, sometimes a third concept squeezed in between.

Hazel Rooftop Lounge is the district's best-known standalone rooftop concept outside the hotel scene — open-air seating, a cocktail-forward menu, and the kind of view across Adliya's low-rise skyline that makes a rooftop genuinely worth the climb rather than just a marketing term. (The Meat Co's own rooftop, covered in the dining experience alongside it, sits in the same district and is worth knowing about if you haven't already read that piece.)

Weekend nights (Thursday-Friday, Bahrain's own weekend) are when Block 338 is genuinely at its busiest — side streets filling with foot traffic between venues, most places running later than you'd expect for a relatively small Gulf capital. It's walkable in a way most of the rest of Manama isn't, which makes it the one part of the city where moving between two or three venues in one night is genuinely practical rather than requiring a taxi between each stop.`;

const whyItsSpecial = `Most Gulf capitals funnel their nightlife entirely into hotel properties, since licensing laws elsewhere in the region keep alcohol service tied to hotel licences. Block 338 is the real exception on this trip — an actual street-level district where bars and restaurants operate independently, stacked on top of and beside each other across walkable blocks, the way a nightlife district works in a city built for one rather than one assembled hotel by hotel. If you want a night out that feels like a real neighbourhood rather than a hotel lobby crawl, this is the one part of Manama built for exactly that.`;

const insiderTips = [
  "Plan for Thursday or Friday night specifically if you want Block 338 at its genuine busiest — Bahrain's weekend runs Friday-Saturday, and the district's energy on those two nights is noticeably different from a quiet Sunday-Wednesday evening.",
  "Because so much of the district is genuinely walkable, it's worth picking a rough starting point and letting the night move between two or three venues on foot rather than booking one restaurant and leaving — that's the real character of Block 338 compared to most of the rest of Manama.",
];

const whatToAvoid = `Don't assume every building in the district is a single venue — many are stacked (ground-floor restaurant, rooftop bar above, sometimes more), so confirm which specific floor or concept you're booking rather than just the building's street address. Don't expect Block 338's energy to carry through to a quiet Sunday-to-Wednesday night the way it does Thursday-Friday — several venues notably scale back hours or atmosphere outside the local weekend, so a mid-week visit expecting peak buzz is likely to be disappointed.`;

const practicalInfo = {
  website: "https://www.bahrain.com/en/block-338-bahrains-culinary-and-cultural-hotspot",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Block 338 — Manama's Nightlife District",
      subtitle: "Stacked rooftop bars and street-level restaurants in the Gulf's most independent dining district",
      slug,
      experienceType: "neighborhood",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Block 338, Adliya/Qudaibiya",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: thenationalnews.com (Block 338 history, Qudaibiya location note, 1990s residential-to-district growth); bahrain.com official tourism page on Block 338; theculturetrip.com rooftop dining roundup. Google Places lookups: JJ's Irish Restaurant 4.1/2,238 (OPERATIONAL); Hazel Rooftop Lounge 4.4/1,676 (OPERATIONAL) — both confirmed trading. Deliberately does not re-describe The Meat Co (covered in the Eating in Manama experience) to avoid duplicating content across the two pieces — cross-referenced instead. No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["nightlife", "social", "food"],
      interestCategories: ["dining", "nightlife"],
      pace: "active",
      physicalIntensity: 2,
      budgetTier: "moderate",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
      availability: "perennial",
      curationTier: "editorial",
      lastVerifiedDate: new Date().toISOString().slice(0, 10),
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db
    .insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID, packRank: null })
    .onConflictDoNothing();

  console.log("\n✓ Experience created successfully");
  console.log("  Title: ", result.title);
  console.log("  ID:    ", result.id);
  console.log("  Slug:  ", result.slug);
  console.log("  Status:", result.status);
  console.log("\n⚠ MULTI_VENUE_RATINGS entry still needed in app/experience/[slug]/page.tsx — venueCount: 2, slug prefix:", result.slug);
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
