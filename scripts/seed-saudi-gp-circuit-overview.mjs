import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-circuit-overview-" + Date.now().toString(36);

const bodyContent = `Jeddah Corniche Circuit is 6.174km long with 27 corners, making it the third-longest circuit on the current F1 calendar behind only Spa-Francorchamps and Las Vegas. It's a street circuit threaded along the Corniche waterfront, built inside a tight construction window — just over eight months from groundbreaking to hosting its first Grand Prix — and designed by Carsten Tilke, son of the F1 track designer Hermann Tilke whose firm has shaped most of the sport's modern circuits.

The layout earned an early reputation as the fastest street circuit in the world, a mix of sweeping, high-speed corners and tight sections that drew a genuinely mixed reaction when it debuted — admiration for the speed, real concern from drivers and pundits about safety margins given how close the walls sit to the racing line at high velocity. Changes were made to the layout ahead of the following year's race, and the circuit has continued to evolve since.

Like Bahrain, Singapore, and Qatar, Jeddah runs its Grand Prix at night under floodlights — both a practical response to the region's daytime heat and a genuine spectacle in its own right, the circuit's lighting rig essentially building a stadium of light along the waterfront after dark. The current Grand Prix circuit lap record stands at 1:30.734, set by Lewis Hamilton during the 2021 race driving for Mercedes, the inaugural running of the event.

The circuit sits directly on Jeddah's Corniche, meaning the Red Sea itself is visible from several vantage points around the track — a different setting entirely from the desert-interior circuits elsewhere in the region, and part of why race broadcasts from here have a distinct visual identity.`;

const whyItsSpecial = `Most new circuits ease into the calendar with a conservative, forgiving layout and add speed later. Jeddah did the opposite — it arrived as the fastest street circuit in the world from its very first race, a genuinely bold design choice that made it instantly divisive among drivers and instantly compelling to watch. That's a rare thing in modern F1, where new venues tend toward homogenized, safety-first layouts.

The waterfront setting adds a dimension most circuits don't have: this is a street track with open sea on one side, run entirely after dark under a purpose-built lighting rig, in a city most international visitors have never had reason to visit before. For a fan who's done the familiar European rounds, Jeddah offers something genuinely different — not just a new location, but a different kind of race entirely, built around speed and spectacle in equal measure.`;

const insiderTips = [
  "The high-speed, low-visibility nature of this layout means grandstands positioned near technical corners or elevated viewpoints reward you more here than at a slower circuit — factor that into which grandstand you choose, not just proximity to the start/finish line.",
  "Because this is a night race, the floodlit atmosphere is part of the spectacle itself — arrive before full darkness at least once during the weekend to watch the lighting rig switch on, a moment many first-time visitors don't plan for and later wish they'd seen.",
];

const whatToAvoid = `Don't expect a forgiving circuit if you're new to watching F1 live — the walls sit close to the racing line at several points, and incidents/safety-car periods have been a recurring feature of races here since it debuted. Don't assume this circuit's layout is static — changes have been made between editions in the past, so a seating/sightline recommendation from an older edition's guide may not match the exact current layout.`;

const practicalInfo = {
  address: "Jeddah Corniche Circuit, Al Hamra District, Jeddah, Saudi Arabia",
  website: "https://www.formula1.com/en/racing/2027/saudi-arabia",
  googleMapsRating: "4.6 (276 reviews)",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Jeddah Corniche Circuit — the World's Fastest Street Circuit",
      subtitle: "6.174km, 27 corners, and a night race run entirely along the Red Sea waterfront",
      slug,
      experienceType: "sports_venue",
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
      googleMapsRating: "4.6",
      googleMapsReviewCount: 276,
      googleMapsUrl: "https://maps.google.com/?cid=12563337866547662860",
      editorialNote:
        "Sources: Google Places API (rating 4.6, 276 reviews, OPERATIONAL, verified 13 Dec 2026, per CLAUDE.md's mandatory Places-API-not-WebSearch rule), Wikipedia 'Jeddah Street Circuit' and 'Saudi Arabian Grand Prix' (circuit length 6.174km, 27 corners, third-longest after Spa/Vegas, inaugural Dec 2021), racingcircuits.info and formulaonehistory.com (Carsten Tilke design credit, construction timeline of just over 8 months, mixed early driver/pundit reaction), Honda's official F1 circuit page (night-race category alongside Bahrain/Singapore/Qatar). Lap record (1:30.734, Hamilton, 2021) cross-checked across 2 independent circuit-reference sources. Verified 13 Dec 2026. NOTE: bodyContent/practicalInfo/insiderTips were later rewritten for practicality — see scripts/update-saudi-gp-circuit-overview-body-practical.mjs for the current live content and its sourcing.",
      sport: ["formula_one"],
      moodTags: ["night-race", "iconic-venue"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 2,
      budgetTier: "free",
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
