import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-key-biscayne-stay-" + Date.now().toString(36);

const bodyContent = `Key Biscayne is the choice for anyone who wants genuine distance from race week's noise without sacrificing a proper beach stay. It's an island, connected to the mainland by a single causeway, which gives it a built-in separation from the crowd-driven energy of South Beach or the party scene wrapped around Fan Fest — a genuinely different register of trip than staying somewhere in the thick of it.

The Ritz-Carlton Key Biscayne is the anchor property here, a beachfront resort at 455 Grand Bay Drive with direct beach access, two outdoor pools, and the kind of full-service amenity list — an oceanfront restaurant (Lightkeepers), a Mexican spot (Cantina Beach), a Cuban-inspired lounge (Rumbar), a proper spa, and tennis courts — that makes it a legitimate destination even if you never set foot near a Formula 1 car all weekend. Race weeks here have historically come with their own hotel programming, so it's worth checking directly with the property for anything scheduled around your dates rather than assuming it's purely a quiet retreat. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=953137527109230603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

The tradeoff is real: Key Biscayne sits further from the circuit than South Beach or Brickell, and the single-causeway access means your commute route is less flexible — there's effectively one way on and off the island, which can matter on the busiest traffic days. If your priority is genuinely stepping away from the race-week atmosphere between sessions, that tradeoff is worth making. If you want to be in the middle of things, this isn't the base for that.`;

const whyItsSpecial = `Most race-week accommodation advice assumes you want to be as close as possible to the action, at all times, for the whole trip. Key Biscayne is worth considering specifically because it rejects that assumption — it's a genuine retreat option, an island with its own slower rhythm, for travellers who want the race itself without the race week atmosphere following them back to their room every night.

That's a real, specific kind of trip, not a compromise. A beachfront Ritz-Carlton with its own restaurants, pools, and spa gives you somewhere worth staying on its own terms, independent of the Grand Prix happening across the bay — which is a different value proposition than South Beach or Brickell's proximity-driven logic entirely.`;

const insiderTips = [
  "Call ahead to check whether the Ritz-Carlton Key Biscayne has its own race-week programming for your specific dates — some years this property runs themed events tied to the Grand Prix, which changes the calculus if you were specifically choosing it for quiet.",
  "Factor the single-causeway access into your race-day timing specifically — Key Biscayne has one practical route on and off the island, so build extra buffer time into your departure on the busiest traffic days (Friday arrival, Sunday post-race).",
];

const whatToAvoid = `Don't choose Key Biscayne assuming it's a quick hop from the circuit — it's genuinely one of the further-out bases among Miami's main race-week neighbourhoods, and the single causeway access means there's no alternate route if that road is congested. And don't book here expecting walkable access to Fan Fest or South Beach's race-week events — this is a deliberately separate, calmer part of Miami, and treating it as a base for nightly trips into the thick of race week defeats the purpose of choosing it.`;

const practicalInfo = {
  hours: "Standard hotel check-in 4pm, check-out 11am — confirm with the property, as race-week policies occasionally shift",
  costRange: "US$500-900+/night during race week depending on room type",
  bookingMethod: "Book directly through the Ritz-Carlton's own site for the best cancellation flexibility during a high-demand week.",
  website: "https://www.ritzcarlton.com/en/hotels/miakb-the-ritz-carlton-key-biscayne-miami",
};

const gettingThere = "Single causeway access from mainland Miami; roughly 40-50 minutes to the circuit depending on traffic — see the Getting to Hard Rock Stadium experience elsewhere in this pack for connection options.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Key Biscayne — The Oceanfront Escape",
      subtitle: "A genuine island retreat for race week, one causeway removed from the noise",
      slug,
      experienceType: "accommodation",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Key Biscayne",
      address: "455 Grand Bay Dr, Key Biscayne, FL 33149",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Single-venue experience — The Ritz-Carlton Key Biscayne, Miami, 4.5/2,960 reviews via Google Places API (New) searchText, 17 Oct 2026 (place id ChIJ4YDtI2zK2YgRC6Bw7Yc5Og0). Property amenities (beachfront, 2 pools, Lightkeepers/Cantina Beach/Rumbar dining, spa, tennis) sourced from hotels.com and travelocity.com listings, cross-checked 17 Oct 2026. Race-week hotel programming referenced generally per blacklane.com's Miami GP survival guide noting the property runs race-themed events in some years — not independently confirmed for 2027, flagged honestly in body copy as something to check directly.",
      sport: ["formula_one"],
      moodTags: ["luxury", "relaxing"],
      interestCategories: ["sport"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "luxury",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: true,
      availability: "event_adjacent",
      curationTier: "editorial",
      lastVerifiedDate: "2026-10-17",
      googleMapsRating: "4.5",
      googleMapsReviewCount: 2960,
      googleMapsUrl: "https://maps.google.com/?cid=953137527109230603&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
    })
    .returning({ id: experiences.id, slug: experiences.slug, title: experiences.title, status: experiences.status });

  await db.insert(sportingEventExperiences)
    .values({ experienceId: result.id, sportingEventId: EVENT_ID })
    .onConflictDoNothing();

  console.log("Experience seeded:", result.title, "|", result.id, "|", result.slug);
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
