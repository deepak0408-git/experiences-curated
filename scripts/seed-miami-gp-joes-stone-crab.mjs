import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-joes-stone-crab-" + Date.now().toString(36);

const bodyContent = `Joe's Stone Crab has been running on Miami Beach since 1913, two years before Miami Beach itself was even incorporated as a city — which makes it older than the neighbourhood it's famous for defining. Founder Joe Weiss started it as a small seafood shack on Collins Avenue, and it's remained in the same family ever since; the current chief operating officer is a direct descendant.

The timing of Miami race week, 30 April to 2 May, puts your visit right at the tail end of Florida stone crab season, which runs mid-October through mid-May. That's a genuinely useful fact, not a throwaway detail — it means you're catching the restaurant's signature dish in its final weeks of real freshness for the year, rather than arriving months after the good stuff ran out. The chilled claws, cracked and served with Joe's own mustard sauce, are the entire reason this place became an institution, alongside hash browns, creamed spinach, and a key lime pie that's just as locally famous.

The restaurant runs first-come, first-served with no reservations taken, which is the single most important practical fact for anyone planning a visit during one of Miami's busiest weeks of the year. Arrive early, particularly for dinner, or expect a genuinely long wait — this isn't a small operational quirk, it's the defining logistics challenge of eating here at all during race week.

If you're choosing between claw sizes, medium claws are generally considered the better value than the largest size — more claws per pound of shell relative to meat, in practice, even though "jumbo" sounds like the obvious upgrade. It's a small detail that changes the actual value of the meal more than most people realize before their first visit.`;

const whyItsSpecial = `A restaurant doesn't survive on the same stretch of Miami Beach for over a century by coasting on reputation alone — Joe's has stayed genuinely essential because the core experience, cracked stone crab claws with that specific mustard sauce, hasn't needed reinventing. It's one of the few Miami institutions old enough to have watched the city build itself up around it rather than the other way around.

Visiting during race week adds a layer most visitors won't clock without knowing to look for it: you're arriving right as stone crab season itself winds down for the year, which means the claws on your plate are about as close to peak freshness as the calendar allows before the next season's harvest even begins.`;

const insiderTips = [
  "Order medium claws rather than jumbo if value matters to you — the ratio of meat to shell is generally considered better at the medium size, despite jumbo sounding like the natural upgrade.",
  "Miami race week falls right near the end of stone crab season (mid-October to mid-May) — you're catching the dish in its final weeks of real seasonal freshness, which isn't true if you visited Joe's at most other points in the year outside this window.",
];

const whatToAvoid = `Don't assume you can reserve a table in advance — Joe's runs strictly first-come, first-served, and treating race week dinner here like a normal bookable reservation will leave you without a plan when you discover there isn't one. And don't default to the jumbo claw size assuming bigger is simply better value — the meat-to-shell ratio genuinely favors medium claws, so the "upgrade" doesn't deliver what it sounds like it should.`;

const practicalInfo = {
  hours: "Seasonal — typically open mid-October through mid-May; check current hours directly as race week (late April/early May) falls near the very end of the season",
  costRange: "US$60-90+/person depending on claw size and sides ordered — a genuine splurge meal, not a casual dinner",
  bookingMethod: "No reservations taken — first-come, first-served. Arrive early, especially for dinner during race week, to avoid a long wait.",
  website: "https://www.joesstonecrab.com",
};

const gettingThere = "11 Washington Ave, Miami Beach, FL 33139 — in South Beach, roughly 30-45 minutes from Hard Rock Stadium by car depending on traffic.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Joe's Stone Crab — Miami's Seafood Institution",
      subtitle: "Cracked claws and mustard sauce since 1913, right at the tail end of stone crab season",
      slug,
      experienceType: "dining",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "South Beach",
      address: "11 Washington Ave, Miami Beach, FL 33139",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Single-venue experience — Joe's Stone Crab, 4.5/11,694 reviews via Google Places API (New) searchText, 17 Oct 2026 (place id ChIJgYZ4DvG02YgR6zxax8FTfHo). History (1913 founding, Weiss family ownership, pre-dates Miami Beach's 1915 incorporation), seasonal window (mid-Oct to mid-May), no-reservations policy, and medium-claw value tip sourced from miamibeach411.com, miaminewtimes.com's season-opening coverage, and broketourist.net, cross-checked 17 Oct 2026.",
      sport: ["formula_one"],
      moodTags: ["food"],
      interestCategories: ["food"],
      pace: "slow",
      physicalIntensity: 1,
      budgetTier: "splurge",
      budgetCurrency: "USD",
      bestSeasons: ["apr", "may"],
      advanceBookingRequired: false,
      availability: "perennial",
      curationTier: "editorial",
      lastVerifiedDate: "2026-10-17",
      googleMapsRating: "4.5",
      googleMapsReviewCount: 11694,
      googleMapsUrl: "https://maps.google.com/?cid=8826021461477702891&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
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
