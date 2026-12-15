import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-budget-stay-ibis-malik-road-" + Date.now().toString(36);

const bodyContent = `Race-week rates at Jeddah's circuit-side and Corniche-front hotels climb into genuinely premium territory, and not every traveler wants or needs that for a weekend built primarily around the track itself. ibis Jeddah Malik Road is the standout budget option in the city — a no-frills, reliably run property roughly a mile from the Corniche, rated 4.4 across more than 5,500 Google reviews, a genuinely strong and large sample for a budget-tier hotel.

It won't offer the Red Sea views or resort amenities of the properties covered elsewhere in this pack, and it isn't walking distance to the circuit — plan on a taxi or ride-hail for race days. What it does offer is dependable, clean, well-reviewed accommodation at a fraction of race-week luxury pricing, from a chain (Accor's ibis brand) with a predictable standard regardless of location, the same reasoning that made ibis Seef Manama the standout budget pick for Bahrain GP's equivalent guide.

For a traveler prioritizing getting to the race and managing costs over a resort stay, this is the pick that lets the budget go toward tickets, hospitality, or the Fan Village experience instead of the hotel.`;

const whyItsSpecial = `Budget hotel picks for a major race weekend are often an afterthought in travel guides, filled in with whatever's cheapest regardless of quality — and in a city hosting a premium global sporting event, that approach risks recommending something genuinely mediocre. ibis Jeddah Malik Road's 4.4 rating across more than 5,500 reviews is a real, large-sample signal of consistent quality, not a thin or cherry-picked number.

That distinction matters specifically for race weekend: a budget stay that's reliably clean and well-run, even without the amenities of a resort, is a far better recommendation than a cheaper but inconsistently-reviewed alternative. This is the pick for travelers who've decided where their money goes during the trip, and it isn't the hotel.`;

const insiderTips = [
  "Budget in a taxi or ride-hail fare to and from the circuit each day — this isn't a walkable stay, so factor that into your overall trip cost rather than treating the room rate alone as the full budget picture.",
  "Book as early as you can even for a budget property — citywide demand during race week pushes rates and availability across every tier of Jeddah hotel, not just the luxury cluster.",
];

const whatToAvoid = `Don't expect resort amenities, sea views, or on-site dining comparable to the properties covered in this pack's other accommodation guides — this is a genuinely budget-tier stay, chosen for consistency and value, not comparable features. Don't wait until close to race weekend to book, assuming budget hotels have more last-minute availability than luxury ones — citywide demand during the Grand Prix affects every price tier.`;

const practicalInfo = {
  address: "Malik Road, Jeddah, Saudi Arabia",
  costRange: "Budget tier — significantly below circuit-side or Corniche-front rates, though race-week demand still pushes prices above normal baseline",
  bookingMethod: "Book directly via ibis/Accor's official site or a major booking platform",
  gettingThere: "~1 mile from Jeddah Corniche; taxi or ride-hail required to reach the circuit",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Budget Stay — ibis Jeddah Malik Road",
      subtitle: "A reliably well-rated, no-frills alternative to race-week luxury pricing",
      slug,
      experienceType: "accommodation",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      address: "Malik Road, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere: "~1 mile from Jeddah Corniche; taxi or ride-hail required to reach the circuit.",
      googleMapsRating: "4.4",
      googleMapsReviewCount: 5519,
      googleMapsUrl: "https://maps.google.com/?cid=6735592009160685429",
      editorialNote:
        "Source: Google Places API (rating 4.4, 5,519 reviews, OPERATIONAL, verified 13 Dec 2026, per CLAUDE.md's mandatory Places-API-not-WebSearch rule). Candidate identified via hotels.com/booking.com budget-hotel listings for Jeddah (~1 mile from Corniche); chosen over other budget candidates (Aluya Hotel, Holiday Inn Jeddah Corniche — the latter actually rated higher at 4.6/1,859 but is a mid-tier not budget-tier property) specifically for its large-sample strong rating, following the same reasoning precedent as Bahrain GP's ibis Seef Manama pick (see project_bahrain_gp_2027_experiences memory, CLAUDE.md experience-researcher §2c weak-rating rejection rule). Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["budget-friendly", "night-race"],
      interestCategories: ["sport", "accommodation"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "budget",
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
