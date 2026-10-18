import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-weather-" + Date.now().toString(36);

const bodyContent = `Race weekend sits right at the seam between Miami's dry season and the start of its wet one, which means the honest answer to "what's the weather like" is: hot, humid, and genuinely unpredictable about rain in a way April alone wouldn't be. Daytime highs typically run 83-88°F (28-31°C), with overnight lows only dropping into the low-to-mid 70s — there's no real cool-down at any point across the weekend. Humidity climbs through this stretch of the calendar, commonly sitting in the high 60s to 70s percent range by early May, and that humidity is what actually makes the heat feel harder than the thermometer number suggests.

Rain is the bigger planning variable. April itself tends to be relatively dry, a handful of rain days and a few inches total, but by the time the calendar flips into May, Miami's wet season starts asserting itself — more rain days, and a noticeably higher chance of a storm by the back half of the month. Because this race sits right on that boundary, you should plan for the possibility of a brief, sharp afternoon thunderstorm on any of the three days, even if the morning looks completely clear. These storms tend to be short and intense rather than all-day washouts, which is exactly the trap: they can roll in fast, drop heavy rain for twenty to forty minutes, and clear out again, catching people who assumed a sunny start meant a sunny day.

This is where seat selection actually matters beyond comfort. Every grandstand at Miami has a different coverage profile — some have roofs over their back rows only, some are fully uncovered, and the General Admission Campus Pass is standing, open-air access with zero shelter by design. If you're in an uncovered seat, or anywhere in General Admission, and the sky turns, there's genuinely nowhere to go except whatever fan-zone structures or stadium concourses happen to be nearby.

The heat matters as much as the rain risk, arguably more, since it affects every single hour of every session regardless of whether it ever actually rains. Direct Florida sun for three-plus hours at a time, especially in an uncovered or partially covered grandstand, is a real physical test even for people used to warm climates — this isn't dry desert heat, it's the kind that doesn't let up even in shade because the humidity keeps your body from cooling itself efficiently.`;

const whyItsSpecial = `Weather at most European or temperate-climate Grands Prix is something you check once and roughly plan around. Miami's weather is something you plan with, actively, across three separate days, because the exact same forecast word — "mostly sunny" — can mean a comfortable afternoon or a sudden, drenching twenty-minute storm depending on which hour you're in.

Treating this properly means you don't get caught out by the thing that actually ruins a race weekend for first-timers: not the heat itself, which is predictable and manageable with the right preparation, but the assumption that a clear morning guarantees a clear afternoon. Understanding the real seasonal pattern here — dry-season tail end colliding with wet-season onset — is the difference between packing smart and discovering the gap the hard way, mid-session, in an uncovered grandstand.`;

const insiderTips = [
  "Check your specific grandstand's coverage before race day, not just the general forecast — Miami's stands range from mostly-covered to fully open-air, and that detail matters more here than at almost any other circuit on the calendar given how fast an afternoon storm can roll in.",
  "Pack for a storm even on a morning that looks completely clear — late April into early May sits right on Miami's dry-to-wet season transition, and a sharp, short thunderstorm is a real possibility on any of the three days regardless of how the day starts.",
];

const whatToAvoid = `Don't rely on a sunscreen application once in the morning and assume you're covered for a multi-hour session in direct Florida sun — reapply through the day, since sweat and humidity break down sunscreen faster than in a dry climate. And don't bring a large umbrella as your rain plan for an uncovered grandstand or General Admission — oversized umbrellas are restricted at the gates on safety grounds, so a compact poncho or rain jacket is the more practical, security-friendly choice if the forecast turns.`;

const practicalInfo = {
  hours: "Relevant across all three days of race weekend — 30 Apr – 2 May 2027",
  costRange: "No cost — this is planning information, not a bookable experience",
  bookingMethod: "No booking required.",
  website: "https://www.weather.gov/mfl/",
};

const gettingThere = "N/A — this is weather and planning guidance, not a physical location.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Miami GP Weather — What Race Weekend Really Feels Like",
      subtitle: "Hot, humid, and sitting right on the seam between dry season and Miami's first real storms",
      slug,
      experienceType: "transit",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Miami Gardens",
      address: null,
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Seasonal temperature/humidity/rainfall patterns for late April-early May sourced from multiple Miami climate/travel-guide aggregators, cross-checked 17 Oct 2026 — treated as approximate given source disagreement on exact rainfall totals, flagged honestly in body copy rather than presented as precise figures. Grandstand coverage variation referenced from already-seeded circuit_seating_profile rows (28 Sep 2026) rather than independently re-researched, per skill §2d.",
      sport: ["formula_one"],
      moodTags: ["practical"],
      interestCategories: ["sport"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: false,
      availability: "event_only",
      curationTier: "editorial",
      lastVerifiedDate: "2026-10-17",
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
