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

const slug = "budget-stay-ibis-seef-manama-bahrain-gp-" + Date.now().toString(36);

const bodyContent = `If the circuit resorts and Manama's five-star hotels are more than your race-weekend budget needs, ibis Seef Manama is the real, well-rated budget option in the capital — a straightforward chain hotel in the Seef/Sanabis district, roughly a kilometre from Seef Mall and the Bahrain International Exhibition & Convention Centre, with a genuinely strong guest rating for its price tier.

The hotel keeps its offer simple: an outdoor pool, a fitness centre, one on-site restaurant, and a paid breakfast buffet (BHD 5 per person, served 6:30-10:30am) rather than the multi-restaurant, spa-driven amenity list of the properties covered elsewhere in this pack. An airport shuttle runs on request for a flat BHD 8 per vehicle one-way — worth arranging ahead of arrival rather than assuming it's available on the spot. Parking availability is reported inconsistently across booking sites, so confirm directly with the hotel if you're driving rather than relying on a listing.

Seef itself is a genuinely central, well-connected part of Manama — the mall, exhibition centre, and a reasonable spread of restaurants are all within easy reach, even if the hotel itself doesn't try to be a destination in its own right. For a race-weekend trip where the budget is going toward tickets and hospitality rather than the hotel room, this is a real, defensible pick rather than a compromise you'll regret.`;

const whyItsSpecial = `A genuinely budget-tier hotel in a city full of resort-grade five-star properties is easy to get wrong — either it's cheap because it's actually bad, or "budget" quietly means a 45-minute commute from anything useful. ibis Seef Manama avoids both traps: a real, large-sample guest rating that holds up, and a location close enough to Seef's malls and restaurants that staying here doesn't mean giving up the city. For anyone putting their actual money into race tickets or hospitality rather than the room they sleep in, that's the entire point.`;

const insiderTips = [
  "Book the airport shuttle in advance rather than arranging it on arrival — it's a request-based, flat BHD 8 one-way service, not a standing shuttle running on a fixed schedule.",
  "Breakfast is a separate paid buffet (BHD 5 per person) rather than included in the room rate — factor that into your actual daily budget if you're counting on breakfast being free at a budget-tier stay.",
];

const whatToAvoid = `Don't expect resort-level amenities at this price point — one restaurant, an outdoor pool, and a fitness centre is the real offer here, not a multi-dining, spa-driven stay like the properties covered elsewhere in this pack. Don't assume free on-site parking without confirming directly with the hotel — booking platforms disagree on whether parking is complimentary, which suggests policy has changed or varies, and it's worth a direct check before arrival if you're driving.`;

const practicalInfo = {
  website: "https://www.booking.com/hotel/bh/ibis-seef-manama.en-gb.html",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Budget Stay — ibis Seef Manama",
      subtitle: "A genuinely well-rated budget hotel near Seef Mall, not a compromise pick",
      slug,
      experienceType: "accommodation",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Seef / Sanabis",
      address: "Seef District, Manama, Bahrain",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: booking.com, expedia.com, hotels.com listings for ibis Seef Manama (amenities, breakfast/shuttle pricing, location). Swapped in 2 Dec 2026 from an original Al Raya Suites candidate after that hotel's rating checked as weak/inconsistent (Google 3.5/575, Hotels.com property-condition sub-score 2.0/10) — per experience-researcher skill section 2c's weak-rating rule, found a better-attested alternative rather than defaulting to the first name found. Google Places lookup: ibis Seef Manama 4.3/5,452 reviews, a strong, large sample for its price tier. No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      googleMapsRating: "4.3",
      googleMapsReviewCount: 5452,
      googleMapsUrl: "https://maps.google.com/?cid=496878028380992094&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["budget", "practical"],
      interestCategories: ["accommodation"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "budget",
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
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
