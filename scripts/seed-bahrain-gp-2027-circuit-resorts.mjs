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

const slug = "staying-at-circuit-resorts-bahrain-gp-" + Date.now().toString(36);

const bodyContent = `Staying right by Bahrain International Circuit means staying on the Zallaq coast, a short drive from the track rather than inside Manama itself — and the two real options here aren't a budget-vs-luxury choice, they're two genuinely different kinds of luxury.

Raffles Al Areen Palace Bahrain is an all-villa resort — 78 private pool villas, each over 400 square metres, ranging from one to three bedrooms. The top-tier Royal Villa comes with its own temperature-controlled pool and Jacuzzi behind a private marble courtyard, and several of the villas double as in-room wellness retreats with their own spa service rather than a shared treatment room elsewhere on the property. It sits beside Al Areen Wildlife Park, genuinely close to the circuit, and the whole resort is built around total privacy rather than a shared beachfront or pool deck. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=3209298503890351557&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Sofitel Bahrain Zallaq Thalassa Sea & Spa takes the opposite approach — a 262-room beachfront resort directly on the Zallaq coast, roughly a 5-minute drive from the circuit. Its spa carries the Thalassa name specifically because it's the only Thalassa Sea & Spa anywhere in the GCC, built around thalassotherapy (seawater-based treatment) rather than a standard hotel spa menu. The resort runs a private beach with volleyball and beachside service, two outdoor tennis courts, a free children's club, and eight restaurants and bars between them — a genuinely different kind of stay built for a full resort weekend rather than Raffles' private-villa seclusion. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=15526258830326180956&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Both sit well outside Manama's city centre, which is the real tradeoff against staying downtown — easy circuit access on race morning, at the cost of needing a car or taxi for anything in the capital itself.`;

const whyItsSpecial = `Most F1 host cities only offer "close to the circuit" as a compromise — a generic airport-business hotel with a short commute and nothing else to recommend it. Bahrain's Zallaq coast genuinely doesn't work that way: both circuit-adjacent options are real five-star resorts in their own right, not race-weekend convenience picks. That changes the actual decision for anyone staying here from "how do I minimise my commute" to "which kind of resort weekend do I actually want" — total villa privacy, or a full beachfront resort with the works. Either way, you're not trading a good hotel for a short drive; you're getting both.`;

const insiderTips = [
  "If you're travelling as a group or family wanting genuine privacy away from other guests, Raffles' villa model (each one a fully separate unit, some with their own pool) is a structurally different experience from any room-based hotel, circuit-adjacent or not — it's worth the premium specifically for that, not just for the Raffles name.",
  "Sofitel's beach and pool facilities are genuinely built for a full-day resort stay, not just an overnight — if your trip has a free day before or after the race, building in time to actually use the beach, tennis courts, or Thalassa spa is worth it rather than treating this purely as a place to sleep near the track.",
];

const whatToAvoid = `Don't book either resort assuming walkable access to any part of central Manama — both sit on the Zallaq coast specifically for circuit proximity, and reaching the capital's restaurants, souk, or nightlife means a car or taxi trip each way, not a stroll. Don't assume both properties offer the same kind of luxury just because they're both five-star and circuit-adjacent — Raffles is built entirely around private villas with no shared beach or pool deck, while Sofitel is a conventional large-scale beach resort; picking the wrong one for what you actually want from the stay is an easy mismatch to make from the names alone.`;

const practicalInfo = {
  website: "https://www.raffles.com/bahrain, https://sofitel.accor.com/en/hotels/6722.html",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Staying at the Circuit Resorts",
      subtitle: "Two real five-star resorts on the Zallaq coast, minutes from Bahrain International Circuit",
      slug,
      experienceType: "accommodation",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Zallaq",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: raffles.com/bahrain, booking.com/forbestravelguide.com (Raffles Al Areen Palace villa/spa detail), sofitel.accor.com, hotels.com/booking.com (Sofitel Zallaq amenities, 5-min circuit drive). Google Places lookups: Raffles Al Areen Palace Bahrain 4.8/1,684 reviews; Sofitel Bahrain Zallaq Thalassa Sea & Spa 4.8/21,268 reviews — both strong, large-sample ratings. Multi-venue experience — MULTI_VENUE_RATINGS entry required in app/experience/[slug]/page.tsx with venueCount: 2 (not yet added — flagged for the follow-up pass). No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["luxury", "resort", "beach"],
      interestCategories: ["accommodation"],
      pace: "slow",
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
