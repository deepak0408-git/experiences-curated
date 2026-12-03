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

const slug = "bahrain-international-circuit-overview-" + Date.now().toString(36);

const bodyContent = `Bahrain International Circuit was never meant to prove anything slowly. Construction broke ground in October 2002 on a Hermann Tilke design in the Sakhir desert, and when Formula 1 asked for the build to finish earlier than planned, the circuit was completed in March 2004 — just 18 days before it hosted its first Grand Prix. It was the first purpose-built F1 circuit in the Middle East, arriving before Abu Dhabi, before Qatar, before any of the Gulf's other current rounds existed on the calendar.

Building a permanent racing surface in open desert brought a problem no European circuit design had to solve: sand. Strong desert winds routinely carry loose sand across open ground, and on a racetrack that means lost grip, and on an engine that means a serious cooling and intake risk. The fix was to spray the land around the track with an adhesive that binds the surrounding sand grains together, stopping it from blowing onto the racing line. The track surface itself isn't local sand at all — it's graywacke aggregate, shipped in specifically from the Bayston Hill quarry in Shropshire, England, for the grip characteristics F1 needed.

The main Grand Prix layout runs 5.412 kilometres and 15 turns, but it's only one of several configurations built into the site — Bahrain International Circuit also has an Outer layout, an Endurance layout, a Paddock circuit, an Oasis/Inner layout, a drag strip, and an oval, genuinely more configurations than almost any other circuit on the F1 calendar. F1 has used more than just the standard layout here: the longer Endurance configuration ran for the 2010 Bahrain Grand Prix, and the 11-turn Outer circuit hosted a standalone Sakhir Grand Prix in 2020 — a layout that had never previously held an international race.

2014 marked the circuit's most lasting change. To mark the tenth anniversary of its first Grand Prix, Bahrain moved its race to the evening under floodlights — only the second night race in F1 history after Singapore introduced the format in 2008. Lewis Hamilton won that first Bahrain night race, and the circuit has run as a night event, under the same floodlit setup, every year since. The move wasn't purely ceremonial — organisers pointed to a real ticket-sales benefit from racing after sunset rather than in the Gulf's daytime heat, which also justified the floodlight investment on its own terms.`;

const whyItsSpecial = `Bahrain International Circuit is the reason every other Gulf Grand Prix exists on the calendar at all — it proved, in 2004, that a serious F1-grade circuit could be built from nothing in open desert and hold up to the sport's own demands. The sand-binding adhesive and the imported British track surface aren't trivia; they're the actual engineering problem every subsequent desert circuit in the region has had to solve in some form. And the night race the circuit adopted in 2014, now the format every single race here has run since, changed how an entire category of circuits approaches Gulf heat — a solution other venues later borrowed rather than invented. Watching a race here isn't just watching F1 at one circuit among many; it's watching the format the rest of the region's circuits built on.`;

const insiderTips = [
  "The circuit has run six-plus configurations over the years — if you're researching Bahrain lap records or old race results, check which layout a given year actually used before comparing times, since the Endurance and Outer layouts produce completely different numbers from the standard Grand Prix circuit.",
  "Every modern race weekend here runs under floodlights after dark, so the lighting rig itself is a genuine piece of circuit infrastructure worth looking for on a circuit tour or in pre-race photos — it's not a one-off setup brought in for race weekend, it's a permanent fixture built specifically for the 2014 switch.",
];

const whatToAvoid = `Don't assume the Grand Prix layout is the only configuration you'll hear referenced if you're reading older Bahrain race reports — a genuinely different track length and corner count turns up in coverage of the 2010 and 2020 races, and treating every "Bahrain" lap time or race description as the same 5.412km circuit will lead you to wrong comparisons. Don't mistake the circuit's desert setting for a reason to expect poor track grip or a dusty race surface — the adhesive-spray sand-control system and imported aggregate surface were specifically engineered to avoid that exact problem, and it's been a non-issue since the circuit opened.`;

const practicalInfo = {
  address: "Bahrain International Circuit, Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
  website: "https://www.bahraingp.com",
};

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Bahrain International Circuit — Middle East's First F1 Home",
      subtitle: "Built from desert in 18 months, racing under floodlights since 2014",
      slug,
      experienceType: "sports_venue",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Sakhir",
      address: "Bahrain International Circuit, Gulf of Bahrain Avenue, Umm Jidar, Sakhir, Bahrain",
      heroImageUrl,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      editorialNote:
        "Sources: Wikipedia (Bahrain International Circuit, Bahrain Grand Prix); formula1.com 'Bahrain switches to night race for 2014' (official F1 article); racingcircuits.info circuit layouts; bleacherreport.com 10 facts about the track at Sakhir; formula1.com 'F1 to use Bahrain's high-speed outer track for Sakhir Grand Prix' (2020 Outer layout). Google Places lookup confirmed 'Bahrain International Circuit' (race_course), rating 4.6, 8,741 reviews (retried after an initial ambiguous match to 'Sakhir' the area — see experience-researcher skill section 2c retry guidance). No 'floating sand foundation' claim included — not sourceable on a second pass; the real, confirmed desert-engineering facts (sand-binding adhesive spray, imported Shropshire graywacke surface) used instead. Researched/seeded 2 Dec 2026.",
      googleMapsRating: "4.6",
      googleMapsReviewCount: 8741,
      googleMapsUrl: "https://maps.google.com/?cid=795092024638948060&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
      sport: ["formula_one"],
      moodTags: ["history", "engineering"],
      interestCategories: ["sport", "culture"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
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
} catch (e) {
  console.error("Error:", e.message);
  if (e.cause) console.error("Cause:", e.cause.message ?? e.cause);
} finally {
  await client.end();
}
