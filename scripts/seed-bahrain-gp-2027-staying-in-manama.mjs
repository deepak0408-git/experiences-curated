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

const slug = "staying-in-manama-city-base-bahrain-gp-" + Date.now().toString(36);

const bodyContent = `Basing yourself in Manama trades circuit-door convenience for an actual city — restaurants, a real souk, nightlife, and somewhere to go on the days you're not at the track, at the cost of a 30-40 minute drive each way to Sakhir on race day.

Four Seasons Hotel Bahrain Bay is Manama's top-rated luxury pick by most independent review counts, set on its own man-made island in Bahrain Bay with Arabian Gulf views from most rooms, a private beach, and a pool with its own mini water park — a genuinely resort-like stay despite being inside the capital rather than out on the coast. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=18311570812771369420&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

The Ritz-Carlton, Bahrain sits in Seef with 600 metres of private beach — genuinely unusual for a city-centre hotel rather than a coastal resort — plus a Ritz Kids Club for ages 4-12, making it the stronger pick of the two specifically for families travelling with children. Both hotels run full-service spas and multiple dining options, and both sit close enough to central Manama's business and shopping districts that you're never more than a short drive from the rest of the city. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=15247032484905227679&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Either hotel puts you a genuine drive from the circuit rather than a walk or short hop — accept that tradeoff deliberately if you pick Manama over staying closer to Sakhir, rather than discovering it on race morning.`;

const whyItsSpecial = `The circuit-adjacent resorts sell seclusion and proximity to the track. Manama sells the actual country — a real capital with a souk, a skyline, and a food scene that doesn't exist anywhere near Sakhir's desert setting. For a trip that's about more than four days at a racetrack, basing in the city and treating the circuit drive as the cost of seeing Bahrain itself is the more honest tradeoff than pretending proximity to the track is worth more than everything else the country has to offer.`;

const insiderTips = [
  "If race-morning timing is tight, build in extra buffer for the Manama-to-Sakhir drive beyond the normal 30-40 minute estimate — race-day traffic concentrates onto a limited road network heading south, and a city-base stay makes that commute a genuine daily consideration, not a one-off.",
  "The Ritz-Carlton's private beach and kids' club make it the stronger pick specifically for a family trip; Four Seasons' island setting and higher independent rating make it the stronger pick for a couple or adults-only group prioritising the hotel experience itself over family facilities.",
];

const whatToAvoid = `Don't assume either hotel puts you within easy walking distance of Manama's souk or Bab Al Bahrain — both are genuinely in the city but in their own waterfront/beachfront pockets (Bahrain Bay, Seef), a taxi or drive from the old-town core, not a stroll. Don't book a city-base stay and then plan a tight same-morning circuit arrival on race day without checking recent race-day traffic reports — the commute that takes 30 minutes on a quiet day can run considerably longer once race-weekend traffic concentrates on the same roads.`;

const practicalInfo = {
  website: "https://www.fourseasons.com/bahrain, https://www.ritzcarlton.com/en/hotels/bahrain",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Staying in Manama — the City Base Strategy",
      subtitle: "Trade circuit proximity for a real capital city, with a 30-40 minute drive to the track",
      slug,
      experienceType: "accommodation",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Manama",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: trip.com/booking.com/expedia luxury-hotel rankings for Manama (Four Seasons Bahrain Bay, Ritz-Carlton Bahrain named consistently as top 2); fourseasons.com, ritzcarlton.com official pages for amenities. Google Places lookups: Four Seasons Hotel Bahrain Bay 4.7/10,548 reviews; The Ritz-Carlton, Bahrain 4.6/10,693 reviews — both strong, large-sample ratings. Multi-venue experience — MULTI_VENUE_RATINGS entry required in app/experience/[slug]/page.tsx with venueCount: 2 (added same session). No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["luxury", "city", "beach"],
      interestCategories: ["accommodation"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "luxury",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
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
