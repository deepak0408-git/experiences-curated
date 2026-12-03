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

const slug = "weather-guide-march-sakhir-bahrain-gp-" + Date.now().toString(36);

const bodyContent = `March in Sakhir is one of the more forgiving windows on the whole F1 calendar — genuinely warm, not yet into the brutal Gulf summer heat that makes outdoor race weekends elsewhere in the region a real endurance test.

Daytime highs through the month typically run from the low-to-mid 20s°C up into the low 30s°C on the hottest days, with one official March reading at Bahrain International Airport hitting 30.7°C and a recorded all-time March extreme of 40°C. Most race weekends sit well below that ceiling — expect a comfortable, dry heat during daytime sessions rather than anything approaching summer conditions.

The desert drop after dark is the detail worth actually planning around. Nights cool significantly once the sun goes down — typical lows sit in the high teens Celsius, and the circuit itself has recorded genuinely cold nights that beat the airport's own readings: one March reading at Bahrain International Circuit came in at 12.9°C, noticeably colder than the same night's airport figure a short drive away. With Bahrain now running as a Sprint weekend, that means a Friday evening qualifying session, Saturday morning Sprint, and a Sunday race that (depending on the final published start time) could run into the cooler evening hours — pack for a double range of temperature across a single day, not just one "Bahrain is hot" assumption.

Rain is a minor factor, not a real planning risk. March averages around 18mm of rainfall across roughly 5 days with any rain at all, and when it falls it's typically brief rather than a sustained washout. Sources differ on the exact average — some put the monthly figure below 10mm, others closer to 18mm — so treat "light, occasional rain, rarely disruptive" as the honest takeaway rather than a precise number you can rely on.`;

const whyItsSpecial = `Bahrain's weather doesn't make headlines the way a Singapore monsoon or a British Grand Prix downpour does, and that's exactly why it's worth a proper guide rather than being skipped as obvious. The real planning trap here isn't rain or extreme heat — it's the day-to-night swing. Arriving dressed for a warm desert afternoon and getting caught in the evening at a circuit night session, or the walk back to transport after dark, is the one genuine misstep this weather pattern sets up. Getting that detail right is a small thing that makes a real difference to how comfortable four days at the circuit actually feel.`;

const insiderTips = [
  "Pack layers you can add after dark, not just hot-weather clothing — the gap between a 30°C afternoon and a high-teens evening is bigger than most first-time visitors expect from a desert country.",
  "If you're at the circuit for Friday qualifying or the Saturday Sprint, check that session's actual start time against sunset — an evening session that runs past dark will feel noticeably colder than the same seat at 2pm.",
];

const whatToAvoid = `Don't rely on a single generic "Bahrain weather" average you find online — several sources give meaningfully different numbers for the same month, and the circuit's own recorded temperatures have run colder at night than the nearest airport's official readings. Don't assume rain is a non-issue just because the monthly average is low — a brief shower during a qualifying or Sprint session is a real possibility even in a dry month, it's just unlikely to be heavy or prolonged.`;

const practicalInfo = {
  bookingMethod: "No booking required — check a live forecast for the specific race dates (12-14 Mar 2027) closer to the event rather than relying on long-range averages.",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Weather Guide — What March in Sakhir Actually Feels Like",
      subtitle: "Warm days, a real drop after dark, and rain that's rarely a problem",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Bahrain International Circuit, Sakhir",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: WMO Monthly Weather Summaries for Bahrain, March 2020/2022/2024 (wmo.int); weather-and-climate.com Bahrain March averages; worldweatheronline.com Sakhir weather; mtt.gov.bh (Bahrain Meteorological Directorate) March 2023 summary. Circuit-specific 12.9C low figure and airport-vs-circuit discrepancy sourced from a WMO/Daily Tribune-style March reading comparison. Sources genuinely disagree on exact monthly rainfall average (sub-10mm vs ~18mm) — stated honestly as a range rather than picking one figure, per sourcing discipline. Written evergreen (no specific year's session times cited as confirmed) given Bahrain's new 2027 Sprint weekend format. No hero image seeded yet — pending separate curator image-selection pass. Researched/seeded 2 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["practical", "planning"],
      interestCategories: ["sport"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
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
