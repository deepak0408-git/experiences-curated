import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-weather-guide-march-jeddah-" + Date.now().toString(36);

const bodyContent = `Jeddah Corniche Circuit runs as a floodlit night race specifically to avoid the worst of the Red Sea coast's daytime heat, and March sits toward the cooler end of the season even so. FIA weather reports from recent editions logged daytime track temperatures climbing past 35-40°C, with air temperature in the low 30s during the afternoon sessions — the kind of heat that makes any daytime circuit walk or grandstand arrival genuinely demanding.

Once the sun goes down for the race itself, conditions ease considerably. Recent race-time readings put air temperature around 22-29°C with evening lows closer to 22-25°C — comfortable by Gulf standards, though the lingering humidity keeps the warmth feeling heavier than the number alone suggests. Humidity has measured as high as 47-74% across recent weekends, enough that even a mild evening can feel sticky, particularly standing in a crowd at general admission or in an uncovered grandstand.

Rain is essentially a non-factor. Jeddah's average annual rainfall sits around 53.5mm total — spread across the whole year, not concentrated in March — so a washed-out session or delayed start for weather is not something to plan around here the way it might be at a European round.

The practical upshot: daytime hours (arrival, hospitality lunches, any sightseeing before the track) call for sun protection and light, breathable clothing, while the evening session itself is comfortable in a short-sleeve layer with maybe a light jacket for the later hours if you run cool. Covered grandstands and hospitality suites matter more for shade during the day than for any realistic rain risk.`;

const whyItsSpecial = `A lot of F1 travel planning defaults to packing for whatever the destination is "supposed" to be like, and Jeddah's genuine night-race format changes that calculation more than most circuits on the calendar. The heat that defines a daytime visit to Saudi Arabia's Red Sea coast is largely irrelevant to the hours that actually matter for watching the race — what matters is managing the hot afternoon hours before lights-out, not the race itself.

Getting this right changes the weekend meaningfully: travelers who over-prepare for desert heat during the session itself end up overdressed and uncomfortable for a race that runs in genuinely pleasant night conditions, while travelers who underestimate the daytime hours around arrival, hospitality, and any pre-race sightseeing can find themselves caught out in real 35°C+ heat with no plan for it. Packing and scheduling around the actual hour-by-hour temperature swing, not a single generic "hot country" assumption, is a specific and useful piece of planning most generic Saudi Arabia travel guides don't break down.`;

const insiderTips = [
  "Reserve any Al-Balad walking, circuit-adjacent sightseeing, or non-hospitality outdoor time for early morning or just before sunset — the hours between roughly 11am and 4pm are the genuine heat risk, not the race itself.",
  "If you're in an uncovered grandstand or general admission, bring a hat and sun protection for any daytime arrival or support-race sessions, then expect to need little more than a light layer once the sun is down for the main race.",
];

const whatToAvoid = `Don't pack primarily for rain or cold — Jeddah's annual rainfall is low enough (around 53.5mm across the whole year) that weather delay simply isn't a realistic planning risk here, unlike at several European rounds. Don't assume the evening race conditions mirror the daytime heat — track temperatures that hit 35-40°C+ in the afternoon sessions drop to a genuinely comfortable 22-29°C air temperature by the time the main race starts after dark.`;

const practicalInfo = {
  website: "https://www.formula1.com/en/racing/2027/saudi-arabia",
  costRange: "N/A — informational only",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Weather Guide — What March in Jeddah Actually Feels Like",
      subtitle: "Hot afternoons, comfortable night-race evenings, and why rain isn't a real risk here",
      slug,
      experienceType: "fan_experience",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: FIA official weather reports (api.fia.com, 2024/2025 race weekend PDFs — measured, not forecast, air/track temperature and humidity readings), Williams F1 and Formula1.com weather previews (2022-2025 editions, race-time temperature ranges, average annual rainfall figure of 53.5mm), gpfans.com and khelnow.com race-weekend forecast coverage (humidity context). Figures deliberately framed as 'recent editions' ranges rather than a single-year forecast, since race dates have shifted year to year (Dec 2021 inaugural, March in intervening years, April in 2025) and this is written to stay evergreen for the March 2027 date. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["night-race", "practical-planning"],
      interestCategories: ["sport"],
      pace: "slow",
      physicalIntensity: 1,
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
