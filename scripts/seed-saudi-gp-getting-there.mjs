import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-getting-there-" + Date.now().toString(36);

const bodyContent = `King Abdulaziz International Airport (JED) sits roughly 15km from Jeddah Corniche Circuit — under half an hour's drive outside race-weekend traffic, which makes this one of the more airport-convenient circuits on the calendar compared to venues that require an hour-plus transfer.

A standard taxi from the airport to the Corniche or downtown Jeddah runs roughly 120-150 SAR (about US$32-40), a reasonable baseline for comparison when a hotel transfer or ride-hail quotes a very different number. Hotel-arranged private transfers cost noticeably more — some 4- and 5-star properties quote SAR150-300 for airport pickup — and shuttle availability varies hotel to hotel; several properties explicitly don't run one, pointing guests to a private limousine or taxi instead, so confirm directly with your hotel rather than assuming a shuttle exists.

Ride-hail apps (Uber and the local equivalents) operate throughout Jeddah and are generally the easiest way to get between your hotel and the circuit on race days themselves, when road closures around the Corniche reshape normal traffic patterns. A SAPTCO public bus network also serves the airport, but it won't get you all the way to a Corniche hotel — expect to finish the last stretch by taxi or ride-hail regardless.

On race days, build in real buffer time. The Corniche itself becomes a controlled event zone with road closures feeding tens of thousands of fans toward the circuit and Fan Village simultaneously — a 15-minute drive on a normal day can become a much longer approach on foot from a drop-off point further out once the circuit's own traffic management kicks in.`;

const whyItsSpecial = `Jeddah's airport proximity is a genuine advantage that's easy to undersell in a generic "how to get there" writeup. Compare it to circuits that demand a long transfer from the nearest major airport, and a sub-30-minute baseline drive from JED to the Corniche meaningfully changes what's possible on a short trip — a same-day arrival-to-circuit plan is realistic here in a way it isn't everywhere on the calendar.

The honest trade-off worth naming is the last-mile experience on race day itself, when the convenience of a short baseline drive collides with road closures and crowd volume around the Corniche. Getting the logistics right here is less about distance and more about timing — arriving with margin before the circuit's own traffic plan takes over is the real skill, not the airport transfer itself.`;

const insiderTips = [
  "Book any hotel-arranged transfer or confirm shuttle availability directly with the property before race weekend — several otherwise excellent hotels near the circuit don't run airport shuttles at all, despite their proximity to the track.",
  "On race days, treat the final approach to the circuit as its own leg of the journey, separate from the airport transfer — road closures around the Corniche mean the last stretch is often faster on foot from a ride-hail drop-off point than trying to drive all the way to the gate.",
];

const whatToAvoid = `Don't assume a taxi quote matching the airport-to-Corniche baseline (120-150 SAR) will hold on race days themselves — surge pricing and rerouted traffic around the circuit can push costs and travel time well above a normal-day estimate. Don't rely on the SAPTCO public bus network to get you door-to-door from the airport to a Corniche hotel — it covers the airport leg but not the final stretch, which still requires a taxi or ride-hail.`;

const practicalInfo = {
  address: "King Abdulaziz International Airport (JED) to Jeddah Corniche Circuit, Al Hamra District",
  costRange: "Taxi ~SAR 120-150 (~US$32-40) airport to Corniche; hotel transfers ~SAR 150-300",
  gettingThere: "~15km / under 30 minutes by car outside race-weekend traffic; ride-hail apps (Uber and local equivalents) operate throughout the city",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Getting to Jeddah Corniche Circuit — Airport, Taxi & Shuttle",
      subtitle: "A 15km airport-to-circuit baseline, and why race-day traffic changes the math",
      slug,
      experienceType: "transit",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Al Hamra District (Corniche)",
      address: "Jeddah Corniche Circuit, Al Hamra District, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere: "~15km / under 30 minutes by car from King Abdulaziz International Airport (JED) outside race-weekend traffic.",
      editorialNote:
        "Sources: trip.com and houseofsaud.com airport-transfer guides (taxi fare range 120-150 SAR, cross-checked across 2 independent sources), f1destinations.com 2025/2026 'How to Get to Jeddah Circuit' guides (15km/sub-30-minute airport-to-circuit distance, SAPTCO bus network coverage), IHG Holiday Inn Jeddah hotel directions page (explicit no-shuttle-from-airport example, used to justify the 'confirm with your hotel' guidance rather than assuming universal shuttle availability), Sixt/Transfeero transfer-pricing listings (hotel transfer pricing range cross-check). Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["practical-planning"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "budget",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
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
