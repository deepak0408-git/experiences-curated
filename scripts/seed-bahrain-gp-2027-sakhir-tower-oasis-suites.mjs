import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "5574e929-89a3-49b1-a18e-0c2bd4b1c9c4"; // Sakhir, Bahrain
const EVENT_ID = "07e23597-720b-41e1-b8ff-419e004307ee"; // Bahrain Grand Prix 2027

// No hero image yet — seeded null per experience-researcher/seeder §4/§0
// hard gate (never pick an image unilaterally). Hero images for this whole
// batch are being handled as a separate exercise per founder instruction,
// 2 Dec 2026.
const heroImageUrl = null;

const slug = "sakhir-tower-oasis-suites-" + Date.now().toString(36);

const bodyContent = `Sakhir Tower and the Oasis Suites are the two private-venue options at Bahrain International Circuit that sit apart from both the public grandstands and the F1-run Paddock Club and Champions Club — real circuit facilities, built into the track itself, that function more like a private function venue than a ticketed hospitality product.

Sakhir Tower sits at the heart of Turn 1, built around a 360-degree balcony that BIC itself calls the centrepiece of the whole circuit. The view from the balcony takes in the run into Turn 1 — the circuit's tightest, most contested braking zone, where overtaking attempts stack up lap after lap during the race — plus a wide sweep of the pit straight behind it. BIC markets the tower for private functions rather than individual seat sales, which makes it a different kind of booking from anything else at the circuit: a group effectively rents the whole space rather than a seat within it.

The Oasis Suites take a different approach entirely. Twelve individual suites sit in the centre of the circuit, each with its own private balcony, a dedicated serving area, and its own private toilet facilities — genuinely self-contained units rather than one shared room divided up. BIC describes them as equipped and furnished to the standard expected of the venue, and their centre-circuit position means a different sightline from Sakhir Tower's Turn 1 focus — closer to the infield's run of corners than to any single dramatic braking zone.

Both venues exist outside the standard F1 Experiences hospitality catalogue that sells Paddock Club and Champions Club passes. Sakhir Tower and the Oasis Suites are booked directly through Bahrain International Circuit's own corporate team, not through F1's ticketing or hospitality resellers — which means neither shows up on the F1 Experiences site at all, and neither has a public, self-serve online booking page. For a race weekend group that wants a private space with its own identity, rather than a seat inside one of F1's own branded hospitality tiers, these are the real alternative — but booking means a direct conversation with the circuit, not a checkout page.`;

const whyItsSpecial = `Paddock Club and Champions Club are F1's own products, run the same way at every circuit on the calendar. Sakhir Tower and the Oasis Suites are the opposite — they only exist at Bahrain, built into this one track's own infrastructure rather than licensed from F1's global hospitality playbook. That matters for anyone who's already done the standard hospitality tiers at other races and wants something that's actually specific to Sakhir. A private group taking over Sakhir Tower for a race weekend isn't buying into a product that looks the same at Suzuka or Spa — they're renting a piece of this particular circuit's own architecture, at the exact corner BIC itself considers the track's defining moment.`;

const insiderTips = [
  "Neither venue is sold through F1's ticketing site or F1 Experiences — both are booked directly with Bahrain International Circuit's own corporate team, so don't waste time searching F1's hospitality waitlist pages for either name.",
  "Sakhir Tower is positioned and marketed as a function venue for a private group, not as individual seats sold one at a time — if you're booking for fewer than a full group, Paddock Club or Champions Club (which sell by the person) will likely suit you better.",
];

const whatToAvoid = `Don't assume either venue has race-day food and bar service to the same standard as Paddock Club or Champions Club — BIC's own description of both venues centres on the space, view, and furnishings, not an all-inclusive hospitality package, so confirm exactly what catering is included (or needs arranging separately) before booking. Don't expect same-day or short-notice availability — these are limited, circuit-owned venues (one tower, twelve suites total) that get used for races, corporate events, and private functions year-round, so a booking for F1 weekend needs to be made well ahead of the date, not decided on arrival.`;

const practicalInfo = {
  bookingMethod:
    "Both venues are booked directly through Bahrain International Circuit's corporate team — enquire via bahraingp.com/corporate or the circuit's corporate sales contacts, not through F1 ticketing or F1 Experiences.",
  website: "https://www.bahraingp.com/corporate/our-venues",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Sakhir Tower & Oasis Suites — the Private Venue Option",
      subtitle: "A 360° tower at Turn 1 and 12 private infield suites — Bahrain's own venues, not F1's",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Bahrain International Circuit",
      address: "Bahrain International Circuit, Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Source: bahraingp.com/corporate/our-venues (official BIC venues page, fetched 2 Dec 2026) — Sakhir Tower (Turn 1, 360° balcony, BIC's own 'centrepiece' description) and Oasis Complex/Suites (12 individual suites, centre of circuit, private balcony/serving area/toilet each) both confirmed directly from this primary source. No capacity or pricing stated on the source page for either venue — left honest rather than guessed. No hero image seeded yet — pending separate curator image-selection pass, 2 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["luxury", "exclusive", "private"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 1,
      budgetTier: "luxury",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: true,
      availability: "event_only",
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
