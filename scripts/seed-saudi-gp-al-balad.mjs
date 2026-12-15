import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "6d2eef97-536a-4b7d-8c6e-5f3ef4147297"; // Jeddah
const EVENT_ID = "9f93333e-d8fc-4e8d-8985-cdcbb4b17c40"; // Saudi Arabian GP 2027
const slug = "saudi-gp-al-balad-unesco-old-town-" + Date.now().toString(36);

const bodyContent = `Al-Balad — Arabic simply for "the town" — is Jeddah's historic old city, inscribed by UNESCO in 2014 as Historic Jeddah, the Gate to Mecca. It's compact, pedestrianised, and genuinely walkable: the whole district spans just over a square kilometre, a world away in scale and texture from the modern Corniche a short drive away.

The district's defining architectural feature is rawasheen, the elaborate wooden latticework covering windows and balconies on its coral-stone merchant houses — buildings constructed from Red Sea reef coral, a material unique to this stretch of coastline and distinct from the stone or mudbrick construction found elsewhere in the kingdom. Bab Mecca, one of the old city's historic gates, and Masjid al-Shafi'i, the oldest mosque in Jeddah, are among the most-visited landmarks, while Beit Nassif (Nasseef House) — a grand merchant home with elaborate wooden carvings and calligraphy, now operating as a museum — is widely considered the must-see interior.

Al-Balad earned its gateway status from centuries as the arrival point for pilgrims approaching Mecca by sea, and that history is still legible throughout the district's layout and architecture, even as parts of it undergo active restoration. Some visitors have found renovation work genuinely disruptive to a visit, with certain buildings and museums closed to the public at various points — worth checking current status before planning around a specific site.

November to February is generally cited as the most comfortable window for walking the district at length, though a race-weekend visit in March still sits near the cooler edge of Jeddah's calendar. Many visitors recommend exploring at dawn, late afternoon, or evening rather than the heat of midday.`;

const whyItsSpecial = `Al-Balad is the one place in this entire pack where Jeddah's pre-oil, pre-F1 history is genuinely tangible rather than told through a museum plaque — coral-stone construction found nowhere else at this scale, architecture shaped by centuries of pilgrims passing through on their way to Mecca, a UNESCO inscription earned on real historical weight rather than modern tourism marketing.

For a race-weekend visitor whose trip otherwise revolves entirely around a 2021-built circuit and brand-new waterfront development, Al-Balad is the counterbalance — a short drive from the Corniche that puts the city's actual age and identity on display. It rewards slow walking over a checklist approach, which also makes it a genuinely good non-race-day activity rather than a rushed afternoon detour.`;

const insiderTips = [
  "Go at dawn, late afternoon, or evening rather than midday — both for the heat and because the light on the rawasheen latticework and coral-stone facades is genuinely better outside the harsh midday sun.",
  "Book a local guide for a 1-2 hour walking tour if you want historical context beyond what's visible on the surface — several operators run tours led by people who grew up in the district, a meaningfully different experience than wandering unguided.",
];

const whatToAvoid = `Don't assume every museum or historic house will be open — active restoration work has closed some sites to the public at various points, including, per at least one recent visitor account, Beit Nassif itself; confirm current opening status before building a visit around a specific building. Don't visit at midday expecting a comfortable walk — even in the relatively cooler March window, Al-Balad's narrow streets offer limited shade and the district rewards an early or late visit far more than a midday one.`;

const practicalInfo = {
  address: "Al-Balad (Historic Jeddah), Jeddah, Saudi Arabia",
  website: "https://whc.unesco.org/en/list/1361",
  hours: "District is open-air and generally accessible at all hours; individual museums/houses keep their own hours — confirm Beit Nassif (Nasseef House) specifically before visiting",
};

const gettingThere = "Short taxi or ride-hail ride from the Corniche circuit area or any Corniche-front hotel, typically 15-20 minutes depending on traffic.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Al-Balad — Jeddah's UNESCO Old Town",
      subtitle: "Coral-stone merchant houses, wooden latticework, and centuries of pilgrim history",
      slug,
      experienceType: "day_trip",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Al-Balad",
      address: "Al-Balad, Jeddah, Saudi Arabia",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      googleMapsRating: "4.5",
      googleMapsReviewCount: 6304,
      googleMapsUrl: "https://maps.google.com/?cid=7602969158976765959",
      editorialNote:
        "Google Places API rating (verified 13 Dec 2026, OPERATIONAL, per CLAUDE.md's mandatory Places-API-not-WebSearch rule) used as the district's representative anchor rating: Beit Nassif Museum (Nasseef House) 4.5/6,304 reviews — same pattern as Bahrain GP's Manama Souq entry, since 'Al-Balad' itself as a district returned no rating from Places (only a Historic Jeddah place ID with no review data). UNESCO inscription year (2014) and 'Historic Jeddah, the Gate to Mecca' designation confirmed via whc.unesco.org's own listing (ID 1361). Architecture/history detail sourced from theculturetrip.com, houseofsaud.com, and wanderlustmagazine.com Al-Balad guides, cross-checked across 3 independent sources. Restoration/closure caveat sourced from a first-hand visitor account (via culturetrip.com) flagged honestly rather than omitted, per CLAUDE.md's verify-businesses-are-open standing rule. Verified 13 Dec 2026.",
      sport: ["formula_one"],
      moodTags: ["cultural", "historic", "walkable"],
      interestCategories: ["culture", "history"],
      pace: "slow",
      physicalIntensity: 2,
      budgetTier: "free",
      budgetCurrency: "USD",
      bestSeasons: ["mar"],
      advanceBookingRequired: false,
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
