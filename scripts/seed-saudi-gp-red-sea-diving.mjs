import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-red-sea-diving-" + Date.now().toString(36);

const bodyContent = `Jeddah sits directly on some of the Red Sea's richest reef diving, and unlike Gulf dive hubs such as Dubai, the scene here is genuinely uncrowded — fewer operators, fewer boats, and reefs that haven't been worn down by decades of mass tourism diving traffic.

**West Coast Diver**, established in Jeddah in 2016, is the standout operator — a PADI dive shop rated 4.7 on Google offering everything from snorkeling and freediving to full scuba and technical diving. It's a genuinely well-regarded local operation rather than a tourist-trap add-on booked through a hotel concierge.

Beyond dedicated dive shops, several operators run boat trips directly from Jeddah's marinas (including Obhur, north of the city) that combine diving or snorkeling with a broader day on the water — non-divers can usually snorkel the same sites under a professional instructor's supervision, so a mixed group of divers and non-divers can genuinely do this together rather than splitting into separate activities.

Expect a half-day to full-day commitment depending on the operator and site distance from shore, with boat transport, gear, and (for divers) tank refills typically included in the package price.`;

const whyItsSpecial = `Most F1 travel itineraries treat the host city purely through the lens of the race, and Jeddah's Red Sea access is the clearest counter-example in this entire pack — a world-class natural attraction that has nothing to do with motorsport and genuinely rewards the extra day if your schedule allows one.

The relative lack of crowding compared to established Gulf diving destinations is the real differentiator here. A diver or snorkeler used to Dubai's heavily-trafficked dive sites will notice the difference immediately — fewer boats, healthier-feeling reefs, and an operator culture that still feels local rather than built purely around volume tourism.`;

const insiderTips = [
  "Book with a PADI-certified operator like West Coast Diver if diving (not just snorkeling) is the goal — certification and equipment standards matter more here than at a heavily-regulated, high-volume dive destination.",
  "If your group mixes divers and non-divers, ask specifically about boat trips with supervised snorkeling included — several operators run this as a standard package rather than requiring everyone to dive.",
];

const whatToAvoid = `Don't assume same-day booking will be easy during race week — even with fewer operators than a destination like Dubai, demand spikes alongside the international visitor influx, so book ahead rather than walking up. Don't book a dive trip without checking your own certification/recency requirements — some operators require a recent dive (within roughly 6 months) before allowing a full scuba dive, defaulting first-timers or lapsed divers to snorkeling instead.`;

const practicalInfo = {
  address: "Multiple departure points including Jeddah city dive shops and Obhur Marina, north of Jeddah",
  costRange: "Moderate to splurge, depending on half-day vs full-day and diving vs snorkeling",
  bookingMethod: "Book directly with the dive operator or via established booking platforms (PADI's own travel site lists several Jeddah operators)",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Red Sea Diving & Snorkeling from Jeddah",
      subtitle: "Uncrowded reef access via West Coast Diver and Jeddah's marina-based boat operators",
      slug,
      experienceType: "natural_wonder",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      address: "Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      googleMapsRating: "4.7",
      googleMapsReviewCount: 145,
      googleMapsUrl: "https://maps.google.com/?cid=4883300627118286012",
      editorialNote:
        "Google Places API rating (verified 13 Dec 2026, OPERATIONAL, per CLAUDE.md's mandatory Places-API-not-WebSearch rule): West Coast Diver 4.7/145 reviews, confirmed as a 'tour_agency'/PADI dive shop. A second candidate operator, 'Fins & Flash,' was dropped after its Places lookup resolved to an unrelated cell phone store called 'Flash' — no reliable match found, so it is not named in the body copy; the Obhur Marina boat-trip detail is kept generic/unattributed to a specific named operator rather than risk a similar mismatch. West Coast Diver's 2016 founding and PADI shop status sourced from padi.com's own dive-center directory. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["adventure", "outdoors", "water-sports"],
      interestCategories: ["nature", "adventure"],
      pace: "moderate",
      physicalIntensity: 3,
      budgetTier: "moderate",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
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
