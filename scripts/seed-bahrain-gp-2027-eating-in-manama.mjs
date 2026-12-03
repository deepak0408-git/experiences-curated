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

const slug = "eating-in-manama-gulf-cuisine-fine-dining-" + Date.now().toString(36);

const bodyContent = `Manama's dining scene splits cleanly into two directions worth knowing before you book anything: genuinely local Bahraini and Khaleeji cooking, and the international fine-dining scene that's grown up around the city's hotels and the Block 338 arts district.

Villa Mamas, run by chef Roaya Saleh — recognised as a leading figure in modern Khaleeji cuisine — is the strongest pick for traditional Bahraini food done properly rather than diluted for a tourist menu. The restaurant focuses on farm-to-table cooking built around real Bahraini and wider Gulf dishes, in a setting that treats the cuisine as worth taking seriously rather than as background to something else. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=8717543795826679037&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

The Meat Co, on a rooftop overlooking Block 338's arts district, is Bahrain's best-known standalone steakhouse — a menu that runs from Japanese Miyazaki wagyu through to Argentinian Pampa Húmeda-raised beef, with the kind of panoramic rooftop setting that makes it a genuine destination rather than just a place to eat well. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=7831482748495471695&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

Monsoon, inside the Gulf Hotel, rounds out the picture with a strong pan-Asian menu in one of Manama's longest-established hotel dining rooms — a reliable, well-reviewed option if Gulf or steakhouse dining isn't what you're after on a given night. [See live rating and reviews on Google Maps](https://maps.google.com/?cid=4608681195429770110&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA)

One genuine caution: Fusions by Tala, chef Tala Bashmi's acclaimed restaurant (ranked among the Middle East and North Africa's top 10 on The World's 50 Best list), shows as temporarily closed as of this research — a real loss from the city's dining scene if you were planning around it, so check its current status directly before building a night out around it specifically.`;

const whyItsSpecial = `A lot of Gulf cities serve the same handful of international fine-dining names with a different skyline behind them. Manama's real draw is that its best Gulf food — Villa Mamas specifically — isn't a tourist-facing approximation of Bahraini cooking, it's a chef with real regional standing treating the cuisine with the same seriousness the city's steakhouses and hotel dining rooms get. Eating well in Manama means choosing between two genuinely different, genuinely strong directions, not settling for whichever option happens to be open.`;

const insiderTips = [
  "Book Villa Mamas and The Meat Co ahead for a Thursday or Friday night specifically — Bahrain's weekend falls on Friday-Saturday, and the city's strongest tables fill up fastest on those nights, not the Sunday-through-Wednesday pattern a Western visitor might default to expecting.",
  "If a specific chef-led restaurant matters to your trip (Fusions by Tala, or any other acclaimed name), check its live status the week of travel, not just when you first research it — closures and relocations happen, and a restaurant that was open when you first read about it may not be by the time you land.",
];

const whatToAvoid = `Don't assume every hotel restaurant in Manama is interchangeable just because several hotels run similarly-named Asian or international menus — Monsoon's specific standing and rating come from the Gulf Hotel's own long track record, not from the format generically. Don't walk into Villa Mamas or The Meat Co without a reservation on a weekend night expecting to be seated quickly — both are genuinely popular, well-reviewed destinations, not quiet backup options.`;

const practicalInfo = {
  website: "https://www.villamamas.com, https://www.themeatco.com/bahrain",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Eating in Manama — Gulf Cuisine & Fine Dining",
      subtitle: "Real Khaleeji cooking from a leading local chef, plus Manama's best steakhouse and hotel dining",
      slug,
      experienceType: "dining",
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
        "Sources: theculturetrip.com Manama restaurant guides; theworlds50best.com (Fusions by Tala MENA ranking, flagged closed on this pass); timeout.com (Villa Mamas, chef Roaya Saleh). Google Places lookups: Villa Mamas Bahrain 4.2/6,578 (OPERATIONAL); The Meat Co. Bahrain 4.5/3,621 (OPERATIONAL); Monsoon (Gulf Hotel) 4.5/2,057 (OPERATIONAL). Fusions by Tala checked and found CLOSED_TEMPORARILY on Google Places — excluded from the main recommendation list per the venue-must-be-currently-trading gate, flagged honestly in copy instead of silently dropped. No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["food", "local", "fine-dining"],
      interestCategories: ["dining"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "splurge",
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
  console.log("\n⚠ MULTI_VENUE_RATINGS entry still needed in app/experience/[slug]/page.tsx — venueCount: 3, slug prefix:", result.slug);
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
