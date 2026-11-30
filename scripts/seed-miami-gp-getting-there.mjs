import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6";
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025";
const slug = "miami-gp-getting-there-" + Date.now().toString(36);

const bodyContent = `Every account of race weekend traffic at Hard Rock Stadium agrees on one thing: driving yourself and parking on-site is the slowest, least reliable way to get there, and the circuit's own transport guidance is built around getting people onto trains and shuttles instead. The single most recommended route is Brightline's Aventura station, specifically because free shuttle buses run directly from there to a drop-off point inside the circuit grounds, near Gate 3. If you're coming from south of the stadium, you board at Miami Central; coming from the north, Orlando, West Palm Beach, Boca Raton, and Fort Lauderdale all have Brightline stations feeding the same Aventura connection.

Shuttle timing follows the race schedule rather than running continuously all day — expect service roughly from late morning into the afternoon on Friday, and from morning into early afternoon on Saturday and Sunday, with return shuttles continuing into the evening after sessions wrap. The practical rule worth remembering: shuttles stop running back to the stadium about an hour before the last train of the day departs, so if you're planning a late exit, check that cutoff rather than assuming you can leave whenever you're ready.

Tri-Rail, Miami's other commuter rail line, offers a second rail-plus-shuttle option via Golden Glades Station, which also runs a free shuttle connection to the circuit. This is worth knowing if Brightline's route or pricing doesn't suit your starting point — you have a genuine second rail option, not just one.

Rideshare works, but the circuit's own guidance is blunt about it: every rideshare pickup and drop-off happens at off-site lots, not at the circuit gates themselves, and race weekend demand means real surge pricing and long wait times should be expected rather than treated as a worst-case scenario. One workaround some fans use is having a rideshare driver drop them at the Aventura Brightline station instead of attempting a direct drop at the stadium, then finishing the journey on the free shuttle. Miami-Dade's Metrobus Route 297 also passes the stadium directly, a slower but far cheaper option if you're not in a hurry.

Whatever you choose, build real buffer time into your plan. This is one of the highest-attendance weekends on Miami-Dade's calendar, and even the recommended rail-and-shuttle route involves genuine queuing at busy times, particularly right before a session starts and right after the chequered flag falls.`;

const whyItsSpecial = `Most Grand Prix venues sit either in a city with established transit infrastructure or far enough out that a car is simply assumed. Miami's circuit sits in an unusual middle ground — embedded in a dense metro area, but built on stadium car parks with no dedicated rail line of its own, which is exactly why the shuttle-and-rail combination exists at all.

Understanding that system before you arrive, rather than discovering it by trial and error on Friday morning, is the single biggest difference between a smooth race weekend and a frustrating one. The circuit's own transport planning has clearly been built around funnelling people onto Brightline and Tri-Rail rather than private cars, and the fans who go along with that plan, rather than fighting it with a rental car and a parking app, consistently report the easier weekend.`;

const insiderTips = [
  "If you're staying somewhere Brightline doesn't directly serve, check Tri-Rail's Golden Glades Station connection before defaulting to rideshare — it's a genuine second rail-plus-shuttle route, not just a backup plan.",
  "Note the shuttle cutoff time before you plan a late exit — return shuttles to the stadium stop running about an hour before the day's last train departs, so leaving a session late can mean missing both.",
];

const whatToAvoid = `Don't plan on a rideshare picking you up or dropping you off directly at the circuit gates — every rideshare pickup/drop-off point is off-site by design, and treating this like a normal rideshare trip to a stadium will cost you real time and a longer walk than expected. And don't assume shuttle service runs continuously all day just because it's described as "free" — it follows the session schedule with defined start and end windows each day, so check the day's specific timing rather than assuming you can catch a shuttle whenever you're ready to leave.`;

const practicalInfo = {
  hours: "Shuttle service runs on a schedule tied to each day's sessions — roughly late morning to afternoon on Friday, morning to early afternoon on Saturday/Sunday, with return service into the evening",
  costRange: "Brightline/Tri-Rail fares vary by origin station; shuttle connection from Aventura/Golden Glades to the circuit is free with a valid rail ticket",
  bookingMethod: "Book Brightline tickets directly through Brightline's own site or app; no separate booking needed for the connecting shuttle.",
  website: "https://www.gobrightline.com/events/specialty-trains/the-big-race, https://f1miamigp.com",
};

const gettingThere = "Brightline to Aventura Station (or Tri-Rail to Golden Glades Station), then the free connecting shuttle to the circuit near Gate 3. Driving and parking on-site is not recommended given race-weekend congestion.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Getting to Hard Rock Stadium — The Real Routes",
      subtitle: "Brightline to Aventura plus a free shuttle beats fighting race-weekend traffic every time",
      slug,
      experienceType: "transit",
      status: "in_review",
      destinationId: DESTINATION_ID,
      sportingEventId: EVENT_ID,
      neighborhood: "Miami Gardens",
      address: "Hard Rock Stadium, 347 Don Shula Dr, Miami Gardens, FL 33056",
      heroImageUrl: null,
      bodyContent,
      whyItsSpecial,
      insiderTips,
      whatToAvoid,
      practicalInfo,
      gettingThere,
      editorialNote: "Brightline/Aventura shuttle route (Gate 3 drop-off, timing windows, 1-hour pre-departure shuttle cutoff), Tri-Rail/Golden Glades alternative, off-site-only rideshare policy, and Metrobus Route 297 sourced from gpdestinations.com's 'How to Get to Hard Rock Stadium' guide, gobrightline.com's official event page, and oversteer48.com's transport guide, cross-checked 17 Oct 2026. Based on confirmed 2026 patterns (1-3 May 2026 race) — 2027-specific shuttle timing not yet published, flagged as approximate.",
      sport: ["formula_one"],
      moodTags: ["practical"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 2,
      budgetTier: "budget",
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
