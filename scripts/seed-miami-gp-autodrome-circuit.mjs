import { config } from "dotenv";
config({ path: ".env.local" });
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { experiences, sportingEventExperiences } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

const DESTINATION_ID = "d4ec0c4f-4c48-445c-be38-909a87b845e6"; // Miami
const EVENT_ID = "048d7693-b616-4747-ab3c-49b3de61a025"; // Miami Grand Prix
const slug = "miami-gp-autodrome-circuit-" + Date.now().toString(36);

const bodyContent = `There's no permanent racetrack under any of this. The Miami International Autodrome is built fresh in and around Hard Rock Stadium's parking lots every year, which sounds like it should feel temporary and cheap, and somehow doesn't. Apex Circuit Design simulated 36 different layouts before landing on the 19-turn, 5.41-kilometre configuration that's run since 2022, and the version that won out is a genuinely strange, good circuit: part street track, part proper racing circuit, stitched together across flat tarmac that was a car park eleven months of the year.

The lap splits into two distinct characters. The first sector and the run out past the stadium's north side are fast and flowing — long radius corners, high commitment, the kind of speed that makes the stands along the main straight worth the ticket on their own. Then the track turns in on itself through what's genuinely called the stadium section, a tight, technical maze threaded between parking structures and flyovers, nothing like the first half of the lap. Turns 13 through 16 carry real elevation change, running the cars up over an exit ramp and under a highway overpass before dropping back down — rare for a circuit built this flat, and it changes how drivers brake and rotate the car through that section compared to anywhere else on the calendar.

Three DRS zones keep the racing genuinely unpredictable rather than a procession, and the long straight feeding into Turn 11's heavy braking zone has produced some of the best overtaking on the current calendar. Max Verstappen holds the race lap record, a 1:29.708 set in 2023, and top speeds through the fastest sections push past 340 km/h before drivers have to shed most of that for the technical stadium maze.

What's easy to miss if you've only seen it on television: the whole circuit sits inside a security perimeter around an NFL stadium that's still very much a working NFL stadium the other 50 weekends of the year. Nothing about the layout uses public roads, which is unusual for a circuit this embedded in a city — every other street circuit on the calendar closes down real streets. Miami closes down car parks instead, which is part of why the build-and-strike turnaround between race weekends is faster than Monaco's months-long process. Grandstands here are modular and go up and come down within weeks.

If you're picking a vantage point for the first time, understand you're choosing between two different races happening on the same lap. The high-speed stadium-approach sections reward being somewhere with a long sightline down a straight. The technical stadium maze rewards being somewhere you can watch cars actually working — braking, rotating, fighting for position through a corner that punishes any mistake. Neither is the wrong choice. They're just different afternoons.`;

const whyItsSpecial = `Most temporary circuits feel like an afterthought bolted onto existing infrastructure. Miami inverted that logic — it ran 36 simulated layouts before choosing one, which is the kind of design rigor usually reserved for permanent tracks, not a parking-lot circuit that gets struck down every June.

What makes it worth understanding before you pick a seat is the split personality built into the lap. The fast sector rewards commitment and raw straight-line speed; the stadium maze rewards precision under pressure, in a section with real elevation change that most people don't expect from a circuit this flat everywhere else. You're not watching one race. You're watching two different disciplines stitched into a single 5.41-kilometre loop, and the circuit itself is the reason Miami's produced genuinely unpredictable racing rather than a procession, race after race, since 2022.`;

const insiderTips = [
  "The stadium section (Turns 13-16) is where the elevation change actually lives — if you want to see cars working hardest rather than just going fastest, that's the section to watch from, not the long straights.",
  "Because the whole circuit is built on car parks rather than public roads, construction and teardown happen faster than almost anywhere else on the calendar — don't expect to see much circuit infrastructure if you fly in more than a week or two before the race weekend.",
];

const whatToAvoid = `Don't assume the fastest-looking section of track on TV is automatically the best place to watch from in person — the stadium maze (Turns 13-16) is slower on a stopwatch but often more dramatic trackside, since you can actually see drivers fighting the car rather than a blur going past. And don't plan a pre-race walk around the full circuit perimeter expecting street-circuit charm — there are no public roads involved anywhere in the layout, so the areas between grandstands are functional car-park tarmac and temporary fencing, not the architecture you'd get wandering Monaco's harbor front.`;

const practicalInfo = {
  hours: "Circuit active on all three days of race weekend — Friday practice, Saturday qualifying, Sunday race (30 Apr – 2 May 2027)",
  website: "https://www.formula1.com/en/racing/2027/miami",
};

const gettingThere = "Tickets grant one entry with no pass-outs, so each gate feeds specific grandstands (Gate 3 to Turn 1, Gate 5 to the Marina Grandstands), and a seat on the far side of the stadium from your gate can mean a 15-minute walk. Free shuttles mostly serve gates on the stadium side, not behind the Start/Finish Grandstand, so confirm which gate your shuttle or rideshare lot feeds before committing to a route. For transport from your hotel into the grounds, see the Getting to Hard Rock Stadium experience elsewhere in this pack.";

try {
  const [result] = await db
    .insert(experiences)
    .values({
      title: "Miami International Autodrome — Inside the Circuit",
      subtitle: "19 corners, two different races on one lap, built fresh every year in a stadium car park",
      slug,
      experienceType: "sports_venue",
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
      editorialNote: "Circuit design (Apex Circuit Design, 36 simulated layouts, 19 turns, 5.41km/3.363mi), stadium-section elevation change (Turns 13-16), 3 DRS zones, and 2023 race lap record (Verstappen, 1:29.708) sourced from Wikipedia's Miami International Autodrome page and formula1.com's official circuit page, cross-checked 17 Oct 2026. No rating applied — this is a circuit/track overview, not a single rateable venue; Hard Rock Stadium's own Google rating (4.6/20,284) belongs to the stadium as an NFL venue, not this circuit experience, per skill §2c's transit/overview exception. Getting-there content (single-entry/no-pass-outs rule, gate-to-grandstand assignments, shuttle-side-of-stadium limitation) sourced from Oversteer48's F1 Miami entrance gates guide and fan-reported race-weekend accounts, cross-checked 27 Nov 2026 — deliberately scoped to in-venue circuit navigation, not hotel-to-venue transport, which the separate Getting to Hard Rock Stadium experience in this pack already covers. Practical info's costRange/bookingMethod fields removed 27 Nov 2026 (founder direction) — this is a circuit overview with no separate entry cost or standalone booking, so those fields added nothing.",
      sport: ["formula_one"],
      moodTags: ["practical"],
      interestCategories: ["sport"],
      pace: "moderate",
      physicalIntensity: 2,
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
