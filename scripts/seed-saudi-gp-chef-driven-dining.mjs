import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-chef-driven-dining-" + Date.now().toString(36);

const bodyContent = `Beyond the Corniche's seafood scene, Jeddah has developed a genuinely serious chef-driven dining circuit, anchored by three restaurants in very different registers.

**Kuuru** is the standout here — a Nikkei (Japanese-Peruvian) restaurant from chefs Eddie Castro and Kenji Sarco that ranked No.6 on the Middle East & North Africa's 50 Best Restaurants list, a genuinely significant regional credential rather than a hotel-brochure claim. It's the kind of destination restaurant that would justify a trip on its own merits in any city, race weekend or not.

**Rasoi by Vineet** sits in Al Andalus, an upscale Indian restaurant whose menu deliberately draws on Red Sea produce — Canadian lobster, jumbo prawns, and Wagyu beef feature alongside more traditional Indian preparations, a genuine fusion rather than a standard Indian-restaurant menu transplanted abroad.

**Habsburg** is the longest-established of the three, an institution among Jeddah's fine-dining scene overlooking the Corniche, favoured by locals for special occasions rather than purely a visitor spot — a useful signal for anyone wanting a sense of how Jeddah's own residents dine at the top end.

All three sit well outside the typical "hotel restaurant for tourists" category and reward booking ahead, especially given the citywide dining demand spike during race week.`;

const whyItsSpecial = `A MENA 50 Best-ranked restaurant existing in Jeddah at all tells you something real about how quickly the city's dining scene has matured — this isn't a hotel brochure claim, it's an independently judged regional ranking that puts Kuuru in genuinely serious company. Pairing it with Habsburg, a restaurant locals treat as their own special-occasion spot rather than a visitor attraction, gives a race-weekend visitor two very different but equally credible windows into how the city actually eats at the top end.

Rasoi by Vineet's Red Sea-inflected Indian menu rounds out the trio with something genuinely distinctive rather than a third variation on the same theme — three restaurants that could each anchor a food-focused evening on their own, not filler entries padding out a category.`;

const insiderTips = [
  "Book Kuuru specifically if you want a destination-restaurant experience that stands entirely apart from the race — its MENA 50 Best ranking means demand is real even outside race week, so reserve well ahead.",
  "Ask locally (hotel concierge, curator contacts) about Habsburg's current special-occasion booking patterns — as a long-established local institution, it can fill up around race week from Jeddah residents entertaining visiting guests, not just tourists.",
];

const whatToAvoid = `Don't treat Rasoi by Vineet as a standard Indian restaurant — its menu is built specifically around Red Sea and premium ingredient fusion (lobster, Wagyu, jumbo prawns), priced and positioned accordingly. Don't skip reservations assuming a weeknight table will be easy to get during race week — all three restaurants see genuine demand spikes from the international visitor influx on top of their existing local following.`;

const practicalInfo = {
  address: "Kuuru and Habsburg: Corniche area; Rasoi by Vineet: Al Andalus district, Jeddah",
  costRange: "Splurge",
  bookingMethod: "Reservations recommended, especially during race week — book via each restaurant directly",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Jeddah's Chef-Driven Dining Scene",
      subtitle: "Kuuru (MENA 50 Best), Rasoi by Vineet, and Habsburg — Jeddah's serious destination restaurants",
      slug,
      experienceType: "dining",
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
      editorialNote:
        "Google Places API ratings (verified 13 Dec 2026, all OPERATIONAL, per CLAUDE.md's mandatory Places-API-not-WebSearch rule): Kuuru Jeddah 4.6/2,091 reviews, Rasoi by Vineet 4.4/447 reviews, Habsburg 4.2/203 reviews. Nobu Jeddah was the original 3rd candidate from initial research but the Places API lookup returned businessStatus: CLOSED_PERMANENTLY — dropped per CLAUDE.md's verify-businesses-are-open rule, replaced with Kuuru after a fresh WebSearch for chef-driven Jeddah dining surfaced it as a MENA 50 Best Restaurants (No.6, 2026 list) honoree, cross-checked against theworlds50best.com directly. Kuuru's Nikkei/Japanese-Peruvian concept and chef credits (Eddie Castro, Kenji Sarco) sourced from the same 50 Best listing. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["fine-dining", "chef-driven"],
      interestCategories: ["sport", "dining"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "splurge",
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
